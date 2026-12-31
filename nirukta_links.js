/* nirukta_links.js — Extensible cross-links from Bhagavad Gītā grammar to Yāska's Nirukta
 * Companion viewer: https://kvinayakpai.github.io/Nirukta/
 * Currently covers Preface & Chapter 1 (sections 1.1–1.20, 32 concept nodes).
 * Designed so future Nirukta Ch. 2–12 entries drop straight into the same tables.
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

  /* ===================== 1. CURATED WORD ENTRIES (47) ===================== */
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
      id: 'gayatri', kind: 'etymology', section: '1.8',
      stems: ['गायत्र', 'गायत्री'], cat: 'subanta',
      headDev: 'गायत्रम् / गायत्री',
      mula: 'गायत्रं गायतेः स्तुतिकर्मणः ।',
      gloss: {
        en: 'Gāyatra / Gāyatrī (cf. BG 10.35) comes from √gai in the sense of chanting praise (stuti).',
        dev: '“गायत्रम् / गायत्री” गायतेः स्तुतिकर्मणः (√गै शब्दे/स्तुतौ) निष्पन्नम् ।',
        hi: '“गायत्र / गायत्री” (गीता १०.३५) स्तुति अर्थ वाली √गै धातु से व्युत्पन्न है ।',
        kn: '“ಗಾಯತ್ರ / ಗಾಯತ್ರೀ” (ಗೀತಾ ೧೦.೩೫) ಶಬ್ದವು ಸ್ತುತಿ/ಗಾನಾರ್ಥದ ‘ಗೈ’ ಧಾತುವಿನಿಂದ (‘ಗಾಯತೇಃ’) ಬಂದಿದೆ.',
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
      id: 'purusha', kind: 'etymology', section: '1.13', focus: 'gargya_purvapaksha',
      focusLabel: { en: 'Gārgya’s Objections', dev: 'गार्ग्यपूर्वपक्षः', hi: 'गार्ग्य पूर्वपक्ष', kn: 'ಗಾರ್ಗ್ಯನ ಪೂರ್ವಪಕ್ಷ' },
      stems: ['पुरुष', 'पूरुष'], compounds: ['पुरुषोत्तम', 'पुरुषर्षभ', 'पुरुषव्याघ्र'], cat: 'subanta',
      headDev: 'पुरुषः / पूरुषः',
      mula: 'पुरुषं पुरिशय इत्याचक्षीरन् ।',
      gloss: {
        en: 'One of Yāska’s 4 prototypical nouns (1.1, 1.12); in 1.13 Gārgya cites the traditional etymology puri-śaya (“reposing in the city/body”).',
        dev: 'नि. १.१, १.१२ मध्ये प्रमुखोदाहरणरूपेण निर्दिष्टं पदम्; १.१३ मध्ये “पुरिशयः” (पुरि/देहे शेते) इति व्युत्पत्तिः चर्चिता ।',
        hi: 'नि. १.१ व १.१२ का प्रमुख संज्ञा-उदाहरण; १.१३ में इसकी प्रसिद्ध व्युत्पत्ति “पुरिशय” (शरीर-पुरी में शयन करने वाला) उद्धृत है ।',
        kn: 'ನಿರುಕ್ತ ೧.೧ ಹಾಗೂ ೧.೧೨ರಲ್ಲಿ ಪ್ರಮುಖ ಉದಾಹರಣೆಯಾಗಿ ಬಂದ ಪದ; ೧.೧೩ರಲ್ಲಿ “ಪುರಿಶಯ” (ಪುರಿ/ದೇಹದಲ್ಲಿ ನೆಲೆಸಿರುವವನು) ಎಂಬ ವ್ಯುತ್ಪತ್ತಿ ಚರ್ಚಿತವಾಗಿದೆ.',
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
      id: 'satya', kind: 'etymology', section: '1.13', focus: 'yaska_siddhanta',
      focusLabel: { en: 'Yāska’s Defence', dev: 'यास्कसिद्धान्तः', hi: 'यास्क सिद्धांत', kn: 'ಯಾಸ್ಕ ಸಿದ್ಧಾಂತ' },
      stems: ['सत्य'], cat: 'subanta',
      headDev: 'सत्यम्',
      mula: 'एतेः कारितं च यकारादिं चान्तकरणमस्तेः शुद्धं च सकारादिं च । … सैषा पुरुषगर्हा न शास्त्रगर्हा (१.१४) ।',
      gloss: {
        en: 'Famous methodological point: Gārgya criticizes Śākaṭāyana’s forced split of satya; Yāska replies a bad etymology faults the person, not the science.',
        dev: '“सत्य” इति पदस्य कृत्रिमविश्लेषणं गार्ग्यः निन्दति; यास्कः उत्तरयति — “सैषा पुरुषगर्हा न शास्त्रगर्हा” (१.१४) ।',
        hi: 'गार्ग्य द्वारा “सत्य” के कृत्रिम विभाजन की आलोचना पर यास्क का प्रसिद्ध उत्तर है — “यह व्यक्ति का दोष है, शास्त्र का नहीं” (१.१४) ।',
        kn: '“ಸತ್ಯ” ಪದದ ಕೃತಕ ವಿಭಜನೆಯನ್ನು ಗಾರ್ಗ್ಯನು ಟೀಕಿಸಿದಾಗ, “ಇದು ವ್ಯಕ್ತಿಯ ದೋಷ, ಶಾಸ್ತ್ರದ ದೋಷವಲ್ಲ” (‘ಪುರುಷಗರ್ಹಾ ನ ಶಾಸ್ತ್ರಗರ್ಹಾ’) ಎಂದು ಯಾಸ್ಕರು ಉತ್ತರಿಸುತ್ತಾರೆ.',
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
      id: 'go_hastin', kind: 'concept', section: '1.1', focus: 'bhava_sattva',
      focusLabel: { en: 'Becoming vs Being', dev: 'भावः सत्त्वं च', hi: 'भाव व सत्त्व', kn: 'ಭಾವ ಮತ್ತು ಸತ್ತ್ವ' },
      stems: ['गो', 'हस्तिन्'], cat: 'subanta',
      headDev: 'गो / हस्तिन्',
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
      id: 'rishi', kind: 'concept', section: '1.20', focus: 'nighantu_compilation',
      focusLabel: { en: 'Compilation of Nighaṇṭu', dev: 'निघण्टुसंकलनम्', hi: 'निघण्टु संकलन', kn: 'ನಿಘಂಟು ಸಂಕಲನ' },
      stems: ['ऋषि'], cat: 'subanta',
      headDev: 'ऋषिः',
      mula: 'साक्षात्कृतधर्माण ऋषयो बभूवुः ।',
      gloss: {
        en: 'Yāska’s classic portrait of the ṛṣis: seers who had direct perception of dharma (sākṣātkṛta-dharmāṇaḥ) and transmitted the mantras to later generations.',
        dev: '“साक्षात्कृतधर्माण ऋषयः” — धर्मस्य प्रत्यक्षदर्शिनः ऋषयः उपदेशेन मन्त्रान् संप्रादुरिति यास्कवर्णनम् ।',
        hi: 'ऋषियों की प्रसिद्ध परिभाषा — जिन्होंने धर्म का साक्षात् दर्शन किया और उपदेश द्वारा मंत्रों की परंपरा आगे बढ़ाई ।',
        kn: 'ಧರ್ಮವನ್ನು ಪ್ರತ್ಯಕ್ಷ ಸಾಕ್ಷಾತ್ಕರಿಸಿಕೊಂಡ ಋಷಿಗಳು ಉಪದೇಶದ ಮೂಲಕ ಮಂತ್ರಗಳನ್ನು ಮುಂದಿನ ಪೀಳಿಗೆಗೆ ನೀಡಿದರು ಎಂದು ಯಾಸ್ಕರ ವಚನ.',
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
  ];

  /* ===================== 2. PARIBHĀṢĀKOŚA LINKS (10) ===================== */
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
    const chev = isOpen ? ' ▴' : ' ▾';
    return Q({
      en: 'Nirukta ' + sec + chev,
      dev: 'निरुक्तम् ' + secLoc + chev,
      hi: 'निरुक्त ' + secLoc + chev,
      kn: 'ನಿರುಕ್ತ ' + secLoc + chev,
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
