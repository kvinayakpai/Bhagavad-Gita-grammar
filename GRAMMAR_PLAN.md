# Bhagavad Gītā Grammar (*Vyākaraṇa*) — Architecture & Rollout Plan

**Repository:** `kvinayakpai/Bhagavad-Gita-grammar` (cloned from `kvinayakpai/Bhagavadgita` — *Tatva Jalam*)  
**Scope:** Full Pāṇinian Sanskrit grammatical analysis for all **702 shlokas** across **18 chapters**, integrated natively into the quad-script (`EN`, `देव`, `हिंदी`, `ಕನ್ನಡ`) offline-capable *Tatva Jalam* viewer.  
**Current Milestone:** **All 18 chapters complete · 702 / 702 analyzed** (incl. `13.0`) · 100% Kannada-script purity enabled on the Kannada view · 68-term Paribhāṣākośa · 2,591-stem Śabdārthakośa · PWA + zero-internet standalone edition.

---

## 1. Goals & Linguistic Scope

Every shloka in `FULL_GITA` (702 verse-keys) receives a structured, Pāṇinian *vyākaraṇa* record covering all grammatical layers without disturbing Bannanje Govindacharya's commentary or the Madhva concept ontology:

| Layer | Sanskrit Term | Contents |
|---|---|---|
| **Verse Frame** | श्लोक-परिचयः | Speaker (`उवाच` note if applicable), *Chandas* (metre — *Anuṣṭup*, *Triṣṭup*, *Upajāti*, etc.), *Padaccheda* (sandhi-split words), *Anvaya* (prose syntactic order), and literal grammatical translation (`en`, `kn`, `hi`, `dev`). |
| **Word-by-Word Analysis** | पदार्थः तथा पदपरिचयः | Every word (*pada*) in order: surface form (Devanāgarī + IAST; Kannada auto-transliterated via `devToKn`), **Pada-Artha** (contextual word meaning in EN / KN / HI / DEV), **Pada-Bheda** (`subanta` / `tinganta` / `avyaya`), base stem (*Prātipadika*) or root (*Upasarga + Dhātu + Gaṇa*), **Pratyaya** (*Kṛt*, *Taddhita*, *Strī-pratyaya*, *Sup* / *Tiṅ* + *Vikaraṇa*), grammatical inflection tags, and **Syntactic Role** (*Kāraka* / *Anvaya-sambandha*). |
| **Nominal Grammar** | सुबन्त-विवरणम् | *Liṅga* (Puṁ / Strī / Napuṁsaka / Tri-liṅga), *Vibhakti* (Prathamā 1st – Saptamī 7th & Sambodhana), *Kāraka* (Kartṛ, Karma, Karaṇa, Sampradāna, Apādāna, Adhikaraṇa, Sambandha), *Vacana* (Ekavacana / Dvivacana / Bahuvacana). |
| **Verbal Grammar** | तिङन्त-विवरणम् | *Dhātu* + *Gaṇa* (1–10), *Upasarga* (`+`-normalized chains), *Lakāra* (Laṭ, Laṅ, Liṭ, Luṅ, Lṛṭ, Luṭ, Loṭ, Vidhiliṅ), **Puruṣa** (*Prathama-puruṣa* 3rd / *Madhyama-puruṣa* 2nd / *Uttama-puruṣa* 1st), *Vacana*, *Pada* (*Parasmaipada* / *Ātmanepada*), *Prayoga* (*Kartari* / *Karmaṇi*). |
| **Indeclinables** | अव्यय-विवरणम् | Sub-type (*Nipāta*, *Kriyā-viśeṣaṇa*, *Ktvānta*, *Lyabanta*, *Tumunanta*, *Upasarga*) + root/pratyaya derivation where applicable. |
| **Sandhi Analysis** | सन्धि-विच्छेदः | Every external (and key internal) phonetic junction: joined form (`संहितपदम्`), split components (`विच्छेदः`), major class (*Svara* / *Vyañjana* / *Visarga*), specific subtype (*Vṛddhi*, *Savarṇa-dīrgha*, *Guṇa*, *Yaṇ*, *Pūrvarūpa*, *Ścutva*, *Utva*, *Visarga-lopa*, *Anusvāra*, etc.), Pāṇini sūtra reference, and concise rule explanation. |
| **Samāsa Analysis** | समास-विग्रहः | Every compound (*samasta-pada*), analytical dissolution (*vigraha-vākya*), classification (*Tatpuruṣa* with case, *Karmadhāraya*, *Bahuvrīhi*, *Dvandva*, *Avyayībhāva*, *Dvigu*, *Upapada-tatpuruṣa*, *Nañ-tatpuruṣa*), nested layer breakdown for multi-level compounds, and meaning. |
| **Grammar Highlights** | व्याकरण-विशेषाः | Notable pedagogical takeaways per verse (e.g., suppletive stems, *samprasāraṇa*, *san-pratyaya* desideratives, *lyap* vs. *ktvā*, *samāsānta ṭac*, implied copula verbs). |

---

## 2. Data & Build Architecture

To keep the repository clean, human-reviewable, fast online, and 100% offline-capable:

```
Bhagavad-Gita-grammar/
├── grammar/
│   ├── schema.json          # Formal JSON schema & controlled grammatical vocabularies
│   ├── ch01.json ... ch18.json  # Source grammar JSONs (702 verses, 9,017 words)
│   ├── manifest.js          # Auto-generated (~16.6 KiB) index, filter options & filter_counts
│   └── ch01.js ... ch18.js  # Auto-generated lazy-loaded per-chapter JS chunks
├── build_grammar.py         # Compiles grammar/ch*.json → manifest.js + ch*.js + gita_glossary.js
├── gita_glossary.js         # Auto-generated 2,591-stem Śabdārthakośa (clean stems, ≤18 chapter-spread refs)
├── grammar_terms.js         # 68-term quad-script Paribhāṣākośa (47 with live filters + 137 verified examples)
├── gita_reference.js        # 5-tab Kośa Reference Hub (Amarakośa, Terms, Glossary, Appendix, Akṣaramālā)
├── word_charts.js           # Interactive Śabda-rūpa & Dhātu-rūpa engine (samāsa-aware ṇatva, prefix sandhi)
├── amarakosha.js            # Amarakośa synonym groups + reverse word index
├── learn_grammar.js         # 8-step visual "Learn Grammar with the Gītā" guide
├── verify_grammar.py        # Strict validator + headless Node smoke audit
├── build-bundle.py          # Emits viewer.html (lazy PWA) + Bhagavad_Gita_Grammar_Offline.html + SW hash
├── manifest.json / sw.js    # PWA manifest & shell-first Service Worker (auto-stamped SHA-256 cache name)
├── viewer-src.html          # Source SPA (edit this — never hand-edit generated HTML)
├── viewer.html              # Online/PWA bundle (~4.37 MiB; lazy-loads bannanje_<lang>.js & ch01..18.js)
└── Bhagavad_Gita_Grammar_Offline.html  # Zero-internet single-file edition (~29 MiB; all 4 commentaries + 18 chs embedded)
```

### Key Architectural Choices
1. **Scalable per-chapter chunks:** Editing `grammar/chNN.json` produces clean git diffs; `build_grammar.py` compiles compact lazy chunks (`grammar/ch01.js`..`ch18.js`), a lightweight `grammar/manifest.js`, and clean `gita_glossary.js` stems (bare *prātipadika* for nouns/indeclinables; `√dhātu` only for *tiṅantas*).
2. **Fast online load + true offline edition:** Online `viewer.html` lazy-loads both `grammar/ch01..18.js` and `bannanje_<lang>.js` commentary on demand (~4.37 MiB initial bundle), while `sw.js` precaches only the lightweight shell and offers a **Cache all 18 chapters offline (PWA)** button. `Bhagavad_Gita_Grammar_Offline.html` embeds all 18 chapters and all 4 commentaries with external font links stripped for zero-internet `file://` use.
3. **Full 4-script synchronization & 100% Kannada purity:** Sanskrit fields are stored canonically in Devanāgarī (`dev`) + IAST (`iast`); grammar metadata fields carry bilingual `{en, kn}` values with zero Devanāgarī and zero Latin characters inside any `kn` string (enforced by `verify_grammar.py`); meanings (`artha`, `literal_meaning`) and UI chrome carry quad-script `{en, kn, hi, dev}` values.

---

## 3. UI & UX Integration in *Tatva Jalam*

Two complementary entry points, styled natively in *Tatva Jalam*'s warm parchment-and-ink manuscript palette:

### A. Inline inside the existing **Chapters** view
- Every shloka card (`BG 1.1`, `BG 15.1`, etc.) retains its verse text, Bannanje commentary button, and concept chips, and gains a **`Grammar ▾` (`व्याकरणम् ▾`)** toggle button whenever grammar data exists for that verse.
- Clicking it expands the compact structured grammar drawer (Padaccheda, Anvaya, Word-by-Word table, Sandhi, Samāsa, Highlights) right under the verse, plus a link to open it full-screen in the Grammar Explorer.
- The chapter controls bar gains a global **Show Grammar** toggle alongside Commentary.

### B. Dedicated **Grammar (`व्याकरणम्`)** Tab
- **Chapter & Verse Selector:** Chapter pills (1–18 with live coverage badge, e.g., `Ch 15 · 20/20`), verse pills, and Prev / Next verse buttons.
- **Interactive Shloka & Padaccheda Ribbon:** Displays the shloka with speaker and *Chandas* badge, plus color-coded clickable word chips:
  - **Indigo** — *Subanta* (nouns, adjectives, pronouns, participles)
  - **Terracotta / Rust** — *Tiṅanta* (finite verbs)
  - **Forest / Sage** — *Avyaya* (indeclinables, gerunds, particles)
  Clicking a chip highlights its full grammatical card below and expands interactive declension/conjugation charts (`word_charts.js`).
- **Anvaya & Literal Meaning Box:** Prose order + grammatical translation side by side.
- **Word-by-Word Breakdown (*Pada-Artha & Pada-Paricaya*):** Detailed table/card layout displaying every word's meaning, root/stem, *Vibhakti* + *Kāraka*, *Liṅga*, *Vacana*, *Lakāra*, *Puruṣa*, *Pada*, *Prayoga*, *Pratyaya*, syntactic context, and reverse Amarakośa badges.
- **Sandhi & Samāsa Panels:** Dedicated structured cards with Pāṇini sūtra references and nested compound vigraha-vākyas.
- **Cross-Verse Grammar Filter (9 Dimensions, Intersection Semantics & Pagination):** Filter across all 18 chapters by *Pada-Bheda*, *Vibhakti*, *Lakāra*, *Samāsa* (both family rollups like all *Tatpuruṣa* / *Bahuvrīhi* and exact subtypes), *Sandhi* (major groups + 7 subtypes), *Puruṣa*, *Prayoga*, *Kṛdanta / Upasarga*, and *Chandas*. Matches intersect cleanly, load all chapters with debounced progress updates, and paginate 50 rows per page.

---

## 4. Phased Rollout Plan (All 702 Shlokas)

| Phase | Scope | Verses | Status / Gate |
|---|---|---:|---|
| **Phase 0 (Pilot)** | Architecture, schema, UI (inline + Grammar tab), build/verify scripts, **100% Kannada purity**, **BG 1.1 – 1.5** | **5** | Complete & reviewed |
| **Phase 1a** | **Chapter 15 (*Puruṣottama-yoga*, 15.1 – 15.20)** | **20** | Complete (20/20) |
| **Phase 1b** | **Chapter 16 (*Daivāsura-sampad-vibhāga-yoga*, 16.1 – 16.24)** | **24** | Complete (24/24) |
| **Phase 1c** | **Chapter 17 (*Śraddhā-traya-vibhāga-yoga*, 17.1 – 17.28)** | **28** | Complete (28/28) |
| **Phase 1d** | **Chapter 18 (*Mokṣa-sannyāsa-yoga*, 18.1 – 18.78)** | **78** | Complete (78/78) |
| **Phase 2** | **Complete Chapter 1 (*Arjuna-viṣāda-yoga*, 1.6 – 1.47)** | **42** | Complete (47/47) |
| **Phase 3a** | **Chapter 2 (*Sāṅkhya-yoga*, 2.1 – 2.72) & Chapter 3 (*Karma-yoga*, 3.1 – 3.43)** | **115** | Complete (72/72 + 43/43) |
| **Phase 3b** | **Chapter 4 (*Jñāna-karma-sannyāsa-yoga*, 4.1 – 4.42)** | **42** | Complete (42/42) |
| **Phase 4** | **Chapters 5 – 7 (*Karma-sannyāsa*, *Dhyāna*, *Jñāna-vijñāna*)** | **106** | Complete (29/29 + 47/47 + 30/30) |
| **Phase 5** | **Chapters 8 – 11 (*Akṣara-brahma*, *Rāja-vidyā*, *Vibhūti*, *Viśvarūpa*)** | **159** | Complete (28/28 + 34/34 + 42/42 + 55/55) |
| **Phase 6** | **Chapters 12 – 14 (*Bhakti*, *Kṣetra*, *Guṇa-traya*)** | **83** | Complete (20/20 + 36/36 + 27/27) |
| **Total** | **All 18 Chapters** | **702** | **702 / 702 Complete** · 100% pass in `verify_grammar.py`, `verify.py`, `verify.js` |

---

## 5. Quality & Accuracy Standards

1. **Pāṇinian Fidelity:** Every *dhātu* includes its *gaṇa* (1–10) and *padī*; *pratyayas* distinguish *Kṛt*, *Taddhita*, *Strī-pratyaya*, *Sup*, and *Tiṅ*; *sandhi* rules cite standard *Aṣṭādhyāyī* sūtras where applicable; `upasarga` chains use canonical `+` separators.
2. **Consistency with Bannanje's Text:** Base shloka text matches `FULL_GITA` in `viewer-src.html`; where Bannanje highlights a notable etymology or grammatical nuance, it is harmonised cleanly without introducing conflicting non-Madhva doctrines.
3. **Implied Elements Marked Clearly:** Elliptical verbs (like `[सन्ति]` in 1.4–1.5) are explicitly bracketed in `anvaya` and explained in notes rather than invented as surface words.
4. **Automated Verification (`verify_grammar.py`):**
   - Valid JSON + schema compliance for every `grammar/ch*.json`
   - Every verse key exists in `FULL_GITA`; `sandhi.joined_dev != sandhi.split_dev`; `subanta.purusha is None`; `upasarga` format guard
   - Every `subanta` has `linga`, `vibhakti`, `vacana`; every `tinganta` has `lakara`, `purusha`, `vacana`, `pada`, `prayoga`
   - Zero Devanāgarī or Latin leaks in any `.kn` string (JSON + `grammar_terms.js` + rendered Kannada views)
   - Zero `√`-prefixed `subanta`/`avyaya` entries in `gita_glossary.js`
   - All `137` `grammar_terms.js` examples verified present in their cited verses and all `47` term filters have non-zero manifest counts
   - Headless Node boot of `Bhagavad_Gita_Grammar_Offline.html`: 702 verses, `word_charts.js` exact rates (subanta ≥ 97.5%, tiṅanta ≥ 95.0%, 0 mismatches, samāsa-aware ṇatva on `3.3 कर्मयोगेन`), pagination, 5 Kośa tabs, and 4-language `renderGrammar` smoke test.
   - `index.html` deep-link redirect guard, lazy `viewer.html` size guard (< 6.5 MiB), and full offline embedded commentary/chapter checks.
