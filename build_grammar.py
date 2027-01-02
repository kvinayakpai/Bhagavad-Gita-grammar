#!/usr/bin/env python3
"""build_grammar.py — Compile per-chapter grammar/chXX.json files into lazy-loaded JS assets.

Produces:
  - grammar/manifest.js : lightweight coverage metadata, verse key index,
                          and precomputed filter dropdown options + counts (inlined into viewer.html)
  - grammar/ch01.js .. grammar/ch18.js : compact per-chapter JS bundles loaded on demand
                          via <script src="grammar/chNN.js"> (works on both HTTPS and file://)
  - gita_glossary.js    : unified Śabdārthakośa with clean prātipadika/dhātu headwords
                          and chapter-spread verse citations (up to 18 per stem)

Run: python3 build_grammar.py
"""
import collections
import glob
import json
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))
GRAMMAR_DIR = os.path.join(ROOT, "grammar")
MANIFEST_PATH = os.path.join(GRAMMAR_DIR, "manifest.js")
GLOSSARY_PATH = os.path.join(ROOT, "gita_glossary.js")

DEV_WORD_RE = re.compile(r"[\u0900-\u097F]+")
CAT_SHORT = {"subanta": "s", "tinganta": "t", "avyaya": "a"}
_OBLIQUE_GLOSS_RE = re.compile(r"^(O |by |for |from |in |of |to |with |at |on |unto )", re.I)
UPASARGA_SET = {
    "प्र", "परा", "अप", "सम्", "अनु", "अव", "निस्", "निर्", "दुस्", "दुर्",
    "वि", "आ", "नि", "अधि", "अपि", "अति", "सु", "उत्", "उद्", "अभि",
    "प्रति", "परि", "उप",
}
DEV_ONLY_RE = re.compile(r"^[\u0900-\u0963\u0966-\u097F]+$")


def sort_verse_key(k: str):
    ch, v = k.split(".")
    return (int(ch), int(v))


def extract_head(w: dict) -> str:
    cat = w.get("category", "subanta")
    sd = w.get("stem_or_dhatu")
    sd_en = sd.get("en", "") if isinstance(sd, dict) else str(sd or "")
    # Only use √dhātu headwords for finite verbs (tiṅanta)
    if cat == "tinganta":
        m = re.search(r"√([\u0900-\u097F]+)", sd_en)
        if m:
            return "√" + m.group(1)
        bare = re.split(r"[(\u2190,+]", sd_en)[0].strip()
        ms = DEV_WORD_RE.findall(bare)
        if ms:
            return ms[0]
        return w.get("dev", "")
    # For subanta & avyaya: use bare prātipadika / indeclinable stem, NEVER etymological √dhātu
    bare = re.split(r"[(\u2190,+]", sd_en)[0].strip()
    bare = bare.replace("√", "")
    ms = DEV_WORD_RE.findall(bare)
    if ms:
        return ms[0]
    cleaned = re.sub(r"√[\u0900-\u097F]+", " ", sd_en)
    ms = DEV_WORD_RE.findall(cleaned)
    if ms:
        return ms[0]
    return w.get("dev", "")


def pick_best_artha(candidates):
    for ar in candidates:
        en = (ar.get("en") or "").strip()
        if en and not _OBLIQUE_GLOSS_RE.match(en):
            return ar
    return candidates[0] if candidates else {}


def sample_chapter_spread(all_refs, limit=18):
    if len(all_refs) <= limit:
        return all_refs
    picked = []
    seen_ch = set()
    used_idx = set()
    for i, ref in enumerate(all_refs):
        ch = ref[0].split(".")[0]
        if ch not in seen_ch:
            seen_ch.add(ch)
            picked.append(ref)
            used_idx.add(i)
            if len(picked) >= limit:
                return picked
    for i, ref in enumerate(all_refs):
        if i not in used_idx:
            picked.append(ref)
            if len(picked) >= limit:
                break
    return picked


def krdanta_tags(w: dict):
    sub_en = (w.get("subcategory") or {}).get("en", "") if isinstance(w.get("subcategory"), dict) else ""
    prt_en = (w.get("pratyaya") or {}).get("en", "") if isinstance(w.get("pratyaya"), dict) else ""
    tags = []
    if "क्त्वान्त" in sub_en:
        tags.append("ktva")
    if "ल्यबन्त" in sub_en:
        tags.append("lyap")
    if "तुमुन्नन्त" in sub_en:
        tags.append("tumun")
    if "कृत्य" in sub_en:
        tags.append("krtya")
    if "प्रेरणार्थक" in sub_en:
        tags.append("nijanta")
    if "क्तवतु" in prt_en or "Past Active Participle" in sub_en:
        tags.append("ktavatu")
    if "Past Passive Participle" in sub_en or ("Past Participle" in sub_en and "क्तवतु" not in prt_en):
        tags.append("kta")
    if "Present" in sub_en and "Participle" in sub_en:
        tags.append("satr_sanac")
    if w.get("upasarga"):
        tags.append("upasarga")
    return tags


def samasa_families(en_key: str):
    fams = []
    if "तत्पुरुष" in en_key:
        fams.append("ALL:तत्पुरुषः")
    if "बहुव्रीहि" in en_key:
        fams.append("ALL:बहुव्रीहिः")
    if "द्वन्द्व" in en_key:
        fams.append("ALL:द्वन्द्वः")
    if "कर्मधारय" in en_key:
        fams.append("ALL:कर्मधारयः")
    return fams


def sandhi_subtypes(st_en: str):
    subs = []
    if "गुण-सन्धि" in st_en and "उत्व" not in st_en:
        subs.append("SUB:guna_sandhi")
    if "वृद्धि-सन्धि" in st_en:
        subs.append("SUB:vrddhi_sandhi")
    if "यण्-सन्धि" in st_en:
        subs.append("SUB:yan_sandhi")
    if "पूर्वरूप" in st_en:
        subs.append("SUB:purvarupa")
    if "विसर्गलोप" in st_en or "सु-लोप" in st_en:
        subs.append("SUB:visarga_lopa")
    if "उत्व" in st_en:
        subs.append("SUB:visarga_utva")
    if "विसर्ग-रेफ" in st_en:
        subs.append("SUB:visarga_repha")
    return subs


def main():
    files = sorted(glob.glob(os.path.join(GRAMMAR_DIR, "ch*.json")))
    if not files:
        raise SystemExit(f"No chapter grammar files found in {GRAMMAR_DIR}")

    all_keys = []
    seen_keys = set()
    per_chapter = {}
    chapter_keys = {}
    vibhaktis = set()
    purushas = set()
    prayogas = set()
    lakara_map = {}
    samasa_map = {}
    sandhi_groups = set()
    filter_counts = {
        "cat": collections.Counter(),
        "vibhakti": collections.Counter(),
        "purusha": collections.Counter(),
        "lakara": collections.Counter(),
        "prayoga": collections.Counter(),
        "krdanta": collections.Counter(),
        "samasa": collections.Counter(),
        "sandhi": collections.Counter(),
        "chandas": collections.Counter(),
    }
    glossary_raw = {}
    root_families_raw = collections.defaultdict(dict)
    total_chunk_bytes = 0

    for fp in files:
        with open(fp, "r", encoding="utf-8") as f:
            doc = json.load(f)
        ch = doc.get("chapter")
        verses = doc.get("verses", {})
        if not isinstance(ch, int) or not isinstance(verses, dict):
            raise SystemExit(f"Invalid structure in {fp}")

        ch_keys = sorted(verses.keys(), key=sort_verse_key)
        per_chapter[str(ch)] = len(ch_keys)
        chapter_keys[str(ch)] = ch_keys

        ordered_ch = {}
        for k in ch_keys:
            if k in seen_keys:
                raise SystemExit(f"Duplicate verse key {k} in {fp}")
            seen_keys.add(k)
            all_keys.append(k)
            v = verses[k]
            ordered_ch[k] = v

            ch_dev = (v.get("chandas") or {}).get("dev", "")
            ch_key = "अनुष्टुप्" if "अनुष्टुप्" in ch_dev else "त्रिष्टुप्"
            filter_counts["chandas"][ch_key] += 1

            for idx, w in enumerate(v.get("words", [])):
                cat = w.get("category", "subanta")
                filter_counts["cat"][cat] += 1
                if w.get("vibhakti"):
                    vibhaktis.add(w["vibhakti"])
                    filter_counts["vibhakti"][w["vibhakti"]] += 1
                if w.get("purusha"):
                    purushas.add(w["purusha"])
                    filter_counts["purusha"][w["purusha"]] += 1
                if w.get("prayoga"):
                    prayogas.add(w["prayoga"])
                    filter_counts["prayoga"][w["prayoga"]] += 1
                lak = w.get("lakara")
                if isinstance(lak, dict) and lak.get("en"):
                    lk_key = lak["en"].split("(")[0].strip()
                    lk_kn = (lak.get("kn") or lk_key).split("(")[0].strip()
                    if lk_key:
                        filter_counts["lakara"][lk_key] += 1
                        if lk_key not in lakara_map:
                            lakara_map[lk_key] = lk_kn
                for tag in krdanta_tags(w):
                    filter_counts["krdanta"][tag] += 1

                head = extract_head(w)
                gkey = (head, cat)
                if gkey not in glossary_raw:
                    glossary_raw[gkey] = {
                        "d": head,
                        "c": CAT_SHORT.get(cat, "s"),
                        "n": 0,
                        "arthas": [],
                        "refs": [],
                    }
                entry = glossary_raw[gkey]
                entry["n"] += 1
                if len(entry["arthas"]) < 25:
                    entry["arthas"].append(w.get("artha") or {})
                entry["refs"].append([k, idx, w.get("dev", "")])

                # Accumulate same-dhātu word families (supplementary root explorer)
                sd_obj = w.get("stem_or_dhatu")
                sd_en = sd_obj.get("en", "") if isinstance(sd_obj, dict) else str(sd_obj or "")
                rm = re.search(r"√([\u0900-\u0963\u0966-\u097F]+)", sd_en)
                if rm:
                    rt = rm.group(1)
                    if cat == "tinganta":
                        up_raw = str(w.get("upasarga") or "").strip()
                        up_tok = up_raw.split()[0] if up_raw else ""
                        if up_tok and DEV_ONLY_RE.match(up_tok):
                            mem = f"{up_tok}+√{rt}"
                        else:
                            mem = f"√{rt}"
                    else:
                        mem = head if head not in UPASARGA_SET else (w.get("dev") or head)
                    mkey = (mem, CAT_SHORT.get(cat, "s"))
                    rec = root_families_raw[rt].get(mkey)
                    if rec is None:
                        root_families_raw[rt][mkey] = [1, k, idx, w.get("dev", "")]
                    else:
                        rec[0] += 1

            for sm in v.get("samasas", []):
                t = sm.get("type")
                en_key = (t["en"] if isinstance(t, dict) else str(t)).split("(")[0].strip()
                kn_lbl = (t["kn"] if isinstance(t, dict) else str(t)).split("(")[0].strip()
                if en_key:
                    filter_counts["samasa"][en_key] += 1
                    if en_key not in samasa_map:
                        samasa_map[en_key] = kn_lbl
                    for fam in samasa_families(en_key):
                        filter_counts["samasa"][fam] += 1
            for sn in v.get("sandhis", []):
                if sn.get("group"):
                    sandhi_groups.add(sn["group"])
                    filter_counts["sandhi"][sn["group"]] += 1
                st_en = (sn.get("type") or {}).get("en", "") if isinstance(sn.get("type"), dict) else str(sn.get("type") or "")
                for sub in sandhi_subtypes(st_en):
                    filter_counts["sandhi"][sub] += 1

        # Write compact per-chapter JS loader (works on both GitHub Pages & file://)
        chunk_path = os.path.join(GRAMMAR_DIR, f"ch{ch:02d}.js")
        chunk_js = (
            f"/* Auto-generated by build_grammar.py — Chapter {ch} */\n"
            "(window.__registerGrammarChapter || function(c, vs){\n"
            "  window.GITA_GRAMMAR = window.GITA_GRAMMAR || {};\n"
            "  window.GITA_GRAMMAR_LOADED = window.GITA_GRAMMAR_LOADED || {};\n"
            "  Object.assign(window.GITA_GRAMMAR, vs);\n"
            "  window.GITA_GRAMMAR_LOADED[c] = true;\n"
            f"}})({ch}, {json.dumps(ordered_ch, ensure_ascii=False, separators=(',', ':'))});\n"
        )
        with open(chunk_path, "w", encoding="utf-8") as f:
            f.write(chunk_js)
        total_chunk_bytes += os.path.getsize(chunk_path)

    all_keys.sort(key=sort_verse_key)
    meta = {
        "lazy": True,
        "total_analyzed": len(all_keys),
        "total_shlokas": 702,
        "chapters": per_chapter,
        "chapter_keys": chapter_keys,
        "keys": all_keys,
        "filter_options": {
            "vibhaktis": sorted(vibhaktis),
            "purushas": sorted(purushas),
            "lakaras": [[k, lakara_map[k]] for k in sorted(lakara_map.keys())],
            "prayogas": sorted(prayogas),
            "samasa_types": [[k, samasa_map[k]] for k in sorted(samasa_map.keys())],
            "sandhi_groups": sorted(sandhi_groups),
        },
        "filter_counts": {k: dict(v) for k, v in filter_counts.items()},
    }

    manifest_js = (
        "/* Auto-generated by build_grammar.py from grammar/ch*.json — DO NOT EDIT DIRECTLY */\n"
        "window.GITA_GRAMMAR = window.GITA_GRAMMAR || {};\n"
        "window.GITA_GRAMMAR_LOADED = window.GITA_GRAMMAR_LOADED || {};\n"
        f"window.GITA_GRAMMAR_META = {json.dumps(meta, ensure_ascii=False, separators=(',', ':'))};\n"
        "if (typeof module !== 'undefined' && module.exports) {\n"
        "  module.exports = { GITA_GRAMMAR: window.GITA_GRAMMAR, GITA_GRAMMAR_META: window.GITA_GRAMMAR_META };\n"
        "}\n"
    )
    with open(MANIFEST_PATH, "w", encoding="utf-8") as f:
        f.write(manifest_js)

    glossary_list = []
    for entry in glossary_raw.values():
        ar = pick_best_artha(entry["arthas"])
        glossary_list.append({
            "d": entry["d"],
            "c": entry["c"],
            "n": entry["n"],
            "m": [
                (ar.get("en") or "").strip(),
                (ar.get("dev") or "").strip(),
                (ar.get("hi") or "").strip(),
                (ar.get("kn") or "").strip(),
            ],
            "r": sample_chapter_spread(entry["refs"], limit=18),
        })
    glossary_list.sort(key=lambda x: (-x["n"], x["d"]))
    root_families = {}
    for rt, members in sorted(root_families_raw.items()):
        if len(members) < 2:
            continue
        ranked = sorted(members.items(), key=lambda kv: (-kv[1][0], kv[0][0]))[:14]
        root_families[rt] = [
            [mem, c, rec[0], rec[1], rec[2], rec[3]]
            for (mem, c), rec in ranked
        ]

    glossary_js = (
        "/* Auto-generated by build_grammar.py — Unified Gītā Śabdārthakośa & Root Families (All 18 Chapters) */\n"
        f"window.GITA_GLOSSARY = {json.dumps(glossary_list, ensure_ascii=False, separators=(',', ':'))};\n"
        f"window.GITA_ROOT_FAMILIES = {json.dumps(root_families, ensure_ascii=False, separators=(',', ':'))};\n"
        "if (typeof module !== 'undefined' && module.exports) {\n"
        "  module.exports = { GITA_GLOSSARY: window.GITA_GLOSSARY, GITA_ROOT_FAMILIES: window.GITA_ROOT_FAMILIES };\n"
        "}\n"
    )
    with open(GLOSSARY_PATH, "w", encoding="utf-8") as f:
        f.write(glossary_js)

    msize = os.path.getsize(MANIFEST_PATH)
    gsize = os.path.getsize(GLOSSARY_PATH)
    print(
        f"wrote {MANIFEST_PATH} ({msize/1024:.1f} KiB) + {len(per_chapter)} chapter JS chunk(s) "
        f"({len(all_keys)} verses, {total_chunk_bytes/1024:.1f} KiB total across chunks) + "
        f"gita_glossary.js ({len(glossary_list)} stems, {len(root_families)} root families, {gsize/1024:.1f} KiB)"
    )


if __name__ == "__main__":
    main()
