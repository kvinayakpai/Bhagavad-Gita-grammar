"""build-bundle.py — produce TWO bundles from viewer-src.html:
  1. viewer.html                        (Online/PWA edition — fast initial load, lazy-loads grammar/ch01..18.js)
  2. Bhagavad_Gita_Grammar_Offline.html (100% Zero-Internet Single-File Standalone — all 18 chapters embedded,
                                         external Google Fonts stripped, opens cleanly from file:// anywhere)

Run:        python3 build-bundle.py
"""
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))

EXT_FONTS_RE = re.compile(
    r"<!-- EXTERNAL_FONTS_START -->.*?<!-- EXTERNAL_FONTS_END -->\s*",
    re.DOTALL,
)


def read(p):
    with open(os.path.join(ROOT, p), 'r', encoding='utf-8') as f:
        return f.read()


viewer = read('viewer-src.html')
data_js = read('data.js')
bridge_js = read('bridge_data.js')
positions_js = read('positions.js')
grammar_manifest_js = (
    read('grammar/manifest.js')
    if os.path.exists(os.path.join(ROOT, 'grammar', 'manifest.js'))
    else 'window.GITA_GRAMMAR = {}; window.GITA_GRAMMAR_LOADED = {}; window.GITA_GRAMMAR_META = null;'
)


# Strip CJS module.exports tails so the bundled scripts don't reference `module`
# in the browser (harmless, but clean).
def strip_cjs_export(s):
    marker = "if (typeof module !== 'undefined')"
    i = s.rfind(marker)
    out = s[:i].rstrip() + '\n' if i != -1 else s
    return out.replace('</script>', '<\\/script>')


# Replace the external <script src="..."> tags with inline <script> blocks.
def replace_tag(html, tag, inline):
    block = '<script>\n/* === inlined from ' + tag.split('"')[1] + ' === */\n' + inline + '\n</script>'
    if tag not in html:
        raise SystemExit(f"could not find tag in viewer-src.html: {tag}")
    return html.replace(tag, block, 1)


bundle = viewer

# Inline the localized Bannanje commentary scripts if they exist, or use null stubs.
lang_configs = [
    ('kn', 'BANNANJE_VERSE_MEANINGS', 'bannanje_kn.js'),
    ('en', 'BANNANJE_VERSE_MEANINGS_EN', 'bannanje_en.js'),
    ('hi', 'BANNANJE_VERSE_MEANINGS_HI', 'bannanje_hi.js'),
    ('dev', 'BANNANJE_VERSE_MEANINGS_DEV', 'bannanje_dev.js'),
]

for suffix, var_name, filename in lang_configs:
    tag = f'<script src="bannanje_{suffix}_private.js" onerror="window.{var_name} = null;"></script>'
    path = os.path.join(ROOT, filename)
    if os.path.exists(path):
        inline = strip_cjs_export(read(filename))
        block = f'<script>\n/* === inlined from {filename} === */\n{inline}\n</script>'
        bundle = bundle.replace(tag, block, 1)
    else:
        bundle = bundle.replace(tag, f'<script>window.{var_name} = null;</script>', 1)

bundle = replace_tag(bundle, '<script src="data.js"></script>', strip_cjs_export(data_js))
bundle = replace_tag(bundle, '<script src="bridge_data.js"></script>', strip_cjs_export(bridge_js))
bundle = replace_tag(bundle, '<script src="positions.js"></script>', strip_cjs_export(positions_js))
bundle = replace_tag(bundle, '<script src="grammar/manifest.js"></script>', strip_cjs_export(grammar_manifest_js))

for opt_js in (
    'grammar_terms.js',
    'gita_glossary.js',
    'learn_grammar.js',
    'word_charts.js',
    'amarakosha.js',
    'gita_reference.js',
):
    inline_code = strip_cjs_export(read(opt_js)) if os.path.exists(os.path.join(ROOT, opt_js)) else ''
    bundle = replace_tag(bundle, f'<script src="{opt_js}"></script>', inline_code)

assert '<meta charset="utf-8"' in bundle, "missing utf-8 charset meta"

# 1. Online / PWA edition (lazy-loads grammar/ch01..18.js on demand)
online_html = bundle.replace('<!-- OFFLINE_GRAMMAR_CHUNKS -->\n', '', 1)
out_online = os.path.join(ROOT, 'viewer.html')
with open(out_online, 'w', encoding='utf-8') as f:
    f.write(online_html)
size_on = os.path.getsize(out_online)
print(f"wrote {out_online} ({size_on:,} bytes, {size_on/1024:.1f} KiB) [online/PWA]")

# 2. Zero-Internet Standalone Offline edition (all 18 grammar chapters embedded + external fonts stripped)
ch_blocks = []
for ch in range(1, 19):
    rel = f'grammar/ch{ch:02d}.js'
    if os.path.exists(os.path.join(ROOT, rel)):
        code = strip_cjs_export(read(rel))
        ch_blocks.append(f'<script>\n/* === inlined from {rel} === */\n{code}\n</script>')

offline_html = EXT_FONTS_RE.sub(
    '<!-- Zero-Internet Standalone Edition: no external fonts or network requests -->\n',
    bundle,
)
offline_html = offline_html.replace(
    '<div id="gt-modal-root"></div>',
    '<div id="gt-modal-root"></div>\n<script>window.__OFFLINE_STANDALONE__ = true;</script>',
    1,
)
offline_html = offline_html.replace(
    '<!-- OFFLINE_GRAMMAR_CHUNKS -->',
    '\n'.join(ch_blocks),
    1,
)

out_offline = os.path.join(ROOT, 'Bhagavad_Gita_Grammar_Offline.html')
with open(out_offline, 'w', encoding='utf-8') as f:
    f.write(offline_html)
size_off = os.path.getsize(out_offline)
print(
    f"wrote {out_offline} ({size_off:,} bytes, {size_off/1024/1024:.2f} MiB) "
    f"[100% offline standalone, {len(ch_blocks)}/18 chapters embedded]"
)

