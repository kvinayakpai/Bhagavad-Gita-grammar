# Tatva Jalam — Project Status

**Last updated:** December 30, 2026
**GitHub:** https://github.com/kvinayakpai/Bhagavad-Gita-grammar
**Deployment:** https://kvinayakpai.github.io/Bhagavad-Gita-grammar/

---

## Status: CONTENT-COMPLETE ✅

All three major correction/translation passes plus the complete 18-chapter Pāṇinian grammar edition are finished for all **702 verse-keys** (incl. `13.0`) across all four scripts (`EN`, `देव`, `हिंदी`, `ಕನ್ನಡ`). See `archive/README.md` for historical logs.

| Pass | Scope | Status |
|---|---|---|
| **KN content-gap audit** | Kannada source vs. printed book, page-by-page | ✅ Complete — see `archive/CONTENT_GAP_AUDIT_PLAN.md` |
| **Four-language translation** | EN / HI / DEV translated & verified against KN | ✅ Complete — see `archive/EN_RETRANSLATION_PLAN.md` |
| **DEV full-fidelity re-pass** | Sanskrit (DEV) re-derived for completeness vs. KN | ✅ Complete — see `archive/DEV_FULL_REPASS_PLAN.md` |
| **Chapter-by-chapter scan proofread** | KN text re-read line by line against `gita_pages/` scans | ✅ Complete for all 18 chapters — see `CH_PROOFREAD_FINDINGS.md` |
| **18-chapter Pāṇinian grammar & Kośa** | 702 verses, 9,017 words, 4,033 sandhis, 1,597 samāsas, 68-term Paribhāṣākośa, 2,591-stem Śabdārthakośa, word charts, PWA + zero-internet offline edition | ✅ Complete — see `GRAMMAR_PLAN.md` |

### Deliverables

| Component | Status | Details |
|-----------|--------|---------|
| **Core App** | ✅ Live | 9 views: Browse, Focus, Chapters, Learn, Kośa (5 tabs), Grammar, Map, Chat (BYOK), Bridge |
| **Concept Ontology** | ✅ Complete | 47 concepts, 59 typed edges, 10 tāratamya tiers (`data.js`) |
| **Verse Commentary** | ✅ Complete | 702 verse-keys (incl. `13.0`), all 18 chapters, 4 languages (Kannada, English, Hindi, Sanskrit) |
| **Grammar & Word Charts** | ✅ Complete | 702 verses, 9-dimension paginated filters, samāsa-aware ṇatva, 97.8% exact subanta / 96.6% exact tiṅanta paradigms |
| **Paribhāṣākośa & Reference Hub** | ✅ Complete | 68 quad-script terms (47 live-filtered, 137 verse-verified examples), 2,591-stem Śabdārthakośa, Amarakośa w/ reverse badges |
| **Bridge (cross-corpus map)** | 🔶 In progress | Gita concepts linked to the Katha Upanishad corpus — see `BRIDGE_PLAN.md` |
| **Canvas concept map** | ✅ Complete | Pan/zoom/pinch canvas renderer with chapter/shloka sync |
| **PWA & Zero-Internet Offline** | ✅ Complete | Shell-first `sw.js` (auto-stamped SHA-256 hash) + standalone `Bhagavad_Gita_Grammar_Offline.html` |

### Language Support

All 702 verse-keys have commentary and grammar UI in four languages:
- **Kannada** — Source language (Bannanje Govindacharya's direct commentary, 100% Kannada-script purity on grammar & term data)
- **English** — Faithful translation with IAST diacritics for Sanskrit terms
- **Hindi** — Faithful translation in Devanāgarī
- **Sanskrit (Devanāgarī)** — Condensed Sanskrit prose & grammatical terminology

One-click toggle switches UI chrome, commentary, verse rendering, grammar explorer, and Paribhāṣākośa across all four scripts.

### Deployment Architecture

- **Online / PWA (`viewer.html`, ~4.37 MiB):** Built from `viewer-src.html` by `build-bundle.py`. Inlines core data/grammar modules and **lazy-loads** both `grammar/ch01..18.js` and `bannanje_<lang>.js` commentary on demand. `index.html` redirects to `viewer.html` while preserving deep-link query params and hash.
- **Zero-Internet Standalone (`Bhagavad_Gita_Grammar_Offline.html`, ~29 MiB):** Embeds all 4 `bannanje_*.js` commentaries and all 18 `grammar/ch01..18.js` chunks with external fonts stripped for offline `file://` use.
- **Service Worker (`sw.js`):** Precaches only the lightweight app shell; caches chapters/commentary on demand or via the footer **"Cache all 18 chapters offline (PWA)"** button.

---

## Source Authority

**All content derives from Bannanje Govindacharya's Gītā Pravachana:**
- Kannada source verified against `gita_pages/` page images (576 pages) verse by verse, not relied on as raw OCR
- English, Hindi, Sanskrit translated/composed from the verified Kannada
- Verified clean of contamination from other commentaries (Prabhupada, Advaita, etc.)
- Locked to Madhva siddhānta interpretation throughout

**Concept ontology** grounded in BG verses with an explicit doctrinal framework — see `README.md` for the full tier schema and edge vocabulary.

---

## Files

```
Core viewer & bundles
─────────────────────
viewer-src.html                    source of truth for the SPA — edit this, not viewer.html
viewer.html                        online/PWA build artifact (~4.37 MiB, lazy commentary + chapters)
Bhagavad_Gita_Grammar_Offline.html zero-internet standalone build artifact (~29 MiB, all embedded)
index.html                         redirect to viewer.html (preserves ?query & #hash)
manifest.json / sw.js              PWA manifest & auto-hashed shell-first Service Worker
data.js                            47 concept nodes + 59 edges + 124 shlokas (quad-script)
positions.js                       hand-laid x,y,r coordinates for the map view
bridge_data.js                     cross-corpus link data for the Bridge feature

Grammar & reference modules
───────────────────────────
grammar/ch01.json..ch18.json       source Pāṇinian analyses (702 verses, 9,017 words)
grammar/manifest.js                compiled index, filter options & filter_counts
grammar/ch01.js..ch18.js           compiled lazy-loaded per-chapter JS chunks
gita_glossary.js                   compiled 2,591-stem Śabdārthakośa (≤18 chapter-spread refs)
grammar_terms.js                   68-term quad-script Paribhāṣākośa
gita_reference.js                  5-tab Kośa Reference Hub
word_charts.js                     Śabda-rūpa & Dhātu-rūpa paradigm engine
amarakosha.js                      Amarakośa synonym groups + reverse word badges
learn_grammar.js                   8-step visual grammar guide

Bannanje commentary (702 verse-keys × 4 languages)
───────────────────────────────────────────────────
bannanje_kn.js                     Kannada (source language)
bannanje_en.js                     English
bannanje_hi.js                     Hindi
bannanje_dev.js                    Sanskrit / Devanāgarī

Build & verification
────────────────────
build_grammar.py                   compiles grammar/ch*.json → manifest.js, ch*.js, gita_glossary.js
build-bundle.py                    builds viewer.html + Bhagavad_Gita_Grammar_Offline.html + stamps sw.js
verify_grammar.py                  strict grammar, purity, term-example, glossary, word-chart & smoke audit
verify.py / verify.js              commentary, KG schema & bundle integrity checks
verify_map_filtering.py            Playwright Canvas Map dropdown & sync audit (skips if unavailable)

Active planning documents (root)
─────────────────────────────────
README.md                          project overview, tier schema, edge vocabulary
GRAMMAR_PLAN.md                    grammar architecture, schema & QA standards
PROJECT_STATUS.md                  this file
FUTURE_AGENT_GUIDELINES.md         living reference: error patterns, verification checklists
CH_PROOFREAD_FINDINGS.md           chapter-by-chapter scan-proofread log
BRIDGE_PLAN.md                     active plan for the cross-corpus Bridge feature
```

---

## How to Use

### Online (PWA)
Open https://kvinayakpai.github.io/Bhagavad-Gita-grammar/ in any modern browser. Use the footer **Cache all 18 chapters offline (PWA)** button for offline reading in-place.

### Zero-Internet Standalone Offline
1. Download `Bhagavad_Gita_Grammar_Offline.html` from this repo (or via the footer download link)
2. Open in any browser (no server or internet needed) — all 18 chapters & 4 commentaries are embedded.

### AI Chat Tab (Optional, BYOK)
- Uses your own Anthropic API key via an inline password panel (`sessionStorage` by default; optional `localStorage` remember checkbox).

---

## Development

### Rebuilding the Grammar & Bundles
```bash
python3 build_grammar.py && python3 build-bundle.py
```

### Running Checks
```bash
python3 verify_grammar.py        # grammar, Kannada purity, term examples, word charts & headless smoke audit
python3 verify.py                # Bannanje 4-language commentary (702 entries) & bundle integrity
node verify.js                   # KG schema, UI_STRINGS & redirect checks
python3 verify_map_filtering.py  # optional Playwright Canvas Map UI audit
```

### Pushing Changes
```bash
git add -A
git commit -m "description"
git push origin main
```

---

## Technical Stack

- **Core**: HTML5 SPA with vanilla JS (no frameworks)
- **Graph**: Canvas-based renderer with pan/zoom/pinch, hand-laid concept positioning plus force-directed layout for chapter-filtered views
- **Styling**: CSS3 with Indic typography
- **Languages**: 4 scripts — IAST/English, Devanāgarī, Hindi, Kannada
- **Fonts**: Noto Sans, Noto Sans Devanāgarī, Noto Sans Kannada
- **Hosting**: GitHub Pages (static, no build step needed)

---

## What's Next

- **Open proofreading items** (see the end of each A-section in `CH_PROOFREAD_FINDINGS.md`): UNSURE glyph readings, the editorial "given together in the next verse" pointers (e.g. 10.12, 11.10, 12.3), the 12.18 word-split lines, and 8.23–8.28 continuous verse lines that are not stored
- **Native-speaker review** of the EN / HI / DEV text written to fill content gaps during the proofread (e.g. 9.34, 10.4, 10.18, 11.35, 12.14, 12.19)
- **Bridge feature** (`BRIDGE_PLAN.md`) — phase 4 and later: broaden beyond the Katha Upanishad to the wider Vedic/Puranic/Itihasa corpus, resolve the remaining orthogonal open items listed there
- Any future content correction work should start from `FUTURE_AGENT_GUIDELINES.md`'s error-pattern taxonomy (section 2E) rather than rediscovering these patterns from scratch

---

## Contact & Attribution

- **Source Commentary:** Bannanje Govindacharya (bhagavadgitakannada.blogspot.com)
- **Interpretation Lens:** Madhva Vedānta siddhānta
- **Repository:** kvinayakpai (GitHub)
