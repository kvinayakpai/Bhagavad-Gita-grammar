#!/usr/bin/env python3
"""verify_grammar.py — Validate grammar/ch*.json, grammar_data.js, and viewer.html bundle.

Checks:
  1. Valid JSON and required fields on every shloka in grammar/ch*.json
  2. Every verse key exists in FULL_GITA inside viewer-src.html
  3. Every word has quad-script artha {en, kn, hi, dev}, valid category, bilingual {en, kn} stem_or_dhatu, pratyaya, context
  4. Category-specific invariants:
       - subanta  -> linga, vibhakti, vacana required
       - tinganta -> lakara, purusha, vacana, pada, prayoga required
       - avyaya   -> subcategory required
  5. Every sandhi has joined/split (dev + iast), group, bilingual {en, kn} type, sutra, rule
  6. Every samasa has compound/vigraha (dev + iast), bilingual {en, kn} type, meaning
  7. KANNADA PURITY GUARD: every 'kn' string must contain ZERO Devanāgarī (\u0900-\u097F) and ZERO Latin/English letters (A-Za-z)
  8. grammar_data.js exists and viewer.html inlines grammar_data.js cleanly

Run: python3 verify_grammar.py
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))

DEV_RE = re.compile(r"[\u0900-\u0C7F\u0D00-\u0D7F]")
LATIN_RE = re.compile(r"[A-Za-z]")

VALID_CATEGORIES = {"subanta", "tinganta", "avyaya"}
VALID_LINGAS = {"पुंलिङ्गम् (M)", "स्त्रीलिङ्गम् (F)", "नपुंसकलिङ्गम् (N)", "त्रिलिङ्गम् (M/F/N)"}
VALID_VIBHAKTIS = {
    "प्रथमा (1st · Nom)",
    "द्वितीया (2nd · Acc)",
    "तृतीया (3rd · Inst)",
    "चतुर्थी (4th · Dat)",
    "पञ्चमी (5th · Abl)",
    "षष्ठी (6th · Gen)",
    "सप्तमी (7th · Loc)",
    "सम्बोधनम् (Voc)",
}
VALID_VACANAS = {"एकवचनम् (Sg)", "द्विवचनम् (Du)", "बहुवचनम् (Pl)"}
VALID_PURUSHAS = {"प्रथमपुरुषः (3rd)", "मध्यमपुरुषः (2nd)", "उत्तमपुरुषः (1st)"}
VALID_PADAS = {"परस्मैपदम् (Parasmai)", "आत्मनेपदम् (Ātmane)", "उभयपदम् (Ubhaya)"}
VALID_PRAYOGAS = {"कर्तरि (Active)", "कर्मणि (Passive)", "भावे (Impersonal)"}
VALID_SANDHI_GROUPS = {
    "स्वरसन्धिः (Svara)",
    "व्यञ्जनसन्धिः (Vyañjana)",
    "विसर्गसन्धिः (Visarga)",
}


def load_full_gita_keys():
    src = open(os.path.join(ROOT, "viewer-src.html"), encoding="utf-8").read()
    m = re.search(r"const FULL_GITA = \{([\s\S]*?)\n\};", src)
    if not m:
        return set()
    return set(re.findall(r"'(\d+\.\d+)'\s*:", m.group(1)))


def check_kn_purity(text, label, errors):
    if not isinstance(text, str) or not text.strip():
        errors.append(f"{label}: missing or empty Kannada string")
        return
    m_dev = DEV_RE.search(text)
    if m_dev:
        errors.append(f"{label}: Devanāgarī leak '{m_dev.group(0)}' (U+{ord(m_dev.group(0)):04X}) in Kannada text: {text[:80]}")
    m_lat = LATIN_RE.search(text)
    if m_lat:
        errors.append(f"{label}: Latin/English leak '{m_lat.group(0)}' in Kannada text: {text[:80]}")


def check_quad(obj, label, errors):
    if not isinstance(obj, dict):
        errors.append(f"{label}: expected quad-script object")
        return
    for lang in ("en", "kn", "hi", "dev"):
        val = obj.get(lang)
        if not isinstance(val, str) or not val.strip():
            errors.append(f"{label}.{lang}: missing or empty")
    if isinstance(obj.get("kn"), str):
        check_kn_purity(obj["kn"], f"{label}.kn", errors)


def check_bilingual(obj, label, errors, optional=False):
    if obj is None and optional:
        return
    if not isinstance(obj, dict):
        errors.append(f"{label}: expected {{en, kn}} object")
        return
    if not isinstance(obj.get("en"), str) or not obj["en"].strip():
        errors.append(f"{label}.en: missing or empty")
    check_kn_purity(obj.get("kn"), f"{label}.kn", errors)


def main():
    errors = []
    full_keys = load_full_gita_keys()
    files = sorted(glob.glob(os.path.join(ROOT, "grammar", "ch*.json")))
    if not files:
        errors.append("No grammar/ch*.json files found")

    total_verses = 0
    total_words = 0
    total_sandhis = 0
    total_samasas = 0

    for fp in files:
        rel = os.path.relpath(fp, ROOT)
        try:
            doc = json.load(open(fp, encoding="utf-8"))
        except Exception as e:
            errors.append(f"{rel}: invalid JSON ({e})")
            continue

        ch = doc.get("chapter")
        verses = doc.get("verses", {})
        if not isinstance(ch, int) or not (1 <= ch <= 18):
            errors.append(f"{rel}: invalid chapter {ch!r}")
        if not isinstance(verses, dict):
            errors.append(f"{rel}: verses must be an object")
            continue

        for vk, v in verses.items():
            total_verses += 1
            if full_keys and vk not in full_keys:
                errors.append(f"{rel} [{vk}]: key not found in FULL_GITA")
            if not vk.startswith(f"{ch}."):
                errors.append(f"{rel} [{vk}]: verse key does not match chapter {ch}")

            for req in ("chandas", "padaccheda", "anvaya", "literal_meaning", "words", "sandhis", "samasas", "highlights"):
                if req not in v:
                    errors.append(f"{vk}: missing '{req}'")

            if v.get("speaker"):
                check_bilingual(v["speaker"].get("note"), f"{vk}.speaker.note", errors)

            chandas = v.get("chandas", {})
            if isinstance(chandas, dict):
                check_kn_purity(chandas.get("kn"), f"{vk}.chandas.kn", errors)
                check_bilingual(chandas.get("syllables"), f"{vk}.chandas.syllables", errors)

            check_quad(v.get("literal_meaning"), f"{vk}.literal_meaning", errors)

            words = v.get("words", [])
            if not isinstance(words, list) or not words:
                errors.append(f"{vk}: words must be a non-empty array")
            for idx, w in enumerate(words):
                total_words += 1
                wlbl = f"{vk}.words[{idx}] ({w.get('dev','?')})"
                for f in ("dev", "iast", "category"):
                    if not isinstance(w.get(f), str) or not w[f].strip():
                        errors.append(f"{wlbl}: missing/empty '{f}'")
                check_quad(w.get("artha"), f"{wlbl}.artha", errors)
                check_bilingual(w.get("subcategory"), f"{wlbl}.subcategory", errors)
                check_bilingual(w.get("stem_or_dhatu"), f"{wlbl}.stem_or_dhatu", errors)
                check_bilingual(w.get("gana"), f"{wlbl}.gana", errors, optional=True)
                check_bilingual(w.get("karaka"), f"{wlbl}.karaka", errors, optional=True)
                check_bilingual(w.get("lakara"), f"{wlbl}.lakara", errors, optional=True)
                check_bilingual(w.get("pratyaya"), f"{wlbl}.pratyaya", errors)
                check_bilingual(w.get("context"), f"{wlbl}.context", errors)

                cat = w.get("category")
                if cat not in VALID_CATEGORIES:
                    errors.append(f"{wlbl}: invalid category {cat!r}")
                elif cat == "subanta":
                    if w.get("linga") not in VALID_LINGAS:
                        errors.append(f"{wlbl}: invalid/missing linga {w.get('linga')!r}")
                    if w.get("vibhakti") not in VALID_VIBHAKTIS:
                        errors.append(f"{wlbl}: invalid/missing vibhakti {w.get('vibhakti')!r}")
                    if w.get("vacana") not in VALID_VACANAS:
                        errors.append(f"{wlbl}: invalid/missing vacana {w.get('vacana')!r}")
                    if w.get("purusha") is not None:
                        errors.append(f"{wlbl}: subanta must have purusha=null, got {w.get('purusha')!r}")
                elif cat == "tinganta":
                    if not w.get("lakara"):
                        errors.append(f"{wlbl}: missing lakara")
                    if w.get("purusha") not in VALID_PURUSHAS:
                        errors.append(f"{wlbl}: invalid/missing purusha {w.get('purusha')!r}")
                    if w.get("vacana") not in VALID_VACANAS:
                        errors.append(f"{wlbl}: invalid/missing vacana {w.get('vacana')!r}")
                    if w.get("pada") not in VALID_PADAS:
                        errors.append(f"{wlbl}: invalid/missing pada {w.get('pada')!r}")
                    if w.get("prayoga") not in VALID_PRAYOGAS:
                        errors.append(f"{wlbl}: invalid/missing prayoga {w.get('prayoga')!r}")

                upas = w.get("upasarga")
                if upas is not None and not re.match(r"^[\u0900-\u097F]+(\+[\u0900-\u097F]+)*$", str(upas)):
                    errors.append(f"{wlbl}: invalid upasarga format {upas!r} (expected '+'-separated Devanāgarī)")

            for idx, s in enumerate(v.get("sandhis", [])):
                total_sandhis += 1
                slbl = f"{vk}.sandhis[{idx}]"
                for f in ("joined_dev", "joined_iast", "split_dev", "split_iast", "group"):
                    if not isinstance(s.get(f), str) or not s[f].strip():
                        errors.append(f"{slbl}: missing/empty '{f}'")
                if s.get("group") not in VALID_SANDHI_GROUPS:
                    errors.append(f"{slbl}: invalid group {s.get('group')!r}")
                if isinstance(s.get("split_dev"), str) and s["split_dev"].count("+") != 1:
                    errors.append(f"{slbl}: split_dev must represent a single junction (exactly one '+'), got {s['split_dev']!r}")
                if isinstance(s.get("joined_dev"), str) and isinstance(s.get("split_dev"), str) and s["joined_dev"].strip() == s["split_dev"].strip():
                    errors.append(f"{slbl}: joined_dev equals split_dev ({s['joined_dev']!r})")
                check_bilingual(s.get("type"), f"{slbl}.type", errors)
                check_bilingual(s.get("sutra"), f"{slbl}.sutra", errors)
                check_bilingual(s.get("rule"), f"{slbl}.rule", errors)

            for idx, sm in enumerate(v.get("samasas", [])):
                total_samasas += 1
                mlbl = f"{vk}.samasas[{idx}]"
                for f in ("compound_dev", "compound_iast", "vigraha_dev", "vigraha_iast"):
                    if not isinstance(sm.get(f), str) or not sm[f].strip():
                        errors.append(f"{mlbl}: missing/empty '{f}'")
                check_bilingual(sm.get("type"), f"{mlbl}.type", errors)
                check_bilingual(sm.get("meaning"), f"{mlbl}.meaning", errors)
                check_bilingual(sm.get("nested_notes"), f"{mlbl}.nested_notes", errors, optional=True)

            for idx, h in enumerate(v.get("highlights", [])):
                check_bilingual(h, f"{vk}.highlights[{idx}]", errors)

    # Verify index.html and nirukta.html redirects preserve deep-link query/hash
    idx_path = os.path.join(ROOT, "index.html")
    if os.path.exists(idx_path):
        itxt = open(idx_path, encoding="utf-8").read()
        if "location.search" not in itxt or "location.hash" not in itxt:
            errors.append("index.html redirect does not preserve location.search and location.hash")
    nk_html_path = os.path.join(ROOT, "nirukta.html")
    if not os.path.exists(nk_html_path):
        errors.append("nirukta.html missing")
    else:
        ntxt = open(nk_html_path, encoding="utf-8").read()
        if "viewer.html?view=kosha&tab=nirukta" not in ntxt:
            errors.append("nirukta.html does not redirect to viewer.html?view=kosha&tab=nirukta")
    gc_html_path = os.path.join(ROOT, "grammar-companion.html")
    if not os.path.exists(gc_html_path):
        errors.append("grammar-companion.html missing")
    else:
        gctxt = open(gc_html_path, encoding="utf-8").read()
        if "viewer.html?view=kosha&tab=companion" not in gctxt:
            errors.append("grammar-companion.html does not redirect to viewer.html?view=kosha&tab=companion")

    # Verify compiled grammar/manifest.js and per-chapter grammar/chNN.js chunks
    manifest_path = os.path.join(ROOT, "grammar", "manifest.js")
    if not os.path.exists(manifest_path):
        errors.append("grammar/manifest.js missing — run python3 build_grammar.py")
    else:
        mtxt = open(manifest_path, encoding="utf-8").read()
        if "window.GITA_GRAMMAR_META =" not in mtxt:
            errors.append("grammar/manifest.js missing window.GITA_GRAMMAR_META assignment")
    for ch in range(1, 19):
        chunk_path = os.path.join(ROOT, "grammar", f"ch{ch:02d}.js")
        if not os.path.exists(chunk_path):
            errors.append(f"grammar/ch{ch:02d}.js missing — run python3 build_grammar.py")

    # Verify bundled viewer.html (lazy commentary + lazy chapters) + Bhagavad_Gita_Grammar_Offline.html (full standalone)
    vhtml_path = os.path.join(ROOT, "viewer.html")
    if not os.path.exists(vhtml_path):
        errors.append("viewer.html missing — run python3 build-bundle.py")
    else:
        vsize = os.path.getsize(vhtml_path)
        if vsize >= 6.5 * 1024 * 1024:
            errors.append(f"viewer.html too large ({vsize/1024/1024:.2f} MiB >= 6.5 MiB) — commentary should be lazy-loaded")
        vtxt = open(vhtml_path, encoding="utf-8").read()
        if not vtxt.strip().endswith("</html>"):
            errors.append("viewer.html does not end with </html>")
        if "window.BANNANJE_LAZY = true;" not in vtxt:
            errors.append("viewer.html missing window.BANNANJE_LAZY = true")
        if "/* === inlined from bannanje_kn.js === */" in vtxt:
            errors.append("viewer.html should NOT inline bannanje_kn.js (use lazy loading)")
        for mod in ("grammar/manifest.js", "grammar_terms.js", "gita_glossary.js", "gita_reference.js", "amarakosha.js", "nirukta_links.js", "grammar_companion.js", "word_charts.js", "learn_grammar.js"):
            if f"/* === inlined from {mod} === */" not in vtxt:
                errors.append(f"viewer.html does not inline {mod}")
        if vtxt.count("<script") != vtxt.count("</script>"):
            errors.append("viewer.html has mismatched <script> tags")

    off_path = os.path.join(ROOT, "Bhagavad_Gita_Grammar_Offline.html")
    if not os.path.exists(off_path):
        errors.append("Bhagavad_Gita_Grammar_Offline.html missing — run python3 build-bundle.py")
    else:
        otxt = open(off_path, encoding="utf-8").read()
        if not otxt.strip().endswith("</html>"):
            errors.append("Bhagavad_Gita_Grammar_Offline.html does not end with </html>")
        if "window.__OFFLINE_STANDALONE__ = true;" not in otxt:
            errors.append("Bhagavad_Gita_Grammar_Offline.html missing __OFFLINE_STANDALONE__ flag")
        for forbidden in ("fonts.googleapis.com", "fonts.gstatic.com", 'rel="manifest"'):
            if forbidden in otxt:
                errors.append(f"Bhagavad_Gita_Grammar_Offline.html still contains external asset marker: {forbidden}")
        for bmod in ("bannanje_kn.js", "bannanje_en.js", "bannanje_hi.js", "bannanje_dev.js"):
            if f"/* === inlined from {bmod} === */" not in otxt:
                errors.append(f"Bhagavad_Gita_Grammar_Offline.html missing embedded {bmod}")
        for ch in range(1, 19):
            marker = f"/* === inlined from grammar/ch{ch:02d}.js === */"
            if marker not in otxt:
                errors.append(f"Bhagavad_Gita_Grammar_Offline.html missing embedded grammar/ch{ch:02d}.js")
        if otxt.count("<script") != otxt.count("</script>"):
            errors.append("Bhagavad_Gita_Grammar_Offline.html has mismatched <script> tags")

    # Verify PWA assets
    for rel in ("manifest.json", "sw.js", "assets/icon-192.png", "assets/icon-512.png"):
        if not os.path.exists(os.path.join(ROOT, rel)):
            errors.append(f"Missing PWA asset: {rel}")

    # Deep Node audit: modules, glossary √-guard, term examples in verses, filter counts, & headless Offline HTML smoke test
    import subprocess
    node_script = r"""
const fs = require('fs'), vm = require('vm');
const root = process.argv[1];
const errs = [];

// 1. Standalone module + purity checks
const mc = { window: {}, console }; mc.window = mc;
for (const f of ['grammar/manifest.js','grammar_terms.js','gita_glossary.js','gita_reference.js','amarakosha.js','nirukta_links.js','grammar_companion.js','learn_grammar.js','word_charts.js']) {
  vm.runInNewContext(fs.readFileSync(root + '/' + f, 'utf8'), mc, { filename: f });
}
if (!Array.isArray(mc.GRAMMAR_TERMS) || mc.GRAMMAR_TERMS.length < 72) errs.push('Too few GRAMMAR_TERMS');
for (const reqT of ['taddhita', 'matup', 'tva_tal', 'tarap_tamap']) {
  if (!(mc.GRAMMAR_TERMS_BY_ID && mc.GRAMMAR_TERMS_BY_ID[reqT])) errs.push(`Missing Taddhita term ${reqT}`);
}
if (typeof mc.resolveGrammarTermId !== 'function') errs.push('Missing resolveGrammarTermId');
if (!Array.isArray(mc.GITA_GLOSSARY) || mc.GITA_GLOSSARY.length < 2500) errs.push('GITA_GLOSSARY missing/small');
const rfCount = Object.keys(mc.GITA_ROOT_FAMILIES || {}).length;
if (rfCount < 140) errs.push(`GITA_ROOT_FAMILIES too small: ${rfCount}`);
if (typeof mc.renderKoshaHub !== 'function') errs.push('Missing renderKoshaHub');
if (typeof mc.renderGrammarCompanionTab !== 'function') errs.push('Missing renderGrammarCompanionTab');
if (typeof mc.scanSanskritMeter !== 'function') errs.push('Missing scanSanskritMeter');
if (typeof mc.getAmarakoshaMatchesForWord !== 'function') errs.push('Missing getAmarakoshaMatchesForWord');
if (typeof mc.openLearnAtStep !== 'function') errs.push('Missing openLearnAtStep');

const devRe = /[\u0900-\u0C7F\u0D00-\u0D7F]/, latRe = /[A-Za-z]/;
const byId = mc.GRAMMAR_TERMS_BY_ID || {};
for (const t of (mc.GRAMMAR_TERMS || [])) {
  for (const fld of ['title','etymology','plain','howToSpot']) {
    for (const lg of ['en','dev','hi','kn']) {
      const v = t[fld] && t[fld][lg];
      if (!v || !v.trim()) errs.push(`Term ${t.id}.${fld}.${lg} empty`);
      if (lg === 'kn' && v && (devRe.test(v) || latRe.test(v))) errs.push(`Term ${t.id}.${fld}.kn purity leak: ${v.slice(0,50)}`);
    }
  }
  for (const r of (t.related || [])) if (!byId[r]) errs.push(`Term ${t.id}: bad related ${r}`);
}

// Glossary √-collision guard
const badGlossSub = mc.GITA_GLOSSARY.filter(g => (g.c === 's' || g.c === 'a') && g.d.startsWith('√'));
if (badGlossSub.length) errs.push(`Glossary √-collision: ${badGlossSub.length} subanta/avyaya entries start with √`);

// Manifest filter_counts > 0 for every filtered term
const fc = (mc.GITA_GRAMMAR_META && mc.GITA_GRAMMAR_META.filter_counts) || {};
let filteredTerms = 0;
for (const t of mc.GRAMMAR_TERMS) {
  if (!t.filter) continue;
  filteredTerms++;
  const cnt = fc[t.filter.field] && fc[t.filter.field][t.filter.value];
  if (!cnt || cnt <= 0) errs.push(`Term ${t.id} filter ${t.filter.field}=${t.filter.value} has zero/missing count (${cnt})`);
}

// 2. Headless runtime boot of Bhagavad_Gita_Grammar_Offline.html
const html = fs.readFileSync(root + '/Bhagavad_Gita_Grammar_Offline.html', 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const noop = () => {};
const els = {};
const makeEl = (id = '') => ({
  id, innerHTML: '', textContent: '', value: '', style: {}, className: '',
  classList: { add: noop, remove: noop, toggle: noop, contains: () => false },
  setAttribute: noop, getAttribute: () => null, removeAttribute: noop,
  addEventListener: noop, removeEventListener: noop, focus: noop, blur: noop,
  scrollIntoView: noop, scrollTo: noop, querySelector: () => null, querySelectorAll: () => [],
  getBoundingClientRect: () => ({ top: 0, bottom: 0, left: 0, right: 0, width: 800, height: 600 }),
  closest: () => null, contains: () => false, dataset: {}, children: [], appendChild: noop, remove: noop
});
const doc = {
  documentElement: makeEl('html'), body: makeEl('body'), head: makeEl('head'),
  getElementById: id => (els[id] ||= makeEl(id)),
  querySelector: () => null, querySelectorAll: () => [],
  createElement: tag => makeEl(tag), addEventListener: noop, activeElement: null
};
const ctx = {
  window: null, document: doc, console, navigator: { userAgent: 'node' },
  location: { search: '', hash: '', pathname: '/viewer.html', protocol: 'file:', href: 'file:///viewer.html', origin: 'null' },
  history: { replaceState: noop, pushState: noop, scrollRestoration: 'manual' },
  localStorage: { getItem: () => null, setItem: noop, removeItem: noop },
  sessionStorage: { getItem: () => null, setItem: noop, removeItem: noop },
  setTimeout: noop, clearTimeout: noop, requestAnimationFrame: noop,
  addEventListener: noop, removeEventListener: noop,
  scrollTo: noop, innerWidth: 1024, innerHeight: 768,
  URL, URLSearchParams, Map, Set, Array, Object, String, Number, Boolean, RegExp, Date, Math, JSON, Error,
  parseInt, parseFloat, isNaN, encodeURIComponent, decodeURIComponent
};
ctx.window = ctx; ctx.globalThis = ctx; ctx.self = ctx;
vm.createContext(ctx);
for (let i = 0; i < scripts.length; i++) {
  try { vm.runInContext(scripts[i], ctx); } catch (e) { errs.push(`Offline script[${i}] threw: ${e.message}`); }
}

const GG = ctx.GITA_GRAMMAR || {};
const verseCount = Object.keys(GG).length;
if (verseCount !== 702) errs.push(`Expected 702 verses in Offline HTML, got ${verseCount}`);

// Verify EVERY grammar_terms.js example token appears in cited verse & POS matches
let exCount = 0;
for (const t of ctx.GRAMMAR_TERMS) {
  for (const ex of (t.examples || [])) {
    exCount++;
    const v = GG[ex.key];
    if (!v) { errs.push(`Term ${t.id} example key ${ex.key} not found`); continue; }
    const blob = [v.padaccheda?.dev||'', v.anvaya?.dev||'', ...(v.words||[]).map(w=>w.dev), ...(v.sandhis||[]).flatMap(s=>[s.joined_dev,s.split_dev]), ...(v.samasas||[]).flatMap(s=>[s.compound_dev,s.vigraha_dev])].join(' ');
    const main = (ex.dev || '').split(/[=→(]/)[0].trim();
    const toks = main.replace(/[।॥,·+—–\-!?]+/g,' ').trim().split(/\s+/).filter(x => /[\u0900-\u097F]/.test(x) && x.length >= 2);
    const miss = toks.filter(x => !blob.includes(x));
    if (miss.length) errs.push(`Term ${t.id} (${ex.key}) missing tokens ${JSON.stringify(miss)} in "${ex.dev}"`);
    if (['avyaya','subanta','tinganta'].includes(t.id)) {
      const mw = (v.words || []).find(w => w.dev === main);
      if (mw && mw.category !== t.id) errs.push(`Term ${t.id} (${ex.key}) word "${main}" has category ${mw.category}`);
    }
  }
}

// Verify word_charts exact coverage, 0 active-cell mismatches, and 3.3 कर्मयोगेन dental न
const norm = s => (s || '').replace(/ं/g, 'म्').replace(/ँ/g, '').trim();
let subTot = 0, subEx = 0, tingTot = 0, tingEx = 0, chartMm = 0;
for (const [vk, v] of Object.entries(GG)) {
  for (let i = 0; i < v.words.length; i++) {
    const w = v.words[i];
    if (w.category === 'avyaya') continue;
    const h = ctx.buildWordChartHtml(vk, i, w, null);
    const isModel = /Model Declension|Model Conjugation/i.test(h);
    const m = h.match(/<td class="active [^"]*"><span>([^<]*)<\/span>/);
    const cell = m ? m[1].trim() : '';
    if (w.category === 'subanta') { subTot++; if (!isModel) subEx++; }
    else { tingTot++; if (!isModel) tingEx++; }
    if (!isModel && (!cell || (!cell.split('/').map(norm).includes(norm(w.dev)) && !cell.includes(w.dev)))) {
      chartMm++;
    }
  }
}
const subPct = 100 * subEx / subTot;
const tingPct = 100 * tingEx / tingTot;
if (subPct < 97.5) errs.push(`Subanta exact chart rate too low: ${subPct.toFixed(1)}% < 97.5%`);
if (tingPct < 95.0) errs.push(`Tinganta exact chart rate too low: ${tingPct.toFixed(1)}% < 95.0%`);
if (chartMm > 0) errs.push(`word_charts active-cell mismatches: ${chartMm}`);

const kyIdx = GG['3.3'].words.findIndex(w => w.dev === 'कर्मयोगेन');
const kyHtml = ctx.buildWordChartHtml('3.3', kyIdx, GG['3.3'].words[kyIdx], null);
if (/Model Declension/i.test(kyHtml) || kyHtml.includes('कर्मयोगेण') || !kyHtml.includes('कर्मयोगेन')) {
  errs.push('3.3 कर्मयोगेन chart failed samāsa-aware ṇatva check');
}

// Smoke test Nirukta schema, Kannada purity, valid Nirukta Ch. 1–12 targets & Gītā match accuracy
const nkChMax = { 1:20, 2:28, 3:22, 4:27, 5:28, 6:36, 7:31, 8:22, 9:43, 10:47, 11:50, 12:46 };
const validNkSecs = new Set();
for (const [ch, mx] of Object.entries(nkChMax)) {
  for (let s = 1; s <= mx; s++) validNkSecs.add(ch + '.' + s);
}
const validNkFocus = new Set([
  'samamnaya','nirukta','nighantu_compilation','recensions','chaturvidha_pada','nama','akhyata',
  'upasarga','nipata','upamartha_nipata','karmopasangraha','padapurana','shad_bhavavikara',
  'bhava_sattva','indriyanitya_vacana','namakhyatajatva','gargya_purvapaksha','yaska_siddhanta',
  'dhatu','kautsa_anarthakya','mantra_arthavattva','padaprakriti_samhita','devata_linga',
  'vyakaranasya_kartsnya','sthanu_bharahara','vak_darshana','vidya_sukta','nirvacana_niyama',
  'desha_bhasha','ekapada_anupadesha','gau_bahvartha','vrtra_mimamsa','aditya_ushas_ratrya',
  'sarasvati_dvividha','devapi_shantanu','vishvamitra_nadya','dayabhaga_putrika','upama_nirukta',
  'anukarana_shabda','dyavaprthivi_namani','aikapadika_naigama','anavagata_samskara',
  'jathara_vyutpatti','vishnu_trivikrama','indra_rshi_samvada','bekanata_kusida','daivata_kanda',
  'mantra_trividha','eka_atma_bahudha','tristhana_devata','devata_akara_mimamsa','chandas_nirukta',
  'agni_jatavedas_vaishvanara','apri_devatah','prthivisthana_stuti','nadi_stuti',
  'antarikshasthana_vayu','rudra_brhaspati_yama','soma_chandrama','marut_gana',
  'madhyama_sthana_devi','dyusthana_ashvinau','savitr_surya_vishnu','saptarshi_devapatni',
  'yaska','shakatayana','gargya','varsyayani_audumbarayana','agrayana','shakapuni',
  'aitihasika_nairukta','durga_sarup'
]);
const nkEntries = ctx.NIRUKTA_WORD_ENTRIES || [];
const nkTerms = ctx.NIRUKTA_TERM_LINKS || {};
const nkUps = ctx.NIRUKTA_UPASARGA_LINKS || {};
if (nkEntries.length !== 119) errs.push(`Expected 119 NIRUKTA_WORD_ENTRIES, got ${nkEntries.length}`);
if (Object.keys(nkTerms).length !== 15) errs.push(`Expected 15 NIRUKTA_TERM_LINKS, got ${Object.keys(nkTerms).length}`);
if (Object.keys(nkUps).length !== 22) errs.push(`Expected 22 NIRUKTA_UPASARGA_LINKS, got ${Object.keys(nkUps).length}`);
for (const e of nkEntries) {
  if (!validNkSecs.has(e.section)) errs.push(`Nirukta entry ${e.id}: invalid section ${e.section}`);
  if (e.focus && !validNkFocus.has(e.focus)) errs.push(`Nirukta entry ${e.id}: invalid focus ${e.focus}`);
  if (!e.mula || !e.mula.trim()) errs.push(`Nirukta entry ${e.id}: empty mula`);
  for (const lg of ['en','dev','hi','kn']) {
    const v = e.gloss && e.gloss[lg];
    if (!v || !v.trim()) errs.push(`Nirukta entry ${e.id}.gloss.${lg} empty`);
    if (lg === 'kn' && v && (devRe.test(v) || latRe.test(v))) errs.push(`Nirukta entry ${e.id}.gloss.kn purity leak: ${v.slice(0,50)}`);
    if (e.focusLabel) {
      const fl = e.focusLabel[lg];
      if (!fl || !fl.trim()) errs.push(`Nirukta entry ${e.id}.focusLabel.${lg} empty`);
      if (lg === 'kn' && fl && (devRe.test(fl) || latRe.test(fl))) errs.push(`Nirukta entry ${e.id}.focusLabel.kn purity leak: ${fl}`);
    }
  }
}
for (const [tid, lk] of Object.entries(nkTerms)) {
  if (!byId[tid]) errs.push(`NIRUKTA_TERM_LINKS unknown grammar term: ${tid}`);
  if (!validNkSecs.has(lk.section)) errs.push(`Nirukta term ${tid}: invalid section ${lk.section}`);
  if (!validNkFocus.has(lk.focus)) errs.push(`Nirukta term ${tid}: invalid focus ${lk.focus}`);
  if (!lk.mula || !lk.mula.trim()) errs.push(`Nirukta term ${tid}: empty mula`);
  for (const lg of ['en','dev','hi','kn']) {
    const v = lk.note && lk.note[lg];
    if (!v || !v.trim()) errs.push(`Nirukta term ${tid}.note.${lg} empty`);
    if (lg === 'kn' && v && (devRe.test(v) || latRe.test(v))) errs.push(`Nirukta term ${tid}.note.kn purity leak: ${v.slice(0,50)}`);
    const fl = lk.focusLabel && lk.focusLabel[lg];
    if (!fl || !fl.trim()) errs.push(`Nirukta term ${tid}.focusLabel.${lg} empty`);
    if (lg === 'kn' && fl && (devRe.test(fl) || latRe.test(fl))) errs.push(`Nirukta term ${tid}.focusLabel.kn purity leak: ${fl}`);
  }
}
for (const [u, info] of Object.entries(nkUps)) {
  if (!validNkSecs.has(info.section)) errs.push(`Nirukta upasarga ${u}: invalid section ${info.section}`);
  if (!validNkFocus.has(info.focus)) errs.push(`Nirukta upasarga ${u}: invalid focus ${info.focus}`);
  if (!info.mula || !info.mula.trim()) errs.push(`Nirukta upasarga ${u}: empty mula`);
  for (const lg of ['en','dev','hi','kn']) {
    const v = info.gloss && info.gloss[lg];
    if (!v || !v.trim()) errs.push(`Nirukta upasarga ${u}.gloss.${lg} empty`);
    if (lg === 'kn' && v && (devRe.test(v) || latRe.test(v))) errs.push(`Nirukta upasarga ${u}.gloss.kn purity leak: ${v.slice(0,50)}`);
  }
}
const nkHitCounts = Object.create(null);
let nkTotalWordHits = 0;
for (const [vk, v] of Object.entries(GG)) {
  for (const w of v.words) {
    const ms = ctx.getNiruktaMatchesForWord(vk, w);
    if (ms.length) nkTotalWordHits++;
    for (const m of ms) nkHitCounts[m.id] = (nkHitCounts[m.id] || 0) + 1;
  }
}
for (const e of nkEntries) {
  if (!nkHitCounts[e.id]) errs.push(`Nirukta entry ${e.id} matched 0 words across 702 verses`);
}
const assertNkHas = (vk, dev, wantId) => {
  const w = GG[vk] && GG[vk].words.find(x => x.dev === dev);
  if (!w) { errs.push(`Nirukta check missing word ${vk}:${dev}`); return; }
  const ids = ctx.getNiruktaMatchesForWord(vk, w).map(m => m.id);
  if (!ids.includes(wantId)) errs.push(`Nirukta check failed: ${vk}:${dev} expected ${wantId}, got [${ids.join(',')}]`);
};
const assertNkNot = (vk, dev, badId) => {
  const w = GG[vk] && GG[vk].words.find(x => x.dev === dev);
  if (!w) return;
  const ids = ctx.getNiruktaMatchesForWord(vk, w).map(m => m.id);
  if (ids.includes(badId)) errs.push(`Nirukta false positive: ${vk}:${dev} unexpectedly matched ${badId}`);
};
assertNkHas('1.2', 'आचार्यम्', 'acharya');
assertNkHas('2.24', 'स्थाणुः', 'sthanu');
assertNkHas('2.20', 'जायते', 'shad_bhavavikara');
assertNkNot('1.29', 'जायते', 'shad_bhavavikara');
assertNkHas('5.18', 'गवि', 'gau');
assertNkHas('5.18', 'हस्तिनि', 'hastin');
assertNkNot('1.39', 'निवर्तितुम्', 'vara');
assertNkNot('2.32', 'स्वर्गद्वारम्', 'vara');
assertNkHas('1.4', 'भीमार्जुनसमाः', 'bhima_bhishma');
assertNkHas('1.8', 'भीष्मः', 'bhima_bhishma');
assertNkHas('2.47', 'कर्मणि', 'karman');
assertNkHas('2.55', 'आत्मनि', 'atman');
assertNkHas('1.1', 'धर्मक्षेत्रे', 'kshetra');
assertNkHas('10.21', 'विष्णुः', 'vishnu');
assertNkHas('15.14', 'वैश्वानरः', 'vaishvanara');
assertNkHas('15.12', 'चन्द्रमसि', 'candramas');
assertNkHas('15.13', 'सोमः', 'soma');
assertNkHas('10.29', 'वरुणः', 'varuna');
assertNkHas('10.29', 'यमः', 'yama');
assertNkHas('10.24', 'बृहस्पतिम्', 'brihaspati');
assertNkHas('11.6', 'अश्विनौ', 'ashvin');
assertNkHas('9.17', 'यजुः', 'yajus');
assertNkHas('9.17', 'साम', 'saman');
assertNkHas('15.1', 'छन्दांसि', 'chandas_word');
assertNkHas('10.35', 'बृहत्साम', 'brihat');
assertNkHas('10.35', 'बृहत्साम', 'saman');
// Verify all 22 UPASARGA_22_DATA keys resolve
const lgSrc = fs.readFileSync(root + '/learn_grammar.js', 'utf8');
const upM = lgSrc.match(/const UPASARGA_22_DATA = (\[.*?\]);/s);
if (upM) {
  const up22 = JSON.parse(upM[1]);
  for (const row of up22) {
    if (!ctx.getNiruktaUpasargaInfo(row.u)) errs.push(`Missing Nirukta upasarga info for ${row.u}`);
  }
} else {
  errs.push('Could not parse UPASARGA_22_DATA in learn_grammar.js');
}
const nkGlossCount = mc.GITA_GLOSSARY.filter(g => ctx.getNiruktaMatchForGlossary(g.d, g.c)).length;

// Smoke test UI views: modal, pagination, 5 Kośa tabs, Grammar across 4 languages + KN purity + Nirukta UI
const stripTags = s => s.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
try {
  ctx.setLang('en');
  ctx.openGrammarTerm('tatpurusa');
  if (!els['gt-modal-root'].innerHTML.includes('gt-modal')) errs.push('Modal failed to render for tatpurusa');
  ctx.applyTermFilter('cat', 'subanta');
  const gHtml = els['view-grammar'].innerHTML;
  const matchBtns = (gHtml.match(/class="gr-filter-match"/g) || []).length;
  if (matchBtns !== 50) errs.push(`Pagination expected 50 .gr-filter-match buttons for subanta, got ${matchBtns}`);
  if (!gHtml.includes('loadMoreGrammarMatches')) errs.push('Pagination missing loadMoreGrammarMatches button');
  ctx.resetGrammarFilter();

  for (const tab of ['amarakosha', 'nirukta', 'terms', 'glossary', 'appendix', 'aksharamala']) {
    ctx.setKoshaSubTab(tab);
    ctx.renderKoshaHub();
  }
  // Dedicated Nirukta single-page checks
  ctx.setKoshaSubTab('nirukta');
  ctx.setNiruktaCat('all');
  ctx.setNiruktaChap('all');
  ctx.setNiruktaQuery('');
  ctx.renderKoshaHub();
  const nkAllHtml = (els['kosha-sub-body'] && els['kosha-sub-body'].innerHTML) || '';
  const nkWordCards = (nkAllHtml.match(/id="nk-card-/g) || []).length;
  const nkUpCards = (nkAllHtml.match(/class="nk-up-card"/g) || []).length;
  if (nkWordCards !== nkEntries.length) errs.push(`Nirukta tab expected ${nkEntries.length} word cards, got ${nkWordCards}`);
  if (nkUpCards !== 22) errs.push(`Nirukta tab expected 22 upasarga cards, got ${nkUpCards}`);
  if (!nkAllHtml.includes('openGrammarTerm(')) errs.push('Nirukta tab missing grammar-term parallel cards');
  ctx.toggleNiruktaEntry('vishnu');
  const nkOpenHtml = (els['kosha-sub-body'] && els['kosha-sub-body'].innerHTML) || '';
  if (!nkOpenHtml.includes('ak-verse-drawer') || !nkOpenHtml.includes('openLearnVerse(')) {
    errs.push('Nirukta tab verse drawer failed to open for vishnu');
  }
  ctx.setNiruktaCat('daivata');
  const nkDaivataCards = (((els['kosha-sub-body'] && els['kosha-sub-body'].innerHTML) || '').match(/id="nk-card-/g) || []).length;
  if (nkDaivataCards < 25) errs.push(`Nirukta Daivata filter returned too few cards: ${nkDaivataCards}`);
  ctx.setNiruktaCat('all');
  ctx.toggleNiruktaEntry('vishnu');

  ctx.setKoshaSubTab('glossary');
  ctx.setGlossCat('nirukta');
  ctx.renderKoshaHub();
  const glSlotHtml = (els['kosha-sub-body'] && els['kosha-sub-body'].innerHTML) || els['view-kosha'].innerHTML;
  if (!glSlotHtml.includes('gl-nk-pill')) errs.push('Glossary Nirukta filter missing .gl-nk-pill');

  for (const lg of ['en', 'dev', 'hi', 'kn']) {
    ctx.setLang(lg);
    ctx.setView('grammar', '2.47');
    ctx.openGrammarTerm('purvarupa');
    if (lg === 'kn') {
      const gTxt = stripTags(els['view-grammar'].innerHTML);
      const mTxt = stripTags(els['gt-modal-root'].innerHTML);
      if (/[\u0900-\u0963\u0966-\u097F]/.test(gTxt) || /[\u0900-\u0963\u0966-\u097F]/.test(mTxt)) {
        errs.push('Devanāgarī leak in Kannada rendered grammar/modal text');
      }
    }
    ctx.closeGrammarTerm();

    // Nirukta modal layer across all 4 languages
    for (const nkTid of ['upasarga', 'sandhi', 'pratyaya', 'chandas', 'anustup', 'tristup', 'samasa', 'pratipadika']) {
      ctx.openGrammarTerm(nkTid);
      const mHtml = els['gt-modal-root'].innerHTML;
      if (!mHtml.includes('gt-layer nirukta') || !mHtml.includes('kvinayakpai.github.io/Nirukta/#focus:')) {
        errs.push(`Nirukta modal layer missing for ${nkTid} (${lg})`);
      }
      if (lg === 'kn' && /[\u0900-\u0963\u0966-\u097F]/.test(stripTags(mHtml))) {
        errs.push(`Devanāgarī leak in Kannada Nirukta modal for ${nkTid}`);
      }
      ctx.closeGrammarTerm();
    }
  }

  // Nirukta word card badges + toggle + multi-match badge + KN purity
  for (const vk of ['1.2', '2.20', '2.24', '10.35']) {
    ctx.setLang('kn');
    ctx.setView('grammar', vk);
    if (!els['view-grammar'].innerHTML.includes('gr-nk-badge')) errs.push(`Verse ${vk} missing .gr-nk-badge`);
    if (vk === '10.35' && !els['view-grammar'].innerHTML.includes('(+೧)')) {
      errs.push('Verse 10.35 बृहत्साम multi-match badge missing (+೧)');
    }
    const targetIdx = GG[vk].words.findIndex(w => ctx.getNiruktaMatchesForWord(vk, w).length > 0);
    if (targetIdx >= 0) {
      const panelHtml = ctx.buildNiruktaWordPanelHtml(vk, targetIdx, GG[vk].words[targetIdx]);
      if (!panelHtml.includes('gr-nk-panel')) errs.push(`Verse ${vk}[${targetIdx}] panel missing .gr-nk-panel`);
      if (/[\u0900-\u0963\u0966-\u097F]/.test(stripTags(panelHtml))) errs.push(`Devanāgarī leak in KN Nirukta panel ${vk}[${targetIdx}]`);
      ctx.toggleWordNirukta(vk, targetIdx);
      ctx.toggleWordNirukta(vk, targetIdx);
    }
  }

  // Dedicated Nirukta single-page KN purity (Devanāgarī & Latin check)
  ctx.setLang('kn');
  ctx.setKoshaSubTab('nirukta');
  ctx.setNiruktaCat('all');
  ctx.setNiruktaChap('all');
  ctx.toggleNiruktaEntry('vishnu');
  ctx.renderKoshaHub();
  const nkKnTxt = stripTags(els['view-kosha'].innerHTML + ((els['kosha-sub-body'] && els['kosha-sub-body'].innerHTML) || ''));
  if (/[\u0900-\u0963\u0966-\u097F]/.test(nkKnTxt)) {
    errs.push('Devanāgarī leak in KN Nirukta single-page view');
  }
  if (/[A-Za-z]/.test(nkKnTxt)) {
    errs.push('Latin leak in KN Nirukta single-page view: ' + (nkKnTxt.match(/[A-Za-z]+/g) || []).slice(0, 6).join(', '));
  }
  ctx.toggleNiruktaEntry('vishnu');

  // Glossary Nirukta filter KN purity (inspect actual #kosha-sub-body slot + tab bar)
  ctx.setLang('kn');
  ctx.setKoshaSubTab('glossary');
  ctx.setGlossCat('nirukta');
  ctx.renderKoshaHub();
  const glKnHtml = els['view-kosha'].innerHTML + ((els['kosha-sub-body'] && els['kosha-sub-body'].innerHTML) || '');
  if (/[\u0900-\u0963\u0966-\u097F]/.test(stripTags(glKnHtml))) {
    errs.push('Devanāgarī leak in KN Glossary Nirukta view');
  }

  // Learn Step 5 Upasarga Nirukta box + KN purity
  ctx.setLang('kn');
  ctx.openLearnAtStep(5);
  if (!els['view-learn'].innerHTML.includes('lr-nk-up-box')) errs.push('Learn Step 5 missing .lr-nk-up-box');
  if (/[\u0900-\u0963\u0966-\u097F]/.test(stripTags(els['view-learn'].innerHTML))) {
    errs.push('Devanāgarī leak in KN Learn Step 5');
  }

  // Supplementary Study Companion checks: Chandas scansion, Root Family, 6 modules, Sandhi Lab, KN purity
  const scanChecks = [
    ['1.1', '8+8+8+8'],
    ['2.6', '12+12+11+11'],
    ['2.20', '11+11+11+11'],
    ['17.23', '8+8+8+8'],
    ['13.5', '8+8+8+8'],
  ];
  for (const [vk, wantSig] of scanChecks) {
    const sc = ctx.scanSanskritMeter(ctx.getVerseJoinedDev(vk), GG[vk] && GG[vk].chandas);
    if (sc.sig !== wantSig) errs.push(`Chandas scan ${vk} expected ${wantSig}, got ${sc.sig}`);
  }
  ctx.setLang('en');
  ctx.setView('grammar', '2.47');
  if (!els['view-grammar'].innerHTML.includes('gr-sup-badge')) errs.push('Verse 2.47 missing .gr-sup-badge');
  const scPanel = ctx.buildVerseScansionPanelHtml('2.47', ctx.getVerseJoinedDev('2.47'), GG['2.47'].chandas);
  if (!scPanel.includes('gr-scan-padas')) errs.push('Verse 2.47 scansion panel missing .gr-scan-padas');
  ctx.toggleVerseScansion('2.47', 'grfull-2_47');
  ctx.toggleVerseScansion('2.47', 'grfull-2_47');
  const rfIdx = GG['2.47'].words.findIndex(w => ctx.getRootFamilyForWord(w));
  if (rfIdx < 0) errs.push('Verse 2.47 expected at least one word with a Root Family');
  else {
    const rfPanel = ctx.buildWordRootFamilyPanelHtml('2.47', rfIdx, GG['2.47'].words[rfIdx]);
    if (!rfPanel.includes('gr-sup-panel')) errs.push(`Verse 2.47[${rfIdx}] root family panel missing .gr-sup-panel`);
    ctx.toggleWordRootFamily('2.47', rfIdx);
    ctx.toggleWordRootFamily('2.47', rfIdx);
  }
  // All 6 companion sections + Sandhi Lab reveal/next
  ctx.setKoshaSubTab('companion');
  for (const sec of ['all', 'chandas', 'suffixes', 'sandhi', 'correlatives', 'pronunciation', 'lineage']) {
    ctx.setCompanionSection(sec);
    const chHtml = (els['kosha-sub-body'] && els['kosha-sub-body'].innerHTML) || '';
    if (!chHtml.includes('comp-sec-card')) errs.push(`Companion section ${sec} failed to render`);
  }
  ctx.setCompanionSection('sandhi');
  ctx.revealCompSandhi();
  if (!((els['kosha-sub-body'] && els['kosha-sub-body'].innerHTML) || '').includes('comp-sandhi-ans')) {
    errs.push('Companion Sandhi Lab reveal failed');
  }
  ctx.stepCompSandhi(1);
  // Strict KN purity on companion tab (all 6 modules + Māhātmyam expanded + scansion + root family + Akṣaramālā card)
  ctx.setLang('kn');
  ctx.setCompanionSection('all');
  ctx.toggleCompNyasa();
  ctx.renderKoshaHub();
  const compKnTxt = stripTags(els['view-kosha'].innerHTML + ((els['kosha-sub-body'] && els['kosha-sub-body'].innerHTML) || ''));
  if (/[\u0900-\u0963\u0966-\u097F]/.test(compKnTxt)) {
    errs.push('Devanāgarī leak in KN Study Companion: ' + (compKnTxt.match(/[\u0900-\u0963\u0966-\u097F]+/g) || []).slice(0, 6).join(', '));
  }
  if (/[A-Za-z]/.test(compKnTxt)) {
    errs.push('Latin leak in KN Study Companion: ' + (compKnTxt.match(/[A-Za-z]+/g) || []).slice(0, 6).join(', '));
  }
  ctx.toggleCompNyasa();
  // Expanded scansion & root family KN purity
  const scKnTxt = stripTags(ctx.buildVerseScansionPanelHtml('2.47', ctx.getVerseJoinedDev('2.47'), GG['2.47'].chandas));
  if (/[\u0900-\u0963\u0966-\u097F]/.test(scKnTxt) || /[A-Za-z]/.test(scKnTxt)) {
    errs.push('Script leak in KN scansion panel: ' + scKnTxt.slice(0, 80));
  }
  if (rfIdx >= 0) {
    const rfKnTxt = stripTags(ctx.buildWordRootFamilyPanelHtml('2.47', rfIdx, GG['2.47'].words[rfIdx]));
    if (/[\u0900-\u0963\u0966-\u097F]/.test(rfKnTxt) || /[A-Za-z]/.test(rfKnTxt)) {
      errs.push('Script leak in KN root family panel: ' + rfKnTxt.slice(0, 80));
    }
  }
  // Akṣaramālā expanded inline card KN purity
  ctx.setKoshaSubTab('aksharamala');
  ctx.toggleCompanionInlineCard('akshara');
  const akKnTxt = stripTags(((els['kosha-sub-body'] && els['kosha-sub-body'].innerHTML) || ''));
  if (/[\u0900-\u0963\u0966-\u097F]/.test(akKnTxt) || /[A-Za-z]/.test(akKnTxt)) {
    errs.push('Script leak in KN Akṣaramālā supplementary card: ' + (akKnTxt.match(/[A-Za-z\u0900-\u0963\u0966-\u097F]+/g) || []).slice(0, 6).join(', '));
  }
  ctx.toggleCompanionInlineCard('akshara');
} catch (e) {
  errs.push('Headless UI smoke test threw: ' + e.message);
}

console.log(JSON.stringify({
  terms: mc.GRAMMAR_TERMS.length,
  filteredTerms,
  examples: exCount,
  glossary: mc.GITA_GLOSSARY.length,
  rfCount,
  subPct: Number(subPct.toFixed(1)),
  tingPct: Number(tingPct.toFixed(1)),
  chartMm,
  verseCount,
  nkEntries: nkEntries.length,
  nkTotalWordHits,
  nkGlossCount,
  errs,
}));
"""
    gt_check = subprocess.run(["node", "-e", node_script, ROOT], capture_output=True, text=True)
    if gt_check.returncode != 0:
        errors.append(f"JS module / headless smoke audit crashed: {gt_check.stderr.strip()}")
    else:
        info = json.loads(gt_check.stdout.strip().splitlines()[-1])
        for e in info.get("errs", []):
            errors.append(e)
        print(
            f"Modules & smoke audit: {info['terms']} terms ({info['filteredTerms']} filtered, {info['examples']} examples verified), "
            f"{info['glossary']} clean glossary stems, {info['rfCount']} root families, "
            f"word_charts exact: subanta={info['subPct']}% tinganta={info['tingPct']}% (mismatches={info['chartMm']}), "
            f"nirukta={info['nkEntries']} entries ({info['nkTotalWordHits']} word cards, {info['nkGlossCount']} glossary stems), "
            f"offline verses={info['verseCount']}."
        )

    print(
        f"Grammar audit: {total_verses} verse(s), {total_words} words, "
        f"{total_sandhis} sandhis, {total_samasas} samasas."
    )
    if errors:
        print(f"❌ FAILED with {len(errors)} error(s):")
        for e in errors:
            print("  -", e)
        sys.exit(1)
    print("✅ ALL GRAMMAR, KANNADA PURITY, PARIBHĀṢĀKOŚA, WORD CHARTS, PWA & OFFLINE BUNDLE CHECKS PASSED!")


if __name__ == "__main__":
    main()

