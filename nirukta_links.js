/* nirukta_links.js — Extensible cross-links from Bhagavad Gītā grammar to Yāska's Nirukta
 * Companion viewer: https://kvinayakpai.github.io/Nirukta/
 * Covers all 12 chapters of Yāska's Nirukta (sections 1.1–12.46, 400 sections, 72 concept nodes).
 * Extensible table design: add more etymologies directly to NIRUKTA_WORD_ENTRIES / NIRUKTA_TERM_LINKS.
 * 100% quad-script (EN · DEV · HI · KN) with strict Kannada-lipi purity in kn fields.
 */
(function () {
  'use strict';

  const NIRUKTA_BASE_URL = 'https://kvinayakpai.github.io/Nirukta/';

  function sectionUrl(sec) {
    return NIRUKTA_BASE_URL + '#section:' + encodeURIComponent(String(sec));
  }

  function focusUrl(id) {
    return NIRUKTA_BASE_URL + '#focus:' + encodeURIComponent(String(id));
  }

  function getLang() {
    return (typeof state !== 'undefined' && state && state.lang) ? state.lang : 'en';
  }

  function Q(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    const l = getLang();
    if (l === 'kn') return obj.kn || obj.en || '';
    if (l === 'dev') return obj.dev || obj.hi || obj.en || '';
    if (l === 'hi') return obj.hi || obj.dev || obj.en || '';
    return obj.en || '';
  }

  function skt(dev) {
    if (!dev) return '';
    if (getLang() === 'kn' && typeof devToKn === 'function') return devToKn(dev);
    return dev;
  }

  function nNum(val) {
    const s = String(val);
    return (typeof fmtNum === 'function') ? fmtNum(s) : s;
  }

  function esc(s) {
    if (typeof escapeHtml === 'function') return escapeHtml(String(s == null ? '' : s));
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Exact JS port of build_grammar.py extract_head(w)
  function extractHead(w) {
    if (!w) return '';
    const cat = w.category || 'subanta';
    const sd = w.stem_or_dhatu;
    const sdEn = (sd && typeof sd === 'object') ? (sd.en || '') : String(sd || '');
    if (cat === 'tinganta') {
      const m = sdEn.match(/√([\u0900-\u097F]+)/);
      if (m) return '√' + m[1];
      const bare = sdEn.split(/[(\u2190,+]/)[0].trim();
      const bm = bare.match(/[\u0900-\u0963\u0966-\u097F]+/);
      if (bm) return bm[0];
      return w.dev || '';
    }
    const bare = sdEn.split(/[(\u2190,+]/)[0].trim().replace(/√/g, '');
    const bm = bare.match(/[\u0900-\u0963\u0966-\u097F]+/);
    if (bm) return bm[0];
    const cleaned = sdEn.replace(/√[\u0900-\u097F]+/g, ' ');
    const cm = cleaned.match(/[\u0900-\u0963\u0966-\u097F]+/);
    if (cm) return cm[0];
    return w.dev || '';
  }

  function kindLabel(kind) {
    if (kind === 'concept') {
      return Q({
        en: 'Nirukta Concept',
        dev: 'निरुक्त-संकल्पना',
        hi: 'निरुक्त अवधारणा',
        kn: 'ನಿರುಕ್ತ ಪರಿಕಲ್ಪನೆ',
      });
    }
    if (kind === 'nipata') {
      return Q({
        en: 'Nirukta Nipāta',
        dev: 'निरुक्त-निपातः',
        hi: 'निरुक्त निपात',
        kn: 'ನಿರುಕ್ತ ನಿಪಾತ',
      });
    }
    return Q({
      en: 'Nirukta Etymology',
      dev: 'निरुक्त-निर्वचनम्',
      hi: 'निरुक्त निर्वचन',
      kn: 'ನಿರುಕ್ತ ನಿರ್ವಚನ',
    });
  }

  /* ===================== 1. CURATED WORD ENTRIES (119) ===================== */
  const NIRUKTA_WORD_ENTRIES = [
    /* ── 28 Direct Etymologies (kind: 'etymology') ── */
    {
      id: 'acharya', kind: 'etymology', section: '1.4',
      stems: ['आचार्य'], compounds: ['आचार्योपासन'], cat: 'subanta',
      headDev: 'आचार्यः',
      mula: 'आचार्य आचारं ग्राहयति । आचिनोत्यर्थान् । आचिनोति बुद्धिमिति वा ।',
      gloss: {
        en: 'Yāska derives ācārya from causing one to grasp right conduct (ācāra), gathering meanings (arthān), or sharpening the intellect (buddhi).',
        dev: 'आचार्यः आचारं ग्राहयति, अर्थान् आचिनोति, बुद्धिं वा आचिनोतीति यास्कनिर्वचनम् ।',
        hi: 'यास्क के अनुसार आचार्य वह है जो आचार ग्रहण कराता है, अर्थों का संचय करता है अथवा बुद्धि को परिष्कृत करता है ।',
        kn: 'ಆಚಾರ್ಯನೆಂದರೆ ಸದಾಚಾರವನ್ನು ಗ್ರಹಿಸುವಂತೆ ಮಾಡುವವನು, ಅರ್ಥಗಳನ್ನು ಸಂಗ್ರಹಿಸುವವನು ಅಥವಾ ಬುದ್ಧಿಯನ್ನು ಬೆಳೆಸುವವನು ಎಂದು ಯಾಸ್ಕರ ನಿರ್ವಚನ.',
      },
    },
    {
      id: 'shakha', kind: 'etymology', section: '1.4',
      stems: ['शाखा'], cat: 'subanta',
      headDev: 'शाखा',
      mula: 'शाखाः खशायाः । शक्नोतेर्वा ।',
      gloss: {
        en: 'Tree branches (as in the Aśvattha metaphor of BG 15.2) are derived as resting in space (kha-śayā) or from √śak (to have power/bear).',
        dev: 'वृक्षशाखाः खशयात् (आकाशे शयनात्) अथवा शक्नोतेः (शक्-धातोः) व्युत्पद्यन्ते ।',
        hi: 'वृक्ष की शाखाएँ (गीता १५.२ के अश्वत्थ वृक्ष की भाँति) आकाश में टिकने (खशया) या √शक् धातु से व्युत्पन्न हैं ।',
        kn: 'ಮರದ ಶಾಖೆಗಳು (ಗೀತಾ ೧೫.೨ರ ಅಶ್ವತ್ಥ ವೃಕ್ಷದಂತೆ) ಆಕಾಶದಲ್ಲಿ ಹರಡುವುದರಿಂದ (‘ಖಶಯಾ’) ಅಥವಾ ‘ಶಕ್’ ಧಾತುವಿನಿಂದ ವ್ಯುತ್ಪನ್ನವೆಂದು ಯಾಸ್ಕರ ವಿವರಣೆ.',
      },
    },
    {
      id: 'adya', kind: 'etymology', section: '1.6',
      stems: ['अद्य'], cat: 'avyaya',
      headDev: 'अद्य',
      mula: 'अद्यास्मिन् द्यवि । द्युरित्यहो नामधेयम् । द्योतन इति मतः ।',
      gloss: {
        en: '“Today” means “on this day”; dyu names the day from √dyut (shining/illumination).',
        dev: '“अद्य” इति अस्मिन् दिने; द्यु इति अह्नः नाम, द्योतनात् (प्रकाशनात्) व्युत्पन्नम् ।',
        hi: '“अद्य” का अर्थ “इस दिन” है; द्यु दिन का नाम है जो द्योतन (चमकने) से व्युत्पन्न है ।',
        kn: '“ಅದ್ಯ” ಎಂದರೆ “ಈ ದಿನ”; ‘ದ್ಯು’ ಎಂಬುದು ಬೆಳಗುವುದರಿಂದ (‘ದ್ಯೋತನ’) ಹುಟ್ಟಿದ ಹಗಲಿನ ಹೆಸರು.',
      },
    },
    {
      id: 'adbhuta', kind: 'etymology', section: '1.6',
      stems: ['अद्भुत'], cat: 'subanta',
      headDev: 'अद्भुतम्',
      mula: 'इदमपीतरदद्भुतमभूतमिव ।',
      gloss: {
        en: 'Yāska glosses adbhuta (wondrous) as abhūtam iva — “as if never having existed before.”',
        dev: 'यास्कः “अद्भुतम्” इति पदम् “अभूतम् इव” (पूर्वमदृष्टमिव) इति निर्वक्ति ।',
        hi: 'यास्क “अद्भुत” का निर्वचन “अभूतम् इव” (मानो पहले कभी न हुआ हो) करते हैं ।',
        kn: '“ಅದ್ಭುತ” ಶಬ್ದವನ್ನು ಯಾಸ್ಕರು “ಅಭೂತಮ್ ಇವ” — ಹಿಂದೆಂದೂ ಇರದಿದ್ದಂತೆ ತೋರುವ ವಿಸ್ಮಯಕರ — ಎಂದು ನಿರ್ವಚಿಸುತ್ತಾರೆ.',
      },
    },
    {
      id: 'anya', kind: 'etymology', section: '1.6',
      stems: ['अन्य'], cat: 'subanta',
      headDev: 'अन्यः',
      mula: 'अन्यो नानेयः ।',
      gloss: {
        en: 'Anya (“other”) is explained as na āneyaḥ — “that which is not to be brought/identified with the same thing.”',
        dev: '“अन्यः” इति “न आनेयः” (तद्वत् न ग्रहीतव्यः, भिन्नः) इति निर्वचनम् ।',
        hi: '“अन्य” का निर्वचन “न आनेयः” (अर्थात् उससे भिन्न, एकरूप न लाया जा सकने वाला) है ।',
        kn: '“ಅನ್ಯ” ಎಂದರೆ “ನ ಆನೇಯಃ” — ಒಂದೇ ವಸ್ತುವೆಂದು ಕರೆತರಲಾಗದ, ಭಿನ್ನವಾದುದು ಎಂದು ಯಾಸ್ಕರ ನಿರ್ವಚನ.',
      },
    },
    {
      id: 'citta', kind: 'etymology', section: '1.6',
      stems: ['चित्त'], compounds: ['मच्चित्त', 'यतचित्त', 'यतचित्तात्मन्', 'यतचित्तेन्द्रियक्रिय'], cat: 'subanta',
      headDev: 'चित्तम्',
      mula: 'चित्तं चेततेः ।',
      gloss: {
        en: 'Citta (mind/consciousness) is derived from the verbal root √cit (to perceive, know, be aware).',
        dev: '“चित्तम्” इति चेततेः (√चित् संज्ञाने / अवगमने) निष्पन्नम् ।',
        hi: '“चित्त” की व्युत्पत्ति चेततेः (√चित् — बोध करना, जानना) धातु से हुई है ।',
        kn: '“ಚಿತ್ತ” ಶಬ್ದವು ತಿಳಿಯುವುದು/ಅರಿವಾಗುವುದು ಎಂಬರ್ಥದ ‘ಚಿತ್’ ಧಾತುವಿನಿಂದ (‘ಚೇತತೇಃ’) ಹುಟ್ಟಿದೆ.',
      },
    },
    {
      id: 'vara', kind: 'etymology', section: '1.7',
      stems: ['वर'], cat: 'subanta',
      headDev: 'वरः',
      mula: 'वरो वरयितव्यो भवति ।',
      gloss: {
        en: 'Vara (“best / boon / noble”) means “that which is worthy to be chosen or sought” (from √vṛ).',
        dev: '“वरः” इति वरयितव्यः (श्रेष्ठात् वरणीयः, √वृ धातोः) इति यास्कवचनम् ।',
        hi: '“वर” (श्रेष्ठ / वरदान) वह है जो वरण करने (चुनने) योग्य हो (√वृ धातु) ।',
        kn: '“ವರ” (ಶ್ರೇಷ್ಠ/ವರದಾನ) ಎಂದರೆ ವರಿಸಲು ಅಥವಾ ಆಯ್ದುಕೊಳ್ಳಲು ಯೋಗ್ಯವಾದುದು (‘ವರಯಿತವ್ಯಃ’) ಎಂದು ಯಾಸ್ಕರು ವಿವರಿಸುತ್ತಾರೆ.',
      },
    },
    {
      id: 'dakshina', kind: 'etymology', section: '1.7',
      stems: ['दक्षिणा', 'दक्षिण'], compounds: ['अदक्षिण', 'दक्षिणायन'], cat: 'subanta',
      headDev: 'दक्षिणा / दक्षिणः',
      mula: 'दक्षिणा दक्षतेः समर्थयतिकर्मणः । … दाशतेर्वा स्याद् दानकर्मणः ।',
      gloss: {
        en: 'Dakṣiṇā/dakṣiṇa comes from √dakṣ (to make complete/capable) or √dāś (to give generously).',
        dev: '“दक्षिणा” दक्षतेः (समर्थीकरणे) अथवा दाशतेः (दानकर्मणः) व्युत्पद्यते ।',
        hi: '“दक्षिणा / दक्षिण” शब्द दक्षतेः (सक्षम/पूर्ण करना) या दाशतेः (दान देना) से व्युत्पन्न है ।',
        kn: '“ದಕ್ಷಿಣಾ/ದಕ್ಷಿಣ” ಶಬ್ದವು ಸಮರ್ಥಗೊಳಿಸುವ ‘ದಕ್ಷ್’ ಧಾತುವಿನಿಂದ ಅಥವಾ ದಾನ ನೀಡುವ ‘ದಾಶ್’ ಧಾತುವಿನಿಂದ ಬಂದಿದೆ.',
      },
    },
    {
      id: 'dish', kind: 'etymology', section: '1.7',
      stems: ['दिश्', 'दिशा'], cat: 'subanta',
      headDev: 'दिक् (दिश्)',
      mula: 'दिशमभिप्रेत्य । दिग्घस्तप्रकृतिर्दक्षिणो हस्तः ।',
      gloss: {
        en: 'Yāska links direction (diś) with the right hand (dakṣiṇo hastaḥ) used as the natural orientation marker.',
        dev: 'दिशम् अभिप्रेत्य “दिग्घस्तप्रकृतिः दक्षिणो हस्तः” इति दिग्-हस्तयोः सम्बन्धं यास्कः दर्शयति ।',
        hi: 'यास्क दिशा (दिश्) और दाहिने हाथ (दक्षिण हस्त) के प्राकृतिक अभिमुख संबंध को दर्शाते हैं ।',
        kn: 'ದಿಕ್ಕು (‘ದಿಶ್’) ಮತ್ತು ಬಲಗೈ (‘ದಕ್ಷಿಣ ಹಸ್ತ’) ನಡುವಿನ ನೈಸರ್ಗಿಕ ದಿಕ್ಸೂಚಕ ಸಂಬಂಧವನ್ನು ಯಾಸ್ಕರು ಇಲ್ಲಿ ವಿವರಿಸುತ್ತಾರೆ.',
      },
    },
    {
      id: 'hasta', kind: 'etymology', section: '1.7',
      stems: ['हस्त'], compounds: ['चक्रहस्त'], cat: 'subanta',
      headDev: 'हस्तः',
      mula: 'हस्तो हन्तेः । प्राशुर्हनने ।',
      gloss: {
        en: 'Hasta (hand) is derived by Yāska from √han (to strike/act swiftly), being swift in action.',
        dev: '“हस्तः” इति हन्तेः (√हन् धातोः) — हनने / कर्मणि प्राशुः (वेगवान्) इति यास्कमतम् ।',
        hi: 'यास्क “हस्त” की व्युत्पत्ति √हन् धातु से बताते हैं — जो क्रिया या प्रहार में तीव्र हो ।',
        kn: '“ಹಸ್ತ” (ಕೈ) ಶಬ್ದವನ್ನು ಯಾಸ್ಕರು ಕ್ರಿಯೆಯಲ್ಲಿ/ಪ್ರಹಾರದಲ್ಲಿ ವೇಗವಾಗಿರುವುದರಿಂದ ‘ಹನ್’ ಧಾತುವಿನಿಂದ ವ್ಯುತ್ಪನ್ನಗೊಳಿಸುತ್ತಾರೆ.',
      },
    },
    {
      id: 'bhaga', kind: 'etymology', section: '1.7',
      stems: ['भग', 'भगवत्'], cat: 'subanta',
      headDev: 'भगः / भगवान्',
      mula: 'भगो भजतेः ।',
      gloss: {
        en: 'Bhaga (auspicious fortune/majesty, basis of Bhagavat) is derived from √bhaj (to share, apportion, adore).',
        dev: '“भगः” भजतेः (√भज् सेवायां/विभागे) व्युत्पन्नः — यतः “भगवान्” इति पदम् ।',
        hi: '“भग” (ऐश्वर्य/सौभाग्य, जिससे “भगवान्” बनता है) भजतेः (√भज् धातु) से व्युत्पन्न है ।',
        kn: '“ಭಗ” (ಐಶ್ವರ್ಯ/ಸೌಭಾಗ್ಯ — “ಭಗವಾನ್” ಶಬ್ದದ ಮೂಲ) ಎಂಬುದು ‘ಭಜ್’ ಧಾತುವಿನಿಂದ (‘ಭಜತೇಃ’) ಹುಟ್ಟಿದೆ.',
      },
    },
    {
      id: 'brihat', kind: 'etymology', section: '1.7',
      stems: ['बृहत्'], compounds: ['बृहत्सामन्', 'बृहत्साम'], cat: 'subanta',
      headDev: 'बृहत्',
      mula: 'बृहदिति महतो नामधेयम् । परिवृढं भवति ।',
      gloss: {
        en: 'Bṛhat is a name for “great/immense,” glossed as parivṛḍham — fully expanded and abundant on all sides.',
        dev: '“बृहत्” इति महतः नाम — “परिवृढं भवति” (सर्वतः समृद्धम्, पूर्णम्) इति यास्कवचनम् ।',
        hi: '“बृहत्” महानता का नाम है — जो चारों ओर से पूर्ण और परिवृढ (विस्तृत) हो ।',
        kn: '“ಬೃಹತ್” ಎಂಬುದು ಮಹತ್ತಾದುದರ ಹೆಸರು — ಎಲ್ಲ ಕಡೆಯಿಂದಲೂ ವಿಸ್ತಾರವಾಗಿ ತುಂಬಿರುವುದು (‘ಪರಿವೃಢ’) ಎಂದು ಯಾಸ್ಕರ ಅರ್ಥ.',
      },
    },
    {
      id: 'vira', kind: 'etymology', section: '1.7',
      stems: ['वीर'], compounds: ['नरलोकवीर', 'योधवीर'], cat: 'subanta',
      headDev: 'वीरः',
      mula: 'वीरो वीरयत्यमित्रान् । वेतेर्वा स्याद्गतिकर्मणः । वीर्यतेर्वा ।',
      gloss: {
        en: 'Vīra (hero) is one who routs/overpowers foes, or from √vī (to move forth) / √vīrya (valour).',
        dev: 'यः अमित्रान् वीरयति (विद्रावयति) स वीरः; वेतेः (गतिकर्मणः) वीर्यतेर्वा व्युत्पन्नः ।',
        hi: 'जो शत्रुओं को परास्त करे वह “वीर” है; यह √वी (गति) या वीर्य से भी व्युत्पन्न माना गया है ।',
        kn: 'ಶತ್ರುಗಳನ್ನು ಹಿಮ್ಮೆಟ್ಟಿಸುವವನು ‘ವೀರ’; ಅಥವಾ ‘ವೀ’ (ಗತಿ) ಹಾಗೂ ‘ವೀರ್ಯ’ ಧಾತುಗಳಿಂದಲೂ ವ್ಯುತ್ಪನ್ನವೆಂದು ಯಾಸ್ಕರು ಹೇಳುತ್ತಾರೆ.',
      },
    },
    {
      id: 'rc', kind: 'etymology', section: '1.8',
      stems: ['ऋच्'], cat: 'subanta',
      headDev: 'ऋक् (ऋच्)',
      mula: 'ऋगर्चनी ।',
      gloss: {
        en: 'Ṛc (Vedic hymn-verse, cf. BG 9.17) is derived from √arc — “that which praises/worships.”',
        dev: '“ऋक्” अर्चनी (√अर्च् पूजायाम् — स्तुतिरूपा) इति यास्कनिर्वचनम् ।',
        hi: '“ऋक्” (गीता ९.१७) का निर्वचन अर्चनी (जिससे स्तुति/पूजा की जाती है, √अर्च्) है ।',
        kn: '“ಋಕ್” (ಗೀತಾ ೯.೧೭) ಎಂಬುದು ಸ್ತುತಿಸುವ/ಪೂಜಿಸುವ ‘ಅರ್ಚ್’ ಧಾತುವಿನಿಂದ (‘ಅರ್ಚನೀ’) ಹುಟ್ಟಿದ ಮಂತ್ರಪದ್ಯ.',
      },
    },
    {
      id: 'gayatri', kind: 'etymology', section: '7.12', focus: 'chandas_nirukta',
      focusLabel: { en: 'Mantra & Metres', dev: 'मन्त्र-छन्दोनिर्वचनम्', hi: 'मंत्र-छंद निर्वचन', kn: 'ಮಂತ್ರ · ಛಂದಸ್ಸು ನಿರ್ವಚನ' },
      stems: ['गायत्र', 'गायत्री'], cat: 'subanta',
      headDev: 'गायत्रम् / गायत्री',
      mula: 'गायत्री गायतेः स्तुतिकर्मणः । त्रिगमना वा विपरीता ।',
      gloss: {
        en: 'Gāyatrī (cf. BG 10.35; also 1.8) comes from √gai (singing praise) or from its three-footed stride (trigamanā).',
        dev: '“गायत्री” (गीता १०.३५; नि. १.८ अपि) गायतेः स्तुतिकर्मणः अथवा त्रिगमनात् (त्रिपादात्) व्युत्पन्ना ।',
        hi: '“गायत्री” (गीता १०.३५; नि. १.८ भी) स्तुति-अर्थक √गै धातु या तीन पादों की गति (त्रिगमना) से व्युत्पन्न है ।',
        kn: '“ಗಾಯತ್ರೀ” (ಗೀತಾ ೧೦.೩೫; ನಿ. ೧.೮ರಲ್ಲೂ) ಸ್ತುತ್ಯರ್ಥಕ ‘ಗೈ’ ಧಾತುವಿನಿಂದ ಅಥವಾ ಮೂರು ಪಾದಗಳ ಗತಿಯಿಂದ (‘ತ್ರಿಗಮನಾ’) ಬಂದಿದೆ.',
      },
    },
    {
      id: 'brahman', kind: 'etymology', section: '1.8',
      stems: ['ब्रह्मन्', 'ब्रह्म', 'ब्रह्मा'],
      compounds: ['ब्रह्मनिर्वाण', 'ब्रह्मोद्भव', 'ब्रह्माग्नि', 'ब्रह्मकर्मसमाधि', 'ब्रह्मभूत', 'ब्रह्मयोगयुक्तात्मन्', 'ब्रह्मचर्य', 'ब्रह्मसूत्रपद'],
      cat: 'subanta',
      headDev: 'ब्रह्म / ब्रह्मा',
      mula: 'ब्रह्मा परिवृढः श्रुततः । ब्रह्म परिवृढं सर्वतः ।',
      gloss: {
        en: 'Brahman is glossed as “parivṛḍhaṃ sarvataḥ” — boundless and full on every side (harmonizing seamlessly with Madhva’s teaching of Bhagavān as guṇa-pūrṇa).',
        dev: '“ब्रह्म परिवृढं सर्वतः” (सर्वतः पूर्णम्, अनन्तगुणसमृद्धम्) इति यास्कवचनम् — एतत् श्रीमध्वाचार्यस्य गुणपूर्णत्वसिद्धान्तेन सम्यक् सङ्गच्छते ।',
        hi: 'यास्क कहते हैं: “ब्रह्म परिवृढं सर्वतः” — सब ओर से पूर्ण व अनन्त; यह श्री मध्वाचार्य के गुणपूर्णत्व सिद्धांत के सर्वथा अनुकूल है ।',
        kn: '“ಬ್ರಹ್ಮ ಪರಿವೃಢಂ ಸರ್ವತಃ” — ಎಲ್ಲ ಕಡೆಯಿಂದಲೂ ಪರಿಪೂರ್ಣವಾದುದು ಎಂದು ಯಾಸ್ಕರ ವಚನ; ಇದು ಶ್ರೀ ಮಧ್ವಾಚಾರ್ಯರ ಗುಣಪೂರ್ಣತ್ವ ಸಿದ್ಧಾಂತದೊಂದಿಗೆ ಪೂರ್ಣವಾಗಿ ಹೊಂದಿಕೊಳ್ಳುತ್ತದೆ.',
      },
    },
    {
      id: 'akshi', kind: 'etymology', section: '1.9', focus: 'agrayana',
      focusLabel: { en: 'Āgrāyaṇa', dev: 'आग्रायणः', hi: 'आग्रायण', kn: 'ಆಗ್ರಾಯಣ' },
      stems: ['अक्षि'], compounds: ['अक्षिशिरोमुख'], cat: 'subanta',
      headDev: 'अक्षि',
      mula: 'अक्षि चष्टेः । अनक्तेरित्याग्रायणः ।',
      gloss: {
        en: 'Akṣi (eye) is derived from √cakṣ (to see) by Yāska, or from √añj (to be clear/anointed) according to Āgrāyaṇa.',
        dev: '“अक्षि” चष्टेः (√चक्ष् दर्शने) इति यास्कः; अनक्तेः (√अञ्ज् व्यक्तिमर्षणकान्तिगतिषु) इति आग्रायणः ।',
        hi: 'यास्क “अक्षि” (आँख) को √चक्ष् (देखना) से, तथा आग्रायण इसे √अञ्ज् (व्यक्त/स्पष्ट होना) से व्युत्पन्न मानते हैं ।',
        kn: '“ಅಕ್ಷಿ” (ಕಣ್ಣು) ಶಬ್ದವನ್ನು ಯಾಸ್ಕರು ‘ಚಕ್ಷ್’ (ನೋಡು) ಧಾತುವಿನಿಂದಲೂ, ಆಗ್ರಾಯಣರು ‘ಅಞ್ಜ್’ ಧಾತುವಿನಿಂದಲೂ ವ್ಯುತ್ಪನ್ನಗೊಳಿಸುತ್ತಾರೆ.',
      },
    },
    {
      id: 'karna', kind: 'etymology', section: '1.9', focus: 'agrayana',
      focusLabel: { en: 'Āgrāyaṇa', dev: 'आग्रायणः', hi: 'आग्रायण', kn: 'ಆಗ್ರಾಯಣ' },
      stems: ['कर्ण'], compounds: ['विकर्ण'], cat: 'subanta',
      headDev: 'कर्णः',
      mula: 'कर्णः कृन्ततेः । निकृत्तद्वारो भवति । ऋच्छतेरित्याग्रायणः ।',
      gloss: {
        en: 'Karṇa (ear; also the epic hero’s name in BG 1.8, 11.34) comes from √kṛt (an aperture cut open), or from √ṛcch (reaching) per Āgrāyaṇa.',
        dev: '“कर्णः” कृन्ततेः (निकृत्तद्वारत्वाद्); ऋच्छतेः (√ऋच्छ्) इति आग्रायणः (गीतायां १.८, ११.३४ वीरनामत्वेनापि प्रसिद्धः) ।',
        hi: '“कर्ण” (कान; गीता १.८, ११.३४ में वीर का नाम भी) √कृत् (कटा हुआ द्वार) या आग्रायण के अनुसार √ऋच्छ् से व्युत्पन्न है ।',
        kn: '“ಕರ್ಣ” (ಕಿವಿ; ಗೀತಾ ೧.೮, ೧೧.೩೪ರಲ್ಲಿ ವೀರನ ಹೆಸರೂ ಹೌದು) ‘ಕೃತ್’ ಧಾತುವಿನಿಂದ (ಕತ್ತರಿಸಿದ ದ್ವಾರ) ಅಥವಾ ಆಗ್ರಾಯಣರ ಮತದಂತೆ ‘ಋಚ್ಛ್’ ಧಾತುವಿನಿಂದ ಬಂದಿದೆ.',
      },
    },
    {
      id: 'gir', kind: 'etymology', section: '1.10',
      stems: ['गिर्', 'गीर्'], cat: 'subanta',
      headDev: 'गीः (गिर्)',
      mula: 'गिरो गृणातेः ।',
      gloss: {
        en: 'Giraḥ (words/praises, cf. BG 10.25 “girām”) comes from √gṝ (to invoke, utter, praise).',
        dev: '“गिरः” (स्तुतयः वा वाचः — गीता १०.२५ “गिराम्”) गृणातेः (√गॄ शब्दे/स्तुतौ) व्युत्पन्नम् ।',
        hi: '“गिरः” (वाणी/स्तुति — गीता १०.२५ “गिराम्”) गृणातेः (√गॄ धातु — उच्चारण/स्तुति करना) से बना है ।',
        kn: '“ಗಿರಃ” (ಮಾತು/ಸ್ತುತಿ — ಗೀತಾ ೧೦.೨೫ “ಗಿರಾಮ್”) ಎಂಬುದು ‘ಗೄ’ ಧಾತುವಿನಿಂದ (‘ಗೃಣಾತೇಃ’) ವ್ಯುತ್ಪನ್ನವಾಗಿದೆ.',
      },
    },
    {
      id: 'naraka', kind: 'etymology', section: '1.11',
      stems: ['नरक'], cat: 'subanta',
      headDev: 'नरकः',
      mula: 'नरकं न्यर्कं नीचैर्गमनम् । नास्मिन् रमणं स्थानमल्पमप्यस्तीति वा ।',
      gloss: {
        en: 'Naraka (hell) is nyarka (a downward plunge), or a place where there is not even the slightest delight (na-ramana).',
        dev: '“नरकः” इति न्यर्कं नीचैर्गमनम्, अथवा यस्मिन् अल्पमपि रमणं सुखं नास्ति स नरकः ।',
        hi: '“नरक” या तो नीचे की ओर पतन (न्यर्क) है, या वह स्थान जहाँ तनिक भी रमण (सुख) न हो ।',
        kn: '“ನರಕ” ಎಂದರೆ ಕೆಳಗೆ ಹೋಗುವ ದುರ್ಗತಿ (‘ನ್ಯರ್ಕ’) ಅಥವಾ ಸ್ವಲ್ಪವೂ ಆನಂದ (‘ರಮಣ’) ಇಲ್ಲದ ಸ್ಥಳ.',
      },
    },
    {
      id: 'purusha', kind: 'etymology', section: '2.3', focus: 'ekapada_anupadesha',
      focusLabel: { en: 'Compounds & Etymology', dev: 'एकपदानुपदेशः', hi: 'एकपद उपदेश निषेध', kn: 'ಏಕಪದ ಉಪದೇಶ ನಿಷೇಧ' },
      stems: ['पुरुष', 'पूरुष'], compounds: ['पुरुषोत्तम', 'पुरुषर्षभ', 'पुरुषव्याघ्र'], cat: 'subanta',
      headDev: 'पुरुषः / पूरुषः',
      mula: 'पुरुषः पुरिषादः । पुरिशयः । पूरयतेर्वा । पूरयत्यन्तरित्यन्तरपुरुषमभिप्रेत्य ।',
      gloss: {
        en: 'Yāska derives puruṣa as puri-śaya (“dwelling in the city/body”) or from √pṝ (“filling from within,” referring to the indwelling inner Person — cf. 1.1, 1.12, 1.13).',
        dev: 'यास्कः “पुरुषः” इति पदं “पुरिशयः” (पुरि देहे शेते) अथवा पूरयतेः (अन्तः सर्वं पूरयति — अन्तर्यामिन्) इति निर्वक्ति (नि. १.१, १.१२, १.१३ अपि) ।',
        hi: 'यास्क “पुरुष” को “पुरिशय” (शरीर-पुरी में निवास करने वाला) अथवा पूरयतेः (भीतर पूर्ण रूप से भरने वाला — अंतर्यामी पुरुष) से व्युत्पन्न बताते हैं (नि. १.१, १.१२, १.१३ भी) ।',
        kn: '“ಪುರುಷ” ಶಬ್ದವನ್ನು ಯಾಸ್ಕರು “ಪುರಿಶಯ” (ದೇಹ-ಪುರಿಯಲ್ಲಿ ನೆಲೆಸಿರುವವನು) ಅಥವಾ ಒಳಗನ್ನು ತುಂಬುವ ಅಂತರ್ಯಾಮಿ (‘ಪೂರಯತೇಃ’) ಎಂದು ನಿರ್ವಚಿಸುತ್ತಾರೆ (ನಿ. ೧.೧, ೧.೧೨, ೧.೧೩ ಸಹ).',
      },
    },
    {
      id: 'ashva', kind: 'etymology', section: '1.12', focus: 'gargya_purvapaksha',
      focusLabel: { en: 'Gārgya’s Objections', dev: 'गार्ग्यपूर्वपक्षः', hi: 'गार्ग्य पूर्वपक्ष', kn: 'ಗಾರ್ಗ್ಯನ ಪೂರ್ವಪಕ್ಷ' },
      stems: ['अश्व'], cat: 'subanta',
      headDev: 'अश्वः',
      mula: 'यः कश्चाध्वानमश्नुवीताश्वः स वचनीयः स्यात् ।',
      gloss: {
        en: 'Cited in the famous Śākaṭāyana–Gārgya debate: etymologically aśva (horse) comes from √aś (to cover/traverse distance).',
        dev: 'शाकटायन-गार्ग्यवादे प्रसिद्धमुदाहरणम् — अध्वानम् अश्नुते (व्याप्नोति) इति अश्वः (√अश् धातोः) ।',
        hi: 'शाकटायन-गार्ग्य विवाद का प्रसिद्ध उदाहरण — जो मार्ग को पार करे (√अश् व्याप्नोति) वह अश्व है ।',
        kn: 'ಶಾಕಟಾಯನ-ಗಾರ್ಗ್ಯ ವಾದದ ಪ್ರಸಿದ್ಧ ಉದಾಹರಣೆ — ದಾರಿಯನ್ನು ವ್ಯಾಪಿಸಿ ಸಾಗುವವನು (‘ಅಧ್ವಾನಮ್ ಅಶ್ನುವೀತ’) ಅಶ್ವ.',
      },
    },
    {
      id: 'prithivi', kind: 'etymology', section: '1.14', focus: 'yaska_siddhanta',
      focusLabel: { en: 'Yāska’s Defence', dev: 'यास्कसिद्धान्तः', hi: 'यास्क सिद्धांत', kn: 'ಯಾಸ್ಕ ಸಿದ್ಧಾಂತ' },
      stems: ['पृथिवी', 'पृथ्वी'], compounds: ['पृथिवीपति', 'द्यावापृथिवी'], cat: 'subanta',
      headDev: 'पृथिवी',
      mula: 'प्रथनात्पृथिवीत्याहुः । … अथ वै दर्शनेन पृथुः ।',
      gloss: {
        en: 'Earth is called pṛthivī from spreading out (√prath); to Gārgya’s objection (1.13), Yāska replies that it is visibly broad (pṛthu) to sight.',
        dev: 'प्रथनात् (विस्तारात् √प्रथ्) पृथिवी; गार्ग्याक्षेपं (१.१३) प्रत्युच्य यास्कः “दर्शनेन पृथुः” इति समाधत्ते (१.१४) ।',
        hi: 'विस्तार (√प्रथ्) के कारण पृथ्वी “पृथिवी” है; गार्ग्य की आपत्ति (१.१३) पर यास्क कहते हैं कि यह प्रत्यक्षतः विस्तृत (पृथु) दिखती है ।',
        kn: 'ಹರಡಿರುವುದರಿಂದ (‘ಪ್ರಥನಾತ್’) ಪೃಥಿವೀ; ಗಾರ್ಗ್ಯನ ಆಕ್ಷೇಪಕ್ಕೆ (೧.೧೩) “ನೋಡಲು ವಿಶಾಲವಾಗಿದೆ (‘ಪೃಥು’)” ಎಂದು ಯಾಸ್ಕರು ಉತ್ತರಿಸುತ್ತಾರೆ.',
      },
    },
    {
      id: 'satya', kind: 'etymology', section: '3.13', focus: 'yaska_siddhanta',
      focusLabel: { en: 'Yāska’s Defence', dev: 'यास्कसिद्धान्तः', hi: 'यास्क सिद्धांत', kn: 'ಯಾಸ್ಕ ಸಿದ್ಧಾಂತ' },
      stems: ['सत्य'], cat: 'subanta',
      headDev: 'सत्यम्',
      mula: 'सत्यं कस्मात् । सत्सु तायते । सत्प्रभवं भवतीति वा ।',
      gloss: {
        en: 'In 3.13 Yāska derives satya as “extended among the good/real” (satsu tāyate) or “born of the real” (sat-prabhavam). (Earlier in 1.13–1.14, Gārgya cites Śākaṭāyana’s forced split in the famous methodology debate.)',
        dev: 'नि. ३.१३ मध्ये “सत्सु तायते” (सत्सु विस्तीर्णम्) अथवा “सत्प्रभवम्” इति यास्कनिर्वचनम् । (पूर्वं १.१३–१.१४ मध्ये शाकटायन-गार्ग्यवादेऽपि चर्चिता ।)',
        hi: 'नि. ३.१३ में यास्क “सत्य” को “सत्सु तायते” (सज्जनों/सत् में विस्तृत) या “सत्प्रभवम्” (सत् से उत्पन्न) कहते हैं (१.१३–१.१४ के प्रसिद्ध वाद में भी चर्चित) ।',
        kn: 'ನಿರುಕ್ತ ೩.೧೩ರಲ್ಲಿ “ಸತ್ಸು ತಾಯತೇ” (ಸತ್ಪುರುಷರಲ್ಲಿ/ಸತ್‌ನಲ್ಲಿ ಹರಡಿರುವುದು) ಅಥವಾ “ಸತ್ಪ್ರಭವ” ಎಂದು ಯಾಸ್ಕರು ನಿರ್ವಚಿಸುತ್ತಾರೆ (೧.೧೩–೧.೧೪ರ ವಾದದಲ್ಲೂ ಚರ್ಚಿತ).',
      },
    },
    {
      id: 'sthanu', kind: 'etymology', section: '1.18', focus: 'sthanu_bharahara',
      focusLabel: { en: 'Sthāṇur Bhārahāraḥ', dev: 'स्थाणुरयं भारहारः', hi: 'स्थाणुरयं भारहारः', kn: 'ಸ್ಥಾಣುರ್ಭಾರಹಾರಃ' },
      stems: ['स्थाणु'], cat: 'subanta',
      headDev: 'स्थाणुः',
      mula: 'स्थाणुस्तिष्ठतेः ।',
      gloss: {
        en: 'Sthāṇu (“immovable pillar/post,” cf. BG 2.24 of the unchanging Ātman) comes from √sthā (to stand firm). In Nirukta 1.18, a rote reciter without understanding is compared to a pillar bearing a burden.',
        dev: '“स्थाणुः” तिष्ठतेः (√स्था गतिनिवृत्तौ — गीता २.२४)। नि. १.१८ मध्ये अर्थमजानन् वेदपाठी भारवाहक-स्थाणुना उपमितः ।',
        hi: '“स्थाणु” (अचल स्तंभ — गीता २.२४) √स्था धातु से बना है । नि. १.१८ में बिना अर्थ जाने रटने वाले की तुलना भार ढोने वाले स्थाणु से की गई है ।',
        kn: '“ಸ್ಥಾಣು” (ಅಚಲ ಕಂಬ — ಗೀತಾ ೨.೨೪) ‘ಸ್ಥಾ’ ಧಾತುವಿನಿಂದ (‘ತಿಷ್ಠತೇಃ’) ಹುಟ್ಟಿದೆ. ನಿರುಕ್ತ ೧.೧೮ರಲ್ಲಿ ಅರ್ಥ ತಿಳಿಯದ ಪಾಠಕನನ್ನು ಭಾರ ಹೊರುವ ಕಂಬಕ್ಕೆ ಹೋಲಿಸಲಾಗಿದೆ.',
      },
    },
    {
      id: 'artha', kind: 'etymology', section: '1.18',
      stems: ['अर्थ'], cat: 'subanta',
      headDev: 'अर्थः',
      mula: 'अर्थोऽर्तेः । अरणस्थो वा ।',
      gloss: {
        en: 'Artha (meaning/purpose/object) is derived from √ṛ (that toward which one moves/aims) or as araṇa-stha (what is approached/attained).',
        dev: '“अर्थः” अर्तेः (√ऋ गतौ/प्रापणे) अथवा अरणस्थः (गन्तव्यः/आश्रयणीयः) इति यास्कनिर्वचनम् ।',
        hi: '“अर्थ” शब्द √ऋ धातु (जिसकी ओर गति हो/जो प्राप्त किया जाए) या “अरणस्थ” से व्युत्पन्न है ।',
        kn: '“ಅರ್ಥ” ಶಬ್ದವು ‘ಋ’ ಧಾತುವಿನಿಂದ (‘ಅರ್ತೇಃ’ — ಯಾವುದರ ಕಡೆಗೆ ಸಾಗುತ್ತೇವೆಯೋ ಅದು) ಅಥವಾ ‘ಅರಣಸ್ಥ’ದಿಂದ ವ್ಯುತ್ಪನ್ನವಾಗಿದೆ.',
      },
    },
    {
      id: 'mrga', kind: 'etymology', section: '1.20',
      stems: ['मृग'], compounds: ['मृगेन्द्र'], cat: 'subanta',
      headDev: 'मृगः',
      mula: 'मृगो मार्ष्टेर्गतिकर्मणः ।',
      gloss: {
        en: 'Mṛga (wild beast/deer, cf. BG 10.30 mṛgāṇām / mṛgendraḥ) is derived from √mṛj in the sense of swift movement.',
        dev: '“मृगः” (गीता १०.३० “मृगाणां मृगेन्द्रः”) मार्ष्टेः गतिकर्मणः (वेगगमनात्) व्युत्पन्नः ।',
        hi: '“मृग” (गीता १०.३० “मृगेन्द्र”) की व्युत्पत्ति गति अर्थ वाली √मृज् (मार्ष्टेः) धातु से की गई है ।',
        kn: '“ಮೃಗ” (ಗೀತಾ ೧೦.೩೦ “ಮೃಗಾಣಾಂ ಮೃಗೇಂದ್ರಃ”) ಶಬ್ದವು ವೇಗದ ಚಲನೆಯ ಅರ್ಥದ ‘ಮೃಜ್’ ಧಾತುವಿನಿಂದ (‘ಮಾರ್ಷ್ಟೇಃ’) ಬಂದಿದೆ.',
      },
    },
    {
      id: 'bhima_bhishma', kind: 'etymology', section: '1.20',
      stems: ['भीष्म', 'भीम'],
      compounds: ['भीमार्जुनसम', 'भीमाभिरक्षित', 'भीमकर्मन्', 'भीष्माभिरक्षित', 'भीष्मद्रोणप्रमुख'],
      cat: null,
      headDev: 'भीमः / भीष्मः',
      mula: 'भीमो बिभ्यत्यस्मात् । भीष्मोऽप्येतस्मादेव ।',
      gloss: {
        en: 'Both Bhīma and Bhīṣma (central Gītā warriors!) are explicitly etymologized by Yāska from √bhī — “one whom adversaries fear.”',
        dev: '“भीमः” “भीष्मः” च उभौ (गीताप्रसिद्धौ वीरौ) यस्माद् बिभ्यति (√भी भये) इति साक्षात् यास्केन निर्वुक्तौ ।',
        hi: 'महाभारत व गीता के दोनों प्रसिद्ध वीर “भीम” और “भीष्म” यास्क द्वारा सीधे √भी (भय) धातु से निर्वुक्त हैं — जिनसे शत्रु डरते हैं ।',
        kn: 'ಗೀತೆಯ ಪ್ರಸಿದ್ಧ ವೀರರಾದ “ಭೀಮ” ಮತ್ತು “ಭೀಷ್ಮ” ಇಬ್ಬರ ಹೆಸರುಗಳನ್ನೂ ಯಾಸ್ಕರು ‘ಭೀ’ ಧಾತುವಿನಿಂದ (ಯಾರಿಗೆ ಶತ್ರುಗಳು ಹೆದರುತ್ತಾರೋ ಅವರು) ನೇರವಾಗಿ ನಿರ್ವಚಿಸಿದ್ದಾರೆ.',
      },
    },

    /* ── 8 Prototypical & Doctrinal Concept Bridges (kind: 'concept') ── */
    {
      id: 'gau', kind: 'etymology', section: '2.5', focus: 'gau_bahvartha',
      focusLabel: { en: 'Polysemy of Gauḥ', dev: 'गौरिति बहुविधार्थः', hi: 'गौः बहुविधार्थ', kn: '‘ಗೌಃ’ ಬಹ್ವರ್ಥಗಳು' },
      stems: ['गो'], cat: 'subanta',
      headDev: 'गौः (गो)',
      mula: 'गौरिति पृथिव्या नामधेयम् । यद् दूरं गता भवति । … अथापि पशुनामेह भवत्येतस्मादेव ।',
      gloss: {
        en: 'Polysemous classic of the Nirukta: go names both the earth (BG 15.13 gām — “going far”) and the cow (BG 5.18 gavi — paired right beside hastini as in 1.1).',
        dev: 'निरुक्ते बहुविधार्थपदम् — “गो” इति पृथिव्याः (गीता १५.१३ “गाम्”) पशोश्च (गीता ५.१८ “गवि”) नामधेयम्, गतिकर्मणः (√गम्) व्युत्पन्नम् ।',
        hi: 'निरुक्त का बहुअर्थी शब्द — “गो” पृथ्वी (गीता १५.१३ “गाम्”) और गौ (गीता ५.१८ “गवि”, हस्तिनि के साथ) दोनों का नाम है ।',
        kn: 'ನಿರುಕ್ತದ ಬಹ್ವರ್ಥ ಪದ — “ಗೋ” ಎಂಬುದು ಭೂಮಿ (ಗೀತಾ ೧೫.೧೩ “ಗಾಮ್”) ಮತ್ತು ಹಸು (ಗೀತಾ ೫.೧೮ “ಗವಿ”, ‘ಹಸ್ತಿನಿ’ ಪದದೊಂದಿಗೆ) ಎರಡಕ್ಕೂ ಹೆಸರಾಗಿದೆ.',
      },
    },
    {
      id: 'hastin', kind: 'concept', section: '1.1', focus: 'bhava_sattva',
      focusLabel: { en: 'Becoming vs Being', dev: 'भावः सत्त्वं च', hi: 'भाव व सत्त्व', kn: 'ಭಾವ ಮತ್ತು ಸತ್ತ್ವ' },
      stems: ['हस्तिन्'], cat: 'subanta',
      headDev: 'हस्ती (हस्तिन्)',
      mula: 'अद इति सत्त्वानामुपदेशः । गौरश्वः पुरुषो हस्तीति ।',
      gloss: {
        en: 'Yāska’s classic quartet of concrete nouns (sattva) is gauḥ, aśvaḥ, puruṣaḥ, hastī — strikingly, BG 5.18 pairs gavi and hastini in a single verse!',
        dev: 'यास्कस्य सत्त्वोदाहरणचतुष्टयम् — “गौरश्वः पुरुषो हस्तीति”; गीतायां ५.१८ श्लोके “गवि हस्तिनि” इति युग्मं दृश्यते !',
        hi: 'यास्क के चार प्रतिनिधि संज्ञा उदाहरण “गौः, अश्वः, पुरुषः, हस्ती” हैं — और गीता ५.१८ में “गवि” व “हस्तिनि” एक साथ आए हैं!',
        kn: 'ಯಾಸ್ಕರ ನಾಲ್ಕು ಪ್ರಮುಖ ನಾಮಪದ ಉದಾಹರಣೆಗಳು — “ಗೌಃ, ಅಶ್ವಃ, ಪುರುಷಃ, ಹಸ್ತೀ”. ಗೀತಾ ೫.೧೮ರಲ್ಲಿ “ಗವಿ” ಮತ್ತು “ಹಸ್ತಿನಿ” ಒಂದೇ ಶ್ಲೋಕದಲ್ಲಿ ಬಂದಿವೆ!',
      },
    },
    {
      id: 'bhava', kind: 'concept', section: '1.1', focus: 'bhava_sattva',
      focusLabel: { en: 'Becoming vs Being', dev: 'भावः सत्त्वं च', hi: 'भाव व सत्त्व', kn: 'ಭಾವ ಮತ್ತು ಸತ್ತ್ವ' },
      stems: ['भाव'], cat: 'subanta',
      headDev: 'भावः',
      mula: 'भावप्रधानमाख्यातम् । पूर्वापरीभूतं भावमाख्यातेनाचष्टे ।',
      gloss: {
        en: 'In Nirukta 1.1, bhāva means dynamic process/becoming (predominant in verbs, ākhyāta), contrasted with static entity (sattva).',
        dev: 'नि. १.१ मध्ये “भावः” इति पूर्वापरीभूता क्रिया (आख्यातस्य प्रधानार्थः) सत्त्वाद् भिन्ना प्रदर्शिता ।',
        hi: 'निरुक्त १.१ में “भाव” का अर्थ क्रमशः होने वाली क्रिया है (जो आख्यात में प्रधान होती है), जो स्थिर “सत्त्व” से भिन्न है ।',
        kn: 'ನಿರುಕ್ತ ೧.೧ರಲ್ಲಿ “ಭಾವ” ಎಂದರೆ ಕ್ರಮವಾಗಿ ನಡೆಯುವ ಕ್ರಿಯೆ/ಆಗುವಿಕೆ (ಆಖ್ಯಾತದಲ್ಲಿ ಪ್ರಧಾನವಾದುದು); ಇದು ಸ್ಥಿರ ‘ಸತ್ತ್ವ’ಕ್ಕಿಂತ ಭಿನ್ನ.',
      },
    },
    {
      id: 'sattva', kind: 'concept', section: '1.1', focus: 'bhava_sattva',
      focusLabel: { en: 'Becoming vs Being', dev: 'भावः सत्त्वं च', hi: 'भाव व सत्त्व', kn: 'ಭಾವ ಮತ್ತು ಸತ್ತ್ವ' },
      stems: ['सत्त्व'], cat: 'subanta',
      headDev: 'सत्त्वम्',
      mula: 'सत्त्वप्रधानानि नामानि । उपक्रमप्रभृत्यपवर्गपर्यन्तं मूर्तं सत्त्वभूतं सत्त्वनामभिः ।',
      gloss: {
        en: 'In Nirukta 1.1, sattva signifies a crystallized entity/substance (predominant in nouns, nāma), distinct from flowing action (bhāva).',
        dev: 'नि. १.१ मध्ये “सत्त्वम्” इति मूर्तं द्रव्यस्वरूपं (नाम्नां प्रधानार्थः) क्रियाप्रवाहात् (“भावात्”) पृथक्कृतम् ।',
        hi: 'निरुक्त १.१ में “सत्त्व” का अर्थ मूर्त द्रव्य/वस्तु (नामपद में प्रधान) है, जो प्रवहमान क्रिया (“भाव”) से अलग है ।',
        kn: 'ನಿರುಕ್ತ ೧.೧ರಲ್ಲಿ “ಸತ್ತ್ವ” ಎಂದರೆ ಮೂರ್ತಗೊಂಡ ದ್ರವ್ಯ/ವಸ್ತು (ನಾಮಪದದಲ್ಲಿ ಪ್ರಧಾನವಾದುದು); ಇದು ಹರಿಯುವ ಕ್ರಿಯೆಯಾದ ‘ಭಾವ’ಕ್ಕಿಂತ ಭಿನ್ನ.',
      },
    },
    {
      id: 'indriya', kind: 'concept', section: '1.1', focus: 'indriyanitya_vacana',
      focusLabel: { en: 'Audumbarāyaṇa’s View', dev: 'इन्द्रियानित्यं वचनम्', hi: 'इन्द्रियानित्य वचन', kn: 'ಇಂದ್ರಿಯಾನಿತ್ಯತ್ವ' },
      stems: ['इन्द्रिय'], cat: 'subanta',
      headDev: 'इन्द्रियम्',
      mula: 'इन्द्रियानित्यं वचनमौदुम्बरायणः ।',
      gloss: {
        en: 'Audumbarāyaṇa argues speech exists only momentarily in the sense-faculties (indriya); Yāska replies (1.2) that grammar and word-classes presuppose enduring word-meaning.',
        dev: '“इन्द्रियानित्यं वचनम्” (वाक् केवलमिन्द्रियेषु क्षणिका) इति औदुम्बरायणमतम्; यास्कस्तु व्याकरणव्यवहारार्थं शब्दस्थायित्वं समर्थयति (१.२) ।',
        hi: 'औदुम्बरायण कहते हैं कि शब्द केवल इंद्रियों में क्षणिक होता है; यास्क (१.२) उत्तर देते हैं कि व्याकरण के लिए शब्द-अर्थ की स्थिरता आवश्यक है ।',
        kn: 'ಮಾತು ಕೇವಲ ಇಂದ್ರಿಯಗಳಲ್ಲಿ ಕ್ಷಣಿಕ ಎಂಬ ಔದುಂಬರಾಯಣನ ವಾದಕ್ಕೆ, ವ್ಯಾಕರಣ ಸಂಬಂಧಕ್ಕೆ ಶಬ್ದಸ್ಥಾಯಿತ್ವ ಅಗತ್ಯವೆಂದು ಯಾಸ್ಕರು (೧.೨) ಉತ್ತರಿಸುತ್ತಾರೆ.',
      },
    },
    {
      id: 'shad_bhavavikara', kind: 'concept', section: '1.2', focus: 'shad_bhavavikara',
      focusLabel: { en: 'Six Modifications of Becoming', dev: 'षड्भावविकाराः', hi: 'षड्भावविकार', kn: 'ಷಡ್ಭಾವವಿಕಾರಗಳು' },
      stems: ['विकार'], cat: null,
      verseMatches: [['2.20', 'जायते']],
      headDev: 'षड्भावविकाराः',
      mula: 'षड्भावविकारा भवन्तीति वार्ष्यायणिः । जायतेऽस्ति विपरिणमते वर्धतेऽपक्षीयते विनश्यतीति ।',
      gloss: {
        en: 'Classic Vedāntic bridge: BG 2.20 denies birth and death of the eternal Ātman, echoing Vārṣyāyaṇi’s 6 modifications of becoming (jāyate, asti, vipariṇamate, vardhate, apakṣīyate, vinaśyati).',
        dev: 'सुप्रसिद्धो वेदान्तसेतुः — गीता २.२० “न जायते म्रियते वा” इति नित्यमात्मानं वार्ष्यायणिप्रोक्तेभ्यः षड्भावविकारेभ्यः (“जायते, अस्ति, विपरिणमते, वर्धते, अपक्षीयते, विनश्यति”) विलक्षणं दर्शयति ।',
        hi: 'प्रसिद्ध वेदांत सेतु — गीता २.२० आत्मा को वार्ष्यायणि के षड्भावविकारों (जायते, अस्ति, विपरिणमते, वर्धते, अपक्षीयते, विनश्यति) से परे नित्य बताती है ।',
        kn: 'ಪ್ರಸಿದ್ಧ ವೇದಾಂತ ಸಂಬಂಧ — ಗೀತಾ ೨.೨೦ ನಿತ್ಯನಾದ ಆತ್ಮನನ್ನು ವಾರ್ಷ್ಯಾಯಣಿಯ ಷಡ್ಭಾವವಿಕಾರಗಳಿಂದ (ಜಾಯತೇ, ಅಸ್ತಿ, ವಿಪರಿಣಮತೇ, ವರ್ಧತೇ, ಅಪಕ್ಷೀಯತೇ, ವಿನಶ್ಯತಿ) ಅತೀತನೆಂದು ಸಾರುತ್ತದೆ.',
      },
    },
    {
      id: 'jivana', kind: 'concept', section: '1.14', focus: 'yaska_siddhanta',
      focusLabel: { en: 'Yāska’s Defence', dev: 'यास्कसिद्धान्तः', hi: 'यास्क सिद्धांत', kn: 'ಯಾಸ್ಕ ಸಿದ್ಧಾಂತ' },
      stems: ['जीवन'], cat: 'subanta',
      headDev: 'जीवनम्',
      mula: 'पश्यामः समानकर्मणां नामधेयप्रतिलम्भमेकेषां नैकेषां यथा तक्षा परिव्राजको जीवनो भूमिज इति ।',
      gloss: {
        en: 'Yāska cites jīvana (“life-giver/sustainer”) as a prime example of why names arise selectively from action — not every agent shares one label.',
        dev: 'समानकर्मणां सर्वेषां न एकं नाम भवति, अपि तु केषाञ्चिदेव — तत्र “जीवनः” इति यास्कस्य मुख्यमुदाहरणम् (१.१४) ।',
        hi: 'यास्क बताते हैं कि समान कर्म करने वालों में सबको एक ही नाम नहीं मिलता — “जीवन” इसका प्रमुख उदाहरण है (१.१४) ।',
        kn: 'ಸಮಾನ ಕರ್ಮ ಮಾಡುವವರೆಲ್ಲರಿಗೂ ಒಂದೇ ಹೆಸರು ಬರುವುದಿಲ್ಲ ಎಂಬುದಕ್ಕೆ “ಜೀವನ” ಎಂಬುದು ಯಾಸ್ಕರ ಮುಖ್ಯ ಉದಾಹರಣೆ (೧.೧೪).',
      },
    },
    {
      id: 'vac', kind: 'concept', section: '1.19', focus: 'vak_darshana',
      focusLabel: { en: 'Vision of Vāk', dev: 'वाग्दर्शनं वाक्सख्यं च', hi: 'वाग्दर्शन', kn: 'ವಾಕ್‌ದರ್ಶನ' },
      stems: ['वाच्'], cat: 'subanta',
      headDev: 'वाक् (वाच्)',
      mula: 'उत त्वः पश्यन्न ददर्श वाचमुत त्वः शृण्वन्न शृणोत्येनाम् । … अर्थं वाचः पुष्पफलमाह (१.२०) ।',
      gloss: {
        en: 'Yāska quotes RV 10.71.4–5: speech (vāk) reveals herself only to one who understands meaning; meaning is the flower and fruit of speech.',
        dev: 'यास्कः ऋ. १०.७१.४–५ उद्धरति — अर्थज्ञायैव वाक् स्वात्मानं विवृणुते; अर्थ एव वाचः पुष्पफलम् (१.२०) ।',
        hi: 'यास्क ऋ. १०.७१.४–५ उद्धृत करते हैं — अर्थ जानने वाले के समक्ष ही वाणी स्वयं को प्रकट करती है; अर्थ ही वाक् का पुष्प व फल है ।',
        kn: 'ಅರ್ಥ ಬಲ್ಲವನಿಗೆ ಮಾತ್ರ ವಾಣಿಯು ತನ್ನನ್ನು ತೆರೆದುಕೊಳ್ಳುತ್ತಾಳೆ; ಅರ್ಥವೇ ಮಾತಿನ ಹೂವು ಮತ್ತು ಹಣ್ಣು (ಋ. ೧೦.೭೧.೪–೫).',
      },
    },
    {
      id: 'rishi', kind: 'concept', section: '2.11', focus: 'devapi_shantanu',
      focusLabel: { en: 'Ṛṣi & Devāpi–Śantanu', dev: 'देवापिशंतन्वाख्यानम्', hi: 'देवापि-शंतनु आख्यान', kn: 'ದೇವಾಪಿ–ಶಂತನು ಇತಿಹಾಸ' },
      stems: ['ऋषि'], compounds: ['महर्षि'], cat: 'subanta',
      headDev: 'ऋषिः',
      mula: 'ऋषिर्दर्शनात् । स्तोमान्ददर्शेत्यौपमन्यवः ।',
      gloss: {
        en: 'Derived from √dṛś (“seeing”): a ṛṣi is a seer who directly perceived the Vedic hymns (cf. 1.20 sākṣātkṛta-dharmāṇaḥ — “who realized dharma directly”).',
        dev: '“ऋषिर्दर्शनात्” (√दृश्) — स्तोमान् मन्त्रान् प्रत्यक्षं ददर्श (नि. १.२० मध्ये “साक्षात्कृतधर्माण ऋषयः” इति च उक्तम्) ।',
        hi: '“ऋषिर्दर्शनात्” — ऋषि वह है जिसने मंत्रों का साक्षात् दर्शन किया (नि. १.२० में “साक्षात्कृतधर्माणः” भी कहा गया है) ।',
        kn: '“ಋಷಿರ್ದರ್ಶನಾತ್” — ಮಂತ್ರಗಳನ್ನು ಪ್ರತ್ಯಕ್ಷ ಕಂಡವನೇ ಋಷಿ (ನಿ. ೧.೨೦ರಲ್ಲೂ “ಸಾಕ್ಷಾತ್ಕೃತಧರ್ಮಾಣ ಋಷಯಃ” ಎಂದಿದೆ).',
      },
    },

    /* ── 11 Explicit Nipātas (kind: 'nipata', all cat: 'avyaya') ── */
    {
      id: 'nip_iva', kind: 'nipata', section: '1.4', focus: 'upamartha_nipata',
      focusLabel: { en: 'Comparative Nipātas', dev: 'उपमार्थीयः निपातः', hi: 'उपमार्थीय निपात', kn: 'ಉಪಮಾರ್ಥೀಯ ನಿಪಾತ' },
      stems: ['इव'], cat: 'avyaya',
      headDev: 'इव',
      mula: 'इवेति भाषायां च । अन्वध्यायं च ।',
      gloss: {
        en: 'Comparative particle (upamārthīya nipāta) meaning “like / as if,” used equally in spoken Sanskrit and Vedic mantras.',
        dev: 'उपमार्थीयः निपातः — लौकिकभाषायां वेदे च समानतया प्रयुक्तः (“अग्निरिव”, “इन्द्र इव”) ।',
        hi: 'उपमार्थीय निपात (“समान/मानो”) — लौकिक संस्कृत और वेद दोनों में समान रूप से प्रयुक्त ।',
        kn: 'ಉಪಮಾರ್ಥೀಯ ನಿಪಾತ (“ಅಂತೆ/ಹಾಗೆ”) — ಲೌಕಿಕ ಸಂಸ್ಕೃತ ಮತ್ತು ವೇದ ಎರಡರಲ್ಲೂ ಸಮಾನವಾಗಿ ಬಳಕೆಯಾಗುತ್ತದೆ.',
      },
    },
    {
      id: 'nip_na', kind: 'nipata', section: '1.4', focus: 'upamartha_nipata',
      focusLabel: { en: 'Comparative Nipātas', dev: 'उपमार्थीयः निपातः', hi: 'उपमार्थीय निपात', kn: 'ಉಪಮಾರ್ಥೀಯ ನಿಪಾತ' },
      stems: ['न'], cat: 'avyaya',
      headDev: 'न',
      mula: 'नेति प्रतिषेधार्थीयो भाषायाम् । उभयमन्वध्यायम् ।',
      gloss: {
        en: 'In classical Sanskrit (and the Gītā), na expresses negation (pratiṣedha); in the Veda it can also serve as a simile particle (“like”).',
        dev: 'लौकिकभाषायां (गीतायां च) “न” प्रतिषेधार्थीयः; वेदे तु निषेधे उपमायां च उभयथा प्रयुज्यते ।',
        hi: 'लौकिक संस्कृत (व गीता) में “न” निषेधार्थक है; वेद में यह निषेध और उपमा दोनों अर्थों में प्रयुक्त होता है ।',
        kn: 'ಲೌಕಿಕ ಸಂಸ್ಕೃತದಲ್ಲಿ (ಗೀತೆಯಲ್ಲೂ) “ನ” ನಿಷೇಧಾರ್ಥಕ; ವೇದದಲ್ಲಿ ನಿಷೇಧ ಮತ್ತು ಉಪಮೆ ಎರಡು ಅರ್ಥಗಳಲ್ಲೂ ಬರುತ್ತದೆ.',
      },
    },
    {
      id: 'nip_nu', kind: 'nipata', section: '1.4', focus: 'upamartha_nipata',
      focusLabel: { en: 'Comparative Nipātas', dev: 'उपमार्थीयः निपातः', hi: 'उपमार्थीय निपात', kn: 'ಉಪಮಾರ್ಥೀಯ ನಿಪಾತ' },
      stems: ['नु'], cat: 'avyaya',
      headDev: 'नु',
      mula: 'नु इत्येषोऽनेककर्मा । हेत्वपदेशे … अनुपृष्टे … उपमार्थे ।',
      gloss: {
        en: 'Multi-sense particle expressing reason (hetu), questioning (anupṛṣṭa — as in BG 1.35, 2.36), or comparison in the Veda.',
        dev: 'अनेककर्मा निपातः — हेत्वपदेशे, प्रश्ने (यथा गीता १.३५, २.३६), वेदे च उपमार्थे प्रयुक्तः ।',
        hi: 'अनेक अर्थ वाला निपात — कारण-निर्देश, प्रश्न (जैसे गीता १.३५, २.३६), और वेद में उपमा अर्थ में प्रयुक्त ।',
        kn: 'ಅನೇಕಾರ್ಥಕ ನಿಪಾತ — ಕಾರಣ, ಪ್ರಶ್ನೆ (ಗೀತಾ ೧.೩೫, ೨.೩೬ರಂತೆ), ಹಾಗೂ ವೇದದಲ್ಲಿ ಉಪಮಾರ್ಥದಲ್ಲಿ ಬಳಸಲ್ಪಡುತ್ತದೆ.',
      },
    },
    {
      id: 'nip_ca', kind: 'nipata', section: '1.4', focus: 'karmopasangraha',
      focusLabel: { en: 'Conjunctive Nipātas', dev: 'कर्मोपसंग्रहः', hi: 'कर्मोपसंग्रह निपात', kn: 'ಕರ್ಮೋಪಸಂಗ್ರಹ' },
      stems: ['च'], cat: 'avyaya',
      headDev: 'च',
      mula: 'चेति समुच्चयार्थ उभाभ्यां संप्रयुज्यते ।',
      gloss: {
        en: 'Primary conjunctive particle (karmopasaṅgraha) meaning “and,” linking distinct ideas/items without merging them.',
        dev: 'कर्मोपसंग्रह-निपातः (“च” इति समुच्चयार्थे — पदार्थपृथक्त्वं दर्शयन् योजयति) ।',
        hi: 'प्रमुख समुच्चयबोधक निपात (कर्मोपसंग्रह) — अलग-अलग पदों के अर्थों को जोड़ता है ।',
        kn: 'ಪ್ರಮುಖ ಸಮುಚ್ಚಯಾರ್ಥಕ ನಿಪಾತ (ಕರ್ಮೋಪಸಂಗ್ರಹ) — ಪ್ರತ್ಯೇಕ ಪದಗಳನ್ನು (“ಮತ್ತು”) ಜೋಡಿಸುತ್ತದೆ.',
      },
    },
    {
      id: 'nip_va', kind: 'nipata', section: '1.4', focus: 'karmopasangraha',
      focusLabel: { en: 'Conjunctive Nipātas', dev: 'कर्मोपसंग्रहः', hi: 'कर्मोपसंग्रह निपात', kn: 'ಕರ್ಮೋಪಸಂಗ್ರಹ' },
      stems: ['वा'], cat: 'avyaya',
      headDev: 'वा',
      mula: 'वेति विचारणार्थे । अथापि समुच्चयार्थे भवति ।',
      gloss: {
        en: 'Disjunctive particle indicating deliberation/alternative (“or” — vicāraṇa), and occasionally conjunction (1.5).',
        dev: 'विकल्प/विचारणार्थे (“अथवा”) प्रयुक्तः कर्मोपसंग्रहनिपातः; क्वचित् समुच्चयार्थेऽपि (१.५) ।',
        hi: 'विचार/विकल्प (“अथवा”) के अर्थ में कर्मोपसंग्रह निपात; कहीं-कहीं समुच्चय अर्थ में भी (१.५) ।',
        kn: 'ಆಯ್ಕೆ/ವಿಚಾರಣಾರ್ಥದಲ್ಲಿ (“ಅಥವಾ”) ಬರುವ ಕರ್ಮೋಪಸಂಗ್ರಹ ನಿಪಾತ; ಕೆಲವೆಡೆ ಸಮುಚ್ಚಯಾರ್ಥದಲ್ಲೂ ಬರುತ್ತದೆ (೧.೫).',
      },
    },
    {
      id: 'nip_ha', kind: 'nipata', section: '1.5', focus: 'karmopasangraha',
      focusLabel: { en: 'Conjunctive Nipātas', dev: 'कर्मोपसंग्रहः', hi: 'कर्मोपसंग्रह निपात', kn: 'ಕರ್ಮೋಪಸಂಗ್ರಹ' },
      stems: ['ह'], cat: 'avyaya',
      headDev: 'ह',
      mula: 'अह इति च ह इति च विनिग्रहार्थीयौ । पूर्वेण संप्रयुज्येते ।',
      gloss: {
        en: 'Emphatic/restrictive particle (vinigrahārthīya) joined to the preceding word (as in BG 2.9).',
        dev: 'विनिग्रहार्थीयः (निश्चय/विशेषणबोधकः) निपातः — पूर्वेण पदेन सह युज्यते (गीता २.९) ।',
        hi: 'निश्चय/अवधारणार्थक (विनिग्रह) निपात — पूर्व पद के साथ जुड़कर बल देता है (गीता २.९) ।',
        kn: 'ಒತ್ತು/ವಿನಿಗ್ರಹಾರ್ಥಕ ನಿಪಾತ — ಹಿಂದಿನ ಪದದೊಂದಿಗೆ ಸೇರಿ ನಿಶ್ಚಯವನ್ನು ಸೂಚಿಸುತ್ತದೆ (ಗೀತಾ ೨.೯).',
      },
    },
    {
      id: 'nip_u', kind: 'nipata', section: '1.5', focus: 'padapurana',
      focusLabel: { en: 'Expletive Particles', dev: 'पदपूरणः', hi: 'पदपूरण निपात', kn: 'ಪದಪೂರಣ' },
      stems: ['उ'], cat: 'avyaya',
      headDev: 'उ',
      mula: 'अथाप्युकार एतस्मिन्नेवार्थ उत्तरेण । अथापि पदपूरणः ।',
      gloss: {
        en: 'Particle u serves either in a restrictive/contrastive sense with the following word or as a metrical filler (padapūraṇa, cf. BG 4.35).',
        dev: 'उकारः उत्तरेण पदेन विनिग्रहार्थे अथवा पदपूरणार्थे प्रयुज्यते (गीता ४.३५) ।',
        hi: '“उ” निपात अगले पद के साथ विनिग्रह अर्थ में या छंद-पूर्ति (पदपूरण) के रूप में प्रयुक्त होता है (गीता ४.३५) ।',
        kn: '“ಉ” ನಿಪಾತವು ಮುಂದಿನ ಪದದೊಂದಿಗೆ ವಿನಿಗ್ರಹಾರ್ಥದಲ್ಲಿ ಅಥವಾ ಛಂದಃಪೂರಣಕ್ಕಾಗಿ (‘ಪದಪೂರಣ’, ಗೀತಾ ೪.೩೫) ಬರುತ್ತದೆ.',
      },
    },
    {
      id: 'nip_hi', kind: 'nipata', section: '1.5', focus: 'karmopasangraha',
      focusLabel: { en: 'Conjunctive Nipātas', dev: 'कर्मोपसंग्रहः', hi: 'कर्मोपसंग्रह निपात', kn: 'ಕರ್ಮೋಪಸಂಗ್ರಹ' },
      stems: ['हि'], cat: 'avyaya',
      headDev: 'हि',
      mula: 'हीत्येषोऽनेककर्मा । हेत्वपदेशे … अनुपृष्टे … असूयायाम् ।',
      gloss: {
        en: 'Multi-sense particle expressing reason (“for/indeed”), inquiry, or mild reproach/disbelief.',
        dev: 'अनेककर्मा निपातः — हेत्वपदेशे (“यस्मात् / निश्चयेन”), प्रश्ने, असूयायां च प्रयुज्यते ।',
        hi: 'अनेकार्थक निपात — कारण (“क्योंकि/निश्चय ही”), प्रश्न, तथा असूया/व्यंग्य अर्थों में प्रयुक्त ।',
        kn: 'ಅನೇಕಾರ್ಥಕ ನಿಪಾತ — ಕಾರಣ (“ಏಕೆಂದರೆ/ಖಂಡಿತ”), ಪ್ರಶ್ನೆ ಮತ್ತು ಅಸೂಯಾರ್ಥಗಳಲ್ಲಿ ಬಳಸಲ್ಪಡುತ್ತದೆ.',
      },
    },
    {
      id: 'nip_ma', kind: 'nipata', section: '1.5', focus: 'karmopasangraha',
      focusLabel: { en: 'Conjunctive Nipātas', dev: 'कर्मोपसंग्रहः', hi: 'कर्मोपसंग्रह निपात', kn: 'ಕರ್ಮೋಪಸಂಗ್ರಹ' },
      stems: ['मा', 'माङ्'], cat: 'avyaya',
      headDev: 'मा',
      mula: 'मेति प्रतिषेधे । मा कार्षीः । मा हार्षीरिति च ।',
      gloss: {
        en: 'Prohibitive particle (“do not!”), paired characteristically with the augmentless aorist (luṅ) as in BG 2.3 (मा स्म गमः) and 11.49.',
        dev: 'प्रतिषेधार्थकः निपातः — प्रायशः अनिगमित-लुङा सह (“मा कार्षीः”; गीता २.३ “मा स्म गमः”, ११.४९) प्रयुज्यते ।',
        hi: 'निषेधार्थक निपात (“मत करो!”) — प्रायः लुङ् लकार के साथ (गीता २.३ “मा स्म गमः”, ११.४९) प्रयुक्त ।',
        kn: 'ನಿಷೇಧಾರ್ಥಕ ನಿಪಾತ (“ಬೇಡ!”) — ಸಾಮಾನ್ಯವಾಗಿ ಲುಙ್ ಲಕಾರದೊಡನೆ (ಗೀತಾ ೨.೩ “ಮಾ ಸ್ಮ ಗಮಃ”, ೧೧.೪೯) ಬಳಸಲ್ಪಡುತ್ತದೆ.',
      },
    },
    {
      id: 'nip_uta', kind: 'nipata', section: '1.6', focus: 'karmopasangraha',
      focusLabel: { en: 'Conjunctive Nipātas', dev: 'कर्मोपसंग्रहः', hi: 'कर्मोपसंग्रह निपात', kn: 'ಕರ್ಮೋಪಸಂಗ್ರಹ' },
      stems: ['उत'], cat: 'avyaya',
      headDev: 'उत',
      mula: 'उताधीतं विनश्यतीति । [अप्याध्यातं विनश्यति]',
      gloss: {
        en: 'Particle meaning “even / also / or,” illustrated in Nirukta 1.6 (RV 1.170.1) as equivalent to api (and seen in BG 1.40, 14.9, 14.11).',
        dev: '“उत” इति “अपि / अथवा” इत्यर्थे (नि. १.६ मध्ये “अप्याध्यातम्” इति व्याख्यातम्; गीता १.४०, १४.९, १४.११) ।',
        hi: '“उत” का अर्थ “भी / अथवा” है (नि. १.६ में “अपि” के समान; गीता १.४०, १४.९, १४.११ में प्रयुक्त) ।',
        kn: '“ಉತ” ಎಂದರೆ “ಸಹ/ಅಥವಾ” (ನಿರುಕ್ತ ೧.೬ರಲ್ಲಿ ‘ಅಪಿ’ ಎಂಬಂತೆ ವಿವರಿಸಲಾಗಿದೆ; ಗೀತಾ ೧.೪೦, ೧೪.೯, ೧೪.೧೧).',
      },
    },
    {
      id: 'nip_cet', kind: 'nipata', section: '1.11', focus: 'padapurana',
      focusLabel: { en: 'Expletive Particles', dev: 'पदपूरणः', hi: 'पदपूरण निपात', kn: 'ಪದಪೂರಣ' },
      stems: ['चेत्'], cat: 'avyaya',
      headDev: 'चेत्',
      mula: 'अथापि न चेत्येष इदित्येतेन संप्रयुज्यतेऽनुपृष्टे ।',
      gloss: {
        en: 'Conditional particle (“if”); Nirukta 1.11 notes ca + id → ced combined with na (na ced) in interrogative sentences.',
        dev: '“च + इद् → चेत्” इति यदि-अर्थकः निपातः; नि. १.११ मध्ये “न चेत्” इति प्रश्ने प्रदर्शितम् ।',
        hi: '“च + इद् → चेत्” (“यदि”); निरुक्त १.११ में “न चेत्” का प्रयोग प्रश्नार्थ में दिखाया गया है ।',
        kn: '“ಚ + ಇದ್ → ಚೇತ್” (“ಆದರೆ/ಒಂದು ವೇಳೆ”); ನಿರುಕ್ತ ೧.೧೧ರಲ್ಲಿ ಪ್ರಶ್ನಾರ್ಥದಲ್ಲಿ “ನ ಚೇತ್” ಪ್ರಯೋಗವನ್ನು ತೋರಿಸಿದ್ದಾರೆ.',
      },
    },
    /* ── 44 Philosophical, Psychological & Everyday Gītā Words (Nirukta Ch. 2–12) ── */
    {
      id: 'atman', kind: 'etymology', section: '3.15', focus: 'eka_atma_bahudha',
      focusLabel: { en: 'One Soul Praised in Many Ways', dev: 'एक आत्मा बहुधा स्तूयते', hi: 'एक आत्मा बहुधा स्तूयते', kn: 'ಏಕ ಆತ್ಮಾ ಬಹುಧಾ ಸ್ತೂಯತೇ' },
      stems: ['आत्मन्'], compounds: ['परमात्मन्', 'अध्यात्म', 'अन्तरात्मन्'], cat: 'subanta',
      headDev: 'आत्मा (आत्मन्)',
      mula: 'आत्माततेर्वा । आप्तेर्वा । अपि वाप्त इव स्यात् । यावद् व्याप्तिभूत इति ।',
      gloss: {
        en: 'Yāska derives ātman from √at (continuous pervading/moving) or √āp (pervading/attaining all), harmonizing deeply with Madhva’s view of the all-pervading Paramātman.',
        dev: 'यास्कः “आत्मा” इति पदम् अततेः (√अत् सातत्यगमने), आप्तेर्वा (√आप् व्याप्तौ) निर्वक्ति — यत् सर्वव्यापि-परमात्मसिद्धान्तेन सङ्गच्छते ।',
        hi: 'यास्क “आत्मा” को √अत् (निरंतर गति/व्याप्ति) या √आप् (सबको व्याप्त करना) से व्युत्पन्न करते हैं — जो सर्वव्यापी परमात्म-तत्त्व के अनुकूल है ।',
        kn: '“ಆತ್ಮ” ಶಬ್ದವನ್ನು ಯಾಸ್ಕರು ‘ಅತ್’ (ನಿರಂತರ ವ್ಯಾಪ್ತಿ/ಗತಿ) ಅಥವಾ ‘ಆಪ್’ (ಎಲ್ಲೆಡೆ ವ್ಯಾಪಿಸುವುದು) ಧಾತುಗಳಿಂದ ನಿರ್ವಚಿಸುತ್ತಾರೆ — ಇದು ಸರ್ವವ್ಯಾಪಿ ಪರಮಾತ್ಮನ ತತ್ತ್ವಕ್ಕೆ ಪೂರಕ.',
      },
    },
    {
      id: 'karman', kind: 'etymology', section: '3.1',
      stems: ['कर्मन्'], compounds: ['कर्मयोग', 'कर्मफल', 'अकर्मन्', 'विकर्मन्', 'स्वकर्मन्'], cat: 'subanta',
      headDev: 'कर्म (कर्मन्)',
      mula: 'कर्म कस्मात् । क्रियत इति सतः ।',
      gloss: {
        en: 'First word of Nirukta Chapter 3 (synonyms of action): karman means “that which is done/performed” (from √kṛ).',
        dev: 'निरुक्तस्य तृतीयाध्यायप्रारम्भे प्रथमं निर्वचनम् — “क्रियत इति सतः” (√कृ करणे) कर्म ।',
        hi: 'निरुक्त के तृतीय अध्याय का प्रथम निर्वचन — “जो किया जाए” (√कृ धातु), वही कर्म है ।',
        kn: 'ನಿರುಕ್ತದ ಮೂರನೇ ಅಧ್ಯಾಯದ ಮೊದಲ ನಿರ್ವಚನ — ಮಾಡಲ್ಪಡುವುದು (‘ಕ್ರಿಯತ ಇತಿ’, ‘ಕೃ’ ಧಾತು) ಎಂಬುದರಿಂದ “ಕರ್ಮ”.',
      },
    },
    {
      id: 'manas', kind: 'etymology', section: '4.4',
      stems: ['मनस्'], cat: 'subanta',
      headDev: 'मनः (मनस्)',
      mula: 'मनो मनोतेः ।',
      gloss: {
        en: 'Manas (mind) is derived from √man (to think, reflect, apprehend).',
        dev: '“मनः” मनोतेः (√मन् ज्ञाने / चिन्तने) व्युत्पन्नम् इति यास्कनिर्वचनम् ।',
        hi: '“मन” की व्युत्पत्ति मनोतेः (√मन् धातु — चिंतन/बोध करना) से हुई है ।',
        kn: '“ಮನಸ್ಸು” ಎಂಬ ಶಬ್ದವು ಚಿಂತಿಸುವ/ಅರಿಯುವ ‘ಮನ್’ ಧಾತುವಿನಿಂದ (‘ಮನೋತೇಃ’) ಹುಟ್ಟಿದೆ.',
      },
    },
    {
      id: 'yajna', kind: 'etymology', section: '3.19',
      stems: ['यज्ञ'], compounds: ['ज्ञानयज्ञ', 'द्रव्ययज्ञ', 'तपोयज्ञ', 'योगयज्ञ', 'जपयज्ञ'], cat: 'subanta',
      headDev: 'यज्ञः',
      mula: 'यज्ञः कस्मात् । प्रख्यातं यजति कर्मेति नैरुक्ताः ।',
      gloss: {
        en: 'Etymologists define yajña as the renowned act of worship/offering (from √yaj — cf. BG 3.14–15, 4.24–33).',
        dev: 'नैरुक्ताः “यज्ञः” इति पदं प्रख्यातं यजति-कर्म (√यज् देवपूजासङ्गतिकरणदानेषु) इति निर्वुञ्जन्ति ।',
        hi: 'निरुक्तकारों के अनुसार प्रसिद्ध यजन-कर्म (√यज् — पूजा/अर्पण) ही “यज्ञ” है (गीता ३.१४–१५, ४.२४–३३) ।',
        kn: 'ಪ್ರಸಿದ್ಧವಾದ ಯಜನ-ಕರ್ಮವೇ (ಪೂಜೆ/ಅರ್ಪಣೆ, ‘ಯಜ್’ ಧಾತು) “ಯಜ್ಞ” ಎಂದು ನೈರುಕ್ತರ ನಿರ್ವಚನ.',
      },
    },
    {
      id: 'sukha', kind: 'etymology', section: '3.13',
      stems: ['सुख'], compounds: ['सुखदुःख'], cat: 'subanta',
      headDev: 'सुखम्',
      mula: 'सुखं कस्मात् । सुहितं खेभ्यः । खं पुनः खनतेः ।',
      gloss: {
        en: 'Sukha (happiness/ease) means “well-suited/beneficial to the sense-apertures (khebhyaḥ)”; kha comes from √khan (excavated space).',
        dev: '“सुखम्” इति “सुहितं खेभ्यः” (इन्द्रियेभ्यः / छिद्रेभ्यः अनुकूलं हितम्); “खम्” खनतेः (√खन्) व्युत्पन्नम् ।',
        hi: '“सुख” का अर्थ “इंद्रियों/छिद्रों के लिए अत्यंत अनुकूल व हितकर” (सुहितं खेभ्यः) है; “ख” √खन् से बना है ।',
        kn: '“ಸುಖ” ಎಂದರೆ ಇಂದ್ರಿಯಗಳಿಗೆ ಹಿತವಾದುದು (‘ಸುಹಿತಂ ಖೇಭ್ಯಃ’); ‘ಖ’ ಶಬ್ದವು ‘ಖನ್’ ಧಾತುವಿನಿಂದ ಬಂದಿದೆ.',
      },
    },
    {
      id: 'kha', kind: 'etymology', section: '3.13',
      stems: ['ख'], cat: 'subanta',
      headDev: 'खम्',
      mula: 'खं पुनः खनतेः ।',
      gloss: {
        en: 'Kha (space/aperture/ether, cf. BG 7.4, 7.8) is derived from √khan (to dig/hollow out).',
        dev: '“खम्” (आकाशम् — गीता ७.४, ७.८) खनतेः (√खन् अवदारणे) व्युत्पन्नम् ।',
        hi: '“ख” (आकाश/अंतरिक्ष — गीता ७.४, ७.८) की व्युत्पत्ति √खन् (खोदना/अवकाश) धातु से है ।',
        kn: '“ಖ” (ಆಕಾಶ — ಗೀತಾ ೭.೪, ೭.೮) ಎಂಬುದು ‘ಖನ್’ ಧಾತುವಿನಿಂದ (‘ಖನತೇಃ’) ವ್ಯುತ್ಪನ್ನವಾಗಿದೆ.',
      },
    },
    {
      id: 'rupa', kind: 'etymology', section: '3.13',
      stems: ['रूप'], compounds: ['विश्वरूप'], cat: 'subanta',
      headDev: 'रूपम्',
      mula: 'रूपं रोचतेः ।',
      gloss: {
        en: 'Rūpa (form/visible splendor, cf. BG Ch. 11 Viśvarūpa) comes from √ruc (to shine forth, appear radiant).',
        dev: '“रूपम्” (गीता ११ अध्याये “विश्वरूपम्”) रोचतेः (√रुच् दीप्तौ) व्युत्पन्नम् ।',
        hi: '“रूप” (गीता अध्याय ११ का “विश्वरूप”) √रुच् (चमकना/प्रकट होना) धातु से व्युत्पन्न है ।',
        kn: '“ರೂಪ” (ಗೀತಾ ೧೧ನೇ ಅಧ್ಯಾಯದ “ವಿಶ್ವರೂಪ”) ಎಂಬುದು ಬೆಳಗುವ/ಕಾಣಿಸುವ ‘ರುಚ್’ ಧಾತುವಿನಿಂದ (‘ರೋಚತೇಃ’) ಬಂದಿದೆ.',
      },
    },
    {
      id: 'papa', kind: 'etymology', section: '5.2',
      stems: ['पाप'], compounds: ['पापयोनि'], cat: 'subanta',
      headDev: 'पापः / पापम्',
      mula: 'पापः पाताऽपेयानाम् । पापत्यमानोऽवाङेव पततीति वा ।',
      gloss: {
        en: 'Pāpa (sin/evil) is one who drinks what should not be drunk, or falls downward repeatedly (avāṅ eva patati).',
        dev: '“पापः” अपेयानां पाता, अथवा पापत्यमानः अधः (अवाङ्) एव पततीति यास्कनिर्वचनम् ।',
        hi: '“पाप” का निर्वचन है — जो अपेय (निषिद्ध) का पान करे, या जो बार-बार नीचे की ओर गिरता रहे ।',
        kn: '“ಪಾಪ” ಎಂದರೆ ಕುಡಿಯಬಾರದುದನ್ನು ಕುಡಿಯುವವನು ಅಥವಾ ಮತ್ತೆ ಮತ್ತೆ ಕೆಳಕ್ಕೆ ಬೀಳುವವನು (‘ಅವಾಙೇವ ಪತತಿ’) ಎಂದು ಯಾಸ್ಕರ ವಿವರಣೆ.',
      },
    },
    {
      id: 'rajas', kind: 'etymology', section: '4.19',
      stems: ['रजस्'], cat: 'subanta',
      headDev: 'रजः (रजस्)',
      mula: 'रजो रजतेः । ज्योती रज उच्यते । … लोका रजांस्युच्यन्ते ।',
      gloss: {
        en: 'Rajas derives from √rañj (to color/tinge/excite); Yāska also notes its Vedic uses for light, water, dust, and worlds.',
        dev: '“रजः” रजतेः (√रञ्ज् रागे) व्युत्पन्नम् — वेदे ज्योतिः, उदकं, लोकाश्च रजःशब्देन उच्यन्ते ।',
        hi: '“रजस्” √रञ्ज् (रंगना/आसक्त करना) धातु से व्युत्पन्न है; वेद में यह प्रकाश, जल व लोकों के लिए भी आता है ।',
        kn: '“ರಜಸ್” ಎಂಬುದು ‘ರಞ್ಜ್’ (ಬಣ್ಣ ಹಚ್ಚುವುದು/ಆಸಕ್ತಿ) ಧಾತುವಿನಿಂದ ಬಂದಿದೆ; ವೇದದಲ್ಲಿ ಬೆಳಕು, ನೀರು ಮತ್ತು ಲೋಕಗಳನ್ನೂ ಸೂಚಿಸುತ್ತದೆ.',
      },
    },
    {
      id: 'shraddha', kind: 'etymology', section: '9.30',
      stems: ['श्रद्धा'], compounds: ['श्रद्धावत्'], cat: 'subanta',
      headDev: 'श्रद्धा',
      mula: 'श्रद्धा श्रद्धानात् ।',
      gloss: {
        en: 'Śraddhā (faith/trust) comes from śraddhāna — placing firm trust/truth in what is held true.',
        dev: '“श्रद्धा” श्रद्धानात् (सत्ये दृढविश्वासस्थापनात्) व्युत्पन्ना इति संक्षिप्तं यास्कनिर्वचनम् ।',
        hi: '“श्रद्धा” का निर्वचन “श्रद्धानात्” (सत्य पर दृढ़ विश्वास धारण करने से) है ।',
        kn: '“ಶ್ರದ್ಧಾ” ಎಂಬುದು ಸತ್ಯದಲ್ಲಿ ದೃಢ ವಿಶ್ವಾಸ ಇರಿಸುವುದರಿಂದ (‘ಶ್ರದ್ಧಾನಾತ್’) ವ್ಯುತ್ಪನ್ನವಾಗಿದೆ.',
      },
    },
    {
      id: 'kala', kind: 'etymology', section: '2.25',
      stems: ['काल'], compounds: ['कालानलसन्निभ'], cat: 'subanta',
      headDev: 'कालः',
      mula: 'कालः कालयतेर्गतिकर्मणः ।',
      gloss: {
        en: 'Kāla (Time, cf. BG 11.32 kālo’smi) is derived from kālayate (√kal) — driving/moving everything forward.',
        dev: '“कालः” (गीता ११.३२ “कालोऽस्मि”) कालयतेः गतिकर्मणः (सर्वेषां प्रेरणात्/चालनात्) व्युत्पन्नः ।',
        hi: '“काल” (गीता ११.३२ “कालोऽस्मि”) गति-अर्थक “कालयतेः” (सबको प्रेरित/संचालित करने वाली √कल् धातु) से व्युत्पन्न है ।',
        kn: '“ಕಾಲ” (ಗೀತಾ ೧೧.೩೨ “ಕಾಲೋಽಸ್ಮಿ”) ಎಲ್ಲವನ್ನೂ ಮುಂದೆ ನಡೆಸುವ ಗತ್ಯರ್ಥಕ ‘ಕಲ್’ ಧಾತುವಿನಿಂದ (‘ಕಾಲಯತೇಃ’) ಹುಟ್ಟಿದೆ.',
      },
    },
    {
      id: 'mahat', kind: 'etymology', section: '3.13',
      stems: ['महत्'], compounds: ['महात्मन्', 'महाबाहु', 'महारथ'], cat: 'subanta',
      headDev: 'महान् (महत्)',
      mula: 'महान् कस्मात् । मानेनान्याञ्जहातीति शाकपूणिः । मंहनीयो भवतीति वा ।',
      gloss: {
        en: 'Mahat (“great”): Śākapūṇi says it surpasses all others in measure; Yāska adds “worthy to be honored/magnified” (maṃhanīya).',
        dev: 'शाकपूणिनः मते मानेन अन्यान् जहाति (अतिशेते) इति महान्; अथवा मंहनीयः (पूजनीयः) इति यास्कः ।',
        hi: 'शाकपूणि के अनुसार जो परिमाण में अन्यों से बढ़कर हो वह “महान्” है; यास्क “मंहनीय” (पूजनीय) भी कहते हैं ।',
        kn: 'ಅಳತೆಯಲ್ಲಿ ಇತರರನ್ನು ಮೀರುವುದರಿಂದ ‘ಮಹಾನ್’ ಎಂದು ಶಾಕಪೂಣಿಗಳು; ಪೂಜನೀಯನಾದುದರಿಂದ (‘ಮಂಹನೀಯ’) ಎಂದು ಯಾಸ್ಕರು ಹೇಳುತ್ತಾರೆ.',
      },
    },
    {
      id: 'nara', kind: 'etymology', section: '5.1',
      stems: ['नर'], compounds: ['नरपुङ्गव', 'नराधिप'], cat: 'subanta',
      headDev: 'नरः',
      mula: 'नरा मनुष्या नृत्यन्ति कर्मसु ।',
      gloss: {
        en: 'Narāḥ (human beings) are so called because they “dance/move energetically” in their actions (nṛtyanti karmasu).',
        dev: 'कर्मसु नृत्यन्ति (सक्रियं प्रवर्तन्ते) इति “नराः” मनुष्याः (√नृत् धातोः) ।',
        hi: 'जो अपने कर्मों में सक्रिय होकर नृत्य/प्रवृत्ति करते हैं, वे “नर” (मनुष्य) कहलाते हैं ।',
        kn: 'ಕರ್ಮಗಳಲ್ಲಿ ಉತ್ಸಾಹದಿಂದ ತೊಡಗಿಕೊಳ್ಳುವುದರಿಂದ (‘ನೃತ್ಯಂತಿ ಕರ್ಮಸು’) ಮನುಷ್ಯರನ್ನು “ನರರು” ಎನ್ನುತ್ತಾರೆ.',
      },
    },
    {
      id: 'bahu', kind: 'etymology', section: '3.13',
      stems: ['बहु'], cat: 'subanta',
      headDev: 'बहुः',
      mula: 'बहुः कस्मात् । प्रभवतीति सतः ।',
      gloss: {
        en: 'Bahu (“many/abundant”) is derived from √bhū (pra-bhavati — abundantly arising/prevailing).',
        dev: '“बहुः” प्रभवति (अधिकतया उत्पद्यते / समृध्यते) इति सतः व्युत्पन्नम् ।',
        hi: '“बहु” (अनेक/प्रचुर) का निर्वचन “प्रभवतीति सतः” (प्रचुर मात्रा में उत्पन्न/विद्यमान होना) है ।',
        kn: '“ಬಹು” (ಅನೇಕ/ಹೆಚ್ಚು) ಎಂಬುದು ಸಮೃದ್ಧವಾಗಿ ಉಂಟಾಗುವುದರಿಂದ (‘ಪ್ರಭವತೀತಿ’) ವ್ಯುತ್ಪನ್ನವಾಗಿದೆ.',
      },
    },
    {
      id: 'kshetra', kind: 'etymology', section: '10.14',
      stems: ['क्षेत्र'], compounds: ['क्षेत्रज्ञ', 'धर्मक्षेत्र', 'कुरुक्षेत्र'], cat: 'subanta',
      headDev: 'क्षेत्रम्',
      mula: 'क्षेत्रं क्षियतेर्निवासकर्मणः ।',
      gloss: {
        en: 'Kṣetra (“field,” from BG 1.1 dharmakṣetre to Ch. 13 kṣetra-kṣetrajña) comes from √kṣi in the sense of “dwelling/abode.”',
        dev: '“क्षेत्रम्” (गीता १.१ “धर्मक्षेत्रे”, अध्याय १३ “क्षेत्रक्षेत्रज्ञयोः”) क्षियतेः निवासकर्मणः (आश्रय/निवासस्थानात्) व्युत्पन्नम् ।',
        hi: '“क्षेत्र” (गीता १.१ “धर्मक्षेत्रे” व अध्याय १३ “क्षेत्र-क्षेत्रज्ञ”) निवास-अर्थक √क्षि धातु से व्युत्पन्न है ।',
        kn: '“ಕ್ಷೇತ್ರ” (ಗೀತಾ ೧.೧ “ಧರ್ಮಕ್ಷೇತ್ರೇ” ಹಾಗೂ ಅಧ್ಯಾಯ ೧೩ “ಕ್ಷೇತ್ರ-ಕ್ಷೇತ್ರಜ್ಞ”) ನೆಲೆ/ವಾಸ ಎಂಬರ್ಥದ ‘ಕ್ಷಿ’ ಧಾತುವಿನಿಂದ (‘ಕ್ಷಿಯತೇಃ’) ಹುಟ್ಟಿದೆ.',
      },
    },
    {
      id: 'sharira', kind: 'etymology', section: '2.16', focus: 'vrtra_mimamsa',
      focusLabel: { en: 'Who Is Vṛtra?', dev: 'वृत्रमीमांसा', hi: 'वृत्र मीमांसा', kn: 'ವೃತ್ರ ಮೀಮಾಂಸೆ' },
      stems: ['शरीर'], compounds: ['शरीरस्थ'], cat: 'subanta',
      headDev: 'शरीरम्',
      mula: 'शरीरं शृणातेः । शम्नातेर्वा ।',
      gloss: {
        en: 'Śarīra (body) comes from √śṝ (that which wears away/dissolves) or √śam (that which grows weak/quiet).',
        dev: '“शरीरम्” शृणातेः (√शॄ हिंसायाम् — यत् जीर्यति) अथवा शम्नातेः (√शम्) व्युत्पन्नम् ।',
        hi: '“शरीर” की व्युत्पत्ति √शॄ (जो क्षीण होकर नष्ट होता रहता है) या √शम् धातु से बताई गई है ।',
        kn: '“ಶರೀರ” ಶಬ್ದವು ಸವೆದು ನಶಿಸುವ ಅರ್ಥದ ‘ಶೄ’ (‘ಶೃಣಾತೇಃ’) ಅಥವಾ ‘ಶಮ್’ ಧಾತುವಿನಿಂದ ವ್ಯುತ್ಪನ್ನವಾಗಿದೆ.',
      },
    },
    {
      id: 'bala', kind: 'etymology', section: '3.9',
      stems: ['बल'], compounds: ['बलवत्'], cat: 'subanta',
      headDev: 'बलम्',
      mula: 'बलं कस्मात् । बलं भरं भवति । बिभर्तेः ।',
      gloss: {
        en: 'Bala (strength/force) is glossed as bhara — that which bears/sustains (from √bhṛ).',
        dev: '“बलम्” इति भरं भवति — बिभर्तेः (√भृ धारणे/भरणे) व्युत्पन्नम् ।',
        hi: '“बल” वह है जो धारण/भरण करे (बिभर्तेः, √भृ धातु) ।',
        kn: '“ಬಲ” ಎಂದರೆ ಧರಿಸುವುದು/ಹೊರುವುದು (‘ಭರಂ ಭವತಿ’, ‘ಭೃ’ ಧಾತು) ಎಂದು ಯಾಸ್ಕರ ನಿರ್ವಚನ.',
      },
    },
    {
      id: 'manushya', kind: 'etymology', section: '3.7',
      stems: ['मनुष्य'], compounds: ['मनुष्यलोक'], cat: 'subanta',
      headDev: 'मनुष्यः',
      mula: 'मनुष्याः कस्मात् । मत्वा कर्माणि सीव्यन्ति । … मनोरपत्यम् ।',
      gloss: {
        en: 'Manuṣya (human being): those who “think and weave actions together” (matvā karmāṇi sīvyanti), or offspring of Manu.',
        dev: 'मत्वा कर्माणि सीव्यन्ति (चिन्तयित्वा कर्माणि कुर्वन्ति), अथवा मनोः अपत्यम् — इति “मनुष्याः” ।',
        hi: 'जो सोच-समझकर कर्मों का संपादन करते हैं (“मत्वा कर्माणि सीव्यन्ति”), अथवा जो मनु की संतान हैं, वे “मनुष्य” हैं ।',
        kn: 'ಯೋಚಿಸಿ ಕರ್ಮಗಳನ್ನು ಜೋಡಿಸುವುದರಿಂದ (‘ಮತ್ವಾ ಕರ್ಮಾಣಿ ಸೀವ್ಯಂತಿ’) ಅಥವಾ ಮನುವಿನ ಸಂತಾನವಾದುದರಿಂದ “ಮನುಷ್ಯರು”.',
      },
    },
    {
      id: 'asura', kind: 'etymology', section: '3.8',
      stems: ['आसुर'], cat: 'subanta',
      headDev: 'आसुरः (असुरः)',
      mula: 'असुरा असुरताः । … अपि वासुरिति प्राणनाम ।',
      gloss: {
        en: 'Asura (source of BG’s āsura, Ch. 16) is explained as “attached to vital breath/material energy” (asu-ratāḥ) or cast from their places (astāḥ).',
        dev: '“असुराः” (यतः गीतायां “आसुरः”) असुरताः (प्राणे/आत्मसुखेषु रताः) अथवा स्थानेभ्यः अस्ताः; “असु” इति प्राणनाम ।',
        hi: '“असुर” (जिससे गीता में “आसुर” बना है) — प्राण (असु) में रत या अपने स्थानों से गिराए गए (अस्ताः) ।',
        kn: '“ಅಸುರ” (ಇದರಿಂದ ಗೀತೆಯಲ್ಲಿ ‘ಆಸುರ’) ಎಂದರೆ ಪ್ರಾಣದಲ್ಲಿ (‘ಅಸು’) ರತರಾದವರು ಅಥವಾ ಸ್ಥಾನದಿಂದ ತಳ್ಳಲ್ಪಟ್ಟವರು.',
      },
    },
    {
      id: 'kavi', kind: 'etymology', section: '12.13', focus: 'savitr_surya_vishnu',
      focusLabel: { en: 'Savitṛ, Sūrya & Viṣṇu', dev: 'सविता सूर्यः विष्णुश्च', hi: 'सवितृ, सूर्य व विष्णु', kn: 'ಸವಿತೃ · ಸೂರ್ಯ · ವಿಷ್ಣು' },
      stems: ['कवि'], cat: 'subanta',
      headDev: 'कविः',
      mula: 'कविः क्रान्तदर्शनो भवति । कवतेर्वा ।',
      gloss: {
        en: 'Kavi (wise sage/seer, cf. BG 8.9 kavim purāṇam) means “one of far-reaching, transcendent vision” (krānta-darśana).',
        dev: '“कविः” (गीता ८.९ “कविं पुराणम्”) क्रान्तदर्शनः (दूरदर्शी/सर्वदर्शी) भवति, कवतेर्वा व्युत्पन्नः ।',
        hi: '“कवि” (गीता ८.९ “कविं पुराणम्”) का अर्थ क्रांतदर्शी (दूरदर्शी/सर्वज्ञ) है, या √कु धातु से व्युत्पन्न है ।',
        kn: '“ಕವಿ” (ಗೀತಾ ೮.೯ “ಕವಿಂ ಪುರಾಣಮ್”) ಎಂದರೆ ದೂರದೃಷ್ಟಿಯುಳ್ಳ/ಸರ್ವದರ್ಶಿ (‘ಕ್ರಾಂತದರ್ಶನಃ’) ಎಂದು ಯಾಸ್ಕರ ಅರ್ಥ.',
      },
    },
    {
      id: 'rajan', kind: 'etymology', section: '2.3', focus: 'ekapada_anupadesha',
      focusLabel: { en: 'Compounds & Etymology', dev: 'एकपदानुपदेशः', hi: 'एकपद उपदेश निषेध', kn: 'ಏಕಪದ ಉಪದೇಶ ನಿಷೇಧ' },
      stems: ['राजन्'], compounds: ['राजर्षि', 'राजविद्या', 'राजगुह्य'], cat: 'subanta',
      headDev: 'राजा (राजन्)',
      mula: 'राजा राजतेः ।',
      gloss: {
        en: 'Rājan (king, also rāja-vidyā / rājarṣi) comes from √rāj (to shine, reign with splendor).',
        dev: '“राजा” राजतेः (√राज् दीप्तौ / शासने) व्युत्पन्नः ।',
        hi: '“राजा” (राजविद्या, राजर्षि में भी) की व्युत्पत्ति √राज् (चमकना/शोभित होना) धातु से है ।',
        kn: '“ರಾಜ” (ರಾಜವಿದ್ಯಾ, ರಾಜರ್ಷಿ ಪದಗಳಲ್ಲೂ) ಶಬ್ದವು ಪ್ರಕಾಶಿಸುವ ‘ರಾಜ್’ ಧಾತುವಿನಿಂದ (‘ರಾಜತೇಃ’) ಬಂದಿದೆ.',
      },
    },
    {
      id: 'pavitra', kind: 'etymology', section: '5.6',
      stems: ['पवित्र'], cat: 'subanta',
      headDev: 'पवित्रम्',
      mula: 'पवित्रं पुनातेः । मन्त्रः पवित्रमुच्यते ।',
      gloss: {
        en: 'Pavitra (purifier, cf. BG 4.38 na hi jñānena sadṛśaṃ pavitram) comes from √pū (to purify/cleanse).',
        dev: '“पवित्रम्” (गीता ४.३८ “पवित्रम्”) पुनातेः (√पूञ् पवने/शोधने) व्युत्पन्नम् — मन्त्रोऽपि पवित्रमुच्यते ।',
        hi: '“पवित्र” (गीता ४.३८) √पू (शुद्ध करना) धातु से व्युत्पन्न है; मंत्र व किरणें भी पवित्र कहलाते हैं ।',
        kn: '“ಪವಿತ್ರ” (ಗೀತಾ ೪.೩೮) ಎಂಬುದು ಶುದ್ಧಗೊಳಿಸುವ ‘ಪೂ’ ಧಾತುವಿನಿಂದ (‘ಪುನಾತೇಃ’) ಬಂದಿದೆ; ಮಂತ್ರವನ್ನೂ ಪವಿತ್ರ ಎನ್ನುತ್ತಾರೆ.',
      },
    },
    {
      id: 'putra', kind: 'etymology', section: '2.11', focus: 'devapi_shantanu',
      focusLabel: { en: 'Devāpi & Śantanu', dev: 'देवापिशंतन्वाख्यानम्', hi: 'देवापि-शंतनु आख्यान', kn: 'ದೇವಾಪಿ–ಶಂತನು ಇತಿಹಾಸ' },
      stems: ['पुत्र'], compounds: ['पाण्डुपुत्र', 'द्रुपदपुत्र'], cat: 'subanta',
      headDev: 'पुत्रः',
      mula: 'पुत्रः पुरु त्रायते । निपरणाद्वा । पुन्नरकं ततस्त्रायत इति वा ।',
      gloss: {
        en: 'Putra (son) means “one who rescues abundantly” (puru trāyate), or specifically saves ancestors from the hell called Put.',
        dev: '“पुत्रः” पुरु (बहुधा) त्रायते, अथवा “पुत्” नामक-नरकात् त्रायते इति यास्कनिर्वचनम् ।',
        hi: '“पुत्र” वह है जो भरपूर रक्षा करे (पुरु त्रायते), या “पुत्” नामक नरक से तारता है ।',
        kn: '“ಪುತ್ರ” ಎಂದರೆ ಬಹಳವಾಗಿ ರಕ್ಷಿಸುವವನು (‘ಪುರು ತ್ರಾಯತೇ’) ಅಥವಾ ‘ಪುತ್’ ಎಂಬ ನರಕದಿಂದ ರಕ್ಷಿಸುವವನು.',
      },
    },
    {
      id: 'purana', kind: 'etymology', section: '3.19',
      stems: ['पुराण'], cat: 'subanta',
      headDev: 'पुराणम् / पुराणः',
      mula: 'पुराणं कस्मात् । पुरा नवं भवति ।',
      gloss: {
        en: 'Purāṇa (“ancient/ever-new,” cf. BG 2.20 purāṇaḥ, 8.9 purāṇam) is defined brilliantly as purā navam — “old yet ever new!”',
        dev: '“पुराणः” (गीता २.२०, ८.९) — “पुरा नवं भवति” (पुरातनमपि नित्यं नवीनम्) इति सुन्दरं यास्कनिर्वचनम् ।',
        hi: '“पुराण” (गीता २.२०, ८.९) की सुंदर व्युत्पत्ति — “पुरा नवं भवति” (जो प्राचीन होते हुए भी सदा नवीन है) ।',
        kn: '“ಪುರಾಣ” (ಗೀತಾ ೨.೨೦, ೮.೯) ಎಂಬುದರ ಸುಂದರ ನಿರ್ವಚನ — ಹಳೆಯದಾದರೂ ನಿತ್ಯ ನೂತನ (‘ಪುರಾ ನವಂ ಭವತಿ’).',
      },
    },
    {
      id: 'prthak', kind: 'etymology', section: '5.25',
      stems: ['पृथक्'], cat: 'avyaya',
      headDev: 'पृथक्',
      mula: 'पृथक् प्रथतेः ।',
      gloss: {
        en: 'Pṛthak (“separately/distinctly”) is derived from √prath (spreading out/distinguishing).',
        dev: '“पृथक्” प्रथतेः (√प्रथ् प्रख्याने/विस्तारे) व्युत्पन्नम् अव्ययम् ।',
        hi: '“पृथक्” (अलग/भिन्न) अव्यय √प्रथ् (फैलना/भिन्न होना) धातु से व्युत्पन्न है ।',
        kn: '“ಪೃಥಕ್” (ಪ್ರತ್ಯೇಕವಾಗಿ) ಎಂಬ ಅವ್ಯಯವು ‘ಪ್ರಥ್’ ಧಾತುವಿನಿಂದ (‘ಪ್ರಥತೇಃ’) ಹುಟ್ಟಿದೆ.',
      },
    },
    {
      id: 'shuci', kind: 'etymology', section: '6.1',
      stems: ['शुचि'], cat: 'subanta',
      headDev: 'शुचिः',
      mula: 'शुचिः शोचतेः । ज्वलतिकर्मणः ।',
      gloss: {
        en: 'Śuci (“pure/bright,” cf. BG 6.11, 12.16) comes from √śuc in the sense of “blazing/shining brightly.”',
        dev: '“शुचिः” (गीता ६.११, १२.१६) शोचतेः ज्वलतिकर्मणः (दीप्त्यर्थकात्) व्युत्पन्नः ।',
        hi: '“शुचि” (गीता ६.११, १२.१६) प्रज्वलित/दीप्ति अर्थ वाली √शुच् धातु से व्युत्पन्न है ।',
        kn: '“ಶುಚಿ” (ಗೀತಾ ೬.೧೧, ೧೨.೧೬) ಎಂಬುದು ಪ್ರಕಾಶಿಸುವ ‘ಶುಚ್’ ಧಾತುವಿನಿಂದ (‘ಶೋಚತೇಃ’) ಬಂದಿದೆ.',
      },
    },
    {
      id: 'kula', kind: 'etymology', section: '6.22',
      stems: ['कुल'], compounds: ['कुलधर्म', 'कुलक्षय'], cat: 'subanta',
      headDev: 'कुलम्',
      mula: 'कुलं कुष्णातेः । विकुषितं भवति ।',
      gloss: {
        en: 'Kula (family/lineage, prominent in BG Ch. 1) is derived from √kuṣ (drawn out/branching forth).',
        dev: '“कुलम्” (गीता १ अध्याये प्रसिद्धम्) कुष्णातेः (विकुषितं/विस्तारितं भवति) व्युत्पन्नम् ।',
        hi: '“कुल” (गीता अध्याय १ में प्रमुख) की व्युत्पत्ति √कुष् (विकसित/विस्तृत होना) धातु से है ।',
        kn: '“ಕುಲ” (ಗೀತಾ ೧ನೇ ಅಧ್ಯಾಯದಲ್ಲಿ ಪ್ರಮುಖ) ಎಂಬುದು ‘ಕುಷ್’ ಧಾತುವಿನಿಂದ (‘ಕುಷ್ಣಾತೇಃ’) ವ್ಯುತ್ಪನ್ನವಾಗಿದೆ.',
      },
    },
    {
      id: 'drona', kind: 'etymology', section: '5.26',
      stems: ['द्रोण'], cat: 'subanta',
      headDev: 'द्रोणः',
      mula: 'द्रोणं द्रुममयं भवति ।',
      gloss: {
        en: 'Droṇa (wooden vessel; also Ācārya Droṇa in BG 1.2, 2.4, 11.26) is linked to druma (“made of wood/timber”).',
        dev: '“द्रोणम्” द्रुममयं भवति (द्रुम-सम्बद्धम्; गीतायां आचार्यद्रोणनामधेयेनापि प्रसिद्धम्) ।',
        hi: '“द्रोण” को यास्क द्रुममय (काष्ठ/वृक्ष से निर्मित) से व्युत्पन्न बताते हैं (गीता में आचार्य द्रोण का नाम भी) ।',
        kn: '“ದ್ರೋಣ” ಶಬ್ದವು ಮರದಿಂದ (‘ದ್ರುಮ’) ಆದುದು ಎಂದು ಯಾಸ್ಕರು ವಿವರಿಸುತ್ತಾರೆ (ಗೀತೆಯಲ್ಲಿ ಆಚಾರ್ಯ ದ್ರೋಣರ ಹೆಸರು).',
      },
    },
    {
      id: 'bandhu', kind: 'etymology', section: '4.21',
      stems: ['बन्धु'], cat: 'subanta',
      headDev: 'बन्धुः',
      mula: 'बन्धुः संबन्धनात् ।',
      gloss: {
        en: 'Bandhu (kinsman/friend, cf. BG 6.5–6) is derived directly from saṃbandhana (“binding together,” √bandh).',
        dev: '“बन्धुः” (गीता ६.५–६) संबन्धनात् (√बन्ध् बन्धने) व्युत्पन्नः ।',
        hi: '“बंधु” (गीता ६.५–६) सीधे संबंधन (√बन्ध् धातु — जुड़ना/बाँधना) से व्युत्पन्न है ।',
        kn: '“ಬಂಧು” (ಗೀತಾ ೬.೫–೬) ಶಬ್ದವು ಜೋಡಣೆ/ಸಂಬಂಧ ಎಂಬರ್ಥದ ‘ಬಂಧ್’ ಧಾತುವಿನಿಂದ (‘ಸಂಬಂಧನಾತ್’) ಹುಟ್ಟಿದೆ.',
      },
    },
    {
      id: 'caksus', kind: 'etymology', section: '4.3',
      stems: ['चक्षुस्'], cat: 'subanta',
      headDev: 'चक्षुः (चक्षुस्)',
      mula: 'चक्षुः ख्यातेर्वा । चष्टेर्वा ।',
      gloss: {
        en: 'Cakṣus (eye/vision, cf. BG 11.8 divyaṃ cakṣuḥ) comes from √khyā (manifesting/seeing) or √cakṣ (beholding).',
        dev: '“चक्षुः” (गीता ११.८ “दिव्यं चक्षुः”) ख्यातेः अथवा चष्टेः (√चक्ष् दर्शने) व्युत्पन्नम् ।',
        hi: '“चक्षु” (गीता ११.८ “दिव्यं चक्षुः”) √ख्या (प्रकट होना/देखना) या √चक्ष् (दर्शन करना) धातु से बना है ।',
        kn: '“ಚಕ್ಷುಸ್” (ಗೀತಾ ೧೧.೮ “ದಿವ್ಯಂ ಚಕ್ಷುಃ”) ಎಂಬುದು ‘ಖ್ಯಾ’ ಅಥವಾ ‘ಚಕ್ಷ್’ (ನೋಡು) ಧಾತುವಿನಿಂದ ಬಂದಿದೆ.',
      },
    },
    {
      id: 'anna', kind: 'etymology', section: '3.9',
      stems: ['अन्न'], cat: 'subanta',
      headDev: 'अन्नम्',
      mula: 'अन्नं कस्मात् । आनतं भूतेभ्यः । अत्तेर्वा ।',
      gloss: {
        en: 'Anna (food, cf. BG 3.14 annād bhavanti bhūtāni) is “that which bends toward beings” (ānatam) or from √ad (“to eat”).',
        dev: '“अन्नम्” (गीता ३.१४ “अन्नाद् भवन्ति भूतानि”) भूतेभ्यः आनतम् अथवा अत्तेः (√अद् भक्षणे) व्युत्पन्नम् ।',
        hi: '“अन्न” (गीता ३.१४) प्राणियों की ओर झुका/सुलभ (“आनतम्”) या √अद् (खाना) धातु से व्युत्पन्न है ।',
        kn: '“ಅನ್ನ” (ಗೀತಾ ೩.೧೪) ಪ್ರಾಣಿಗಳಿಗೆ ಒಲಿದು ದೊರೆಯುವುದು (‘ಆನತಮ್’) ಅಥವಾ ತಿನ್ನುವ ‘ಅದ್’ ಧಾತುವಿನಿಂದ (‘ಅತ್ತೇಃ’) ಬಂದಿದೆ.',
      },
    },
    {
      id: 'dhana', kind: 'etymology', section: '3.9',
      stems: ['धन'], compounds: ['धनञ्जय'], cat: 'subanta',
      headDev: 'धनम्',
      mula: 'धनं कस्मात् । धिनोतीति सतः ।',
      gloss: {
        en: 'Dhana (wealth; root of Arjuna’s name Dhanañjaya) comes from √dhi (“that which gladdens/satisfies”).',
        dev: '“धनम्” (यतः अर्जुनस्य “धनञ्जयः” इति नाम) धिनोति (प्रीणाति/तुष्यति) इति सतः व्युत्पन्नम् ।',
        hi: '“धन” (जिससे अर्जुन का नाम “धनंजय” बना है) √धि (प्रसन्न/संतुष्ट करना) धातु से व्युत्पन्न है ।',
        kn: '“ಧನ” (ಇದರಿಂದ ಅರ್ಜುನನ ‘ಧನಂಜಯ’ ನಾಮ) ತೃಪ್ತಿ/ಸಂತೋಷ ನೀಡುವುದರಿಂದ (‘ಧಿನೋತಿ’) ವ್ಯುತ್ಪನ್ನವಾಗಿದೆ.',
      },
    },
    {
      id: 'dhira', kind: 'etymology', section: '3.12',
      stems: ['धीर'], cat: 'subanta',
      headDev: 'धीरः',
      mula: 'धीरो धीमान् ।',
      gloss: {
        en: 'Yāska crisply glosses dhīra (steadfast person, cf. BG 2.13, 2.15) as dhīmān — “endowed with wisdom/discernment.”',
        dev: 'यास्कः “धीरः” (गीता २.१३, २.१५) इति पदं “धीमान्” (बुद्धिसम्पन्नः) इति संक्षेपतः निर्वक्ति ।',
        hi: 'यास्क “धीर” (गीता २.१३, २.१५) का संक्षिप्त निर्वचन “धीमान्” (बुद्धिमान) करते हैं ।',
        kn: '“ಧೀರ” (ಗೀತಾ ೨.೧೩, ೨.೧೫) ಎಂದರೆ “ಧೀಮಾನ್” (ಬುದ್ಧಿವಂತ/ಸ್ಥಿರಪ್ರಜ್ಞ) ಎಂದು ಯಾಸ್ಕರ ಸಂಕ್ಷಿಪ್ತ ವಿವರಣೆ.',
      },
    },
    {
      id: 'agha', kind: 'etymology', section: '6.11',
      stems: ['अघ'], compounds: ['अघायुस्'], cat: 'subanta',
      headDev: 'अघम्',
      mula: 'अघं हन्तेः । निर्ह्रसितोपसर्गः । आहन्तीति ।',
      gloss: {
        en: 'Agha (sin/evil, cf. BG 3.13) is derived from ā + √han (“that which strikes down/harms”) with shortened prefix.',
        dev: '“अघम्” (पापम् — गीता ३.१३) निर्ह्रसितोपसर्गात् आ+हन्तेः (यत् आहन्ति/नाशयति) व्युत्पन्नम् ।',
        hi: '“अघ” (पाप — गीता ३.१३) आ+√हन् (जो आघात पहुँचाए/हानि करे) से व्युत्पन्न है ।',
        kn: '“ಅಘ” (ಪಾಪ — ಗೀತಾ ೩.೧೩) ಎಂಬುದು ಪೆಟ್ಟು ನೀಡುವ/ಹಾನಿ ಮಾಡುವ ‘ಆ+ಹನ್’ ಧಾತುವಿನಿಂದ ವ್ಯುತ್ಪನ್ನವಾಗಿದೆ.',
      },
    },
    {
      id: 'kilbisha', kind: 'etymology', section: '11.24',
      stems: ['किल्बिष'], cat: 'subanta',
      headDev: 'किल्बिषम्',
      mula: 'किल्बिषं किल्भिदम् । सुकृतकर्मणो भयम् । कीर्तिमस्य भिनत्तीति वा ।',
      gloss: {
        en: 'Kilbiṣa (sin/blemish, cf. BG 4.21, 18.47) is derived as “that which splits/shatters a person’s merit or fame.”',
        dev: '“किल्बिषम्” (गीता ४.२१, १८.४७) — यत् सुकृतस्य भयं वा कीर्तिं भिनत्ति (किल्भिदम्) तत् किल्बिषम् ।',
        hi: '“किल्बिष” (पाप/दोष — गीता ४.२१, १८.४७) वह है जो सुकर्म से भय उत्पन्न करे या कीर्ति को खंडित करे ।',
        kn: '“ಕಿಲ್ಬಿಷ” (ಪಾಪ/ದೋಷ — ಗೀತಾ ೪.೨೧, ೧೮.೪೭) ಎಂದರೆ ಸುಕೃತದ ಭಯವನ್ನುಂಟುಮಾಡುವ ಅಥವಾ ಕೀರ್ತಿಯನ್ನು ಒಡೆಯುವ ದೋಷ.',
      },
    },
    {
      id: 'garbha', kind: 'etymology', section: '10.23',
      stems: ['गर्भ'], cat: 'subanta',
      headDev: 'गर्भः',
      mula: 'गर्भो गृभेः । गृणात्यर्थे ।',
      gloss: {
        en: 'Garbha (womb/embryo, cf. BG 3.38, 14.3) comes from √gṛbh / √grah (receiving/holding within).',
        dev: '“गर्भः” (गीता ३.३८, १४.३) गृभेः (√ग्रह्/गृभ् धारणे) व्युत्पन्नः ।',
        hi: '“गर्भ” (गीता ३.३८, १४.३) ग्रहण/धारण अर्थ वाली √गृभ् धातु से व्युत्पन्न है ।',
        kn: '“ಗರ್ಭ” (ಗೀತಾ ೩.೩೮, ೧೪.೩) ಎಂಬುದು ಧರಿಸುವ/ಸ್ವೀಕರಿಸುವ ‘ಗೃಭ್’ ಧಾತುವಿನಿಂದ (‘ಗೃಭೇಃ’) ಹುಟ್ಟಿದೆ.',
      },
    },
    {
      id: 'mula', kind: 'etymology', section: '6.3',
      stems: ['मूल'], compounds: ['ऊर्ध्वमूल'], cat: 'subanta',
      headDev: 'मूलम्',
      mula: 'मूलं मोचनाद्वा । मोषणाद्वा । मोहनाद्वा ।',
      gloss: {
        en: 'Mūla (root, cf. BG 15.1–2 ūrdhvamūlam / mūlāni) comes from √muc (releasing), √muṣ (drawing), or √muh (entwining/perplexing).',
        dev: '“मूलम्” (गीता १५.१–२ “ऊर्ध्वमूलम्”, “मूलानि”) मोचनात्, मोषणात्, मोहनाद् वा व्युत्पन्नम् ।',
        hi: '“मूल” (गीता १५.१–२ “ऊर्ध्वमूलम्”) की व्युत्पत्ति मोचन, मोषण या मोहन से मानी गई है ।',
        kn: '“ಮೂಲ” (ಗೀತಾ ೧೫.೧–೨ “ಊರ್ಧ್ವಮೂಲಮ್”) ಶಬ್ದವು ಮೋಚನ, ಮೋಷಣ ಅಥವಾ ಮೋಹನದಿಂದ ವ್ಯುತ್ಪನ್ನವಾಗಿದೆ.',
      },
    },
    {
      id: 'ratha', kind: 'etymology', section: '9.11', focus: 'prthivisthana_stuti',
      focusLabel: { en: 'Terrestrial Beings & Chariot', dev: 'पृथिव्यायतनानि सत्त्वानि', hi: 'पृथ्वीय सत्व व रथ', kn: 'ಪೃಥ್ವಿಸ್ಥಾನೀಯ ಸತ್ತ್ವಗಳು' },
      stems: ['रथ'], compounds: ['रथोत्तम', 'रथोपस्थ'], cat: 'subanta',
      headDev: 'रथः',
      mula: 'रथो रंहतेर्गतिकर्मणः । … रममाणोऽस्मिंस्तिष्ठतीति वा ।',
      gloss: {
        en: 'Ratha (chariot, cf. BG 1.21, 1.47) comes from √raṃh (swift motion) or √ram (“where one stands rejoicing”).',
        dev: '“रथः” (गीता १.२१, १.४७) रंहतेः गतिकर्मणः (वेगगमनात्) अथवा “रममाणोऽस्मिंस्तिष्ठति” इति निर्वुक्तः ।',
        hi: '“रथ” (गीता १.२१) की व्युत्पत्ति √रंह् (तीव्र गति) या √रम् (जिसमें आनंदपूर्वक स्थित रहा जाए) से है ।',
        kn: '“ರಥ” (ಗೀತಾ ೧.೨೧, ೧.೪೭) ವೇಗದ ಗತ್ಯರ್ಥಕ ‘ರಂಹ್’ (‘ರಂಹತೇಃ’) ಅಥವಾ ‘ರಮ್’ ಧಾತುವಿನಿಂದ ವ್ಯುತ್ಪನ್ನವಾಗಿದೆ.',
      },
    },
    {
      id: 'bata', kind: 'etymology', section: '6.28',
      stems: ['बत'], cat: 'avyaya',
      headDev: 'बत',
      mula: 'बतो बलातीतो भवति ।',
      gloss: {
        en: 'Bata (alas/how lamentable! cf. BG 1.45 aho bata) is linked by Yāska to bala-atīta (“helpless/exhausted of strength”).',
        dev: '“बत” (गीता १.४५ “अहो बत”) इति “बलातीतः” (शक्तिहीनः/खेदसूचकः) इति यास्कवचनम् ।',
        hi: '“बत” (गीता १.४५ “अहो बत”) को यास्क “बलातीत” (शक्ति से क्षीण/खेदसूचक) से जोड़ते हैं ।',
        kn: '“ಬತ” (ಗೀತಾ ೧.೪೫ “ಅಹೋ ಬತ”) ಎಂಬುದನ್ನು ಯಾಸ್ಕರು ಬಲಹೀನ/ಖೇದಸೂಚಕ (‘ಬಲಾತೀತಃ’) ಎಂದು ವಿವರಿಸುತ್ತಾರೆ.',
      },
    },
    {
      id: 'pancan', kind: 'etymology', section: '3.8',
      stems: ['पञ्चन्'], cat: 'subanta',
      headDev: 'पञ्च (पञ्चन्)',
      mula: 'पञ्च पृक्ता संख्या ।',
      gloss: {
        en: 'Pañca (five, cf. BG 18.13–15 five causes of action) is explained as pṛktā saṃkhyā — “a composite/joined numeral” (from √pṛc).',
        dev: '“पञ्च” (गीता १८.१३–१५) इति “पृक्ता संख्या” (संपृक्ता/मिश्रिता संख्या) इति यास्कनिर्वचनम् ।',
        hi: '“पञ्च” (गीता १८.१३–१५) को यास्क “पृक्ता संख्या” (जुड़ी/संपृक्त संख्या) कहते हैं ।',
        kn: '“ಪಂಚ” (ಗೀತಾ ೧೮.೧೩–೧೫) ಎಂಬುದನ್ನು ಯಾಸ್ಕರು “ಪೃಕ್ತಾ ಸಂಖ್ಯಾ” (ಕೂಡಿದ ಸಂಖ್ಯೆ) ಎಂದು ನಿರ್ವಚಿಸುತ್ತಾರೆ.',
      },
    },
    {
      id: 'sahasra', kind: 'etymology', section: '3.10',
      stems: ['सहस्र'], compounds: ['सहस्रबाहु'], cat: 'subanta',
      headDev: 'सहस्रम्',
      mula: 'सहस्रं सहस्वत् ।',
      gloss: {
        en: 'Sahasra (thousand, cf. BG 7.3, 11.46 sahasrabāho) is linked to sahasvat (“possessing great might/power”).',
        dev: '“सहस्रम्” (गीता ७.३, ११.४६) “सहस्वत्” (महासहः/शक्तियुक्तम्) इति यास्कनिर्वचनम् ।',
        hi: '“सहस्र” (गीता ७.३, ११.४६) को यास्क “सहस्वत्” (अत्यंत शक्तिशाली/सामर्थ्ययुक्त) कहते हैं ।',
        kn: '“ಸಹಸ್ರ” (ಗೀತಾ ೭.೩, ೧೧.೪೬) ಶಬ್ದವನ್ನು ಯಾಸ್ಕರು ಮಹಾ ಶಕ್ತಿಯುಳ್ಳದ್ದು (‘ಸಹಸ್ವತ್’) ಎಂದು ವಿವರಿಸುತ್ತಾರೆ.',
      },
    },
    {
      id: 'amrita', kind: 'etymology', section: '2.20', focus: 'aditya_ushas_ratrya',
      focusLabel: { en: 'Sun, Dawn & Night', dev: 'आदित्यः उषाः रात्रिः', hi: 'आदित्य, उषा व रात्रि', kn: 'ಆದಿತ್ಯ · ಉಷಸ್ · ರಾತ್ರಿ' },
      stems: ['अमृत'], compounds: ['अमृतत्व'], cat: 'subanta',
      headDev: 'अमृतम्',
      mula: 'अमृते अमरणधर्माणौ ।',
      gloss: {
        en: 'Amṛta (immortal/nectar) literally means amaraṇa-dharman — “having the nature of not dying” (na + mṛta).',
        dev: '“अमृतम्” इति “अमरणधर्मा” (मरणरहितस्वभावः) इति यास्कनिर्वचनम् ।',
        hi: '“अमृत” का सीधा अर्थ “अमरणधर्मा” (मृत्यु से रहित स्वभाव वाला) है ।',
        kn: '“ಅಮೃತ” ಎಂದರೆ ಮರಣವಿಲ್ಲದ ಧರ್ಮವುಳ್ಳದ್ದು (‘ಅಮರಣಧರ್ಮಾ’) ಎಂದು ಯಾಸ್ಕರ ನಿರ್ವಚನ.',
      },
    },
    {
      id: 'aja', kind: 'etymology', section: '12.29',
      stems: ['अज'], cat: 'subanta',
      headDev: 'अजः',
      mula: 'अज एकपादजन एकः पादः ।',
      gloss: {
        en: 'Aja (unborn, cf. BG 2.20, 4.6) is explicitly glossed in Aja Ekapād as a-jana — “without birth.”',
        dev: '“अजः” (गीता २.२०, ४.६) “अजनः” (जन्मरहितः) इति नि. १२.२९ मध्ये स्पष्टीकृतम् ।',
        hi: '“अज” (गीता २.२०, ४.६) को नि. १२.२९ में स्पष्ट रूप से “अजन” (जन्मरहित) कहा गया है ।',
        kn: '“ಅಜ” (ಗೀತಾ ೨.೨೦, ೪.೬) ಎಂದರೆ ಹುಟ್ಟಿಲ್ಲದವನು (‘ಅಜನಃ’) ಎಂದು ನಿ. ೧೨.೨೯ರಲ್ಲಿ ಸ್ಪಷ್ಟಪಡಿಸಲಾಗಿದೆ.',
      },
    },
    {
      id: 'mitra', kind: 'etymology', section: '10.21',
      stems: ['मित्र'], compounds: ['मित्रद्रोह'], cat: 'subanta',
      headDev: 'मित्रः / मित्रम्',
      mula: 'मित्रः प्रमीतेः । त्रायते । संमिन्वानो द्रवतीति वा ।',
      gloss: {
        en: 'Mitra (friend / deity Mitra) is explained as “one who saves from destruction” (pramīteḥ trāyate) or moves affectionately uniting all.',
        dev: '“मित्रः” प्रमीतेः (विनाशात्) त्रायते, अथवा संमिन्वानः (स्नेहेन संयोजयन्) द्रवतीति यास्कनिर्वचनम् ।',
        hi: '“मित्र” वह है जो विनाश/कष्ट से रक्षा करे (प्रमीतेः त्रायते), या स्नेहपूर्वक सबको जोड़े रखे ।',
        kn: '“ಮಿತ್ರ” ಎಂದರೆ ವಿನಾಶದಿಂದ ರಕ್ಷಿಸುವವನು (‘ಪ್ರಮೀತೇಃ ತ್ರಾಯತೇ’) ಅಥವಾ ಪ್ರೀತಿಯಿಂದ ಜೋಡಿಸುವವನು.',
      },
    },

    /* ── 27 Daivata Kāṇḍa Deities, Cosmic Elements & Vedic Literature (Nirukta Ch. 2, 7–12) ── */
    {
      id: 'deva', kind: 'etymology', section: '7.15', focus: 'tristhana_devata',
      focusLabel: { en: 'Threefold Cosmic Deities', dev: 'तिस्र एव देवताः', hi: 'त्रिस्थान देवता', kn: 'ತ್ರಿಸ್ಥಾನ ದೇವತೆಗಳು' },
      stems: ['देव'], compounds: ['देवदेव', 'देववर', 'देवेश', 'देवव्रत', 'देवर्षि'], cat: 'subanta',
      headDev: 'देवः',
      mula: 'देवो दानाद्वा । दीपनाद्वा । द्योतनाद्वा । द्युस्थानो भवतीति वा ।',
      gloss: {
        en: 'Yāska’s famous fourfold etymology of deva: from giving (√dā), shining (√dīp), illuminating (√dyut), or dwelling in heaven (dyusthāna).',
        dev: '“देवः” दानात्, दीपनात्, द्योतनात्, द्युस्थानत्वात् वा इति यास्कस्य सुप्रसिद्धं चतुर्विधनिर्वचनम् ।',
        hi: '“देव” की प्रसिद्ध चार व्युत्पत्तियाँ — दान देने (√दा), दीप्त होने (√दीप्), प्रकाशित करने (√द्युत्), या द्युस्थान में रहने के कारण ।',
        kn: '“ದೇವ” ಶಬ್ದದ ಪ್ರಸಿದ್ಧ ನಾಲ್ಕು ನಿರ್ವಚನಗಳು — ದಾನ ನೀಡುವುದರಿಂದ, ದೀಪಿಸುವುದರಿಂದ, ಬೆಳಗುವುದರಿಂದ (‘ದ್ಯೋತನ’) ಅಥವಾ ದ್ಯುಸ್ಥಾನದಲ್ಲಿದ್ದುದರಿಂದ.',
      },
    },
    {
      id: 'vishnu', kind: 'etymology', section: '12.18', focus: 'savitr_surya_vishnu',
      focusLabel: { en: 'Savitṛ, Sūrya & Viṣṇu', dev: 'सविता सूर्यः विष्णुश्च', hi: 'सवितृ, सूर्य व विष्णु', kn: 'ಸವಿತೃ · ಸೂರ್ಯ · ವಿಷ್ಣು' },
      stems: ['विष्णु'], cat: 'subanta',
      headDev: 'विष्णुः',
      mula: 'अथ यद्विषितो भवति तद्विष्णुर्भवति । विष्णुर्विशतेर्वा । व्यश्नोतेर्वा ।',
      gloss: {
        en: 'Viṣṇu is derived from √viś (entering all) or vi + √aś (pervading the entire cosmos) — the exact scriptural basis of Madhva’s sarvavyāpitva (all-pervasiveness; see 12.19 Three Strides!).',
        dev: '“विष्णुः” विशतेः (सर्वत्र प्रवेशात्) व्यश्नोतेर्वा (सर्वव्याप्तेः) — एतत् श्रीमध्वाचार्यस्य सर्वव्यापित्वसिद्धान्तस्य साक्षात् मूलम् (१२.१९ त्रिविक्रमः अपि) ।',
        hi: '“विष्णु” की व्युत्पत्ति √विश् (प्रवेश करना) या वि+√अश् (सब कुछ व्याप्त करना) से है — यही मध्व सिद्धांत में सर्वव्यापकता का मूल है (१२.१९ भी) ।',
        kn: '“ವಿಷ್ಣು” ಎಂದರೆ ಎಲ್ಲವನ್ನೂ ಪ್ರವೇಶಿಸುವ (‘ವಿಶ್’) ಅಥವಾ ವ್ಯಾಪಿಸುವ (‘ವಿ+ಅಶ್’) ಪರಮಾತ್ಮ — ಮಧ್ವಾಚಾರ್ಯರ ಸರ್ವವ್ಯಾಪಿತ್ವ ಸಿದ್ಧಾಂತದ ಮೂಲ (೧೨.೧೯ ತ್ರಿವಿಕ್ರಮ ಸಹ).',
      },
    },
    {
      id: 'agni', kind: 'etymology', section: '7.14', focus: 'agni_jatavedas_vaishvanara',
      focusLabel: { en: 'Agni, Jātavedas & Vaiśvānara', dev: 'अग्निः जातवेदाः वैश्वानरः', hi: 'अग्नि, जातवेदस् व वैश्वानर', kn: 'ಅಗ್ನಿ · ಜಾತವೇದಸ್ · ವೈಶ್ವಾನರ' },
      stems: ['अग्नि'], compounds: ['ज्ञानाग्नि', 'निरग्नि', 'इन्द्रियाग्नि'], cat: 'subanta',
      headDev: 'अग्निः',
      mula: 'अग्निः कस्मात् । अग्रणीर्भवति । अग्रं यज्ञेषु प्रणीयते ।',
      gloss: {
        en: 'Opening deity of the Daivata Kāṇḍa: agni is agraṇī (the leader borne foremost in sacrifices), non-wetting (aknopana), or from Śākapūṇi’s three roots (i, añj/dah, nī).',
        dev: 'दैवतकाण्डस्य प्रथमा देवता — “अग्निः” अग्रणीः (यज्ञेषु अग्रं प्रणीयते), अक्नोपनः, इताद् अक्ताद् नीताच्चेति शाकपूणिः ।',
        hi: 'दैवत कांड के प्रथम देव — “अग्नि” अग्रणी (यज्ञों में सबसे आगे ले जाए जाने वाले) होने से इस नाम से पुकारे जाते हैं ।',
        kn: 'ದೈವತ ಕಾಂಡದ ಮೊದಲ ದೇವತೆ — ಯಜ್ಞಗಳಲ್ಲಿ ಮುಂದೆ ಕೊಂಡೊಯ್ಯಲ್ಪಡುವ ಅಗ್ರಣಿಯಾದುದರಿಂದ “ಅಗ್ನಿ”.',
      },
    },
    {
      id: 'vaishvanara', kind: 'etymology', section: '7.21', focus: 'agni_jatavedas_vaishvanara',
      focusLabel: { en: 'Agni, Jātavedas & Vaiśvānara', dev: 'अग्निः जातवेदाः वैश्वानरः', hi: 'अग्नि, जातवेदस् व वैश्वानर', kn: 'ಅಗ್ನಿ · ಜಾತವೇದಸ್ · ವೈಶ್ವಾನರ' },
      stems: ['वैश्वानर'], cat: 'subanta',
      headDev: 'वैश्वानरः',
      mula: 'वैश्वानरः कस्मात् । विश्वान्नरान्नयति । … प्रत्यृतः सर्वाणि भूतानि तस्य वैश्वानरः ।',
      gloss: {
        en: 'Vaiśvānara (cf. BG 15.14 ahaṃ vaiśvānaro bhūtvā) is the One who leads all beings, or is deeply seated in all creatures.',
        dev: '“वैश्वानरः” (गीता १५.१४ “अहं वैश्वानरो भूत्वा”) विश्वान् नरान् नयति, अथवा सर्वेषु भूतेषु प्रत्यृतः (अन्तःस्थितः) ।',
        hi: '“वैश्वानर” (गीता १५.१४ “अहं वैश्वानरो भूत्वा”) — जो समस्त नरों/जीवों का संचालन करे या सब भूतों में स्थित हो ।',
        kn: '“ವೈಶ್ವಾನರ” (ಗೀತಾ ೧೫.೧೪ “ಅಹಂ ವೈಶ್ವಾನರೋ ಭೂತ್ವಾ”) ಎಂದರೆ ಎಲ್ಲ ಜೀವಿಗಳನ್ನು ನಡೆಸುವವನು ಅಥವಾ ಸಕಲ ಭೂತಗಳಲ್ಲಿರುವವನು.',
      },
    },
    {
      id: 'vayu', kind: 'etymology', section: '10.1', focus: 'antarikshasthana_vayu',
      focusLabel: { en: 'Vāyu & Varuṇa', dev: 'अन्तरिक्षस्थानं वायुश्च', hi: 'अंतरिक्षस्थान: वायु व वरुण', kn: 'ಅಂತರಿಕ್ಷಸ್ಥಾನ · ವಾಯು ಮತ್ತು ವರುಣ' },
      stems: ['वायु'], cat: 'subanta',
      headDev: 'वायुः',
      mula: 'वायुर्वातेः । वेतेर्वा स्याद्गतिकर्मणः ।',
      gloss: {
        en: 'First atmospheric deity (Ch. 10): vāyu comes from √vā (to blow) or √vī (to move swiftly).',
        dev: 'दशमाध्यायस्य प्रथमा मध्यस्थाना देवता — “वायुः” वातेः (√वा गतिगन्धनयोः) वेतेर्वा (√वी गतौ) व्युत्पन्नः ।',
        hi: 'दशम अध्याय (अंतरिक्ष स्थान) के प्रथम देवता — “वायु” √वा (बहना) या √वी (गति) धातु से व्युत्पन्न हैं ।',
        kn: 'ಅಂತರಿಕ್ಷಸ್ಥಾನದ (ಅಧ್ಯಾಯ ೧೦) ಮೊದಲ ದೇವತೆ — “ವಾಯು” ಬೀಸುವ ‘ವಾ’ ಅಥವಾ ಗತ್ಯರ್ಥಕ ‘ವೀ’ ಧಾತುವಿನಿಂದ ಬಂದಿದೆ.',
      },
    },
    {
      id: 'varuna', kind: 'etymology', section: '10.3', focus: 'antarikshasthana_vayu',
      focusLabel: { en: 'Vāyu & Varuṇa', dev: 'अन्तरिक्षस्थानं वायुश्च', hi: 'अंतरिक्षस्थान: वायु व वरुण', kn: 'ಅಂತರಿಕ್ಷಸ್ಥಾನ · ವಾಯು ಮತ್ತು ವರುಣ' },
      stems: ['वरुण'], cat: 'subanta',
      headDev: 'वरुणः',
      mula: 'वरुणो वृणोतीति सतः ।',
      gloss: {
        en: 'Varuṇa (cf. BG 10.29, 11.39) is derived from √vṛ (“one who covers/encompasses the cosmic waters and moral order”).',
        dev: '“वरुणः” (गीता १०.२९, ११.३९) वृणोति (आच्छादयति/संवृणोति) इति सतः व्युत्पन्नः ।',
        hi: '“वरुण” (गीता १०.२९, ११.३९) की व्युत्पत्ति वृणोतीति (√वृ — आच्छादित/व्याप्त करना) से हुई है ।',
        kn: '“ವರುಣ” (ಗೀತಾ ೧೦.೨೯, ೧೧.೩೯) ಎಂದರೆ ಆವರಿಸಿಕೊಳ್ಳುವವನು (‘ವೃಣೋತಿ’, ‘ವೃ’ ಧಾತು).',
      },
    },
    {
      id: 'rudra', kind: 'etymology', section: '10.5', focus: 'rudra_brhaspati_yama',
      focusLabel: { en: 'Rudra, Bṛhaspati & Yama', dev: 'रुद्रः बृहस्पतिः यमश्च', hi: 'रुद्र, बृहस्पति व यम', kn: 'ರುದ್ರ · ಬೃಹಸ್ಪತಿ · ಯಮ' },
      stems: ['रुद्र'], cat: 'subanta',
      headDev: 'रुद्रः',
      mula: 'रुद्रो रौतीति सतः । रोरूयमाणो द्रवतीति वा । रोदयतेर्वा ।',
      gloss: {
        en: 'Rudra (cf. BG 10.23, 11.6) comes from √ru (roaring/resounding), rushing while roaring, or causing foes to weep (causative √rud).',
        dev: '“रुद्रः” (गीता १०.२३, ११.६) रौतीति सतः (√रु शब्दे), रोरूयमाणो द्रवति, रोदयति वा (√रुद्) ।',
        hi: '“रुद्र” (गीता १०.२३, ११.६) गर्जना करने (√रु), गरजते हुए चलने या शत्रुओं को रुलाने (√रुद्) के कारण कहे गए हैं ।',
        kn: '“ರುದ್ರ” (ಗೀತಾ ೧೦.೨೩, ೧೧.೬) ಎಂದರೆ ಗರ್ಜಿಸುವವನು (‘ರೌತಿ’), ಗರ್ಜಿಸುತ್ತಾ ಓಡುವವನು ಅಥವಾ ಅಳಿಸುವವನು (‘ರೋದಯತಿ’).',
      },
    },
    {
      id: 'brihaspati', kind: 'etymology', section: '10.11', focus: 'rudra_brhaspati_yama',
      focusLabel: { en: 'Rudra, Bṛhaspati & Yama', dev: 'रुद्रः बृहस्पतिः यमश्च', hi: 'रुद्र, बृहस्पति व यम', kn: 'ರುದ್ರ · ಬೃಹಸ್ಪತಿ · ಯಮ' },
      stems: ['बृहस्पति'], cat: 'subanta',
      headDev: 'बृहस्पतिः',
      mula: 'बृहस्पतिर्बृहतः पाता वा । पालयिता वा ।',
      gloss: {
        en: 'Bṛhaspati (cf. BG 10.24 purodhasāṃ ca mukhyaṃ mām) is “the protector or guardian of the great (bṛhat / sacred speech).”',
        dev: '“बृहस्पतिः” (गीता १०.२४) बृहतः (महताम्/वेदानाम्) पाता वा पालयिता वा इति यास्कनिर्वचनम् ।',
        hi: '“बृहस्पति” (गीता १०.२४) “बृहत्” (महान/वेदवाणी) के रक्षक या पालक हैं ।',
        kn: '“ಬೃಹಸ್ಪತಿ” (ಗೀತಾ ೧೦.೨೪) ಎಂದರೆ ಮಹತ್ತಾದುದರ (‘ಬೃಹತಃ’) ರಕ್ಷಕ ಅಥವಾ ಪಾಲಕ.',
      },
    },
    {
      id: 'yama', kind: 'etymology', section: '10.19', focus: 'rudra_brhaspati_yama',
      focusLabel: { en: 'Rudra, Bṛhaspati & Yama', dev: 'रुद्रः बृहस्पतिः यमश्च', hi: 'रुद्र, बृहस्पति व यम', kn: 'ರುದ್ರ · ಬೃಹಸ್ಪತಿ · ಯಮ' },
      stems: ['यम'], cat: 'subanta',
      headDev: 'यमः',
      mula: 'यमो यच्छतीति सतः ।',
      gloss: {
        en: 'Yama (cf. BG 10.29 yamaḥ saṃyamatām, 11.39) is derived from √yam (“the One who restrains, governs, and upholds order”).',
        dev: '“यमः” (गीता १०.२९ “यमः संयमताम्”, ११.३९) यच्छति (नियमयति/नियच्छति) इति सतः व्युत्पन्नः ।',
        hi: '“यम” (गीता १०.२९ “यमः संयमताम्”, ११.३९) की व्युत्पत्ति √यम् (नियंत्रण/शासन करना) धातु से है ।',
        kn: '“ಯಮ” (ಗೀತಾ ೧೦.೨೯ “ಯಮಃ ಸಂಯಮತಾಮ್”, ೧೧.೩೯) ಎಂದರೆ ನಿಯಂತ್ರಿಸುವವನು (‘ಯಚ್ಛತಿ’, ‘ಯಮ್’ ಧಾತು).',
      },
    },
    {
      id: 'prajapati', kind: 'etymology', section: '10.42',
      stems: ['प्रजापति'], cat: 'subanta',
      headDev: 'प्रजापतिः',
      mula: 'प्रजापतिः प्रजानां पाता वा पालयिता वा ।',
      gloss: {
        en: 'Prajāpati (cf. BG 3.10, 11.39) is “the protector and sustainer of all creatures (prajā).”',
        dev: '“प्रजापतिः” (गीता ३.१०, ११.३९) प्रजानां पाता वा पालयिता वा इति यास्कनिर्वचनम् ।',
        hi: '“प्रजापति” (गीता ३.१०, ११.३९) सभी प्रजाओं (प्राणियों) के रक्षक व पालक हैं ।',
        kn: '“ಪ್ರಜಾಪತಿ” (ಗೀತಾ ೩.೧೦, ೧೧.೩೯) ಎಂದರೆ ಸಕಲ ಪ್ರಜೆಗಳ ರಕ್ಷಕ ಅಥವಾ ಪಾಲಕ.',
      },
    },
    {
      id: 'soma', kind: 'etymology', section: '11.2', focus: 'soma_chandrama',
      focusLabel: { en: 'Soma & Moon', dev: 'सोमः चन्द्रमाश्च', hi: 'सोम व चन्द्रमा', kn: 'ಸೋಮ ಮತ್ತು ಚಂದ್ರಮಸ್ಸು' },
      stems: ['सोम'], compounds: ['सोमप'], cat: 'subanta',
      headDev: 'सोमः',
      mula: 'ओषधिः सोमः सुनोतेः । यदेनमभिषुण्वन्ति ।',
      gloss: {
        en: 'Soma (cf. BG 15.13 puṣṇāmi cauṣadhīḥ sarvāḥ somo bhūtvā) is derived from √su (“pressing out the life-giving juice”).',
        dev: '“सोमः” (गीता १५.१३ “सोमो भूत्वा रसात्मकः”) सुनोतेः (√सु अभिषवे/रसनिष्पादने) व्युत्पन्नः ।',
        hi: '“सोम” (गीता १५.१३) की व्युत्पत्ति √सु (रस निचोड़ना/अभिषव करना) धातु से है ।',
        kn: '“ಸೋಮ” (ಗೀತಾ ೧೫.೧೩) ಎಂಬುದು ರಸ ಹಿಂಡುವ/ಅಭಿಷವದ ‘ಸು’ ಧಾತುವಿನಿಂದ (‘ಸುನೋತೇಃ’) ಹುಟ್ಟಿದೆ.',
      },
    },
    {
      id: 'candramas', kind: 'etymology', section: '11.5', focus: 'soma_chandrama',
      focusLabel: { en: 'Soma & Moon', dev: 'सोमः चन्द्रमाश्च', hi: 'सोम व चन्द्रमा', kn: 'ಸೋಮ ಮತ್ತು ಚಂದ್ರಮಸ್ಸು' },
      stems: ['चन्द्रमस्'], cat: 'subanta',
      headDev: 'चन्द्रमाः (चन्द्रमस्)',
      mula: 'चन्द्रमाश्चायन्द्रमति । चन्द्रो माता । चन्द्रश्चन्दतेः । कान्तिकर्मणः ।',
      gloss: {
        en: 'Candramas (Moon, cf. BG 15.12 yac candramasi) combines shining/delighting (√cand, brightness) and measuring/gliding (√mā).',
        dev: '“चन्द्रमाः” (गीता १५.१२) चन्द्रश्चन्दतेः कान्तिकर्मणः (दीप्ति/आह्लादे) तथा “माता” (कालस्य मापकः) इति व्युत्पन्नः ।',
        hi: '“चंद्रमा” (गीता १५.१२) दीप्ति/कांति-अर्थक √चन्द् और मापन करने वाली √मा धातु के संयोग से व्युत्पन्न है ।',
        kn: '“ಚಂದ್ರಮಸ್” (ಗೀತಾ ೧೫.೧೨) ಕಾಂತಿಯರ್ಥದ ‘ಚಂದ್’ (‘ಚಂದತೇಃ’) ಮತ್ತು ಅಳೆಯುವ ‘ಮಾ’ ಧಾತುವಿನಿಂದ ಬಂದಿದೆ.',
      },
    },
    {
      id: 'mrtyu', kind: 'etymology', section: '11.6',
      stems: ['मृत्यु'], compounds: ['मृत्युसंसारसागर'], cat: 'subanta',
      headDev: 'मृत्युः',
      mula: 'मृत्युर्मारयतीति सतः । मृतं च्यावयतीति वा शतबलाक्षो मौद्गल्यः ।',
      gloss: {
        en: 'Mṛtyu (death, cf. BG 2.27, 9.19, 10.34): “that which brings death” (mārayati), or per Śatabalākṣa Maudgalya, “that which moves away the departed.”',
        dev: '“मृत्युः” मारयति (√मृ हिंसायाम्), अथवा शतबलाक्षमौद्गल्यमते “मृतं च्यावयति” (दूरं नयति) ।',
        hi: '“मृत्यु” मारने के कारण (√मृ) कही गई है, या शतबलाक्ष मौद्गल्य के अनुसार “मृत को दूर ले जाने वाली” ।',
        kn: '“ಮೃತ್ಯು” ಎಂದರೆ ಮರಣವನ್ನುಂಟುಮಾಡುವವನು (‘ಮಾರಯತಿ’) ಅಥವಾ ಮೃತನನ್ನು ಕರೆದೊಯ್ಯುವವನು ಎಂದು ಶತಬಲಾಕ್ಷ ಮೌದ್ಗಲ್ಯರ ಮತ.',
      },
    },
    {
      id: 'marut', kind: 'etymology', section: '11.13', focus: 'marut_gana',
      focusLabel: { en: 'Marut Host', dev: 'मरुद्गणः', hi: 'मरुद्गण', kn: 'ಮರುತ್‌ಗಣ' },
      stems: ['मरुत्'], compounds: ['मारुत'], cat: 'subanta',
      headDev: 'मरुतः (मरुत्)',
      mula: 'मरुतो मितराविणो वा । मितरोचिनो वा । महद् द्रवन्तीति वा ।',
      gloss: {
        en: 'Maruts (storm-wind deities, cf. BG 10.21, 11.6, 11.22): “measured in sound,” “measured in brilliance,” or “swiftly rushing far” (mahad dravanti).',
        dev: '“मरुतः” (गीता १०.२१, ११.६, ११.२२) मितराविणः, मितरोचिनः, महद् द्रवन्ति वा इति यास्कनिर्वचनम् ।',
        hi: '“मरुत्” (गीता १०.२१, ११.६, ११.२२) — मित शब्द करने वाले, मित कांति वाले, या वेगपूर्वक बहने वाले (“महद् द्रवन्ति”) ।',
        kn: '“ಮರುತ್” (ಗೀತಾ ೧೦.೨೧, ೧೧.೬, ೧೧.೨೨) ಎಂದರೆ ಮಿತ ಶಬ್ದದವರು, ಮಿತ ಕಾಂತಿಯವರು ಅಥವಾ ವೇಗವಾಗಿ ಚಲಿಸುವವರು (‘ಮಹದ್ ದ್ರವಂತಿ’).',
      },
    },
    {
      id: 'ashvin', kind: 'etymology', section: '12.1', focus: 'dyusthana_ashvinau',
      focusLabel: { en: 'Celestial Deities & Aśvins', dev: 'द्युस्थानं अश्विनौ च', hi: 'द्युस्थान व अश्विनौ', kn: 'ದ್ಯುಸ್ಥಾನ · ಅಶ್ವಿನೌ' },
      stems: ['अश्विन्'], cat: 'subanta',
      headDev: 'अश्विनौ (अश्विन्)',
      mula: 'अश्विनौ यद्व्यश्नुवाते सर्वम् । रसेनान्यः । ज्योतिषान्यः ।',
      gloss: {
        en: 'Opening deities of Chapter 12 (Dyusthāna): the twin Aśvins (cf. BG 11.6, 11.22) “pervade all” — one with moisture, the other with light.',
        dev: 'द्वादशाध्यायस्य (द्युस्थानस्य) प्रथमौ देवौ — “अश्विनौ” (गीता ११.६, ११.२२) सर्वं व्यश्नुवाते, एकः रसेन अपरः ज्योतिषा ।',
        hi: 'द्वादश अध्याय (द्युस्थान) के प्रथम देव — “अश्विनौ” (गीता ११.६, ११.२२) समस्त जगत् को व्याप्त करते हैं (एक रस से, दूसरा ज्योति से) ।',
        kn: 'ದ್ಯುಸ್ಥಾನದ (ಅಧ್ಯಾಯ ೧೨) ಮೊದಲ ದೇವತೆಗಳು — “ಅಶ್ವಿನೌ” (ಗೀತಾ ೧೧.೬, ೧೧.೨೨) ಒಬ್ಬರು ರಸದಿಂದ, ಇನ್ನೊಬ್ಬರು ಬೆಳಕಿನಿಂದ ಎಲ್ಲವನ್ನೂ ವ್ಯಾಪಿಸುತ್ತಾರೆ.',
      },
    },
    {
      id: 'aditya', kind: 'etymology', section: '2.13', focus: 'aditya_ushas_ratrya',
      focusLabel: { en: 'Sun, Dawn & Night', dev: 'आदित्यः उषाः रात्रिः', hi: 'आदित्य, उषा व रात्रि', kn: 'ಆದಿತ್ಯ · ಉಷಸ್ · ರಾತ್ರಿ' },
      stems: ['आदित्य'], compounds: ['आदित्यगत', 'आदित्यवर्ण'], cat: 'subanta',
      headDev: 'आदित्यः',
      mula: 'आदित्यः कस्मात् । आदत्ते रसान् । आदत्ते भासं ज्योतिषाम् । अदितेः पुत्र इति वा ।',
      gloss: {
        en: 'Āditya (Sun / sons of Aditi, cf. BG 10.21, 15.12): “draws up moisture,” “gathers the luster of lights,” or “son of Aditi.”',
        dev: '“आदित्यः” (गीता १०.२१, १५.१२) रसान् आदत्ते, ज्योतिषां भासम् आदत्ते, अथवा अदितेः पुत्रः ।',
        hi: '“आदित्य” (गीता १०.२१, १५.१२) — जो रसों को ग्रहण करे, नक्षत्रों की चमक ले ले, या अदिति का पुत्र हो ।',
        kn: '“ಆದಿತ್ಯ” (ಗೀತಾ ೧೦.೨೧, ೧೫.೧೨) ಎಂದರೆ ರಸಗಳನ್ನು ಹೀರುವವನು, ಜ್ಯೋತಿಗಳ ಕಾಂತಿಯನ್ನು ಗ್ರಹಿಸುವವನು ಅಥವಾ ಅದಿತಿಯ ಪುತ್ರ.',
      },
    },
    {
      id: 'vivasvat', kind: 'etymology', section: '7.26',
      stems: ['विवस्वत्'], cat: 'subanta',
      headDev: 'विवस्वान् (विवस्वत्)',
      mula: 'विवस्वान्विवासनवान् ।',
      gloss: {
        en: 'Vivasvat (the radiant Sun, first recipient of Karma-yoga in BG 4.1, 4.4) means “possessed of enveloping radiance/expelling darkness.”',
        dev: '“विवस्वान्” (गीता ४.१, ४.४) विवासनवान् (तमसो निवारकः / दीप्तिमन्) इति यास्कनिर्वचनम् ।',
        hi: '“विवस्वान्” (गीता ४.१, ४.४) को यास्क “विवासनवान्” (अंधकार को हटाने/प्रकाश फैलाने वाला) बताते हैं ।',
        kn: '“ವಿವಸ್ವಾನ್” (ಗೀತಾ ೪.೧, ೪.೪) ಎಂದರೆ ಕತ್ತಲೆಯನ್ನು ದೂರಮಾಡುವ ಪ್ರಕಾಶವಂತ (‘ವಿವಾಸನವಾನ್’).',
      },
    },
    {
      id: 'surya', kind: 'etymology', section: '12.14', focus: 'savitr_surya_vishnu',
      focusLabel: { en: 'Savitṛ, Sūrya & Viṣṇu', dev: 'सविता सूर्यः विष्णुश्च', hi: 'सवितृ, सूर्य व विष्णु', kn: 'ಸವಿತೃ · ಸೂರ್ಯ · ವಿಷ್ಣು' },
      stems: ['सूर्य'], compounds: ['शशिसूर्य', 'सूर्यसहस्र'], cat: 'subanta',
      headDev: 'सूर्यः',
      mula: 'सूर्यः सर्तेर्वा । सुवतेर्वा । स्वीर्यतेर्वा ।',
      gloss: {
        en: 'Sūrya (Sun, cf. BG 11.12, 15.6) is derived from √sṛ (moving across the sky), √sū (impelling all life), or √svīr (radiant energy).',
        dev: '“सूर्यः” (गीता ११.१२, १५.६) सर्तेः (आकाशे गमनात्), सुवतेः (सर्वप्रेरणात्), स्वीर्यतेर्वा व्युत्पन्नः ।',
        hi: '“सूर्य” (गीता ११.१२, १५.६) की व्युत्पत्ति √सृ (चलना), √सू (प्रेरित करना) या √स्वीर् (उद्दीपन) से है ।',
        kn: '“ಸೂರ್ಯ” (ಗೀತಾ ೧೧.೧೨, ೧೫.೬) ಎಂಬುದು ಆಕಾಶದಲ್ಲಿ ಚಲಿಸುವ ‘ಸೃ’, ಪ್ರೇರಿಸುವ ‘ಸೂ’ ಅಥವಾ ‘ಸ್ವೀರ್’ ಧಾತುವಿನಿಂದ ಬಂದಿದೆ.',
      },
    },
    {
      id: 'ratri', kind: 'etymology', section: '2.18', focus: 'aditya_ushas_ratrya',
      focusLabel: { en: 'Sun, Dawn & Night', dev: 'आदित्यः उषाः रात्रिः', hi: 'आदित्य, उषा व रात्रि', kn: 'ಆದಿತ್ಯ · ಉಷಸ್ · ರಾತ್ರಿ' },
      stems: ['रात्रि'], compounds: ['अहोरात्र'], cat: 'subanta',
      headDev: 'रात्रिः',
      mula: 'रात्रिः कस्मात् । प्ररमयति भूतानि नक्तंचारीणि । … रातेर्वा स्याद्दानकर्मणः ।',
      gloss: {
        en: 'Rātri (night, cf. BG 8.17, 8.25) delights night-wandering creatures while calming others, or from √rā (bestowing rest/dew).',
        dev: '“रात्रिः” (गीता ८.१७, ८.२५) भूतानि प्ररमयति/उपरमयति, रातेर्वा दानकर्मणः (विश्रामदानात्) व्युत्पन्ना ।',
        hi: '“रात्रि” (गीता ८.१७, ८.२५) रात्रिचरों को रमण कराने और अन्यों को विश्राम देने वाली है (या √रा — देना धातु से) ।',
        kn: '“ರಾತ್ರಿ” (ಗೀತಾ ೮.೧೭, ೮.೨೫) ರಾತ್ರಿಚಾರಿಗಳಿಗೆ ಆನಂದ, ಇತರರಿಗೆ ವಿಶ್ರಾಂತಿ ನೀಡುವುದರಿಂದ (‘ಪ್ರರಮಯತಿ/ರಾತೇಃ’) ಹೆಸರು ಪಡೆದಿದೆ.',
      },
    },
    {
      id: 'samudra', kind: 'etymology', section: '2.10', focus: 'devapi_shantanu',
      focusLabel: { en: 'Devāpi & Śantanu', dev: 'देवापिशंतन्वाख्यानम्', hi: 'देवापि-शंतनु आख्यान', kn: 'ದೇವಾಪಿ–ಶಂತನು ಇತಿಹಾಸ' },
      stems: ['समुद्र'], cat: 'subanta',
      headDev: 'समुद्रः',
      mula: 'समुद्रः कस्मात् । समुद्द्रवन्त्यस्मादापः । समभिद्रवन्त्येनमापः । संमोदन्तेऽस्मिन्भूतानि ।',
      gloss: {
        en: 'Samudra (ocean, cf. BG 2.70, 11.28): waters rush out of and into it (as in BG 2.70!) and creatures delight in it.',
        dev: '“समुद्रः” (गीता २.७० “आपूर्यमाणम्”, ११.२८) — अस्माद् आपः समुद्द्रवन्ति, एनं समभिद्रवन्ति, अस्मिन् भूतानि संमोदन्ते च ।',
        hi: '“समुद्र” (गीता २.७०, ११.२८) — जिससे जल उठता है, जिसमें सभी नदियाँ समाती हैं, और जिसमें प्राणी आनंदित होते हैं ।',
        kn: '“ಸಮುದ್ರ” (ಗೀತಾ ೨.೭೦, ೧೧.೨೮) — ಇದರಿಂದ ನೀರು ಹರಿಯುತ್ತದೆ, ಇದಕ್ಕೆ ನೀರು ಸೇರುತ್ತದೆ, ಇದರಲ್ಲಿ ಜೀವಿಗಳು ಸಂತೋಷಪಡುತ್ತವೆ.',
      },
    },
    {
      id: 'ap', kind: 'etymology', section: '9.26', focus: 'nadi_stuti',
      focusLabel: { en: 'Hymn to the Rivers', dev: 'नदीस्तुतिः', hi: 'नदीस्तुति', kn: 'ನದೀಸೂಕ್ತ' },
      stems: ['अप्'], cat: 'subanta',
      headDev: 'आपः (अप्)',
      mula: 'आप आप्नोतेः ।',
      gloss: {
        en: 'Āpaḥ (waters, cf. BG 2.23, 2.70, 7.4) is derived from √āp (“pervading/reaching everywhere”).',
        dev: '“आपः” (गीता २.२३, २.७०, ७.४) आप्नोतेः (√आप् व्याप्तौ) व्युत्पन्नाः ।',
        hi: '“आपः” (जल — गीता २.२३, २.७०, ७.४) की व्युत्पत्ति √आप् (व्याप्त होना) धातु से है ।',
        kn: '“ಆಪಃ” (ನೀರು — ಗೀತಾ ೨.೨೩, ೨.೭೦, ೭.೪) ಎಂಬುದು ವ್ಯಾಪಿಸುವ ‘ಆಪ್’ ಧಾತುವಿನಿಂದ (‘ಆಪ್ನೋತೇಃ’) ಹುಟ್ಟಿದೆ.',
      },
    },
    {
      id: 'nadi', kind: 'etymology', section: '2.24', focus: 'vishvamitra_nadya',
      focusLabel: { en: 'Viśvāmitra & Rivers', dev: 'विश्वामित्रनदीसंवादः', hi: 'विश्वामित्र-नदी संवाद', kn: 'ವಿಶ್ವಾಮಿತ್ರ–ನದೀ ಸಂವಾದ' },
      stems: ['नदी'], compounds: ['जाह्नवी'], cat: 'subanta',
      headDev: 'नदी',
      mula: 'नद्यः कस्मात् । नदना भवन्ति । शब्दवत्यः ।',
      gloss: {
        en: 'Nadī (river, cf. BG 11.28 nadīnām, 10.31 jāhnavī) comes from √nad (“murmuring/sounding aloud as they flow”).',
        dev: '“नद्यः” (गीता ११.२८ “नदीनाम्”, १०.३१ “जाह्नवी”) नदनात् (शब्दवत्त्वात्, √नद्) व्युत्पन्नाः ।',
        hi: '“नदी” (गीता ११.२८, १०.३१ “जाह्नवी”) कल-कल शब्द करने (√नद्) के कारण “नदी” कहलाती है ।',
        kn: '“ನದೀ” (ಗೀತಾ ೧೧.೨೮, ೧೦.೩೧ “ಜಾಹ್ನವೀ”) ಹರಿಯುವಾಗ ಶಬ್ದ ಮಾಡುವುದರಿಂದ (‘ನದನಾತ್’) ಹೆಸರು ಪಡೆದಿದೆ.',
      },
    },
    {
      id: 'mantra', kind: 'etymology', section: '7.12', focus: 'chandas_nirukta',
      focusLabel: { en: 'Mantra & Metres', dev: 'मन्त्र-छन्दोनिर्वचनम्', hi: 'मंत्र-छंद निर्वचन', kn: 'ಮಂತ್ರ · ಛಂದಸ್ಸು ನಿರ್ವಚನ' },
      stems: ['मन्त्र'], cat: 'subanta',
      headDev: 'मन्त्रः',
      mula: 'मन्त्रा मननात् ।',
      gloss: {
        en: 'Mantra (cf. BG 9.16 aham eva mantraḥ) is derived from manana (deep contemplation/thought, √man).',
        dev: '“मन्त्रः” (गीता ९.१६) मननात् (√मन् चिन्तने/ध्याने) व्युत्पन्नः ।',
        hi: '“मंत्र” (गीता ९.१६) की व्युत्पत्ति “मननात्” (मनन/चिंतन करने से) है ।',
        kn: '“ಮಂತ್ರ” (ಗೀತಾ ೯.೧೬) ಎಂಬುದು ಮನನ/ಚಿಂತನೆಯಿಂದ (‘ಮನನಾತ್’) ವ್ಯುತ್ಪನ್ನವಾಗಿದೆ.',
      },
    },
    {
      id: 'saman', kind: 'etymology', section: '7.12', focus: 'chandas_nirukta',
      focusLabel: { en: 'Mantra & Metres', dev: 'मन्त्र-छन्दोनिर्वचनम्', hi: 'मंत्र-छंद निर्वचन', kn: 'ಮಂತ್ರ · ಛಂದಸ್ಸು ನಿರ್ವಚನ' },
      stems: ['सामन्'], compounds: ['बृहत्सामन्', 'बृहत्साम'], cat: 'subanta',
      headDev: 'साम (सामन्)',
      mula: 'साम सम्मितमृचा । अस्यतेर्वा ।',
      gloss: {
        en: 'Sāman (Sāmaveda chant, cf. BG 9.17, 10.35 bṛhatsāma) is “measured/harmonized with the Ṛc verse” (sammitam ṛcā).',
        dev: '“साम” (गीता ९.१७, १०.३५ “बृहत्साम”) ऋचा सम्मितम् (ऋक्-मन्त्रेण समतया मितम्) इति यास्कनिर्वचनम् ।',
        hi: '“साम” (गीता ९.१७, १०.३५ “बृहत्साम”) वह है जो ऋचा के साथ सममित/सामंजस्यपूर्ण हो (सम्मितमृचा) ।',
        kn: '“ಸಾಮ” (ಗೀತಾ ೯.೧೭, ೧೦.೩೫ “ಬೃಹತ್ಸಾಮ”) ಎಂದರೆ ಋಗ್ಮಂತ್ರದೊಡನೆ ಸಮನಾಗಿ ಅಳೆಯಲ್ಪಟ್ಟದ್ದು (‘ಸಮ್ಮಿತಮೃಚಾ’).',
      },
    },
    {
      id: 'yajus', kind: 'etymology', section: '7.12', focus: 'chandas_nirukta',
      focusLabel: { en: 'Mantra & Metres', dev: 'मन्त्र-छन्दोनिर्वचनम्', hi: 'मंत्र-छंद निर्वचन', kn: 'ಮಂತ್ರ · ಛಂದಸ್ಸು ನಿರ್ವಚನ' },
      stems: ['यजुस्'], cat: 'subanta',
      headDev: 'यजुः (यजुस्)',
      mula: 'यजुर्यजतेः ।',
      gloss: {
        en: 'Yajus (Yajurveda prose-formula, cf. BG 9.17 ṛk sāma yajur eva ca) comes directly from √yaj (sacrificial worship).',
        dev: '“यजुः” (गीता ९.१७) यजतेः (√यज् पूजने/यज्ञे) व्युत्पन्नम् ।',
        hi: '“यजुः” (गीता ९.१७) की व्युत्पत्ति √यज् (यज्ञ/पूजन) धातु से है ।',
        kn: '“ಯಜುಸ್” (ಗೀತಾ ೯.೧೭) ಎಂಬುದು ಯಜ್ಞ/ಪೂಜಾರ್ಥಕ ‘ಯಜ್’ ಧಾತುವಿನಿಂದ (‘ಯಜತೇಃ’) ಹುಟ್ಟಿದೆ.',
      },
    },
    {
      id: 'chandas_word', kind: 'etymology', section: '7.12', focus: 'chandas_nirukta',
      focusLabel: { en: 'Mantra & Metres', dev: 'मन्त्र-छन्दोनिर्वचनम्', hi: 'मंत्र-छंद निर्वचन', kn: 'ಮಂತ್ರ · ಛಂದಸ್ಸು ನಿರ್ವಚನ' },
      stems: ['छन्दस्'], cat: 'subanta',
      headDev: 'छन्दः (छन्दस्)',
      mula: 'छन्दांसि छादनात् ।',
      gloss: {
        en: 'Chandas (Vedic hymns/metres, cf. BG 10.35, 13.4, 15.1) comes from chādana (“covering/protecting”).',
        dev: '“छन्दः” (गीता १०.३५, १३.४, १५.१) छादनात् (आच्छादनात्/रक्षणात्) व्युत्पन्नम् ।',
        hi: '“छंद” (गीता १०.३५, १३.४, १५.१) की व्युत्पत्ति “छादनात्” (आच्छादन/रक्षा करने से) है ।',
        kn: '“ಛಂದಸ್ಸು” (ಗೀತಾ ೧೦.೩೫, ೧೩.೪, ೧೫.೧) ಎಂಬುದು ಮುಚ್ಚಿ ರಕ್ಷಿಸುವುದರಿಂದ (‘ಛಾದನಾತ್’) ವ್ಯುತ್ಪನ್ನವಾಗಿದೆ.',
      },
    },
    {
      id: 'saptarshi', kind: 'concept', section: '12.37', focus: 'saptarshi_devapatni',
      focusLabel: { en: 'Seven Seers (Saptarṣi)', dev: 'सप्तर्षयः देवपत्न्यश्च', hi: 'सप्तर्षि व देवपत्नियाँ', kn: 'ಸಪ್ತರ್ಷಿ · ದೇವಪತ್ನಿಯರು' },
      stems: ['सप्तन्'], verseMatches: [['10.6', 'महर्षयः']], cat: 'subanta',
      headDev: 'सप्तर्षयः',
      mula: 'सप्त ऋषयः प्रतिहिताः शरीरे । … षडिन्द्रियाणि विद्या सप्तम्यात्मनि ।',
      gloss: {
        en: 'BG 10.6 invokes the seven great seers (maharṣayaḥ sapta); Nirukta 12.37 interprets the seven seers both cosmically (rays of the sun) and internally (six senses + knowledge).',
        dev: 'गीता १०.६ “महर्षयः सप्त” — नि. १२.३७ मध्ये सप्तर्षयः अधिदैवते (आदित्यरश्मयः) अध्यात्मे च (षडिन्द्रियाणि विद्या सप्तमी) व्याख्याताः ।',
        hi: 'गीता १०.६ “महर्षयः सप्त” — नि. १२.३७ में सप्तर्षियों की व्याख्या सूर्य-रश्मियों तथा छह इंद्रियों व सातवीं विद्या के रूप में की गई है ।',
        kn: 'ಗೀತಾ ೧೦.೬ “ಮಹರ್ಷಯಃ ಸಪ್ತ” — ನಿ. ೧೨.೩೭ರಲ್ಲಿ ಸಪ್ತರ್ಷಿಗಳನ್ನು ಆದಿತ್ಯರಶ್ಮಿಗಳೆಂದೂ ಆರು ಇಂದ್ರಿಯಗಳು+ವಿದ್ಯೆಯೆಂದೂ ವಿವರಿಸಿದ್ದಾರೆ.',
      },
    },
  ];

  /* ===================== 2. PARIBHĀṢĀKOŚA LINKS (15) ===================== */
  const NIRUKTA_TERM_LINKS = {
    subanta: {
      section: '1.1', focus: 'nama',
      focusLabel: { en: 'Nāma (Noun)', dev: 'नाम', hi: 'नाम', kn: 'ನಾಮ' },
      mula: 'सत्त्वप्रधानानि नामानि ।',
      note: {
        en: 'Yāska defines nouns (nāma) as entity-predominant words — even an action conceived as a bounded whole (like paktī, “cooking”) becomes a noun.',
        dev: 'यास्कः नामानि “सत्त्वप्रधानानि” (द्रव्यप्रधानानि) इति लक्षयति — मूर्तीकृता क्रियापि (“पक्तिः”) नाम भवति ।',
        hi: 'यास्क नामपद (संज्ञा/सुबंत) को सत्त्वप्रधान (द्रव्यप्रधान) कहते हैं — मूर्त बनी क्रिया (“पक्तिः”) भी नाम होती है ।',
        kn: 'ಸತ್ತ್ವಪ್ರಧಾನವಾದ (ವಸ್ತುಪ್ರಧಾನ) ಪದವೇ ನಾಮಪದವೆಂದು ಯಾಸ್ಕರ ಲಕ್ಷಣ — ಮೂರ್ತಗೊಂಡ ಕ್ರಿಯೆಯೂ (‘ಪಕ್ತಿಃ’) ನಾಮವಾಗುತ್ತದೆ.',
      },
    },
    tinganta: {
      section: '1.1', focus: 'akhyata',
      focusLabel: { en: 'Ākhyāta (Verb)', dev: 'आख्यातम्', hi: 'आख्यात', kn: 'ಆಖ್ಯಾತ' },
      mula: 'भावप्रधानमाख्यातम् । पूर्वापरीभूतं भावमाख्यातेनाचष्टे ।',
      note: {
        en: 'Yāska defines finite verbs (ākhyāta) as becoming-predominant, expressing an unfolding process from beginning to end (vrajati, pacati).',
        dev: 'आख्यातं (तिङन्तं) “भावप्रधानम्” — पूर्वापरीभूतां क्रमवर्तीं क्रियां (“व्रजति, पचति”) ब्रूते ।',
        hi: 'तिङंत (आख्यात) को यास्क “भावप्रधान” कहते हैं — जो पूर्व से अपर की ओर चलने वाली क्रिया को बताता है ।',
        kn: 'ತಿಙಂತ (ಆಖ್ಯಾತ) ಎಂಬುದು ಭಾವಪ್ರಧಾನ ಪದ — ಮೊದಲಿನ ಅವಸ್ಥೆಯಿಂದ ಮುಂದಿನ ಅವಸ್ಥೆಗೆ ಕ್ರಮವಾಗಿ ಸಾಗುವ ಕ್ರಿಯೆಯನ್ನು ಹೇಳುತ್ತದೆ.',
      },
    },
    avyaya: {
      section: '1.4', focus: 'nipata',
      focusLabel: { en: 'Nipāta (Particles)', dev: 'निपातः', hi: 'निपात', kn: 'ನಿಪಾತ' },
      mula: 'अथ निपाता उच्चावचेष्वर्थेषु निपतन्ति । अप्युपमार्थे । अपि कर्मोपसंग्रहार्थे । अपि पदपूरणाः ।',
      note: {
        en: 'Yāska divides indeclinable particles (nipāta) into 3 functional groups: comparative (iva, na), conjunctive (ca, vā, hi), and expletive (kam, īm, id, u).',
        dev: 'यास्कः निपातान् त्रिधा विभजति — उपमार्थीयाः (इव), कर्मोपसंग्रहार्थीयाः (च, वा, हि), पदपूरणाश्च (कम्, ईम्, इद्, उ) ।',
        hi: 'यास्क निपातों को तीन वर्गों में बाँटते हैं — उपमार्थीय (इव), कर्मोपसंग्रह (च, वा, हि) और पदपूरण (कम्, ईम्, इद्, उ) ।',
        kn: 'ಯಾಸ್ಕರು ನಿಪಾತಗಳನ್ನು ಮೂರು ಬಗೆಗಳಾಗಿ ವಿಂಗಡಿಸುತ್ತಾರೆ — ಉಪಮಾರ್ಥೀಯ, ಕರ್ಮೋಪಸಂಗ್ರಹ ಮತ್ತು ಪದಪೂರಣ.',
      },
    },
    upasarga: {
      section: '1.3', focus: 'upasarga',
      focusLabel: { en: 'Upasarga (Preverbs)', dev: 'उपसर्गः', hi: 'उपसर्ग', kn: 'ಉಪಸರ್ಗ' },
      mula: 'न निर्बद्धा उपसर्गा अर्थान्निराहुरिति शाकटायनः । … उच्चावचाः पदार्था भवन्तीति गार्ग्यः ।',
      note: {
        en: 'Classic debate: Śākaṭāyana holds prefixes only illuminate meaning latent in nouns/verbs (dyotaka); Gārgya holds they carry independent senses (vācaka).',
        dev: 'प्रसिद्धो वादः — शाकटायनमते उपसर्गाः द्योतकाः (स्वतन्त्रार्थरहिताः); गार्ग्यमते ते वाचकाः (नानार्थवन्तः) ।',
        hi: 'प्रसिद्ध बहस — शाकटायन के मत में उपसर्ग केवल द्योतक हैं; गार्ग्य के मत में वे स्वतंत्र अर्थ देने वाले वाचक हैं ।',
        kn: 'ಪ್ರಸಿದ್ಧ ವಾದ — ಶಾಕಟಾಯನರ ಪ್ರಕಾರ ಉಪಸರ್ಗಗಳು ದ್ಯೋತಕಗಳು ಮಾತ್ರ; ಗಾರ್ಗ್ಯರ ಪ್ರಕಾರ ಅವಕ್ಕೆ ಸ್ವತಂತ್ರ ಅರ್ಥಗಳಿದ್ದು ವಾಚಕಗಳಾಗಿವೆ.',
      },
    },
    dhatu: {
      section: '1.20', focus: 'dhatu',
      focusLabel: { en: 'Dhātu (Verbal Root)', dev: 'धातुः', hi: 'धातु', kn: 'ಧಾತು' },
      mula: 'एतावन्तः समानकर्माणो धातवः । धातुर्दधातेः ।',
      note: {
        en: 'Yāska derives dhātu itself from √dhā (“to hold/establish”) and points out how the Nighaṇṭu groups synonymous verbal roots together.',
        dev: '“धातुर्दधातेः” (√धा धारणपोषणयोः) — निघण्टौ समानार्थकाः धातवः एकत्र संगृहीताः ।',
        hi: 'यास्क “धातु” को √धा (धारण करना/स्थापित करना) से व्युत्पन्न कर निघण्टु में समानार्थक धातुओं के संग्रह की ओर संकेत करते हैं ।',
        kn: '“ಧಾತುರ್ದಧಾತೇಃ” — ‘ಧಾ’ (ಧರಿಸುವುದು) ಧಾತುವಿನಿಂದಲೇ ‘ಧಾತು’ ಶಬ್ದ; ನಿಘಂಟುವಿನಲ್ಲಿ ಸಮಾನಾರ್ಥಕ ಧಾತುಗಳನ್ನು ಒಟ್ಟಾಗಿ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ.',
      },
    },
    padaccheda: {
      section: '1.17', focus: 'padaprakriti_samhita',
      focusLabel: { en: 'Padaprakṛtiḥ Saṃhitā', dev: 'पदप्रकृतिः संहिता', hi: 'पदप्रकृतिः संहिता', kn: 'ಪದಪ್ರಕೃತಿಃ ಸಂಹಿತಾ' },
      mula: 'अथापीदमन्तरेण पदविभागो न विद्यते । … पदप्रकृतिः संहिता ।',
      note: {
        en: 'Word-splitting (padavibhāga) requires understanding etymology & meaning (e.g. undivided avasāya vs. split ava + sāya).',
        dev: 'निर्वचनज्ञानं विना पदविभागः न सम्भवति (यथा “अवसाय” विरुद्धम् “अव / साय”) — पदपाठ एव संहितायाः मूलम् ।',
        hi: 'निर्वचन ज्ञान के बिना सही पदविच्छेद असंभव है (जैसे “अवसाय” बनाम “अव / साय”); संहिता की प्रकृति पद ही हैं ।',
        kn: 'ವ್ಯುತ್ಪತ್ತಿ ಜ್ಞಾನವಿಲ್ಲದೆ ಸರಿಯಾದ ಪದವಿಭಾಗ ಅಸಾಧ್ಯ (“ಅವಸಾಯ” ಮತ್ತು “ಅವ/ಸಾಯ” ಭೇದದಂತೆ) — ಪದಗಳೇ ಸಂಹಿತೆಯ ಮೂಲ.',
      },
    },
    sandhi: {
      section: '1.17', focus: 'padaprakriti_samhita',
      focusLabel: { en: 'Padaprakṛtiḥ Saṃhitā', dev: 'पदप्रकृतिः संहिता', hi: 'पदप्रकृतिः संहिता', kn: 'ಪದಪ್ರಕೃತಿಃ ಸಂಹಿತಾ' },
      mula: 'परः सन्निकर्षः संहिता । पदप्रकृतिः संहिता । पदप्रकृतीनि सर्वचरणानां पार्षदानि ।',
      note: {
        en: 'Yāska states the exact principle later codified by Pāṇini (1.4.109): saṃhitā (sandhi junction) is the closest proximity of sounds, rooted in discrete words (pada).',
        dev: 'पाणिनेः (१.४.१०९) पूर्वमेव यास्कः सूत्रयति — “परः सन्निकर्षः संहिता”; सर्ववेदशाखानां प्रातिशाख्यानि पदमूलकानि ।',
        hi: 'पाणिनि (१.४.१०९) से पहले ही यास्क लिखते हैं — “परः सन्निकर्षः संहिता”; सभी प्रातिशाख्य पदमूलक हैं ।',
        kn: 'ಪಾಣಿನಿಗಿಂತ (೧.೪.೧೦೯) ಮೊದಲೇ ಯಾಸ್ಕರು “ಪರಃ ಸನ್ನಿಕರ್ಷಃ ಸಂಹಿತಾ” (ಪರಮ ಸಾಮೀಪ್ಯವೇ ಸಂಹಿತೆ) ಎಂದು ಸಾರಿದ್ದಾರೆ.',
      },
    },
    amarakosa: {
      section: '1.1', focus: 'samamnaya',
      focusLabel: { en: 'Samāmnāya (Nighaṇṭu)', dev: 'समाम्नायः', hi: 'समाम्नाय (निघण्टु)', kn: 'ಸಮಾಮ್ನಾಯ (ನಿಘಂಟು)' },
      mula: 'समाम्नायः समाम्नातः । स व्याख्यातव्यः । तमिमं समाम्नायं निघण्टव इत्याचक्षते ।',
      note: {
        en: 'The Vedic Nighaṇṭu (samāmnāya) is the earliest Indian thesaurus — direct ancestor of classical lexicons like Amarasiṃha’s Amarakośa.',
        dev: 'वैदिकः निघण्टुः (“समाम्नायः”) अमरकोशसदृशानां सर्वेषां संस्कृत-पर्यायकोशानां प्राचीनतमः पूर्वजः ।',
        hi: 'वैदिक निघण्टु (“समाम्नाय”) अमरसिंह के अमरकोश जैसे सभी परवर्ती संस्कृत पर्यायवाची कोशों का प्राचीनतम पूर्वज है ।',
        kn: 'ವೇದಪದಗಳ ‘ನಿಘಂಟು’ (ಸಮಾಮ್ನಾಯ) ಎಂಬುದೇ ಅಮರಕೋಶದಂತಹ ಎಲ್ಲಾ ಸಂಸ್ಕೃತ ಪರ್ಯಾಯಪದ ಕೋಶಗಳ ಅತ್ಯಂತ ಪ್ರಾಚೀನ ಮೂಲ.',
      },
    },
    pratyaya: {
      section: '1.12', focus: 'namakhyatajatva',
      focusLabel: { en: 'Verbal Origin of Nouns', dev: 'नामाख्यातजत्ववादः', hi: 'नामाख्यातजत्ववाद', kn: 'ನಾಮಾಖ್ಯಾತಜತ್ವ ವಾದ' },
      mula: 'तत्र नामान्याख्यातजानीति शाकटायनो नैरुक्तसमयश्च ।',
      note: {
        en: 'Kṛt (kṛdanta) suffixes directly embody Śākaṭāyana’s and the Nirukta’s core thesis that nouns arise from verbal roots (dhātu).',
        dev: 'कृत्-प्रत्ययाः (कृदन्तप्रक्रिया) शाकटायनस्य नैरुक्तानां च “सर्वाणि नामानि आख्यातजानि” इति मूलसिद्धान्तं साक्षात् प्रकटयन्ति ।',
        hi: 'कृत् (कृदंत) प्रत्यय सीधे शाकटायन व निरुक्तकारों के इस सिद्धांत को दर्शाते हैं कि संज्ञा शब्द धातुओं (क्रियाओं) से उत्पन्न होते हैं ।',
        kn: 'ಕೃತ್ (ಕೃದಂತ) ಪ್ರತ್ಯಯಗಳು ಎಲ್ಲಾ ನಾಮಪದಗಳೂ ಧಾತುಗಳಿಂದ (ಕ್ರಿಯಾಪದಗಳಿಂದ) ಹುಟ್ಟಿವೆ ಎಂಬ ಶಾಕಟಾಯನ ಮತ್ತು ನಿರುಕ್ತದ ಮೂಲಸಿದ್ಧಾಂತವನ್ನು ತೋರಿಸುತ್ತವೆ.',
      },
    },
    sutra: {
      section: '1.15', focus: 'vyakaranasya_kartsnya',
      focusLabel: { en: 'Complement of Grammar', dev: 'व्याकरणस्य कार्त्स्न्यम्', hi: 'व्याकरणस्य कार्त्स्न्यम्', kn: 'ವ್ಯಾಕರಣಸ್ಯ ಕಾರ್ತ್ಸ್ನ್ಯಮ್' },
      mula: 'तदिदं विद्यास्थानं व्याकरणस्य कार्त्स्न्यम् । स्वार्थसाधकं च ।',
      note: {
        en: 'Pāṇinian grammar (sūtras) and Nirukta complete each other: Yāska calls Nirukta “vyākaraṇasya kārtsnyam” — the fullness/complement of grammar.',
        dev: 'पाणिनीयसूत्रव्याकरणं निरुक्तं च परस्परपूरके — यास्कः निरुक्तं “व्याकरणस्य कार्त्स्न्यम्” इति आह ।',
        hi: 'पाणिनीय सूत्र व्याकरण और निरुक्त एक-दूसरे के पूरक हैं — यास्क निरुक्त को “व्याकरण की पूर्णता” कहते हैं ।',
        kn: 'ಪಾಣಿನೀಯ ಸೂತ್ರ ವ್ಯಾಕರಣ ಮತ್ತು ನಿರುಕ್ತ ಪರಸ್ಪರ ಪೂರಕ — ಯಾಸ್ಕರು ನಿರುಕ್ತವನ್ನು “ವ್ಯಾಕರಣದ ಪರಿಪೂರ್ಣತೆ” ಎನ್ನುತ್ತಾರೆ.',
      },
    },
    chandas: {
      section: '7.12', focus: 'chandas_nirukta',
      focusLabel: { en: 'Mantra & Metres', dev: 'मन्त्र-छन्दोनिर्वचनम्', hi: 'मंत्र-छंद निर्वचन', kn: 'ಮಂತ್ರ · ಛಂದಸ್ಸು ನಿರ್ವಚನ' },
      mula: 'छन्दांसि छादनात् ।',
      note: {
        en: 'Yāska derives chandas (metre/Vedic hymns) from chādana (covering/protecting) and etymologizes all seven major Vedic metres (Gāyatrī through Jagatī) in 7.12–7.13.',
        dev: 'यास्कः “छन्दांसि छादनात्” इति निर्वुज्य ७.१२–७.१३ मध्ये गायत्र्यादि-सप्तच्छन्दसां व्युत्पत्तिं दर्शयति ।',
        hi: 'यास्क “छंद” को छादन (आच्छादन/रक्षा) से व्युत्पन्न कर ७.१२–७.१३ में गायत्री से जगती तक सातों वैदिक छंदों की व्याख्या करते हैं ।',
        kn: '“ಛಂದಾಂಸಿ ಛಾದನಾತ್” ಎಂದು ನಿರ್ವಚಿಸಿ, ೭.೧೨–೭.೧೩ರಲ್ಲಿ ಗಾಯತ್ರಿಯಿಂದ ಜಗತಿಯವರೆಗಿನ ಏಳು ಛಂದಸ್ಸುಗಳ ವ್ಯುತ್ಪತ್ತಿಯನ್ನು ಯಾಸ್ಕರು ವಿವರಿಸುತ್ತಾರೆ.',
      },
    },
    anustup: {
      section: '7.12', focus: 'chandas_nirukta',
      focusLabel: { en: 'Mantra & Metres', dev: 'मन्त्र-छन्दोनिर्वचनम्', hi: 'मंत्र-छंद निर्वचन', kn: 'ಮಂತ್ರ · ಛಂದಸ್ಸು ನಿರ್ವಚನ' },
      mula: 'अनुष्टबनुष्टोभनात् । गायत्रीमेव त्रिपदां सतीं चतुर्थेन पादेनानुष्टोभति ।',
      note: {
        en: 'The Gītā’s signature metre Anuṣṭup is derived from anu-ṣṭobhana: it builds upon the 3-footed Gāyatrī (24 syllables) with a 4th praising quarter (32 syllables).',
        dev: 'गीतायाः प्रमुखं छन्दः “अनुष्टुप्” — त्रिपदां गायत्रीं चतुर्थेन पादेन अनुष्टोभतीति (२४ → ३२ अक्षराणि) यास्कनिर्वचनम् ।',
        hi: 'गीता का मुख्य छंद “अनुष्टुप्” — तीन पादों वाली गायत्री (२४ अक्षर) के बाद चौथा स्तुति-पाद जोड़ने (३२ अक्षर) से इसका यह नाम पड़ा ।',
        kn: 'ಗೀತೆಯ ಪ್ರಮುಖ ಛಂದಸ್ಸು “ಅನುಷ್ಟುಪ್” — ಮೂರು ಪಾದಗಳ ಗಾಯತ್ರಿಯನ್ನು ನಾಲ್ಕನೆಯ ಪಾದದಿಂದ ಅನುಷ್ಟೋಭಿಸುವುದರಿಂದ (೨೪ → ೩೨ ಅಕ್ಷರ) ಈ ಹೆಸರು.',
      },
    },
    tristup: {
      section: '7.12', focus: 'chandas_nirukta',
      focusLabel: { en: 'Mantra & Metres', dev: 'मन्त्र-छन्दोनिर्वचनम्', hi: 'मंत्र-छंद निर्वचन', kn: 'ಮಂತ್ರ · ಛಂದಸ್ಸು ನಿರ್ವಚನ' },
      mula: 'त्रिष्टुप् स्तोभत्युत्तरपदा । … तीर्णतमं छन्दः ।',
      note: {
        en: 'The Gītā’s noble 44-syllable metre (11×4) Triṣṭup is praised by Yāska as tīrṇatamaṃ chandaḥ — “the most expansive/far-reaching metre.”',
        dev: 'गीतायाः ४४-अक्षरं (११×४) “त्रिष्टुप्” छन्दः यास्केन “तीर्णतमं छन्दः” (परमविस्तीर्णम्) इति प्रशस्तम् ।',
        hi: 'गीता के ४४-अक्षर (११×४) “त्रिष्टुप्” छंद को यास्क “तीर्णतम छंद” (सबसे विस्तृत/प्रबल छंद) कहते हैं ।',
        kn: 'ಗೀತೆಯ ೪೪-ಅಕ್ಷರಗಳ (೧೧×೪) “ತ್ರಿಷ್ಟುಪ್” ಛಂದಸ್ಸನ್ನು ಯಾಸ್ಕರು “ತೀರ್ಣತಮಂ ಛಂದಃ” (ಅತ್ಯಂತ ವಿಸ್ತಾರವಾದ ಛಂದಸ್ಸು) ಎಂದು ಪ್ರಶಂಸಿಸುತ್ತಾರೆ.',
      },
    },
    samasa: {
      section: '2.2', focus: 'nirvacana_niyama',
      focusLabel: { en: 'Principles of Etymology', dev: 'निर्वचननियमाः', hi: 'निर्वचन नियम', kn: 'ನಿರ್ವಚನ ನಿಯಮಗಳು' },
      mula: 'अथ तद्धितसमासेष्वेकपर्वसु चानेकपर्वसु च पूर्वं पूर्वमपरमपरं प्रविभज्य निर्ब्रूयात् ।',
      note: {
        en: 'Yāska’s golden rule for compounds (samāsa) and secondary derivatives: split every single-jointed or multi-jointed compound member by member before explaining it.',
        dev: 'समासानां निर्वचने यास्कस्य मुख्यनियमः — एकपर्वाणि अनेकपर्वाणि वा समस्तानी पदानि पूर्वोत्तरभागेन प्रविभज्य निर्ब्रूयात् ।',
        hi: 'समास व तद्धित के निर्वचन का स्वर्णिम नियम — एक या अनेक खंडों वाले समस्तपदों को पहले एक-एक भाग में बाँटकर समझाना चाहिए ।',
        kn: 'ಸಮಾಸ ಮತ್ತು ತದ್ಧಿತಗಳ ನಿರ್ವಚನಕ್ಕೆ ಯಾಸ್ಕರ ಮುಖ್ಯ ನಿಯಮ — ಒಂದು ಅಥವಾ ಅನೇಕ ಭಾಗಗಳ ಸಮಸ್ತಪದವನ್ನು ಪೂರ್ವ–ಅಪರ ಭಾಗಗಳಾಗಿ ಬಿಡಿಸಿ ವಿವರಿಸಬೇಕು.',
      },
    },
    pratipadika: {
      section: '2.1', focus: 'nirvacana_niyama',
      focusLabel: { en: 'Principles of Etymology', dev: 'निर्वचननियमाः', hi: 'निर्वचन नियम', kn: 'ನಿರ್ವಚನ ನಿಯಮಗಳು' },
      mula: 'तद् येषु पदेषु स्वरसंस्कारौ समर्थौ प्रादेशिकेन विकारेणान्वितौ स्यातां तथा तानि निर्ब्रूयात् ।',
      note: {
        en: 'Opening rule of Nirukta Chapter 2: analyze stems whose accent, grammar (saṃskāra), and root modification align clearly — otherwise examine the intended meaning first.',
        dev: 'द्वितीयाध्यायप्रारम्भे नियमः — यत्र स्वरसंस्कारौ मूलधातुना स्पष्टतया अन्वितौ भवतः तानि तथा निर्ब्रूयात्; अन्यथा अर्थनित्यः परीक्षेत ।',
        hi: 'निरुक्त द्वितीय अध्याय का प्रथम नियम — जहाँ स्वर व व्याकरण-संस्कार स्पष्ट हों वहाँ सीधे निर्वचन करें, अन्यथा अर्थ को आधार बनाकर परीक्षा करें ।',
        kn: 'ನಿರುಕ್ತ ೨ನೇ ಅಧ್ಯಾಯದ ಮೊದಲ ನಿಯಮ — ಸ್ವರ ಮತ್ತು ವ್ಯಾಕರಣ ಸಂಸ್ಕಾರ ಸ್ಪಷ್ಟವಿದ್ದಲ್ಲಿ ನೇರ ನಿರ್ವಚನ; ಇಲ್ಲವಾದರೆ ಅರ್ಥವನ್ನು ಆಧರಿಸಿ ಪರೀಕ್ಷಿಸಬೇಕು.',
      },
    },
  };

  /* ===================== 3. ALL 22 UPASARGAS (NIRUKTA 1.3) ===================== */
  const NIRUKTA_UPASARGA_LINKS = {
    'प्र': {
      section: '1.3', focus: 'upasarga',
      mula: 'आ इत्यर्वागर्थे । प्र परा इत्येतस्य प्रातिलोम्यम् ।',
      gloss: {
        en: 'Forward / away from here — listed as the reverse (prātilomya) of ā.',
        dev: 'आ (अभिमुख/अर्वाक्) इत्यस्य विपरीतः (प्रातिलोम्यम् — पुरः / दूरम्) ।',
        hi: '“आ” (इस ओर/समीप) का विपरीत — आगे या बाहर की ओर (प्रातिलोम्य) ।',
        kn: '“ಆ” (ಈ ಕಡೆ/ಹತ್ತಿರ) ಎಂಬುದರ ವಿರುದ್ಧ — ಮುಂದಕ್ಕೆ ಅಥವಾ ದೂರಕ್ಕೆ (‘ಪ್ರಾತಿಲೋಮ್ಯ’).',
      },
    },
    'परा': {
      section: '1.3', focus: 'upasarga',
      mula: 'आ इत्यर्वागर्थे । प्र परा इत्येतस्य प्रातिलोम्यम् ।',
      gloss: {
        en: 'Back / away / reversed — paired with pra as the reverse (prātilomya) of ā.',
        dev: 'आ इत्यस्य प्रातिलोम्यम् (प्र-पदेन सह — पराङ्मुखम् / दूरम्) ।',
        hi: '“आ” का विपरीत (प्रातिलोम्य) — पीछे की ओर या विपरीत दिशा में ।',
        kn: '“ಆ” ಎಂಬುದರ ವಿರುದ್ಧ — ಹಿಂದಕ್ಕೆ ಅಥವಾ ವಿರುದ್ಧ ದಿಕ್ಕಿಗೆ (‘ಪ್ರಾತಿಲೋಮ್ಯ’).',
      },
    },
    'अप': {
      section: '1.3', focus: 'upasarga',
      mula: 'सम् इत्येकीभावम् । वि अप इत्येतस्य प्रातिलोम्यम् ।',
      gloss: {
        en: 'Separation / removal / away — paired with vi as the opposite of sam (uniting).',
        dev: 'सम् (एकीभावः) इत्यस्य प्रातिलोम्यम् (वि-पदेन सह — पृथग्भावः / अपसरणम्) ।',
        hi: '“सम्” (एकीभाव/मिलन) का विपरीत — वियोग या दूर हटना (प्रातिलोम्य) ।',
        kn: '“ಸಮ್” (ಒಂದಾಗುವುದು) ಎಂಬುದರ ವಿರುದ್ಧ — ಅಗಲುವಿಕೆ/ದೂರ ಹೋಗುವುದು (‘ಪ್ರಾತಿಲೋಮ್ಯ’).',
      },
    },
    'सम्': {
      section: '1.3', focus: 'upasarga',
      mula: 'सम् इत्येकीभावम् ।',
      gloss: {
        en: 'Uniting / bringing together into one (ekībhāva).',
        dev: 'एकीभावः (समेति, एकत्र मिलनम्) ।',
        hi: 'एकीभाव — सबको एक साथ जोड़ना या समग्रता ।',
        kn: 'ಏಕೀಭಾವ — ಒಂದಾಗಿ ಸೇರುವುದು / ಸಮಗ್ರತೆ.',
      },
    },
    'अनु': {
      section: '1.3', focus: 'upasarga',
      mula: 'अनु इति सादृश्यापरभावम् ।',
      gloss: {
        en: 'Resemblance (sādṛśya) or following after (aparabhāva).',
        dev: 'सादृश्यम् (समानता) अपरभावश्च (पश्चाद्गमनम् / अनुसरणम्) ।',
        hi: 'सादृश्य (समानता) और अपरभाव (पीछे आना / अनुसरण) ।',
        kn: 'ಸಾದೃಶ್ಯ (ಸಮಾನತೆ) ಮತ್ತು ಅಪರಭಾವ (ಹಿಂದೆ ಬರುವುದು / ಅನುಸರಣೆ).',
      },
    },
    'अव': {
      section: '1.3', focus: 'upasarga',
      mula: 'नि अव इति विनिग्रहार्थीयौ ।',
      gloss: {
        en: 'Restraint / fixing / pressing down (vinigraha), paired with ni.',
        dev: 'विनिग्रहार्थीयः (नि-पदेन सह — अवरोधः / नीचे स्थापनम्) ।',
        hi: '“नि” के साथ विनिग्रह (नियंत्रण / नीचे की ओर स्थिरता) अर्थ में ।',
        kn: '“ನಿ” ಜೊತೆಗೆ ವಿನಿಗ್ರಹ (ನಿಯಂತ್ರಣ / ಕೆಳಗೆ ನಿಲ್ಲಿಸುವುದು) ಅರ್ಥದಲ್ಲಿ.',
      },
    },
    'निस्': {
      section: '1.3', focus: 'upasarga',
      mula: 'अति सु इत्यभिपूजितार्थे । निर् दुर् इत्येतयोः प्रातिलोम्यम् ।',
      gloss: {
        en: 'Phonetic partner of nir (Pāṇini splits Yāska’s 20 into 22 via nis/nir & dus/dur): opposite of ati/su (devoid of / out).',
        dev: 'निर्-उपसर्गस्य सन्धिभेदः (यास्कस्य २० उपसर्गेषु एकत्र गणितः; अति/सु-इत्येतयोः प्रातिलोम्यम्) ।',
        hi: '“निर्” का ध्वनि-युग्म (यास्क के २० उपसर्ग पाणिनि में निस्/निर् व दुस्/दुर् से २२ होते हैं) — अति/सु का विपरीत ।',
        kn: '“ನಿರ್” ಉಪಸರ್ಗದ ಸಂಧಿ ಜೋಡಿ (ಯಾಸ್ಕರ ೨೦ ಪಾಣಿನಿಯಲ್ಲಿ ನಿಸ್/ನಿರ್ ಮತ್ತು ದುಸ್/ದುರ್ ವಿಭಜನೆಯಿಂದ ೨೨ ಆಗುತ್ತವೆ) — ಅತಿ/ಸು ವಿರುದ್ಧ.',
      },
    },
    'निर्': {
      section: '1.3', focus: 'upasarga',
      mula: 'निर् दुर् इत्येतयोः प्रातिलोम्यम् ।',
      gloss: {
        en: 'Without / away / disparaging — paired with dur as the opposite (prātilomya) of ati and su.',
        dev: 'अति, सु (अभिपूजितार्थौ) इत्येतयोः प्रातिलोम्यम् (अभावः / निन्दा वा) ।',
        hi: '“अति” और “सु” (प्रशंसा) का विपरीत — अभाव या बाहर निकलना (प्रातिलोम्य) ।',
        kn: '“ಅತಿ”, “ಸು” (ಪ್ರಶಂಸೆ) ಎಂಬುದರ ವಿರುದ್ಧ — ಅಭಾವ / ಹೊರಕ್ಕೆ (‘ಪ್ರಾತಿಲೋಮ್ಯ’).',
      },
    },
    'दुस्': {
      section: '1.3', focus: 'upasarga',
      mula: 'अति सु इत्यभिपूजितार्थे । निर् दुर् इत्येतयोः प्रातिलोम्यम् ।',
      gloss: {
        en: 'Phonetic partner of dur (splitting Yāska’s 20 into Pāṇini’s 22): opposite of ati/su (hard / bad).',
        dev: 'दुर्-उपसर्गस्य सन्धिभेदः (यास्कस्य २० उपसर्गेषु एकत्र गणितः; अति/सु-इत्येतयोः प्रातिलोम्यम्) ।',
        hi: '“दुर्” का ध्वनि-युग्म (यास्क के २० उपसर्ग पाणिनि में २२ होते हैं) — अति/सु का विपरीत (कठिन/बुरा) ।',
        kn: '“ದುರ್” ಉಪಸರ್ಗದ ಸಂಧಿ ಜೋಡಿ (ಯಾಸ್ಕರ ೨೦ ಪಾಣಿನಿಯಲ್ಲಿ ೨೨ ಆಗುತ್ತವೆ) — ಅತಿ/ಸು ವಿರುದ್ಧ (ಕಷ್ಟ/ಕೆಟ್ಟದು).',
      },
    },
    'दुर्': {
      section: '1.3', focus: 'upasarga',
      mula: 'निर् दुर् इत्येतयोः प्रातिलोम्यम् ।',
      gloss: {
        en: 'Difficult / bad / censure — paired with nir as the opposite of ati and su (praise).',
        dev: 'अति, सु (अभिपूजितार्थौ) इत्येतयोः प्रातिलोम्यम् (निन्दा / कष्टम्) ।',
        hi: '“अति” और “सु” (प्रशंसा) का विपरीत — कठिनता या निंदा ।',
        kn: '“ಅತಿ”, “ಸು” (ಪ್ರಶಂಸೆ) ಎಂಬುದರ ವಿರುದ್ಧ — ಕಷ್ಟ / ನಿಂದೆ.',
      },
    },
    'वि': {
      section: '1.3', focus: 'upasarga',
      mula: 'सम् इत्येकीभावम् । वि अप इत्येतस्य प्रातिलोम्यम् ।',
      gloss: {
        en: 'Separation / division / variety — paired with apa as the opposite (prātilomya) of sam (union).',
        dev: 'सम् (एकीभावः) इत्यस्य प्रातिलोम्यम् (अप-पदेन सह — विभागः / विशेषता) ।',
        hi: '“सम्” (एकीभाव) का विपरीत — विभाजन, अलगाव या विशिष्टता ।',
        kn: '“ಸಮ್” (ಒಂದಾಗುವುದು) ಎಂಬುದರ ವಿರುದ್ಧ — ವಿಭಜನೆ / ವಿಶೇಷತೆ (‘ಪ್ರಾತಿಲೋಮ್ಯ’).',
      },
    },
    'आ': {
      section: '1.3', focus: 'upasarga',
      mula: 'आ इत्यर्वागर्थे ।',
      gloss: {
        en: 'Hither / toward this side / up to (arvāgarthe).',
        dev: 'अर्वागर्थः (इतः / समीपम् / आगमनम्) ।',
        hi: 'अर्वागर्थ — इस ओर, समीप या तक ।',
        kn: 'ಅರ್ವಾಗರ್ಥ — ಈ ಕಡೆ / ಸಮೀಪ / ವರೆಗೆ.',
      },
    },
    'नि': {
      section: '1.3', focus: 'upasarga',
      mula: 'नि अव इति विनिग्रहार्थीयौ ।',
      gloss: {
        en: 'Down / inside / restraining (vinigraha), paired with ava.',
        dev: 'विनिग्रहार्थीयः (अव-पदेन सह — निरोधः / अन्तः स्थापनम्) ।',
        hi: '“अव” के साथ विनिग्रह (नियंत्रण / भीतर या नीचे स्थापना) अर्थ में ।',
        kn: '“ಅವ” ಜೊತೆಗೆ ವಿನಿಗ್ರಹ (ನಿಯಂತ್ರಣ / ಒಳಗೆ ಅಥವಾ ಕೆಳಗೆ ನೆಲೆ) ಅರ್ಥದಲ್ಲಿ.',
      },
    },
    'अधि': {
      section: '1.3', focus: 'upasarga',
      mula: 'अधि इत्युपरिभावमैश्वर्यं वा ।',
      gloss: {
        en: 'Being above (uparibhāva) or sovereignty / lordship (aiśvarya).',
        dev: 'उपरिभावः (उपरि स्थितिः) ऐश्वर्यं वा (आधिपत्यम्) ।',
        hi: 'उपरिभाव (ऊपर होना) या ऐश्वर्य (स्वामित्व / प्रभुता) ।',
        kn: 'ಉಪರಿಭಾವ (ಮೇಲೆ ಇರುವುದು) ಅಥವಾ ಐಶ್ವರ್ಯ (ಒಡೆತನ / ಪ್ರಭುತ್ವ).',
      },
    },
    'अपि': {
      section: '1.3', focus: 'upasarga',
      mula: 'अपि इति संसर्गम् ।',
      gloss: {
        en: 'Close contact / union / placing upon (saṃsarga).',
        dev: 'संसर्गः (सम्पर्कः / सान्निध्यम्) ।',
        hi: 'संसर्ग — संपर्क, निकटता या जुड़ाव ।',
        kn: 'ಸಂಸರ್ಗ — ಸಂಪರ್ಕ / ನಿಕಟತೆ / ಜೋಡಣೆ.',
      },
    },
    'अति': {
      section: '1.3', focus: 'upasarga',
      mula: 'अति सु इत्यभिपूजितार्थे ।',
      gloss: {
        en: 'Respectful excellence / surpassing praise (abhipūjitārtha), paired with su.',
        dev: 'अभिपूजितार्थः (सु-पदेन सह — अतिशयः / प्रशंसा) ।',
        hi: '“सु” के साथ अभिपूजितार्थ (उत्कृष्टता / प्रशंसा / अतिशय) ।',
        kn: '“ಸು” ಜೊತೆಗೆ ಅಭಿಪೂಜಿತಾರ್ಥ (ಶ್ರೇಷ್ಠತೆ / ಪ್ರಶಂಸೆ / ಅತಿಶಯ).',
      },
    },
    'सु': {
      section: '1.3', focus: 'upasarga',
      mula: 'अति सु इत्यभिपूजितार्थे ।',
      gloss: {
        en: 'High excellence / goodness / veneration (abhipūjitārtha), paired with ati.',
        dev: 'अभिपूजितार्थः (अति-पदेन सह — साधुता / प्रशंसा) ।',
        hi: '“अति” के साथ अभिपूजितार्थ (उत्तमता / भलाई / प्रशंसा) ।',
        kn: '“ಅತಿ” ಜೊತೆಗೆ ಅಭಿಪೂಜಿತಾರ್ಥ (ಉತ್ತಮತೆ / ಶುಭ / ಪ್ರಶಂಸೆ).',
      },
    },
    'उत्': {
      section: '1.3', focus: 'upasarga',
      mula: 'नि अव इति विनिग्रहार्थीयौ । उद् इत्येतयोः प्रातिलोम्यम् ।',
      gloss: {
        en: 'Upward / rising / freeing (spelled ud in Nirukta 1.3) — opposite of ni and ava.',
        dev: 'नि, अव (विनिग्रहार्थीयौ) इत्येतयोः प्रातिलोम्यम् (नि. १.३ मध्ये “उद्” — ऊर्ध्वगमनम्) ।',
        hi: '“नि” व “अव” का विपरीत (नि. १.३ में “उद्”) — ऊपर उठना या बाहर आना ।',
        kn: '“ನಿ”, “ಅವ” ಎಂಬುದರ ವಿರುದ್ಧ (ನಿ. ೧.೩ರಲ್ಲಿ “ಉದ್”) — ಮೇಲೆ ಏರುವುದು / ಹೊರಬರುವುದು.',
      },
    },
    'अभि': {
      section: '1.3', focus: 'upasarga',
      mula: 'अभि इत्याभिमुख्यम् ।',
      gloss: {
        en: 'Facing towards / turning directly toward (ābhimukhya).',
        dev: 'आभिमुख्यम् (सन्मुखीकरणम् / लक्ष्यीभावः) ।',
        hi: 'आभिमुख्य — सामने या किसी लक्ष्य की ओर अभिमुख होना ।',
        kn: 'ಆಭಿಮುಖ್ಯ — ಎದುರಾಗಿ / ಗುರಿಯ ಕಡೆಗೆ ಮುಖಮಾಡುವುದು.',
      },
    },
    'प्रति': {
      section: '1.3', focus: 'upasarga',
      mula: 'अभि इत्याभिमुख्यम् । प्रति इत्येतस्य प्रातिलोम्यम् ।',
      gloss: {
        en: 'Reverse / back / in turn — opposite (prātilomya) of abhi.',
        dev: 'अभि (आभिमुख्यम्) इत्यस्य प्रातिलोम्यम् (प्रतिमुखता / प्रत्यावर्तनम्) ।',
        hi: '“अभि” (आभिमुख्य) का विपरीत — प्रतिमुख, वापस या प्रतिकार ।',
        kn: '“ಅಭಿ” (ಆಭಿಮುಖ್ಯ) ಎಂಬುದರ ವಿರುದ್ಧ — ಪ್ರತಿಮುಖ / ಹಿಂದಿರುಗುವುದು (‘ಪ್ರಾತಿಲೋಮ್ಯ’).',
      },
    },
    'परि': {
      section: '1.3', focus: 'upasarga',
      mula: 'परि इति सर्वतोभावम् ।',
      gloss: {
        en: 'On all sides / completely encompassing (sarvatobhāva).',
        dev: 'सर्वतोभावः (समन्तात् / पूर्णतः परिमाणम्) ।',
        hi: 'सर्वतोभाव — चारों ओर से / पूर्ण रूप से व्याप्त ।',
        kn: 'ಸರ್ವತೋಭಾವ — ಎಲ್ಲಾ ಕಡೆಯಿಂದಲೂ / ಸಂಪೂರ್ಣವಾಗಿ.',
      },
    },
    'उप': {
      section: '1.3', focus: 'upasarga',
      mula: 'उप इत्युपजनम् ।',
      gloss: {
        en: 'Coming near / accession / drawing close (upajana).',
        dev: 'उपजनः (सामीप्यम् / उपसर्पणम् / वृद्धिः) ।',
        hi: 'उपजन — निकट आना, समीपता या सान्निध्य ।',
        kn: 'ಉಪಜನ — ಹತ್ತಿರ ಬರುವುದು / ಸಾಮೀಪ್ಯ / ಸೇರ್ಪಡೆ.',
      },
    },
  };

  /* ===================== FAST LOOKUP INDEXES ===================== */
  const BY_STEM_CAT = Object.create(null);     // "stem|cat" or "stem|*" -> [entry]
  const BY_COMPOUND_CAT = Object.create(null); // "compoundStem|cat" or "compoundStem|*" -> [entry]
  const BY_VERSE_DEV = Object.create(null);    // "vk|dev" -> [entry]

  function pushMap(map, key, entry) {
    if (!map[key]) map[key] = [];
    if (!map[key].some(e => e.id === entry.id)) map[key].push(entry);
  }

  NIRUKTA_WORD_ENTRIES.forEach(entry => {
    const ck = entry.cat || '*';
    (entry.stems || []).forEach(s => pushMap(BY_STEM_CAT, s + '|' + ck, entry));
    (entry.compounds || []).forEach(c => pushMap(BY_COMPOUND_CAT, c + '|' + ck, entry));
    (entry.verseMatches || []).forEach(pair => pushMap(BY_VERSE_DEV, pair[0] + '|' + pair[1], entry));
  });

  function lookupByStem(head, cat) {
    const out = [];
    const seen = Object.create(null);
    const addList = arr => {
      if (!arr) return;
      for (let i = 0; i < arr.length; i++) {
        if (!seen[arr[i].id]) { seen[arr[i].id] = true; out.push(arr[i]); }
      }
    };
    addList(BY_STEM_CAT[head + '|' + cat]);
    addList(BY_STEM_CAT[head + '|*']);
    addList(BY_COMPOUND_CAT[head + '|' + cat]);
    addList(BY_COMPOUND_CAT[head + '|*']);
    return out;
  }

  /* ===================== PUBLIC LOOKUP API ===================== */
  window.NIRUKTA_BASE_URL = NIRUKTA_BASE_URL;
  window.NIRUKTA_WORD_ENTRIES = NIRUKTA_WORD_ENTRIES;
  window.NIRUKTA_TERM_LINKS = NIRUKTA_TERM_LINKS;
  window.NIRUKTA_UPASARGA_LINKS = NIRUKTA_UPASARGA_LINKS;

  window.getNiruktaMatchesForWord = function (vk, w) {
    if (!w) return [];
    const out = [];
    const seen = Object.create(null);
    const addList = arr => {
      if (!arr) return;
      for (let i = 0; i < arr.length; i++) {
        if (!seen[arr[i].id]) { seen[arr[i].id] = true; out.push(arr[i]); }
      }
    };
    if (vk && w.dev) addList(BY_VERSE_DEV[vk + '|' + w.dev]);
    const head = extractHead(w);
    if (head) addList(lookupByStem(head, w.category || 'subanta'));
    return out;
  };

  window.getNiruktaMatchForGlossary = function (d, c) {
    if (!d) return null;
    const cat = c === 't' ? 'tinganta' : c === 'a' ? 'avyaya' : 'subanta';
    const hits = lookupByStem(d, cat);
    return hits.length ? hits[0] : null;
  };

  window.getNiruktaLinkForTerm = function (termId) {
    return (termId && NIRUKTA_TERM_LINKS[termId]) ? NIRUKTA_TERM_LINKS[termId] : null;
  };

  window.getNiruktaUpasargaInfo = function (prefix) {
    return (prefix && NIRUKTA_UPASARGA_LINKS[prefix]) ? NIRUKTA_UPASARGA_LINKS[prefix] : null;
  };

  /* ===================== TOGGLE STATE & HTML BUILDERS ===================== */
  const openNirukta = Object.create(null);

  window.isWordNiruktaOpen = function (vk, idx) {
    return Boolean(openNirukta[vk + '|' + idx]);
  };

  window.niruktaWordBtnLabel = function (matches, isOpen) {
    if (!matches || !matches.length) return '';
    const sec = matches[0].section;
    const secLoc = nNum(sec);
    const extra = matches.length > 1 ? ' (+' + nNum(matches.length - 1) + ')' : '';
    const chev = isOpen ? ' ▴' : ' ▾';
    return Q({
      en: 'Nirukta ' + sec + (matches.length > 1 ? ' (+' + (matches.length - 1) + ')' : '') + chev,
      dev: 'निरुक्तम् ' + secLoc + extra + chev,
      hi: 'निरुक्त ' + secLoc + extra + chev,
      kn: 'ನಿರುಕ್ತ ' + secLoc + extra + chev,
    });
  };

  window.buildNiruktaWordPanelHtml = function (vk, idx, w) {
    const matches = window.getNiruktaMatchesForWord(vk, w);
    if (!matches.length) return '';
    const itemsHtml = matches.map(m => {
      const secLoc = nNum(m.section);
      const secLbl = Q({
        en: 'Read Nirukta ' + m.section + ' ↗',
        dev: 'निरुक्तम् ' + secLoc + ' पठतु ↗',
        hi: 'निरुक्त ' + secLoc + ' पढ़ें ↗',
        kn: 'ನಿರುಕ್ತ ' + secLoc + ' ಓದಿ ↗',
      });
      const focusHtml = m.focus
        ? `<a class="gr-nk-link" href="${esc(focusUrl(m.focus))}" target="_blank" rel="noopener noreferrer">${esc(Q({
            en: 'Concept: ' + Q(m.focusLabel) + ' ↗',
            dev: 'संकल्पना: ' + Q(m.focusLabel) + ' ↗',
            hi: 'अवधारणा: ' + Q(m.focusLabel) + ' ↗',
            kn: 'ಪರಿಕಲ್ಪನೆ: ' + Q(m.focusLabel) + ' ↗',
          }))}</a>`
        : '';
      const indexBtnHtml = (typeof window.openNiruktaEntry === 'function')
        ? `<button type="button" class="gr-nk-link" onclick="openNiruktaEntry('${esc(m.id)}', event)">${esc(Q({
            en: 'Nirukta in Gītā →',
            dev: 'गीतायां निरुक्तम् →',
            hi: 'गीता में निरुक्त →',
            kn: 'ಗೀತೆಯಲ್ಲಿ ನಿರುಕ್ತ →',
          }))}</button>`
        : '';
      return `<div class="gr-nk-item">
        <div class="gr-nk-hd">
          <span class="gr-nk-kicker">${esc(kindLabel(m.kind))} · ${esc(Q({ en: '§' + m.section, dev: '§' + secLoc, hi: '§' + secLoc, kn: 'ಖಂಡ ' + secLoc }))}</span>
          <strong class="gr-nk-head">${esc(skt(m.headDev))}</strong>
        </div>
        <div class="gr-nk-mula">“${esc(skt(m.mula))}”</div>
        <div class="gr-nk-gloss">${esc(Q(m.gloss))}</div>
        <div class="gr-nk-links">
          <a class="gr-nk-link primary" href="${esc(sectionUrl(m.section))}" target="_blank" rel="noopener noreferrer">${esc(secLbl)}</a>
          ${focusHtml}
          ${indexBtnHtml}
        </div>
      </div>`;
    }).join('');
    return `<div class="gr-nk-panel" onclick="event.stopPropagation()">${itemsHtml}</div>`;
  };

  window.buildNiruktaGlossaryBoxHtml = function (entry) {
    if (!entry) return '';
    const secLoc = nNum(entry.section);
    const secLbl = Q({
      en: 'Read Nirukta ' + entry.section + ' ↗',
      dev: 'निरुक्तम् ' + secLoc + ' पठतु ↗',
      hi: 'निरुक्त ' + secLoc + ' पढ़ें ↗',
      kn: 'ನಿರುಕ್ತ ' + secLoc + ' ಓದಿ ↗',
    });
    const focusHtml = entry.focus
      ? `<a class="gr-nk-link" href="${esc(focusUrl(entry.focus))}" target="_blank" rel="noopener noreferrer">${esc(Q({
          en: 'Concept: ' + Q(entry.focusLabel) + ' ↗',
          dev: 'संकल्पना: ' + Q(entry.focusLabel) + ' ↗',
          hi: 'अवधारणा: ' + Q(entry.focusLabel) + ' ↗',
          kn: 'ಪರಿಕಲ್ಪನೆ: ' + Q(entry.focusLabel) + ' ↗',
        }))}</a>`
      : '';
    return `<div class="gl-nk-box" onclick="event.stopPropagation()">
      <div class="gr-nk-hd">
        <span class="gr-nk-kicker">${esc(kindLabel(entry.kind))} · ${esc(Q({ en: 'Nirukta ' + entry.section, dev: 'निरुक्तम् ' + secLoc, hi: 'निरुक्त ' + secLoc, kn: 'ನಿರುಕ್ತ ' + secLoc }))}</span>
      </div>
      <div class="gr-nk-mula">“${esc(skt(entry.mula))}”</div>
      <div class="gr-nk-gloss">${esc(Q(entry.gloss))}</div>
      <div class="gr-nk-links">
        <a class="gr-nk-link primary" href="${esc(sectionUrl(entry.section))}" target="_blank" rel="noopener noreferrer">${esc(secLbl)}</a>
        ${focusHtml}
      </div>
    </div>`;
  };

  window.toggleWordNirukta = function (vk, idx, ev) {
    if (ev && typeof ev.stopPropagation === 'function') ev.stopPropagation();
    const k = vk + '|' + idx;
    openNirukta[k] = !openNirukta[k];
    const gStore = (typeof window !== 'undefined' && window.GITA_GRAMMAR) ? window.GITA_GRAMMAR : {};
    const v = gStore[vk];
    if (!v || !v.words || !v.words[idx]) return;
    const w = v.words[idx];
    const matches = window.getNiruktaMatchesForWord(vk, w);
    const safeVk = vk.replace('.', '_');
    ['grfull', 'grinline'].forEach(pref => {
      const slot = document.getElementById(pref + '-' + safeVk + '-nk-' + idx);
      const btn = document.getElementById(pref + '-' + safeVk + '-nkbtn-' + idx);
      if (btn) {
        btn.textContent = window.niruktaWordBtnLabel(matches, openNirukta[k]);
        if (btn.classList) btn.classList.toggle('open', openNirukta[k]);
      }
      if (slot) slot.innerHTML = openNirukta[k] ? window.buildNiruktaWordPanelHtml(vk, idx, w) : '';
    });
  };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    NIRUKTA_BASE_URL: (typeof window !== 'undefined' && window.NIRUKTA_BASE_URL) || 'https://kvinayakpai.github.io/Nirukta/',
  };
}
