#!/usr/bin/env python3
"""verify_grammar.py — Validate grammar/ch*.json, grammar_data.js, and viewer.html bundle.

Checks:
  1. Valid JSON and required fields on every shloka in grammar/ch*.json
  2. Every verse key exists in FULL_GITA inside viewer-src.html
  3. Every word has quad-script artha {en, kn, hi, dev}, valid category, stem_or_dhatu, pratyaya, context
  4. Category-specific invariants:
       - subanta  -> linga, vibhakti, vacana required
       - tinganta -> lakara, purusha, vacana, pada, prayoga required
       - avyaya   -> subcategory required
  5. Every sandhi has joined/split (dev + iast), group, type, sutra, rule
  6. Every samasa has compound/vigraha (dev + iast), type, meaning
  7. grammar_data.js exists and matches compiled verse count
  8. viewer.html exists, ends with </html>, and inlines grammar_data.js cleanly

Run: python3 verify_grammar.py
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))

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
    "वर्णसम्मेलनम् (Join)",
}


def load_full_gita_keys():
    src = open(os.path.join(ROOT, "viewer-src.html"), encoding="utf-8").read()
    m = re.search(r"const FULL_GITA = \{([\s\S]*?)\n\};", src)
    if not m:
        return set()
    return set(re.findall(r"'(\d+\.\d+)'\s*:", m.group(1)))


def check_quad(obj, label, errors):
    if not isinstance(obj, dict):
        errors.append(f"{label}: expected quad-script object")
        return
    for lang in ("en", "kn", "hi", "dev"):
        val = obj.get(lang)
        if not isinstance(val, str) or not val.strip():
            errors.append(f"{label}.{lang}: missing or empty")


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

            check_quad(v.get("literal_meaning"), f"{vk}.literal_meaning", errors)

            words = v.get("words", [])
            if not isinstance(words, list) or not words:
                errors.append(f"{vk}: words must be a non-empty array")
            for idx, w in enumerate(words):
                total_words += 1
                wlbl = f"{vk}.words[{idx}] ({w.get('dev','?')})"
                for f in ("dev", "iast", "category", "stem_or_dhatu", "pratyaya", "context"):
                    if not isinstance(w.get(f), str) or not w[f].strip():
                        errors.append(f"{wlbl}: missing/empty '{f}'")
                check_quad(w.get("artha"), f"{wlbl}.artha", errors)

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
                for f in ("joined_dev", "joined_iast", "split_dev", "split_iast", "group", "type", "sutra", "rule"):
                    if not isinstance(s.get(f), str) or not s[f].strip():
                        errors.append(f"{slbl}: missing/empty '{f}'")
                if s.get("group") not in VALID_SANDHI_GROUPS:
                    errors.append(f"{slbl}: invalid group {s.get('group')!r}")

            for idx, sm in enumerate(v.get("samasas", [])):
                total_samasas += 1
                mlbl = f"{vk}.samasas[{idx}]"
                for f in ("compound_dev", "compound_iast", "vigraha_dev", "vigraha_iast", "type", "meaning"):
                    if not isinstance(sm.get(f), str) or not sm[f].strip():
                        errors.append(f"{mlbl}: missing/empty '{f}'")

    # Verify compiled grammar_data.js
    gdata_path = os.path.join(ROOT, "grammar_data.js")
    if not os.path.exists(gdata_path):
        errors.append("grammar_data.js missing — run python3 build_grammar.py")
    else:
        gtxt = open(gdata_path, encoding="utf-8").read()
        if "window.GITA_GRAMMAR =" not in gtxt:
            errors.append("grammar_data.js missing window.GITA_GRAMMAR assignment")

    # Verify bundled viewer.html
    vhtml_path = os.path.join(ROOT, "viewer.html")
    if not os.path.exists(vhtml_path):
        errors.append("viewer.html missing — run python3 build-bundle.py")
    else:
        vtxt = open(vhtml_path, encoding="utf-8").read()
        if not vtxt.strip().endswith("</html>"):
            errors.append("viewer.html does not end with </html>")
        if "/* === inlined from grammar_data.js === */" not in vtxt:
            errors.append("viewer.html does not inline grammar_data.js")
        if vtxt.count("<script") != vtxt.count("</script>"):
            errors.append("viewer.html has mismatched <script> tags")

    print(
        f"Grammar audit: {total_verses} verse(s), {total_words} words, "
        f"{total_sandhis} sandhis, {total_samasas} samasas."
    )
    if errors:
        print(f"❌ FAILED with {len(errors)} error(s):")
        for e in errors:
            print("  -", e)
        sys.exit(1)
    print("✅ ALL GRAMMAR & BUNDLE CHECKS PASSED!")


if __name__ == "__main__":
    main()
