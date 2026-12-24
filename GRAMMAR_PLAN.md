# Bhagavad Gītā Grammar (*Vyākaraṇa*) — Architecture & Rollout Plan

**Repository:** `kvinayakpai/Bhagavad-Gita-grammar` (cloned from `kvinayakpai/Bhagavadgita` — *Tatva Jalam*)  
**Scope:** Full Pāṇinian Sanskrit grammatical analysis for all **702 shlokas** across **18 chapters**, integrated natively into the quad-script (`EN`, `देव`, `हिंदी`, `ಕನ್ನಡ`) offline-capable *Tatva Jalam* viewer.  
**Current Milestone:** **Ch 1–11 (469/469)** + **Ch 15–18 (150/150)** · 619 / 702 analyzed · 100% Kannada-script purity enabled on the Kannada view.

---

## 1. Goals & Linguistic Scope

Every shloka in `FULL_GITA` (702 verse-keys) receives a structured, Pāṇinian *vyākaraṇa* record covering all grammatical layers without disturbing Bannanje Govindacharya's commentary or the Madhva concept ontology:

| Layer | Sanskrit Term | Contents |
|---|---|---|
| **Verse Frame** | श्लोक-परिचयः | Speaker (`उवाच` note if applicable), *Chandas* (metre — *Anuṣṭup*, *Triṣṭup*, *Upajāti*, etc.), *Padaccheda* (sandhi-split words), *Anvaya* (prose syntactic order), and literal grammatical translation (`en`, `kn`, `hi`, `dev`). |
| **Word-by-Word Analysis** | पदार्थः तथा पदपरिचयः | Every word (*pada*) in order: surface form (Devanāgarī + IAST; Kannada auto-transliterated via `devToKn`), **Pada-Artha** (contextual word meaning in EN / KN / HI / DEV), **Pada-Bheda** (`subanta` / `tinganta` / `avyaya`), base stem (*Prātipadika*) or root (*Upasarga + Dhātu + Gaṇa*), **Pratyaya** (*Kṛt*, *Taddhita*, *Strī-pratyaya*, *Sup* / *Tiṅ* + *Vikaraṇa*), grammatical inflection tags, and **Syntactic Role** (*Kāraka* / *Anvaya-sambandha*). |
| **Nominal Grammar** | सुबन्त-विवरणम् | *Liṅga* (Puṁ / Strī / Napuṁsaka / Tri-liṅga), *Vibhakti* (Prathamā 1st – Saptamī 7th & Sambodhana), *Kāraka* (Kartṛ, Karma, Karaṇa, Sampradāna, Apādāna, Adhikaraṇa, Sambandha), *Vacana* (Ekavacana / Dvivacana / Bahuvacana). |
| **Verbal Grammar** | तिङन्त-विवरणम् | *Dhātu* + *Gaṇa* (1–10), *Upasarga*, *Lakāra* (Laṭ, Laṅ, Liṭ, Luṅ, Lṛṭ, Loṭ, Vidhiliṅ, Āśīrliṅ, etc.), **Puruṣa** (*Prathama-puruṣa* 3rd / *Madhyama-puruṣa* 2nd / *Uttama-puruṣa* 1st), *Vacana*, *Pada* (*Parasmaipada* / *Ātmanepada*), *Prayoga* (*Kartari* / *Karmaṇi* / *Bhāve*). |
| **Indeclinables** | अव्यय-विवरणम् | Sub-type (*Nipāta*, *Kriyā-viśeṣaṇa*, *Ktvānta*, *Lyabanta*, *Tumunanta*, *Upasarga*) + root/pratyaya derivation where applicable. |
| **Sandhi Analysis** | सन्धि-विच्छेदः | Every external (and key internal) phonetic junction: joined form (`संहितपदम्`), split components (`विच्छेदः`), major class (*Svara* / *Vyañjana* / *Visarga* / *Varṇa-sammelana*), specific subtype (*Vṛddhi*, *Savarṇa-dīrgha*, *Guṇa*, *Yaṇ*, *Ścutva*, *Utva*, *Visarga-lopa*, *Anusvāra*, etc.), Pāṇini sūtra reference, and concise rule explanation. |
| **Samāsa Analysis** | समास-विग्रहः | Every compound (*samasta-pada*), analytical dissolution (*vigraha-vākya*), classification (*Tatpuruṣa* with case, *Karmadhāraya*, *Bahuvrīhi*, *Dvandva*, *Avyayībhāva*, *Dvigu*, *Upapada-tatpuruṣa*, *Nañ-tatpuruṣa*), nested layer breakdown for multi-level compounds, and meaning. |
| **Grammar Highlights** | व्याकरण-विशेषाः | Notable pedagogical takeaways per verse (e.g., suppletive stems, *samprasāraṇa*, *san-pratyaya* desideratives, *lyap* vs. *ktvā*, *samāsānta ṭac*, implied copula verbs). |

---

## 2. Data & Build Architecture

To keep the repository clean, human-reviewable, diff-friendly, and 100% offline-capable (single-file `viewer.html` on `file://` and GitHub Pages):

```
Bhagavad-Gita-grammar/
├── grammar/
│   ├── schema.json          # Formal JSON schema & controlled grammatical vocabularies
│   ├── ch01.json            # Chapter 1 (Pilot: 1.1–1.5 → full 47 verses)
│   ├── ch02.json ... ch18.json
├── build_grammar.py         # Compiles grammar/ch*.json → grammar_data.js (+ coverage metadata)
├── grammar_data.js          # Auto-generated window.GITA_GRAMMAR bundle (never hand-edited)
├── verify_grammar.py        # Strict validator (schema, enums, UTF-8, padaccheda alignment, bundle check)
├── build-bundle.py          # Updated to inline grammar_data.js into viewer.html
├── viewer-src.html          # Source SPA (adds Grammar tab + inline Chapter card Grammar panels)
└── viewer.html              # Unified offline bundle
```

### Why per-chapter JSON → compiled `grammar_data.js`?
1. **Scalable authoring & review:** Editing `grammar/ch01.json` (47 verses) is fast and produces clean git diffs instead of touching a single 5 MB file.
2. **Strict automated QA:** `verify_grammar.py` validates every verse against `grammar/schema.json` before `grammar_data.js` is generated.
3. **Zero runtime overhead / 100% offline:** `build-bundle.py` inlines `grammar_data.js` into `viewer.html`, preserving single-file offline portability on phones and GitHub Pages.
4. **Full 4-script synchronization & 100% Kannada purity:** Sanskrit fields are stored canonically in Devanāgarī (`dev`) + IAST (`iast`); grammar metadata fields (`subcategory`, `stem_or_dhatu`, `gana`, `karaka`, `lakara`, `pratyaya`, `context`, sandhi `type`/`sutra`/`rule`, samāsa `type`/`meaning`/`nested_notes`, `highlights`, `chandas`) carry bilingual `{en, kn}` values with zero Devanāgarī and zero Latin characters inside any `kn` string (enforced by `verify_grammar.py`), while meanings (`artha`, `literal_meaning`) carry quad-script `{en, kn, hi, dev}` values.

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
  Clicking a chip highlights its full grammatical card below.
- **Anvaya & Literal Meaning Box:** Prose order + grammatical translation side by side.
- **Word-by-Word Breakdown (*Pada-Artha & Pada-Paricaya*):** Detailed table/card layout displaying every word's meaning, root/stem, *Vibhakti* + *Kāraka*, *Liṅga*, *Vacana*, *Lakāra*, *Puruṣa* (*Prathama* / *Madhyama* / *Uttama*), *Pada*, *Prayoga*, *Pratyaya*, and syntactic context.
- **Sandhi & Samāsa Panels:** Dedicated structured cards with Pāṇini sūtra references and nested compound vigraha-vākyas.
- **Cross-Verse Grammar Filter:** Filter analyzed shlokas by *Pada-Bheda*, *Vibhakti*, *Puruṣa* (*Uttama* / *Madhyama* / *Prathama*), *Samāsa* type, or *Sandhi* group, allowing learners to study all occurrences of e.g. *Uttama-puruṣa*, *Madhyama-puruṣa*, or *Bahuvrīhi* across analyzed chapters.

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
| **Total** | **All 18 Chapters** | **702** | **702 / 702 Complete** · 100% pass in `verify_grammar.py` + `audit_viewer.js` |

---

## 5. Quality & Accuracy Standards

1. **Pāṇinian Fidelity:** Every *dhātu* includes its *gaṇa* (1–10) and *padī*; *pratyayas* distinguish *Kṛt*, *Taddhita*, *Strī-pratyaya*, *Sup*, and *Tiṅ*; *sandhi* rules cite standard *Aṣṭādhyāyī* sūtras where applicable.
2. **Consistency with Bannanje's Text:** Base shloka text matches `FULL_GITA` in `viewer-src.html`; where Bannanje highlights a notable etymology or grammatical nuance, it is harmonised cleanly without introducing conflicting non-Madhva doctrines.
3. **Implied Elements Marked Clearly:** Elliptical verbs (like `[सन्ति]` in 1.4–1.5) are explicitly bracketed in `anvaya` and explained in notes rather than invented as surface words.
4. **Automated Verification (`verify_grammar.py`):**
   - Valid JSON + schema compliance for every `grammar/ch*.json`
   - Every verse key exists in `FULL_GITA`
   - Every `subanta` has `linga`, `vibhakti`, `vacana`
   - Every `tinganta` has `dhatu`, `lakara`, `purusha`, `vacana`, `pada`, `prayoga`
   - Every word has `dev`, `iast`, `artha` (with non-empty `en`, `kn`, `hi`, `dev`), `category`, and `context`
   - Built `grammar_data.js` and `viewer.html` pass bundle integrity checks.
