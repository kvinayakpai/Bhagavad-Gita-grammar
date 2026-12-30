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

    # Verify bundled viewer.html + Bhagavad_Gita_Grammar_Offline.html
    vhtml_path = os.path.join(ROOT, "viewer.html")
    if not os.path.exists(vhtml_path):
        errors.append("viewer.html missing — run python3 build-bundle.py")
    else:
        vtxt = open(vhtml_path, encoding="utf-8").read()
        if not vtxt.strip().endswith("</html>"):
            errors.append("viewer.html does not end with </html>")
        for mod in ("grammar/manifest.js", "grammar_terms.js", "gita_glossary.js", "gita_reference.js", "amarakosha.js", "word_charts.js", "learn_grammar.js"):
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

    # Verify grammar_terms.js (68 terms, quad-script, Kannada purity, valid Gita keys)
    import subprocess
    gt_check = subprocess.run(
        [
            "node", "-e",
            """
const fs=require('fs'), vm=require('vm');
const root=process.argv[1];
const c={window:{},console}; c.window=c;
for (const f of ['grammar_terms.js','gita_glossary.js','gita_reference.js','amarakosha.js','learn_grammar.js','word_charts.js']) {
  vm.runInNewContext(fs.readFileSync(root+'/'+f,'utf8'), c, {filename:f});
}
const errs=[];
if (!Array.isArray(c.GRAMMAR_TERMS) || c.GRAMMAR_TERMS.length < 60) errs.push('Too few GRAMMAR_TERMS');
if (typeof c.resolveGrammarTermId !== 'function') errs.push('Missing resolveGrammarTermId');
if (!Array.isArray(c.GITA_GLOSSARY) || c.GITA_GLOSSARY.length < 2000) errs.push('GITA_GLOSSARY missing/small');
if (typeof c.renderKoshaHub !== 'function') errs.push('Missing renderKoshaHub');
if (typeof c.getAmarakoshaMatchesForWord !== 'function') errs.push('Missing getAmarakoshaMatchesForWord');
if (typeof c.openLearnAtStep !== 'function') errs.push('Missing openLearnAtStep');
const devRe=/[\\u0900-\\u0C7F\\u0D00-\\u0D7F]/, latRe=/[A-Za-z]/;
const byId=c.GRAMMAR_TERMS_BY_ID||{};
for (const t of (c.GRAMMAR_TERMS||[])) {
  for (const fld of ['title','etymology','plain','howToSpot']) {
    for (const lg of ['en','dev','hi','kn']) {
      const v=t[fld]&&t[fld][lg];
      if (!v || !v.trim()) errs.push(`Term ${t.id}.${fld}.${lg} empty`);
      if (lg==='kn' && v && (devRe.test(v)||latRe.test(v))) errs.push(`Term ${t.id}.${fld}.kn purity leak: ${v.slice(0,50)}`);
    }
  }
  for (const r of (t.related||[])) if (!byId[r]) errs.push(`Term ${t.id}: bad related ${r}`);
}
console.log(JSON.stringify({terms:(c.GRAMMAR_TERMS||[]).length, glossary:(c.GITA_GLOSSARY||[]).length, errs}));
            """,
            ROOT,
        ],
        capture_output=True,
        text=True,
    )
    if gt_check.returncode != 0:
        errors.append(f"JS module verification crashed: {gt_check.stderr.strip()}")
    else:
        info = json.loads(gt_check.stdout.strip())
        for e in info.get("errs", []):
            errors.append(e)
        print(f"Modules audit: {info['terms']} Paribhāṣākośa terms, {info['glossary']} Gītā Śabdārthakośa stems.")

    print(
        f"Grammar audit: {total_verses} verse(s), {total_words} words, "
        f"{total_sandhis} sandhis, {total_samasas} samasas."
    )
    if errors:
        print(f"❌ FAILED with {len(errors)} error(s):")
        for e in errors:
            print("  -", e)
        sys.exit(1)
    print("✅ ALL GRAMMAR, KANNADA PURITY, PARIBHĀṢĀKOŚA, PWA & OFFLINE BUNDLE CHECKS PASSED!")


if __name__ == "__main__":
    main()

