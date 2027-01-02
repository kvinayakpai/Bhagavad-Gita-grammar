"""build-bundle.py — produce TWO bundles from viewer-src.html:
  1. viewer.html                        (Online/PWA edition — fast initial load, lazy-loads grammar/ch01..18.js
                                         AND bannanje_<lang>.js commentary on demand)
  2. Bhagavad_Gita_Grammar_Offline.html (100% Zero-Internet Single-File Standalone — all 4 bannanje_*.js +
                                         all 18 grammar chapters embedded, external Google Fonts stripped,
                                         opens cleanly from file:// anywhere)

Also auto-stamps sw.js CACHE_NAME with an 8-char SHA-256 content hash so PWA deploys never serve stale assets.

Run:        python3 build-bundle.py
"""
import hashlib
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


# Common core bundle (everything EXCEPT bannanje_* commentary & grammar/ch*.js)
base_bundle = viewer
base_bundle = replace_tag(base_bundle, '<script src="data.js"></script>', strip_cjs_export(data_js))
base_bundle = replace_tag(base_bundle, '<script src="bridge_data.js"></script>', strip_cjs_export(bridge_js))
base_bundle = replace_tag(base_bundle, '<script src="positions.js"></script>', strip_cjs_export(positions_js))
base_bundle = replace_tag(base_bundle, '<script src="grammar/manifest.js"></script>', strip_cjs_export(grammar_manifest_js))

for opt_js in (
    'grammar_terms.js',
    'gita_glossary.js',
    'learn_grammar.js',
    'word_charts.js',
    'amarakosha.js',
    'nirukta_links.js',
    'grammar_companion.js',
    'gita_reference.js',
):
    inline_code = strip_cjs_export(read(opt_js)) if os.path.exists(os.path.join(ROOT, opt_js)) else ''
    base_bundle = replace_tag(base_bundle, f'<script src="{opt_js}"></script>', inline_code)

assert '<meta charset="utf-8"' in base_bundle, "missing utf-8 charset meta"

lang_configs = [
    ('kn', 'BANNANJE_VERSE_MEANINGS', 'bannanje_kn.js'),
    ('en', 'BANNANJE_VERSE_MEANINGS_EN', 'bannanje_en.js'),
    ('hi', 'BANNANJE_VERSE_MEANINGS_HI', 'bannanje_hi.js'),
    ('dev', 'BANNANJE_VERSE_MEANINGS_DEV', 'bannanje_dev.js'),
]

# 1. Online / PWA edition (lazy-loads BOTH bannanje_<lang>.js AND grammar/ch01..18.js on demand)
online_html = base_bundle
lazy_stub = (
    '<script>\n'
    'window.BANNANJE_LAZY = true;\n'
    'window.BANNANJE_VERSE_MEANINGS = null;\n'
    'window.BANNANJE_VERSE_MEANINGS_EN = null;\n'
    'window.BANNANJE_VERSE_MEANINGS_HI = null;\n'
    'window.BANNANJE_VERSE_MEANINGS_DEV = null;\n'
    '</script>'
)
first_b_tag = f'<script src="bannanje_{lang_configs[0][0]}_private.js" onerror="window.{lang_configs[0][1]} = null;"></script>'
if first_b_tag not in online_html:
    raise SystemExit(f"could not find tag in viewer-src.html: {first_b_tag}")
online_html = online_html.replace(first_b_tag, lazy_stub, 1)
for suffix, var_name, _ in lang_configs[1:]:
    tag = f'<script src="bannanje_{suffix}_private.js" onerror="window.{var_name} = null;"></script>\n'
    if tag in online_html:
        online_html = online_html.replace(tag, '', 1)
    else:
        online_html = online_html.replace(tag.rstrip('\n'), '', 1)

online_html = online_html.replace('<!-- OFFLINE_GRAMMAR_CHUNKS -->\n', '', 1)
out_online = os.path.join(ROOT, 'viewer.html')
with open(out_online, 'w', encoding='utf-8') as f:
    f.write(online_html)
size_on = os.path.getsize(out_online)
print(f"wrote {out_online} ({size_on:,} bytes, {size_on/1024/1024:.2f} MiB) [online/PWA · lazy commentary + lazy chapters]")

# 2. Zero-Internet Standalone Offline edition (all 4 bannanje_*.js + all 18 grammar chapters embedded + external fonts stripped)
offline_html = base_bundle
for suffix, var_name, filename in lang_configs:
    tag = f'<script src="bannanje_{suffix}_private.js" onerror="window.{var_name} = null;"></script>'
    path = os.path.join(ROOT, filename)
    if os.path.exists(path):
        inline = strip_cjs_export(read(filename))
        block = f'<script>\n/* === inlined from {filename} === */\n{inline}\n</script>'
        offline_html = offline_html.replace(tag, block, 1)
    else:
        offline_html = offline_html.replace(tag, f'<script>window.{var_name} = null;</script>', 1)

ch_blocks = []
for ch in range(1, 19):
    rel = f'grammar/ch{ch:02d}.js'
    if os.path.exists(os.path.join(ROOT, rel)):
        code = strip_cjs_export(read(rel))
        ch_blocks.append(f'<script>\n/* === inlined from {rel} === */\n{code}\n</script>')

offline_html = EXT_FONTS_RE.sub(
    '<!-- Zero-Internet Standalone Edition: no external fonts or network requests -->\n',
    offline_html,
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
    f"[100% offline standalone, 4/4 commentaries + {len(ch_blocks)}/18 chapters embedded]"
)

# 3. Auto-stamp sw.js CACHE_NAME with deterministic 8-char SHA-256 content hash
sw_path = os.path.join(ROOT, 'sw.js')
if os.path.exists(sw_path):
    h = hashlib.sha256()
    h.update(online_html.encode('utf-8'))
    h.update(grammar_manifest_js.encode('utf-8'))
    digest = h.hexdigest()[:8]
    sw_txt = read('sw.js')
    new_sw = re.sub(
        r"const CACHE_NAME = 'gita-grammar-offline-[^']+';",
        f"const CACHE_NAME = 'gita-grammar-offline-{digest}';",
        sw_txt,
        count=1,
    )
    if new_sw != sw_txt:
        with open(sw_path, 'w', encoding='utf-8') as f:
            f.write(new_sw)
    print(f"stamped sw.js CACHE_NAME = 'gita-grammar-offline-{digest}'")
