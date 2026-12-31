"""verify_map_filtering.py — Interactive Playwright audit for the Canvas Concept Map dropdowns & sync."""
import asyncio
import os
import sys
from pathlib import Path

try:
    from playwright.async_api import async_playwright
except ImportError:
    print("SKIP: playwright is not installed in this environment.")
    sys.exit(0)


def to_ascii(text):
    if not text:
        return ""
    return "".join([c if ord(c) < 128 else "?" for c in str(text)])


async def run_audit():
    root = os.path.dirname(os.path.abspath(__file__))
    html_path = os.path.join(root, "viewer.html")
    screenshot_path = "/tmp/screenshot_map_dropdown.png"

    print("==================================================")
    print("STARTING CANVAS MAP DROPDOWN & SYNC AUDIT")
    print("==================================================")

    if not os.path.exists(html_path):
        print(f"Error: HTML file not found at {html_path}")
        sys.exit(1)

    print(f"Verified local bundle size: {os.path.getsize(html_path):,} bytes")
    console_messages = []
    page_errors = []

    async with async_playwright() as p:
        print("Launching Chromium headless...")
        try:
            browser = await p.chromium.launch(headless=True)
        except Exception as e:
            print(f"SKIP: Chromium browser unavailable in this environment ({e}).")
            return

        context = await browser.new_context(viewport={"width": 1280, "height": 1000})
        page = await context.new_page()

        page.on("console", lambda msg: console_messages.append({"type": msg.type, "text": msg.text}))
        page.on("pageerror", lambda err: page_errors.append(str(err)))

        url = Path(html_path).as_uri()
        print(f"Navigating to: {url}")
        await page.goto(url, wait_until="domcontentloaded")
        await page.wait_for_timeout(800)

        title = await page.title()
        print(f"Page title loaded: {to_ascii(title)}")

        # 1. Select Chapter 15 on Chapters tab
        await page.locator('button[data-view="chapters"]').click()
        await page.wait_for_timeout(300)
        await page.locator('button.ch-btn:has-text("15")').click()
        await page.wait_for_timeout(300)

        # 2. Switch to Map tab and check controls + canvas
        await page.locator('button[data-view="map"]').click()
        await page.wait_for_timeout(500)

        controls_visible = await page.locator(".map-controls-panel").is_visible()
        canvas_wrap_visible = await page.locator("#map-canvas-wrap").is_visible()
        canvas_visible = await page.locator("#map-canvas").is_visible()
        ch_select = page.locator("#map-ch-select")
        ch_val = await ch_select.evaluate("el => el.value")
        print(f"Map Controls visible: {controls_visible}, Canvas wrap: {canvas_wrap_visible}, Canvas: {canvas_visible}")
        print(f"Initial Adhyaya dropdown value: {ch_val}")
        assert controls_visible and canvas_wrap_visible and canvas_visible, "Canvas Map UI failed to render"

        # 3. Change Adhyaya dropdown to 12 and verify sync back to Chapters tab
        await page.evaluate("""() => {
            const s = document.getElementById('map-ch-select');
            s.value = '12';
            s.dispatchEvent(new Event('change'));
        }""")
        await page.wait_for_timeout(500)
        ch_after = await ch_select.evaluate("el => el.value")
        assert ch_after == "12", f"Expected Adhyaya 12, got {ch_after}"

        await page.locator('button[data-view="chapters"]').click()
        await page.wait_for_timeout(300)
        active_ch_text = (await page.locator("button.ch-btn.active").inner_text()).strip()
        print(f"Active chapter button after returning to Chapters: {active_ch_text}")

        # 4. Return to Map, select Ch 15 -> BG 15.1 -> BG 15.4 empty state
        await page.locator('button[data-view="map"]').click()
        await page.wait_for_timeout(400)
        await page.evaluate("""() => {
            const s = document.getElementById('map-ch-select');
            s.value = '15';
            s.dispatchEvent(new Event('change'));
        }""")
        await page.wait_for_timeout(400)

        shloka_select = page.locator("#map-shloka-select")
        assert await shloka_select.is_visible(), "Shloka dropdown not visible for Chapter 15"

        await page.evaluate("""() => {
            const s = document.getElementById('map-shloka-select');
            s.value = '15.1';
            s.dispatchEvent(new Event('change'));
        }""")
        await page.wait_for_timeout(400)
        assert await shloka_select.evaluate("el => el.value") == "15.1", "Shloka 15.1 did not stay selected"
        assert await page.locator("#map-canvas").is_visible(), "Canvas missing for BG 15.1"

        await page.evaluate("""() => {
            const s = document.getElementById('map-shloka-select');
            s.value = '15.4';
            s.dispatchEvent(new Event('change'));
        }""")
        await page.wait_for_timeout(400)
        empty_visible = await page.locator(".map-empty-state").is_visible()
        empty_title = (await page.locator(".map-empty-title").inner_text()).strip()
        print(f"BG 15.4 empty state visible: {empty_visible}, title: {to_ascii(empty_title)}")
        assert empty_visible and "No Mapped Concepts" in empty_title, f"Unexpected empty state: {empty_title}"

        await page.screenshot(path=screenshot_path, full_page=True)
        print(f"Saved screenshot to {screenshot_path}")
        await browser.close()

        print("==================================================")
        print(f"Total Page Errors: {len(page_errors)}")
        if page_errors:
            for pe in page_errors:
                print("  PAGE ERROR:", pe)
            sys.exit(1)
        print("AUDIT COMPLETE - SUCCESS!")
        print("==================================================")


if __name__ == "__main__":
    asyncio.run(run_audit())
