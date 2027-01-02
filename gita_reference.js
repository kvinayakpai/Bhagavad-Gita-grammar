/* gita_reference.js — Unified Kośa & Grammar Reference Hub for Bhagavad Gītā · Vyākaraṇa
 * Houses 6 sub-tabs under the Kośa view:
 *   1. Amarakośa (delegates to amarakosha.js — 31 verses · 1,153 Gītā hits)
 *   2. Nirukta in Gītā (119 word/deity/concept/nipāta entries across Ch. 1–12 + 15 grammar terms + 22 upasargas)
 *   3. Paribhāṣākośa (68 Pāṇinian Grammar Terms — searchable + click-to-drill modal)
 *   4. Gītā Śabdārthakośa (2,591 stems & dhātus from all 702 verses — searchable + verse jump)
 *   5. Grammar Appendix & Practice Drills (Viśeṣaṇa-Viśeṣya, Pronoun-Verb, Top 12 Gītā Dhātus, 16 Interactive Drills)
 *   6. Akṣaramālā (Vowels, Mātrās, 5 Consonant Vargas, 2- & 3-Letter Conjuncts)
 * 100% quad-script (EN · DEV · HI · KN) with strict Kannada-lipi purity.
 */
(function () {
  'use strict';

  const refState = {
    termsQuery: '',
    glossQuery: '',
    glossCat: 'all', // 'all' | 's' | 't' | 'a' | 'nirukta'
    glossSort: 'freq', // 'freq' | 'alpha'
    glossLimit: 60,
    openGlossKey: '',
    revealedDrills: {},
    nkQuery: '',
    nkCat: 'all',   // 'all' | 'etymology' | 'daivata' | 'concept' | 'nipata' | 'terms' | 'upasargas'
    nkChap: 'all',  // 'all' | '1'..'12'
    nkSort: 'sec',  // 'sec' | 'alpha'
    nkOpenId: '',
  };

  function T(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return state.lang === 'kn' ? devToKn(obj) : obj;
    const lang = state.lang;
    if (lang === 'kn') return obj.kn || (obj.dev ? devToKn(obj.dev) : obj.en) || '';
    if (lang === 'dev') return obj.dev || obj.hi || obj.en || '';
    if (lang === 'hi') return obj.hi || obj.dev || obj.en || '';
    return obj.en || obj.dev || '';
  }

  function skt(dev) {
    return state.lang === 'kn' ? devToKn(dev) : dev;
  }

  function tBtn(termId, labelObj) {
    const lbl = typeof labelObj === 'string' ? labelObj : T(labelObj);
    if (typeof window.termInlineBtn === 'function') {
      return window.termInlineBtn(termId, lbl);
    }
    return escapeHtml(lbl);
  }

  /* ===================== APPENDIX REFERENCE DATA ===================== */
  const APPENDIX_ADJ_NOUN = {
    rule: {
      en: 'An adjective (Viśeṣaṇa) ALWAYS matches its noun (Viśeṣya) in Gender (Liṅga), Case (Vibhakti), and Number (Vacana) — even when separated across lines in a Gītā śloka!',
      dev: 'विशेषणं सदा विशेष्यस्य लिङ्गं, विभक्तिं, वचनं च अनुसरति — श्लोके दूरस्थितमपि समानविभक्त्या ज्ञायते ।',
      hi: 'संस्कृत में विशेषण सदैव अपने विशेष्य के लिंग, विभक्ति और वचन का अनुसरण करता है — चाहे श्लोक में दोनों दूर-दूर ही क्यों न हों!',
      kn: 'ಸಂಸ್ಕೃತದಲ್ಲಿ ವಿಶೇಷಣವು ಯಾವಾಗಲೂ ವಿಶೇಷ್ಯದ ಲಿಂಗ, ವಿಭಕ್ತಿ ಮತ್ತು ವಚನವನ್ನು ಅನುಸರಿಸುತ್ತದೆ — ಶ್ಲೋಕದಲ್ಲಿ ಬೇರೆ ಬೇರೆ ಕಡೆ ಇದ್ದರೂ ಗುರುತಿಸಬಹುದು!',
    },
    rows: [
      { vib: 'प्रथमा',    m: 'स्थितप्रज्ञः नरः',   f: 'दैवी सम्पत्',      n: 'परमं पदम्' },
      { vib: 'द्वितीया',  m: 'स्थितप्रज्ञं नरम्',  f: 'दैवीं सम्पदम्',    n: 'परमं पदम्' },
      { vib: 'तृतीया',    m: 'स्थितप्रज्ञेन नरेण', f: 'दैव्या सम्पदा',    n: 'परमेण पदेन' },
      { vib: 'चतुर्थी',   m: 'स्थितप्रज्ञाय नराय', f: 'दैव्यै सम्पदे',    n: 'परमाय पदाय' },
      { vib: 'पञ्चमी',    m: 'स्थितप्रज्ञात् नरात्', f: 'दैव्याः सम्पदः',  n: 'परमात् पदात्' },
      { vib: 'षष्ठी',     m: 'स्थितप्रज्ञस्य नरस्य', f: 'दैव्याः सम्पदः', n: 'परमस्य पदस्य' },
      { vib: 'सप्तमी',    m: 'स्थितप्रज्ञे नरे',   f: 'दैव्यां सम्पदि',   n: 'परमे पदे' },
      { vib: 'सम्बोधनम्', m: 'हे स्थितप्रज्ञ नर',  f: 'हे दैवि सम्पत्',   n: 'हे परम पद' },
    ],
  };

  const APPENDIX_PRONOUN_VERB = {
    note: {
      en: 'The backbone of the Kṛṣṇa–Arjuna dialogue! Notice how 3rd Person (Prathama) = He/They, 2nd Person (Madhyama) = You (Arjuna), and 1st Person (Uttama) = I/We (Śrī Kṛṣṇa).',
      dev: 'श्रीकृष्णार्जुनसंवादस्य मूलसूत्रम् — प्रथमपुरुषः (सः/ते), मध्यमपुरुषः (त्वम् — अर्जुनः), उत्तमपुरुषः (अहम् — श्रीकृष्णः) ।',
      hi: 'श्रीकृष्ण-अर्जुन संवाद की रीढ़! प्रथम पुरुष (वह/वे), मध्यम पुरुष (तुम — अर्जुन) और उत्तम पुरुष (मैं — श्रीकृष्ण) का क्रिया से ठीक मेल होता है ।',
      kn: 'ಶ್ರೀಕೃಷ್ಣ-ಅರ್ಜುನ ಸಂವಾದದ ಮೂಲಸೂತ್ರ! ಪ್ರಥಮ ಪುರುಷ (ಅವನು/ಅವರು), ಮಧ್ಯಮ ಪುರುಷ (ನೀನು — ಅರ್ಜುನ) ಮತ್ತು ಉತ್ತಮ ಪುರುಷ (ನಾನು — ಶ್ರೀಕೃಷ್ಣ) ಕ್ರಿಯಾಪದದೊಂದಿಗೆ ಹೊಂದಿಕೊಳ್ಳುತ್ತವೆ.',
    },
    rows: [
      { pur: 'प्रथमपुरुषः (३)', sg: 'सः भवति · सा पश्यति', du: 'तौ भवतः · ते पश्यतः', pl: 'ते भवन्ति · ताः पश्यन्ति' },
      { pur: 'मध्यमपुरुषः (२)', sg: 'त्वं भवसि · त्वं पश्य', du: 'युवां भवथः · पश्यतम्', pl: 'यूयं भवथ · पश्यत' },
      { pur: 'उत्तमपुरुषः (१)', sg: 'अहं भवामि · अहं संभवामि', du: 'आवां भवावः · पश्यावः', pl: 'वयं भवामः · पश्यामः' },
    ],
  };

  const APPENDIX_TOP_DHATUS = [
    { dhatu: '√कृ (8U)',   mean: { en: 'to do / act', dev: 'करणे', hi: 'करना', kn: 'ಮಾಡು' },       act: 'करोति / कुरुते',  pas: 'क्रियते',  caus: 'कारयति',   ref: '1.1' },
    { dhatu: '√दृश् (1P)', mean: { en: 'to see / behold', dev: 'दर्शने', hi: 'देखना', kn: 'ನೋಡು' }, act: 'पश्यति',          pas: 'दृश्यते',  caus: 'दर्शयति',  ref: '1.3' },
    { dhatu: '√ज्ञा (9U)', mean: { en: 'to know', dev: 'ज्ञाने', hi: 'जानना', kn: 'ತಿಳಿ' },          act: 'जानाति',          pas: 'ज्ञायते',  caus: 'ज्ञापयति', ref: '4.9' },
    { dhatu: '√हन् (2P)',  mean: { en: 'to slay / strike', dev: 'हिंसायाम्', hi: 'मारना', kn: 'ಕೊಲ್ಲು' }, act: 'हन्ति',     pas: 'हन्यते',  caus: 'घातयति',  ref: '2.20' },
    { dhatu: '√भू (1P)',   mean: { en: 'to be / become', dev: 'सत्तायाम्', hi: 'होना', kn: 'ಆಗು' }, act: 'भवति',            pas: 'भूयते',    caus: 'भावयति',  ref: '4.8' },
    { dhatu: '√वच् (2P)',  mean: { en: 'to speak / call', dev: 'कथने', hi: 'कहना', kn: 'ಹೇಳು' },    act: 'वक्ति (उवाच)',    pas: 'उच्यते',   caus: 'वाचयति',  ref: '2.55' },
    { dhatu: '√गम् (1P)',  mean: { en: 'to go / attain', dev: 'गतौ', hi: 'जाना', kn: 'ಹೋಗು' },       act: 'गच्छति',          pas: 'गम्यते',   caus: 'गमयति',   ref: '8.21' },
    { dhatu: '√त्यज् (1P)',mean: { en: 'to renounce', dev: 'त्यागे', hi: 'त्यागना', kn: 'ತ್ಯಜಿಸು' }, act: 'त्यजति',          pas: 'त्यज्यते', caus: 'त्याजयति', ref: '18.66' },
    { dhatu: '√लभ् (1A)',  mean: { en: 'to obtain', dev: 'प्राप्तौ', hi: 'पाना', kn: 'ಪಡೆ' },        act: 'लभते',            pas: 'लभ्यते',   caus: 'लम्भयति', ref: '4.39' },
    { dhatu: '√मुच् (6U)', mean: { en: 'to release / free', dev: 'मोक्षणे', hi: 'मुक्त करना', kn: 'ಬಿಡುಗಡೆ ಮಾಡು' }, act: 'मुञ्चति', pas: 'मुच्यते', caus: 'मोचयति / मोक्षयति', ref: '18.66' },
    { dhatu: '√अस् (2P)',  mean: { en: 'to be / exist', dev: 'भुवि', hi: 'होना', kn: 'ಇರು' },        act: 'अस्ति / अस्मि',   pas: 'भूयते',    caus: '—',       ref: '11.32' },
    { dhatu: '√विद् (2P)', mean: { en: 'to know / exist', dev: 'ज्ञाने', hi: 'जानना', kn: 'ತಿಳಿ' },   act: 'वेत्ति / विद्यते', pas: 'विद्यते',  caus: 'वेदयति',  ref: '2.16' },
  ];

  const APPENDIX_DRILLS = [
    {
      section: {
        en: 'Drill Set 1 · Sandhi Splitting (सन्धिविच्छेदः) — Tap any question to check',
        dev: 'अभ्यासः १ · सन्धिविच्छेदः (उत्तरं द्रष्टुं स्पृशतु)',
        hi: 'अभ्यास १ · संधि-विच्छेद (उत्तर देखने के लिए क्लिक करें)',
        kn: 'ಅಭ್ಯಾಸ ೧ · ಸಂಧಿ ವಿಚ್ಛೇದ (ಉತ್ತರ ನೋಡಲು ಒತ್ತಿ)',
      },
      items: [
        {
          q: 'पाण्डवाश्चैव (BG 1.1) — split into 3 words',
          qLoc: { dev: 'पाण्डवाश्चैव (१.१) — त्रीणि पदानि विभजत', hi: 'पाण्डवाश्चैव (१.१) — ३ शब्दों में तोड़ें', kn: 'ಪಾಂಡವಾಶ್ಚೈವ (೧.೧) — ೩ ಪದಗಳಾಗಿ ಬಿಡಿಸಿ' },
          a: 'पाण्डवाः + च + एव',
          why: { en: 'Visarga Satva+Ścutva (ः + च → श्च) + Vṛddhi Sandhi (अ + ए → ऐ).', dev: 'विसर्गस्य सत्व-श्चुत्वम् (ः + च → श्च) तथा वृद्धिसन्धिः (अ + ए → ऐ) ।', hi: 'विसर्ग का श् (श्चुत्व) + वृद्धि संधि (अ + ए → ऐ) ।', kn: 'ವಿಸರ್ಗ ಶ್ಚುತ್ವ (ಃ + ಚ → ಶ್ಚ) ಮತ್ತು ವೃದ್ಧಿ ಸಂಧಿ (ಅ + ಏ → ಐ).' },
          key: '1.1',
        },
        {
          q: 'कर्मण्येवाधिकारस्ते (BG 2.47) — split all 4 words',
          qLoc: { dev: 'कर्मण्येवाधिकारस्ते (२.४७) — चत्वारि पदानि विभजत', hi: 'कर्मण्येवाधिकारस्ते (२.४७) — ४ शब्दों में तोड़ें', kn: 'ಕರ್ಮಣ್ಯೇವಾಧಿಕಾರಸ್ತೇ (೨.೪೭) — ೪ ಪದಗಳಾಗಿ ಬಿಡಿಸಿ' },
          a: 'कर्मणि + एव + अधिकारः + ते',
          why: { en: 'Yaṇ (इ+ए→ये) + Savarṇa-dīrgha (अ+अ→आ) + Visarga Satva (ः+त→स्त).', dev: 'यण् (इ+ए→ये) + सवर्णदीर्घः (अ+अ→आ) + विसर्गसत्वम् (ः+त→स्त) ।', hi: 'यण् (इ+ए→ये) + दीर्घ (अ+अ→आ) + विसर्ग सत्व (ः+त→स्त) ।', kn: 'ಯಣ್ (ಇ+ಏ→ಯೇ) + ಸವರ್ಣದೀರ್ಘ (ಅ+ಅ→ಆ) + ವಿಸರ್ಗ ಸತ್ವ (ಃ+ತ→ಸ್ತ).' },
          key: '2.47',
        },
        {
          q: 'कालोऽस्मि (BG 11.32) — identify the Sandhi & split',
          qLoc: { dev: 'कालोऽस्मि (११.३२) — सन्धिविच्छेदं प्रकारं च वदत', hi: 'कालोऽस्मि (११.३२) — संधि-विच्छेद और नियम बताएँ', kn: 'ಕಾಲೋಽಸ್ಮಿ (೧೧.೩೨) — ಸಂಧಿ ಬಿಡಿಸಿ ಹೆಸರಿಸಿ' },
          a: 'कालः + अस्मि',
          why: { en: 'Visarga Utva + Guṇa + Pūrvarūpa (अः + अ → ओऽ; Pāṇ. 6.1.113 & 6.1.109).', dev: 'उत्व-गुण-पूर्वरूपसन्धिः (अतो रोरप्लुतादप्लुते + एङः पदान्तादति) ।', hi: 'उत्व + गुण + पूर्वरूप संधि (अः + अ → ओऽ) ।', kn: 'ಉತ್ವ + ಗುಣ + ಪೂರ್ವರೂಪ ಸಂಧಿ (ಅಃ + ಅ → ಓಽ).' },
          key: '11.32',
        },
        {
          q: 'आत्मैव (BG 6.5) — split & name the Sandhi',
          qLoc: { dev: 'आत्मैव (६.५) — सन्धिविच्छेदं प्रकारं च वदत', hi: 'आत्मैव (६.५) — संधि-विच्छेद व प्रकार बताएँ', kn: 'ಆತ್ಮೈವ (೬.೫) — ಸಂಧಿ ಬಿಡಿಸಿ ಪ್ರಕಾರ ತಿಳಿಸಿ' },
          a: 'आत्मा + एव',
          why: { en: 'Vṛddhi Sandhi (आ + ए → ऐ; Pāṇ. 6.1.88 वृद्धिरेचि).', dev: 'वृद्धिसन्धिः (आ + ए → ऐ · वृद्धिरेचि ६.१.८८) ।', hi: 'वृद्धि संधि (आ + ए → ऐ) ।', kn: 'ವೃದ್ಧಿ ಸಂಧಿ (ಆ + ಏ → ಐ).' },
          key: '6.5',
        },
      ],
    },
    {
      section: {
        en: 'Drill Set 2 · Samāsa Identification (समासविग्रहः)',
        dev: 'अभ्यासः २ · समासविग्रहः नामकरणं च',
        hi: 'अभ्यास २ · समास-विग्रह और पहचान',
        kn: 'ಅಭ್ಯಾಸ ೨ · ಸಮಾಸ ವಿಗ್ರಹ ಮತ್ತು ಗುರುತಿಸುವಿಕೆ',
      },
      items: [
        {
          q: 'धर्मक्षेत्रे (BG 1.1) — give Vigraha & Samāsa type',
          qLoc: { dev: 'धर्मक्षेत्रे (१.१) — विग्रहवाक्यं समासनाम च वदत', hi: 'धर्मक्षेत्रे (१.१) — विग्रह और समास का नाम बताएँ', kn: 'ಧರ್ಮಕ್ಷೇತ್ರೇ (೧.೧) — ವಿಗ್ರಹವಾಕ್ಯ ಮತ್ತು ಸಮಾಸ ತಿಳಿಸಿ' },
          a: 'धर्मस्य क्षेत्रम् (तस्मिन्) — Ṣaṣṭhī-Tatpuruṣa',
          why: { en: '2nd word क्षेत्रम् is the head ("field OF dharma"); 6th-case relationship.', dev: 'षष्ठी-तत्पुरुषः — उत्तरपदं «क्षेत्रम्» प्रधानम् ।', hi: 'षष्ठी तत्पुरुष — «धर्म का क्षेत्र» (उत्तरपद प्रधान) ।', kn: 'ಷಷ್ಠೀ ತತ್ಪುರುಷ — «ಧರ್ಮದ ಕ್ಷೇತ್ರ» (ಉತ್ತರಪದ ಪ್ರಧಾನ).' },
          key: '1.1',
        },
        {
          q: 'स्थितप्रज्ञः (BG 2.55) — why is it Bahuvrīhi and not Karmadhāraya?',
          qLoc: { dev: 'स्थितप्रज्ञः (२.५५) — विग्रहवाक्यं समासभेदं च वदत', hi: 'स्थितप्रज्ञः (२.५५) — यह बहुव्रीहि क्यों है?', kn: 'ಸ್ಥಿತಪ್ರಜ್ಞಃ (೨.೫೫) — ಇದು ಬಹುವ್ರೀಹಿ ಏಕೆ?' },
          a: 'स्थिता प्रज्ञा यस्य सः — Bahuvrīhi',
          why: { en: 'प्रज्ञा is feminine, yet स्थितप्रज्ञः is masculine — pointing to a 3rd person ("the sage WHOSE wisdom is steady")!', dev: '«प्रज्ञा» स्त्रीलिङ्गम्, किन्तु «स्थितप्रज्ञः» पुंलिङ्गम् — अन्यपदार्थप्रधानः बहुव्रीहिः ।', hi: '«प्रज्ञा» स्त्रीलिंग है पर «स्थितप्रज्ञः» पुल्लिंग है — जो तीसरे व्यक्ति (ज्ञानी) को दर्शाता है!', kn: '«ಪ್ರಜ್ಞಾ» ಸ್ತ್ರೀಲಿಂಗ, ಆದರೆ «ಸ್ಥಿತಪ್ರಜ್ಞಃ» ಪುಂಲಿಂಗ — ಅನ್ಯಪದ (ಜ್ಞಾನಿ) ಪ್ರಧಾನವಾದ್ದರಿಂದ ಬಹುವ್ರೀಹಿ!' },
          key: '2.55',
        },
        {
          q: 'वेदवित् (BG 15.1) & लोकक्षयकृत् (BG 11.32) — which Tatpuruṣa subtype?',
          qLoc: { dev: 'वेदवित् (१५.१), लोकक्षयकृत् (११.३२) — कः समासः?', hi: 'वेदवित् (१५.१) व लोकक्षयकृत् (११.३२) — कौन-सा समास है?', kn: 'ವೇದವಿತ್ (೧೫.೧) ಮತ್ತು ಲೋಕಕ್ಷಯಕೃತ್ (೧೧.೩೨) — ಯಾವ ಸಮಾಸ?' },
          a: 'वेदं वेत्ति इति / लोकानां क्षयं करोति इति — Upapada-Tatpuruṣa',
          why: { en: 'Compact verbal roots (-वित् knower, -कृत् maker) attached directly to a noun.', dev: 'उपपद-तत्पुरुषसमासः (उपपदमतिङ् २.२.१९) ।', hi: 'उपपद-तत्पुरुष — संज्ञा के साथ छोटा क्रिया-मूल (-वित्, -कृत्) जुड़ा है ।', kn: 'ಉಪಪದ-ತತ್ಪುರುಷ — ನಾಮಪದಕ್ಕೆ ಸಣ್ಣ ಕ್ರಿಯಾಮೂಲ (-ವಿತ್, -ಕೃತ್) ಸೇರಿದೆ.' },
          key: '15.1',
        },
        {
          q: 'सर्वधर्मान् (BG 18.66) — give Vigraha & Samāsa type',
          qLoc: { dev: 'सर्वधर्मान् (१८.६६) — विग्रहं समासप्रकारं च वदत', hi: 'सर्वधर्मान् (१८.६६) — विग्रह और समास बताएँ', kn: 'ಸರ್ವಧರ್ಮಾನ್ (೧೮.೬೬) — ವಿಗ್ರಹ ಮತ್ತು ಸಮಾಸ ತಿಳಿಸಿ' },
          a: 'सर्वान् धर्मान् — Karmadhāraya',
          why: { en: 'Adjective (सर्व) + Noun (धर्म) in the same case (Viśeṣaṇa-pūrvapada Karmadhāraya).', dev: 'विशेषणपूर्वपद-कर्मधारयः (सर्वान् धर्मान्) ।', hi: 'विशेषण-विशेष्य कर्मधारय समास ।', kn: 'ವಿಶೇಷಣಪೂರ್ವಪದ ಕರ್ಮಧಾರಯ ಸಮಾಸ.' },
          key: '18.66',
        },
      ],
    },
    {
      section: {
        en: 'Drill Set 3 · Verbs, Voice (Kartari vs. Karmaṇi) & Moods',
        dev: 'अभ्यासः ३ · लकार-प्रयोग-वाच्यपरीक्षा',
        hi: 'अभ्यास ३ · लकार, पुरुष और कर्मवाच्य अभ्यास',
        kn: 'ಅಭ್ಯಾಸ ೩ · ಲಕಾರ, ಪುರುಷ ಮತ್ತು ಕರ್ಮಣಿ ಪ್ರಯೋಗ',
      },
      items: [
        {
          q: 'सम्भवामि (BG 4.8) — name Upasarga, Dhātu, Lakāra & Puruṣa',
          qLoc: { dev: 'सम्भवामि (४.८) — उपसर्गः, धातुः, लकारः, पुरुषश्च कः?', hi: 'सम्भवामि (४.८) — उपसर्ग, धातु, लकार और पुरुष बताएँ', kn: 'ಸಂಭವಾಮಿ (೪.೮) — ಉಪಸರ್ಗ, ಧಾತು, ಲಕಾರ ಮತ್ತು ಪುರುಷ ಯಾವುದು?' },
          a: 'सम् + √भू · Present (Laṭ) · 1st Person (Uttama) · Sg',
          why: { en: 'Ending -आमि always marks Uttama-puruṣa Singular ("I manifest").', dev: 'सम्-उपसर्गः + √भू + लट् उत्तमपुरुषः एकवचनम् (-आमि) ।', hi: '-आमि प्रत्यय हमेशा उत्तम पुरुष एकवचन («मैं») दिखाता है ।', kn: '-ಆಮಿ ಪ್ರತ್ಯಯವು ಯಾವಾಗಲೂ ಉತ್ತಮ ಪುರುಷ ಏಕವಚನ («ನಾನು») ಸೂಚಿಸುತ್ತದೆ.' },
          key: '4.8',
        },
        {
          q: 'न हन्यते हन्यमाने शरीरे (BG 2.20) — why does हन्यते end in -यते?',
          qLoc: { dev: 'हन्यते (२.२०) — अत्र -यते इति रूपं कथं सिद्धम्?', hi: 'हन्यते (२.२०) — यहाँ -यते रूप कैसे बना?', kn: 'ಹನ್ಯತೇ (೨.೨೦) — ಇಲ್ಲಿ -ಯತೇ ರೂಪ ಹೇಗೆ ಸಿದ್ಧವಾಯಿತು?' },
          a: '√हन् + यक् + ते — Passive Voice (Karmaṇi Prayoga)',
          why: { en: 'Passive adds -य- + Ātmanepada endings: "is not slain" (and हन्यमाने शरीरे is Sati Saptamī: "while the body is being slain").', dev: 'कर्मणि लट् (√हन् + यक् + ते = न हन्यते), «हन्यमाने शरीरे» सति सप्तमी ।', hi: 'कर्मवाच्य में धातु + यक् (-य-) + ते जुड़ता है («नहीं मारा जाता») ।', kn: 'ಕರ್ಮಣಿ ಪ್ರಯೋಗದಲ್ಲಿ ಧಾತು + ಯಕ್ (-ಯ-) + ತೇ ಸೇರುತ್ತದೆ («ಕೊಲ್ಲಲ್ಪಡುವುದಿಲ್ಲ»).' },
          key: '2.20',
        },
        {
          q: 'मा शुचः (BG 18.66) — what Lakāra is शुचः?',
          qLoc: { dev: 'मा शुचः (१८.६६) — «शुचः» इत्यत्र कः लकारः?', hi: 'मा शुचः (१८.६६) — «शुचः» में कौन-सा लकार है?', kn: 'ಮಾ ಶುಚಃ (೧೮.೬೬) — «ಶುಚಃ» ಯಾವ ಲಕಾರ?' },
          a: '√शुच् · Aorist Injunctive (Luṅ without अ- after मा · Pāṇ. 3.3.175)',
          why: { en: 'With prohibitive particle मा ("do not"), Sanskrit uses Luṅ dropping the past augment अ-: "Do not grieve!"', dev: 'माङि लुङ् (३.३.१७५) तथा न माङ्योगे (६.४.७४) — अडागमलोपः ।', hi: 'निषेधवाचक «मा» के साथ लुङ् लकार (बिना अ-) प्रयुक्त होता है: «शोक मत कर!»', kn: 'ನಿಷೇಧಾರ್ಥಕ «ಮಾ» ಜೊತೆಗೆ ಅ-ಇಲ್ಲದ ಲುಙ್ ಲಕಾರ ಬಳಸಲಾಗುತ್ತದೆ: «ಶೋಕಿಸಬೇಡ!»' },
          key: '18.66',
        },
        {
          q: 'उद्धरेदात्मनात्मानम् (BG 6.5) — identify the verb mood & 2 cases of आत्मन्',
          qLoc: { dev: 'उद्धरेत् आत्मना आत्मानम् (६.५) — लकारं विभक्ती च वदत', hi: 'उद्धरेत् आत्मना आत्मानम् (६.५) — लकार और दोनों विभक्तियाँ बताएँ', kn: 'ಉದ್ಧರೇತ್ ಆತ್ಮನಾ ಆತ್ಮಾನಮ್ (೬.೫) — ಲಕಾರ ಮತ್ತು ಎರಡು ವಿಭಕ್ತಿಗಳನ್ನು ತಿಳಿಸಿ' },
          a: 'उद्धरेत् (Vidhiliṅ: "should uplift") · आत्मना (3rd: "by the self") · आत्मानम् (2nd: "the self")',
          why: { en: 'Vidhiliṅ (-एत्) gives gentle counsel; 3rd case is instrument and 2nd case is direct object.', dev: 'उद्धरेत् = विधिलिङ्, आत्मना = तृतीया (करणम्), आत्मानम् = द्वितीया (कर्म) ।', hi: 'उद्धरेत् (विधिलिङ्: उठाना चाहिए), आत्मना (तृतीया: अपने द्वारा), आत्मानम् (द्वितीया: अपने को) ।', kn: 'ಉದ್ಧರೇತ್ (ವಿಧಿಲಿಙ್), ಆತ್ಮನಾ (ತೃತೀಯಾ — ತನ್ನಿಂದ), ಆತ್ಮಾನಮ್ (ದ್ವಿತೀಯಾ — ತನ್ನನ್ನು).' },
          key: '6.5',
        },
      ],
    },
    {
      section: {
        en: 'Drill Set 4 · Gerunds (Ktvā vs. Lyap) & Kārakas',
        dev: 'अभ्यासः ४ · क्त्वा-ल्यप्-प्रत्ययाः कारकाणि च',
        hi: 'अभ्यास ४ · क्त्वा बनाम ल्यप् और कारक पहचान',
        kn: 'ಅಭ್ಯಾಸ ೪ · ಕ್ತ್ವಾ-ಲ್ಯಪ್ ಪ್ರತ್ಯಯಗಳು ಮತ್ತು ಕಾರಕಗಳು',
      },
      items: [
        {
          q: 'Why दृष्ट्वा (BG 1.2) uses -त्वा while उपसङ्गम्य (BG 1.2) & परित्यज्य (BG 18.66) use -य?',
          qLoc: { dev: 'दृष्ट्वा (क्त्वा) तथा उपसङ्गम्य / परित्यज्य (ल्यप्) — भेदकारणं किम्?', hi: 'दृष्ट्वा में «क्त्वा» पर उपसङ्गम्य/परित्यज्य में «ल्यप्» (-य) क्यों है?', kn: 'ದೃಷ್ಟ್ವಾ ದಲ್ಲಿ «ಕ್ತ್ವಾ» ಆದರೆ ಉಪಸಂಗಮ್ಯ/ಪರಿತ್ಯಜ್ಯ ದಲ್ಲಿ «ಲ್ಯಪ್» ಏಕೆ?' },
          a: 'No Upasarga → Ktvā (-त्वा); With Upasarga (उप+सम् / परि) → Lyap (-य)!',
          why: { en: 'Pāṇ. 7.1.37 (समासेऽनञ्पूर्वे क्त्वो ल्यप्): whenever an Upasarga precedes the root, क्त्वा automatically becomes ल्यप् (-य).', dev: 'उपसर्गरहिते धातौ क्त्वा (दृष्ट्वा), उपसर्गसहिते तु क्त्वास्थाने ल्यप् (उपसङ्गम्य, परित्यज्य) ।', hi: 'बिना उपसर्ग के क्त्वा (-त्वा), और उपसर्ग जुड़ते ही उसके स्थान पर ल्यप् (-य) हो जाता है!', kn: 'ಉಪಸರ್ಗವಿಲ್ಲದಿದ್ದರೆ ಕ್ತ್ವಾ (-ತ್ವಾ), ಉಪಸರ್ಗ ಸೇರಿದೊಡನೆ ಲ್ಯಪ್ (-ಯ) ಆಗುತ್ತದೆ!' },
          key: '1.2',
        },
        {
          q: 'परित्राणाय साधूनां विनाशाय च दुष्कृताम् (BG 4.8) — which Vibhakti is परित्राणाय / विनाशाय?',
          qLoc: { dev: 'परित्राणाय / विनाशाय (४.८) — का विभक्तिः कः अर्थश्च?', hi: 'परित्राणाय और विनाशाय (४.८) में कौन-सी विभक्ति है?', kn: 'ಪರಿತ್ರಾಣಾಯ / ವಿನಾಶಾಯ (೪.೮) — ಯಾವ ವಿಭಕ್ತಿ ಮತ್ತು ಅರ್ಥ?' },
          a: 'Caturthī (4th · Dative of Purpose) — "for the protection / for the destruction"',
          why: { en: 'The -आय ending on a-stem nouns expresses "for the sake of" (तादर्थ्ये चतुर्थी).', dev: 'तादर्थ्ये चतुर्थी एकवचनम् (-आय) — रक्षणाय तथा विनाशाय ।', hi: '-आय प्रत्यय चतुर्थी विभक्ति एकवचन («के लिए») दर्शाता है ।', kn: '-ಆಯ ಪ್ರತ್ಯಯವು ಚತುರ್ಥೀ ವಿಭಕ್ತಿ ಏಕವಚನ («ಆಗಿ / ಗೋಸ್ಕರ») ಸೂಚಿಸುತ್ತದೆ.' },
          key: '4.8',
        },
        {
          q: 'सर्वपापेभ्यः मोक्षयिष्यामि (BG 18.66) — why is सर्वपापेभ्यः in 5th Case (Pañcamī)?',
          qLoc: { dev: 'सर्वपापेभ्यः (१८.६६) — अत्र पञ्चमी विभक्तिः किमर्थम्?', hi: 'सर्वपापेभ्यः (१८.६६) में पंचमी विभक्ति क्यों लगी है?', kn: 'ಸರ್ವಪಾಪೇಭ್ಯಃ (೧೮.೬೬) ದಲ್ಲಿ ಪಂಚಮೀ ವಿಭಕ್ತಿ ಏಕೆ?' },
          a: 'Apādāna Kāraka (Separation: "free FROM all sins") · 5th Plural (-एभ्यः)',
          why: { en: 'Verbs of freeing/releasing (√मुच्) govern the 5th case (Pañcamī) for what one is separated from.', dev: 'ध्रुवमपायेऽपादानम् (१.४.२४) — पापेभ्यः पृथक्करणम् (पञ्चमी बहुवचनम्) ।', hi: 'अलग होने या मुक्त करने के अर्थ में अपादान कारक (पंचमी विभक्ति) लगती है ।', kn: 'ಬೇರ್ಪಡುವ ಅಥವಾ ಮುಕ್ತಗೊಳಿಸುವ ಅರ್ಥದಲ್ಲಿ ಅಪಾದಾನ ಕಾರಕ (ಪಂಚಮೀ ವಿಭಕ್ತಿ) ಬರುತ್ತದೆ.' },
          key: '18.66',
        },
        {
          q: 'अहं त्वा सर्वपापेभ्यः मोक्षयिष्यामि (BG 18.66) — what is त्वा?',
          qLoc: { dev: 'त्वा (१८.६६) — कस्य सर्वनाम्नः रूपम्?', hi: 'त्वा (१८.६६) किस सर्वनाम का रूप है?', kn: 'ತ್ವಾ (೧೮.೬೬) ಯಾವ ಸರ್ವನಾಮದ ರೂಪ?' },
          a: 'Enclitic 2nd-Case (Accusative) Singular of युष्मद् (= त्वाम्, "you")',
          why: { en: 'Pāṇ. 8.1.23 allows short enclitic forms मा (= माम्), मे (= मम/मह्यम्), त्वा (= त्वाम्), ते (= तव/तुभ्यम्) inside a sentence!', dev: 'युष्मद्-शब्दस्य द्वितीया-एकवचनस्य वैकल्पिकं रूपम् (त्वा = त्वाम्) ।', hi: 'युष्मद् (तुम) का द्वितीया एकवचन का संक्षिप्त रूप (त्वा = त्वाम्, «तुम्हें») ।', kn: 'ಯುಷ್ಮದ್ ಸರ್ವನಾಮದ ದ್ವಿತೀಯಾ ಏಕವಚನದ ಸಂಕ್ಷಿಪ್ತ ರೂಪ (ತ್ವಾ = ತ್ವಾಮ್, «ನಿನ್ನನ್ನು»).' },
          key: '18.66',
        },
      ],
    },
  ];

  const AKSHARAMALA = {
    vowels: [
      { dev: 'अ', iast: 'a', matra: '—' }, { dev: 'आ', iast: 'ā', matra: 'ा' },
      { dev: 'इ', iast: 'i', matra: 'ि' }, { dev: 'ई', iast: 'ī', matra: 'ी' },
      { dev: 'उ', iast: 'u', matra: 'ु' }, { dev: 'ऊ', iast: 'ū', matra: 'ू' },
      { dev: 'ऋ', iast: 'ṛ', matra: 'ृ' }, { dev: 'ॠ', iast: 'ṝ', matra: 'ॄ' },
      { dev: 'ऌ', iast: 'ḷ', matra: 'ॢ' }, { dev: 'ए', iast: 'e', matra: 'े' },
      { dev: 'ऐ', iast: 'ai', matra: 'ै' }, { dev: 'ओ', iast: 'o', matra: 'ो' },
      { dev: 'औ', iast: 'au', matra: 'ौ' }, { dev: 'अं', iast: 'aṁ', matra: 'ं' },
      { dev: 'अः', iast: 'aḥ', matra: 'ः' },
    ],
    consonantGroups: [
      { name: { en: 'Velars (कवर्गः · Throat)', dev: 'कवर्गः (कण्ठ्याः)', hi: 'कवर्ग (कंठ्य)', kn: 'ಕವರ್ಗ (ಕಂಠ್ಯ)' }, items: [['क','ka'],['ख','kha'],['ग','ga'],['घ','gha'],['ङ','ṅa']] },
      { name: { en: 'Palatals (चवर्गः · Palate)', dev: 'चवर्गः (तालव्याः)', hi: 'चवर्ग (तालव्य)', kn: 'ಚವರ್ಗ (ತಾಲವ್ಯ)' }, items: [['च','ca'],['छ','cha'],['ज','ja'],['झ','jha'],['ञ','ña']] },
      { name: { en: 'Cerebrals (टवर्गः · Roof)', dev: 'टवर्गः (मूर्धन्याः)', hi: 'टवर्ग (मूर्धन्य)', kn: 'ಟವರ್ಗ (ಮೂರ್ಧನ್ಯ)' }, items: [['ट','ṭa'],['ठ','ṭha'],['ड','ḍa'],['ढ','ḍha'],['ण','ṇa']] },
      { name: { en: 'Dentals (तवर्गः · Teeth)', dev: 'तवर्गः (दन्त्याः)', hi: 'तवर्ग (दन्त्य)', kn: 'ತವರ್ಗ (ದಂತ್ಯ)' }, items: [['त','ta'],['थ','tha'],['द','da'],['ध','dha'],['न','na']] },
      { name: { en: 'Labials (पवर्गः · Lips)', dev: 'पवर्गः (ओष्ठ्याः)', hi: 'पवर्ग (ओष्ठ्य)', kn: 'ಪವರ್ಗ (ಓಷ್ಠ್ಯ)' }, items: [['प','pa'],['फ','pha'],['ब','ba'],['भ','bha'],['म','ma']] },
      { name: { en: 'Semivowels (अन्तःस्थाः)', dev: 'अन्तःस्थाः', hi: 'अंतःस्थ व्यंजन', kn: 'ಅಂತಃಸ್ಥ ವ್ಯಂಜನಗಳು' }, items: [['य','ya'],['र','ra'],['ल','la'],['व','va']] },
      { name: { en: 'Sibilants & Aspirate (ऊष्माणः)', dev: 'ऊष्माणः', hi: 'ऊष्म व्यंजन', kn: 'ಊಷ್ಮ ವ್ಯಂಜನಗಳು' }, items: [['श','śa'],['ष','ṣa'],['स','sa'],['ह','ha']] },
    ],
    conjuncts2: ['क्ष','त्र','ज्ञ','क्त','क्र','क्ल','क्व','ख्य','ग्य','ग्र','घ्न','ङ्क','ङ्ग','च्च','च्छ','ज्ज','ञ्च','ञ्ज','ट्ट','ठ्य','ड्ड','ण्ट','ण्ड','ण्ण','त्क','त्त','त्थ','त्न','त्प','त्म','त्य','त्व','त्स','द्ग','द्द','द्ध','द्ब','द्भ','द्म','द्य','द्र','द्व','ध्य','ध्र','ध्व','न्त','न्द','न्ध','न्न','न्म','न्य','न्व','प्त','प्न','प्य','प्र','प्ल','ब्ज','ब्द','ब्ध','भ्य','भ्र','म्न','म्प','म्ब','म्भ','म्म','म्य','य्य','र्क','र्ग','र्ध','र्म','र्य','र्व','र्श','र्ष','ल्म','ल्प','व्य','व्र','श्च','श्र','श्ल','श्व','ष्क','ष्ट','ष्ठ','ष्ण','ष्प','ष्म','ष्य','स्क','स्त','स्थ','स्न','स्प','स्म','स्य','स्र','स्व','ह्न','ह्म','ह्य','ह्र','ह्ल','ह्व'],
    conjuncts3: ['क्ष्ण','क्ष्म','क्ष्य','ङ्क्त','ङ्क्ष्य','ङ्ख्य','ञ्छ्य','ण्ड्य','त्क्व','त्क्र','त्त्व','त्प्र','त्स्न','त्स्य','त्स्व','द्ग्र','द्ध्य','द्ध्व','द्भ्य','द्भ्र','द्र्य','द्व्य','न्त्य','न्त्र','न्त्व','न्द्य','न्द्र','न्द्व','न्ध्य','न्भ्र','प्स्य','म्प्र','म्भ्य','र्क्त','र्ग्र','र्त्स','र्द्ध','र्ध्य','र्न्द','र्म्य','र्ष्ट','र्स्त','र्ह्य','ल्प्स्य','श्व्य','ष्ट्य','ष्ट्र','ष्ट्व','ष्प्र','स्त्र','स्त्व','स्थ्ना','स्प्र'],
  };

  /* ===================== STATE SETTERS ===================== */
  window.setKoshaSubTab = function (tab) {
    if (typeof state !== 'undefined') state.koshaSubTab = tab;
    if (typeof renderKoshaHub === 'function') renderKoshaHub();
  };
  window.setTermsQuery = function (q) {
    refState.termsQuery = q || '';
    renderKoshaHub(true, 'gt-terms-search');
  };
  window.setGlossQuery = function (q) {
    refState.glossQuery = q || '';
    refState.glossLimit = 60;
    renderKoshaHub(true, 'gl-search-inp');
  };
  window.setGlossCat = function (cat) {
    refState.glossCat = cat;
    refState.glossLimit = 60;
    renderKoshaHub();
  };
  window.setGlossSort = function (sort) {
    refState.glossSort = sort;
    refState.glossLimit = 60;
    renderKoshaHub();
  };
  window.loadMoreGloss = function () {
    refState.glossLimit += 80;
    renderKoshaHub();
  };
  window.toggleGlossItem = function (key) {
    refState.openGlossKey = (refState.openGlossKey === key) ? '' : key;
    renderKoshaHub();
  };
  window.toggleRefDrill = function (id) {
    refState.revealedDrills[id] = !refState.revealedDrills[id];
    renderKoshaHub();
  };
  window.setNiruktaQuery = function (q) {
    refState.nkQuery = q || '';
    renderKoshaHub(true, 'nk-search-inp');
  };
  window.setNiruktaCat = function (cat) {
    refState.nkCat = cat || 'all';
    if (cat === 'terms' || cat === 'upasargas') refState.nkChap = 'all';
    renderKoshaHub();
  };
  window.setNiruktaChap = function (ch) {
    refState.nkChap = ch || 'all';
    if (refState.nkCat === 'terms' || refState.nkCat === 'upasargas') refState.nkCat = 'all';
    renderKoshaHub();
  };
  window.setNiruktaSort = function (sort) {
    refState.nkSort = sort || 'sec';
    renderKoshaHub();
  };
  window.toggleNiruktaEntry = function (id) {
    refState.nkOpenId = (refState.nkOpenId === id) ? '' : id;
    renderKoshaHub();
  };
  window.openNiruktaEntry = function (entryId, ev) {
    if (ev && typeof ev.stopPropagation === 'function') ev.stopPropagation();
    refState.nkCat = 'all';
    refState.nkChap = 'all';
    refState.nkQuery = '';
    refState.nkOpenId = entryId || '';
    if (typeof state !== 'undefined') state.koshaSubTab = 'nirukta';
    if (typeof setView === 'function') setView('kosha');
    if (entryId) {
      setTimeout(() => {
        const card = document.getElementById('nk-card-' + entryId);
        if (card) {
          try { card.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (_) {}
        }
      }, 60);
    }
  };

  /* ===================== SUB-TAB RENDERERS ===================== */
  function renderParibhashaTab() {
    const cats = window.GRAMMAR_TERM_CATEGORIES || [];
    const allTerms = window.GRAMMAR_TERMS || [];
    const q = refState.termsQuery.trim().toLowerCase();
    let matchedCount = 0;

    const sectionsHtml = cats.map(cat => {
      const items = allTerms.filter(t => {
        if (t.cat !== cat.id) return false;
        if (!q) return true;
        const hay = [
          t.id, t.dev, t.iast, devToIast(t.dev), devToKn(t.dev),
          t.title.en, t.title.dev, t.title.hi, t.title.kn,
          t.plain.en, t.plain.hi, t.plain.kn, t.etymology.en,
        ].join(' ').toLowerCase();
        return hay.includes(q);
      });
      matchedCount += items.length;
      if (!items.length) return '';
      return `<div class="ref-sec-box">
        <div class="ref-sec-title"><span>${escapeHtml(T(cat))}</span><span>${escapeHtml(fmtNum(items.length))}</span></div>
        <div class="gt-dict-grid">
          ${items.map(t => {
            const nkTerm = (typeof window.getNiruktaLinkForTerm === 'function') ? window.getNiruktaLinkForTerm(t.id) : null;
            const nkPill = nkTerm
              ? `<span class="gl-nk-pill">${escapeHtml(T({ en: 'Nirukta ' + nkTerm.section, dev: 'नि. ' + fmtNum(nkTerm.section), hi: 'नि. ' + fmtNum(nkTerm.section), kn: 'ನಿ. ' + fmtNum(nkTerm.section) }))}</span>`
              : '';
            return `<button type="button" class="gt-dict-card cat-${t.cat}" onclick="openGrammarTerm('${t.id}', event)">
            <div class="gt-dict-top">
              <span class="gt-dict-skt">${escapeHtml(skt(t.dev))}</span>
              <span style="display:inline-flex;align-items:center;gap:6px">${nkPill}<span class="gt-dict-more">${escapeHtml(T({ en: 'Drill in →', dev: 'विस्तारः →', hi: 'विस्तार से →', kn: 'ವಿವರ ನೋಡಿ →' }))}</span></span>
            </div>
            <div class="gt-dict-title">${escapeHtml(T(t.title))}</div>
            <div class="gt-dict-plain">${escapeHtml(T(t.plain))}</div>
          </button>`;
          }).join('')}
        </div>
      </div>`;
    }).join('');

    return `
      <div class="lr-hero" style="margin-bottom:12px">
        <div>
          <div class="lr-hero-title">${escapeHtml(T({
            en: `Paribhāṣākośaḥ — ${allTerms.length} Pāṇinian Grammar Terms`,
            dev: `परिभाषाकोशः — ${fmtNum(allTerms.length)} पाणिनीयव्याकरणपदानि`,
            hi: `परिभाषाकोश — ${fmtNum(allTerms.length)} संस्कृत व्याकरण पारिभाषिक शब्द`,
            kn: `ಪರಿಭಾಷಾಕೋಶ — ${fmtNum(allTerms.length)} ಪಾಣಿನೀಯ ವ್ಯಾಕರಣ ಪದಗಳು`,
          }))}</div>
          <div class="lr-hero-sub">${escapeHtml(T({
            en: `Showing ${matchedCount} of ${allTerms.length} terms. Tap any card to inspect its Sanskrit etymology, plain meaning, how to spot it, live Bhagavad Gītā examples, and drill infinitely into related terms!`,
            dev: `अत्र ${fmtNum(allTerms.length)} व्याकरणपदेषु ${fmtNum(matchedCount)} दर्शितानि । कमपि शब्दं स्पृष्ट्वा व्युत्पत्तिं, सरलार्थं, गीता-उदाहरणानि च पश्यतु !`,
            hi: `कुल ${fmtNum(allTerms.length)} शब्दों में से ${fmtNum(matchedCount)} प्रदर्शित । किसी भी शब्द पर क्लिक कर व्युत्पत्ति, सरल अर्थ, गीता उदाहरण और संबंधित शब्दों में गहराई से जाएँ!`,
            kn: `ಒಟ್ಟು ${fmtNum(allTerms.length)} ಪದಗಳಲ್ಲಿ ${fmtNum(matchedCount)} ತೋರಿಸಲಾಗುತ್ತಿದೆ. ಯಾವುದೇ ಪದ ಒತ್ತಿ ವ್ಯುತ್ಪತ್ತಿ, ಸರಳ ಅರ್ಥ, ಗೀತಾ ಉದಾಹರಣೆಗಳು ಮತ್ತು ಸಂಬಂಧಿತ ಪದಗಳನ್ನು ತಿಳಿಯಿರಿ!`,
          }))}</div>
        </div>
      </div>
      <div class="ak-controls" style="margin-bottom:12px">
        <input id="gt-terms-search" class="ak-search" type="search"
          value="${escapeHtml(refState.termsQuery)}"
          oninput="setTermsQuery(this.value)"
          placeholder="${escapeHtml(T({
            en: 'Search any grammar term (e.g. Bahuvrīhi, Pūrvarūpa, Karmaṇi, Saptamī, Anuṣṭup)…',
            dev: 'व्याकरणपदम् अन्विष्यतु (यथा — बहुव्रीहिः, पूर्वरूपम्, कर्मणि, सप्तमी, अनुष्टुप्)…',
            hi: 'कोई भी व्याकरण शब्द खोजें (जैसे — बहुव्रीहि, पूर्वरूप, कर्मणि, सप्तमी, अनुष्टुप्)…',
            kn: 'ಯಾವುದೇ ವ್ಯಾಕರಣ ಪದ ಹುಡುಕಿ (ಉದಾ: ಬಹುವ್ರೀಹಿ, ಪೂರ್ವರೂಪ, ಕರ್ಮಣಿ, ಸಪ್ತಮೀ, ಅನುಷ್ಟುಪ್)…',
          }))}" />
      </div>
      ${sectionsHtml || `<div class="lr-card" style="text-align:center;color:var(--ink-fade)">${escapeHtml(T({ en: 'No matching grammar terms found.', dev: 'न कोऽपि शब्दः प्राप्तः।', hi: 'कोई व्याकरण शब्द नहीं मिला।', kn: 'ಯಾವುದೇ ವ್ಯಾಕರಣ ಪದ ಸಿಗಲಿಲ್ಲ.' }))}</div>`}
    `;
  }

  function renderGlossaryTab() {
    const all = window.GITA_GLOSSARY || [];
    const q = refState.glossQuery.trim().toLowerCase();
    const langIdx = state.lang === 'dev' ? 1 : state.lang === 'hi' ? 2 : state.lang === 'kn' ? 3 : 0;
    const catName = c => c === 't'
      ? T({ en: 'Tiṅanta', dev: 'तिङन्तम्', hi: 'तिङंत', kn: 'ತಿಙಂತ' })
      : c === 'a'
      ? T({ en: 'Avyaya', dev: 'अव्ययम्', hi: 'अव्यय', kn: 'ಅವ್ಯಯ' })
      : T({ en: 'Subanta', dev: 'सुबन्तम्', hi: 'सुबंत', kn: 'ಸುಬಂತ' });

    const niruktaTotal = all.filter(it => typeof window.getNiruktaMatchForGlossary === 'function' && window.getNiruktaMatchForGlossary(it.d, it.c)).length;

    let items = all.filter(it => {
      if (refState.glossCat === 'nirukta') {
        if (typeof window.getNiruktaMatchForGlossary !== 'function' || !window.getNiruktaMatchForGlossary(it.d, it.c)) return false;
      } else if (refState.glossCat !== 'all' && it.c !== refState.glossCat) {
        return false;
      }
      if (!q) return true;
      const hay = [
        it.d, devToKn(it.d), devToIast(it.d),
        it.m[0], it.m[1], it.m[2], it.m[3],
        ...(it.r || []).map(x => x[2]),
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });

    if (refState.glossSort === 'alpha') {
      items = items.slice().sort((a, b) => a.d.localeCompare(b.d));
    }

    const totalMatched = items.length;
    const shown = items.slice(0, refState.glossLimit);

    const cardsHtml = shown.length ? shown.map(it => {
      const k = it.d + ':' + it.c;
      const isOpen = refState.openGlossKey === k;
      const catCls = it.c === 't' ? 'tinganta' : it.c === 'a' ? 'avyaya' : 'subanta';
      const meaning = it.m[langIdx] || it.m[0] || '';
      const nkEntry = (typeof window.getNiruktaMatchForGlossary === 'function') ? window.getNiruktaMatchForGlossary(it.d, it.c) : null;
      const nkPill = nkEntry
        ? `<span class="gl-nk-pill">${escapeHtml(T({ en: 'Nirukta ' + nkEntry.section, dev: 'नि. ' + fmtNum(nkEntry.section), hi: 'नि. ' + fmtNum(nkEntry.section), kn: 'ನಿ. ' + fmtNum(nkEntry.section) }))}</span>`
        : '';
      const nkBox = (isOpen && nkEntry && typeof window.buildNiruktaGlossaryBoxHtml === 'function')
        ? window.buildNiruktaGlossaryBoxHtml(nkEntry)
        : '';
      return `<div class="gl-card ${catCls}${isOpen ? ' open' : ''}" onclick="toggleGlossItem('${escapeHtml(k).replace(/'/g, "\\'")}')">
        <div class="gl-card-top">
          <div class="gl-head-wrap">
            <span class="gl-word">${escapeHtml(skt(it.d))}</span>
            ${state.lang === 'en' ? `<span class="gl-iast">${escapeHtml(devToIast(it.d))}</span>` : ''}
          </div>
          <div class="gl-badges">
            ${nkPill}
            <span class="gl-cat-pill ${catCls}">${escapeHtml(catName(it.c))}</span>
            <span class="gl-cnt-pill">${escapeHtml(fmtNum(it.n))}×</span>
          </div>
        </div>
        <div class="gl-def">${escapeHtml(meaning)}</div>
        ${nkBox}
        ${isOpen && it.r && it.r.length ? `
          <div class="gl-refs" onclick="event.stopPropagation()">
            <div class="gl-refs-hd">${escapeHtml(T({
              en: `Jump to verse grammar (${it.r.length}${it.n > it.r.length ? ' of ' + it.n : ''} uses):`,
              dev: `श्लोकव्याकरणं पश्यतु (${fmtNum(it.r.length)} प्रमुखाः प्रयोगाः):`,
              hi: `श्लोक व्याकरण देखें (${fmtNum(it.r.length)} प्रमुख प्रयोग):`,
              kn: `ಶ್ಲೋಕ ವ್ಯಾಕರಣ ನೋಡಿ (${fmtNum(it.r.length)} ಪ್ರಮುಖ ಬಳಕೆಗಳು):`,
            }))}</div>
            <div class="ak-verse-pills">
              ${it.r.map(hit => `
                <button type="button" class="ak-vpill" onclick="openLearnVerse('${hit[0]}', ${hit[1]})">
                  <strong>${escapeHtml(skt(hit[2]))}</strong>
                  <span>${escapeHtml(fmtVerseRef(hit[0]))}</span>
                </button>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>`;
    }).join('') : `<div class="lr-card" style="text-align:center;color:var(--ink-fade)">${escapeHtml(T({ en: 'No matching Gītā words found.', dev: 'न किमपि पदं प्राप्तम्।', hi: 'कोई गीता शब्द नहीं मिला।', kn: 'ಯಾವುದೇ ಗೀತಾ ಪದ ಸಿಗಲಿಲ್ಲ.' }))}</div>`;

    const moreHtml = totalMatched > shown.length ? `
      <div style="text-align:center;margin-top:14px">
        <button type="button" class="lr-pill-btn active" onclick="loadMoreGloss()">
          ${escapeHtml(T({
            en: `Show more (${shown.length} of ${totalMatched} shown) ↓`,
            dev: `अधिकानि पदानि दर्शयतु (${fmtNum(shown.length)} / ${fmtNum(totalMatched)}) ↓`,
            hi: `और शब्द दिखाएँ (${fmtNum(shown.length)} / ${fmtNum(totalMatched)}) ↓`,
            kn: `ಇನ್ನಷ್ಟು ಪದಗಳನ್ನು ತೋರಿಸಿ (${fmtNum(shown.length)} / ${fmtNum(totalMatched)}) ↓`,
          }))}
        </button>
      </div>` : '';

    return `
      <div class="lr-hero" style="margin-bottom:12px">
        <div>
          <div class="lr-hero-title">${escapeHtml(T({
            en: `Gītā Śabdārthakośaḥ — ${all.length} Unique Stems & Dhātus`,
            dev: `भगवद्गीता-शब्दार्थकोशः — ${fmtNum(all.length)} मूलशब्दाः धातवश्च`,
            hi: `भगवद्गीता शब्दार्थकोश — ${fmtNum(all.length)} मूल शब्द व धातु`,
            kn: `ಭಗವದ್ಗೀತಾ ಶಬ್ದಾರ್ಥಕೋಶ — ${fmtNum(all.length)} ಮೂಲ ಶಬ್ದಗಳು ಮತ್ತು ಧಾತುಗಳು`,
          }))}</div>
          <div class="lr-hero-sub">${escapeHtml(T({
            en: 'Compiled directly from all 9,017 analyzed words across all 18 chapters. Search in English, IAST, Devanāgarī, Hindi, or Kannada — tap any word to jump straight to its verses!',
            dev: 'सर्वेभ्यः १८ अध्यायेभ्यः (९,०१७ पदेभ्यः) सङ्कलितः मूलशब्दकोशः — कमपि शब्दं स्पृष्ट्वा गीताश्लोकव्याकरणं पश्यतु !',
            hi: 'सभी १८ अध्यायों के ९,०१७ विश्लेषित पदों से संकलित — किसी भी शब्द पर क्लिक कर उसके गीता श्लोकों में जाएँ!',
            kn: 'ಎಲ್ಲಾ ೧೮ ಅಧ್ಯಾಯಗಳ ೯,೦೧೭ ಪದಗಳಿಂದ ಸಂಕಲಿಸಿದ ಸಮಗ್ರ ಕೋಶ — ಯಾವುದೇ ಪದ ಒತ್ತಿ ನೇರವಾಗಿ ಆ ಶ್ಲೋಕಗಳ ವ್ಯಾಕರಣ ನೋಡಿ!',
          }))}</div>
        </div>
      </div>
      <div class="ak-controls" style="margin-bottom:12px">
        <input id="gl-search-inp" class="ak-search" type="search"
          value="${escapeHtml(refState.glossQuery)}"
          oninput="setGlossQuery(this.value)"
          placeholder="${escapeHtml(T({
            en: 'Search any Gītā stem, root, or meaning (e.g. कर्मन्, आत्मन्, √कृ, yoga, dharma, ಧರ್ಮ)…',
            dev: 'मूलशब्दं धातुम् अर्थं वा अन्विष्यतु (यथा — कर्मन्, आत्मन्, √कृ, योग)…',
            hi: 'कोई भी गीता शब्द, धातु या अर्थ खोजें (जैसे — कर्मन्, आत्मन्, √कृ, योग)…',
            kn: 'ಯಾವುದೇ ಗೀತಾ ಶಬ್ದ, ಧಾತು ಅಥವಾ ಅರ್ಥ ಹುಡುಕಿ (ಉದಾ: ಕರ್ಮನ್, ಆತ್ಮನ್, ಯೋಗ, ಧರ್ಮ)…',
          }))}" />
        <div class="ak-cat-bar" style="justify-content:space-between;align-items:center">
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            <button type="button" class="lr-step-pill${refState.glossCat==='all'?' active':''}" onclick="setGlossCat('all')">${escapeHtml(T({ en: 'All', dev: 'सर्वे', hi: 'सभी', kn: 'ಎಲ್ಲಾ' }))} (${escapeHtml(fmtNum(totalMatched))})</button>
            <button type="button" class="lr-step-pill${refState.glossCat==='s'?' active':''}" onclick="setGlossCat('s')">${escapeHtml(T({ en: 'Subanta', dev: 'सुबन्तम्', hi: 'सुबंत', kn: 'ಸುಬಂತ' }))}</button>
            <button type="button" class="lr-step-pill${refState.glossCat==='t'?' active':''}" onclick="setGlossCat('t')">${escapeHtml(T({ en: 'Tiṅanta (Dhātu)', dev: 'तिङन्तम् (धातवः)', hi: 'तिङंत (धातु)', kn: 'ತಿಙಂತ (ಧಾತು)' }))}</button>
            <button type="button" class="lr-step-pill${refState.glossCat==='a'?' active':''}" onclick="setGlossCat('a')">${escapeHtml(T({ en: 'Avyaya', dev: 'अव्ययम्', hi: 'अव्यय', kn: 'ಅವ್ಯಯ' }))}</button>
            <button type="button" class="lr-step-pill${refState.glossCat==='nirukta'?' active':''}" onclick="setGlossCat('nirukta')">${escapeHtml(T({ en: 'Nirukta', dev: 'निरुक्तम्', hi: 'निरुक्त', kn: 'ನಿರುಕ್ತ' }))} (${escapeHtml(fmtNum(niruktaTotal))})</button>
          </div>
          <div class="gr-seg" role="group">
            <button type="button" class="${refState.glossSort==='freq'?'active':''}" onclick="setGlossSort('freq')">${escapeHtml(T({ en: 'Most Frequent', dev: 'आवृत्तिः', hi: 'सर्वाधिक प्रयुक्त', kn: 'ಹೆಚ್ಚು ಬಳಕೆ' }))}</button>
            <button type="button" class="${refState.glossSort==='alpha'?'active':''}" onclick="setGlossSort('alpha')">${escapeHtml(T({ en: 'A–Z (अ–ह)', dev: 'अकारादिः', hi: 'वर्णक्रम', kn: 'ಅಕಾರಾದಿ' }))}</button>
          </div>
        </div>
      </div>
      <div class="gl-grid">${cardsHtml}</div>
      ${moreHtml}
    `;
  }

  function renderAppendixTab() {
    const drillsHtml = APPENDIX_DRILLS.map((sec, si) => `
      <div class="ref-sec-box">
        <div class="ref-sec-title"><span>${escapeHtml(T(sec.section))}</span><span>${escapeHtml(fmtNum(sec.items.length))}</span></div>
        ${sec.items.map((it, ii) => {
          const id = `dr-${si}-${ii}`;
          const open = Boolean(refState.revealedDrills[id]);
          const qTxt = state.lang === 'en' ? it.q : T(it.qLoc);
          return `<div class="qa-item">
            <button type="button" class="qa-q" onclick="toggleRefDrill('${id}')">
              <span>${escapeHtml(qTxt)}</span>
              <span class="qa-chev">${open ? '▴' : '▾'}</span>
            </button>
            ${open ? `<div class="qa-a">
              <div class="qa-a-top">
                <strong>${escapeHtml(state.lang === 'en' ? it.a : skt(it.a.split('—')[0].trim()))}</strong>
                <button type="button" class="lr-jump-btn" onclick="openLearnVerse('${it.key}')">${escapeHtml(fmtVerseRef(it.key))} →</button>
              </div>
              <small>${escapeHtml(T(it.why))}</small>
            </div>` : ''}
          </div>`;
        }).join('')}
      </div>
    `).join('');

    return `
      <div class="ref-sec-box">
        <div class="ref-sec-title"><span>${escapeHtml(T({
          en: 'Appendix §1 · Adjective–Noun Agreement (विशेषण-विशेष्य-साम्यम्)',
          dev: 'परिशिष्टम् १ · विशेषण-विशेष्य-प्रयोगः (लिङ्ग-विभक्ति-वचनसाम्यम्)',
          hi: 'परिशिष्ट १ · विशेषण-विशेष्य मेल (तीनों लिंगों व ८ विभक्तियों में)',
          kn: 'ಅನುಬಂಧ ೧ · ವಿಶೇಷಣ-ವಿಶೇಷ್ಯ ಹೊಂದಾಣಿಕೆ (೩ ಲಿಂಗ · ೮ ವಿಭಕ್ತಿ)',
        }))}</span></div>
        <p class="ref-note">${escapeHtml(T(APPENDIX_ADJ_NOUN.rule))}</p>
        <div class="gr-chart-scroll"><table class="gr-chart-tbl">
          <thead><tr>
            <th>${tBtn('vibhakti', { en: 'Vibhakti', dev: 'विभक्तिः', hi: 'विभक्ति', kn: 'ವಿಭಕ್ತಿ' })}</th>
            <th>${tBtn('linga', { en: 'Masculine (पुंलिङ्गम्)', dev: 'पुंलिङ्गम्', hi: 'पुल्लिंग', kn: 'ಪುಂಲಿಂಗ' })}</th>
            <th>${tBtn('linga', { en: 'Feminine (स्त्रीलिङ्गम्)', dev: 'स्त्रीलिङ्गम्', hi: 'स्त्रीलिंग', kn: 'ಸ್ತ್ರೀಲಿಂಗ' })}</th>
            <th>${tBtn('linga', { en: 'Neuter (नपुंसकलिङ्गम्)', dev: 'नपुंसकलिङ्गम्', hi: 'नपुंसकलिंग', kn: 'ನಪುಂಸಕಲಿಂಗ' })}</th>
          </tr></thead>
          <tbody>
            ${APPENDIX_ADJ_NOUN.rows.map(r => `<tr>
              <th class="gr-row-hd">${escapeHtml(skt(r.vib))}</th>
              <td>${escapeHtml(skt(r.m))}</td>
              <td>${escapeHtml(skt(r.f))}</td>
              <td>${escapeHtml(skt(r.n))}</td>
            </tr>`).join('')}
          </tbody>
        </table></div>
      </div>

      <div class="ref-sec-box">
        <div class="ref-sec-title"><span>${escapeHtml(T({
          en: 'Appendix §2 · Pronoun–Verb Agreement (तद् · युष्मद् · अस्मद्)',
          dev: 'परिशिष्टम् २ · सर्वनाम-क्रिया-अन्वयः (प्रथम · मध्यम · उत्तमपुरुषः)',
          hi: 'परिशिष्ट २ · सर्वनाम और क्रिया मेल (श्रीकृष्ण–अर्जुन संवाद आधार)',
          kn: 'ಅನುಬಂಧ ೨ · ಸರ್ವನಾಮ-ಕ್ರಿಯಾಪದ ಹೊಂದಾಣಿಕೆ (ಕೃಷ್ಣ-ಅರ್ಜುನ ಸಂವಾದ)',
        }))}</span></div>
        <p class="ref-note">${escapeHtml(T(APPENDIX_PRONOUN_VERB.note))}</p>
        <div class="gr-chart-scroll"><table class="gr-chart-tbl">
          <thead><tr>
            <th>${tBtn('purusha', { en: 'Puruṣa (Person)', dev: 'पुरुषः', hi: 'पुरुष', kn: 'ಪುರುಷ' })}</th>
            <th>${tBtn('vacana', { en: 'Singular (1)', dev: 'एकवचनम्', hi: 'एकवचन', kn: 'ಏಕವಚನ' })}</th>
            <th>${tBtn('vacana', { en: 'Dual (2)', dev: 'द्विवचनम्', hi: 'द्विवचन', kn: 'ದ್ವಿವಚನ' })}</th>
            <th>${tBtn('vacana', { en: 'Plural (3+)', dev: 'बहुवचनम्', hi: 'बहुवचन', kn: 'ಬಹುವಚನ' })}</th>
          </tr></thead>
          <tbody>
            ${APPENDIX_PRONOUN_VERB.rows.map(r => `<tr>
              <th class="gr-row-hd">${escapeHtml(fmtNum(skt(r.pur)))}</th>
              <td>${escapeHtml(skt(r.sg))}</td>
              <td>${escapeHtml(skt(r.du))}</td>
              <td>${escapeHtml(skt(r.pl))}</td>
            </tr>`).join('')}
          </tbody>
        </table></div>
      </div>

      <div class="ref-sec-box">
        <div class="ref-sec-title"><span>${escapeHtml(T({
          en: 'Appendix §3 · Top 12 Gītā Dhātus: Active · Passive · Causative',
          dev: 'परिशिष्टम् ३ · द्वादश प्रमुखगीताधातवः (कर्तरि · कर्मणि · णिजन्तम्)',
          hi: 'परिशिष्ट ३ · १२ प्रमुख गीता धातु (कर्तृवाच्य · कर्मवाच्य · प्रेरणार्थक)',
          kn: 'ಅನುಬಂಧ ೩ · ೧೨ ಪ್ರಮುಖ ಗೀತಾ ಧಾತುಗಳು (ಕರ್ತರಿ · ಕರ್ಮಣಿ · ಣಿಜಂತ)',
        }))}</span></div>
        <div class="gr-chart-scroll"><table class="gr-chart-tbl">
          <thead><tr>
            <th>${tBtn('dhatu', { en: 'Dhātu', dev: 'धातुः', hi: 'धातु', kn: 'ಧಾತು' })}</th>
            <th>${escapeHtml(T({ en: 'Meaning', dev: 'अर्थः', hi: 'अर्थ', kn: 'ಅರ್ಥ' }))}</th>
            <th>${tBtn('prayoga', { en: 'Active (कर्तरि)', dev: 'कर्तरि', hi: 'कर्तृवाच्य', kn: 'ಕರ್ತರಿ' })}</th>
            <th>${tBtn('karmani', { en: 'Passive (कर्मणि)', dev: 'कर्मणि', hi: 'कर्मवाच्य', kn: 'ಕರ್ಮಣಿ' })}</th>
            <th>${tBtn('nijanta', { en: 'Causative (णिजन्त)', dev: 'णिजन्तम्', hi: 'प्रेरणार्थक', kn: 'ಣಿಜಂತ' })}</th>
            <th>${escapeHtml(T({ en: 'Gītā', dev: 'गीता', hi: 'गीता', kn: 'ಗೀತೆ' }))}</th>
          </tr></thead>
          <tbody>
            ${APPENDIX_TOP_DHATUS.map(r => `<tr>
              <th class="gr-row-hd">${escapeHtml(state.lang === 'en' ? r.dhatu : fmtNum(skt(r.dhatu.replace(/[PUA]/g, ''))))}</th>
              <td>${escapeHtml(T(r.mean))}</td>
              <td>${escapeHtml(skt(r.act))}</td>
              <td>${escapeHtml(skt(r.pas))}</td>
              <td>${escapeHtml(skt(r.caus))}</td>
              <td><button type="button" class="lr-jump-btn" onclick="openLearnVerse('${r.ref}')">${escapeHtml(fmtVerseRef(r.ref))}</button></td>
            </tr>`).join('')}
          </tbody>
        </table></div>
      </div>

      ${drillsHtml}
      ${typeof window.buildAppendixSupCardHtml === 'function' ? window.buildAppendixSupCardHtml() : ''}
    `;
  }

  function renderAksharamalaTab() {
    const ak = AKSHARAMALA;
    const showIast = state.lang === 'en';
    const vowelsHtml = ak.vowels.map(v => `<div class="akshara-cell">
      <div class="akshara-main">${escapeHtml(skt(v.dev))}</div>
      <div class="akshara-matra">${escapeHtml(v.matra === '—' ? '—' : skt('क' + v.matra))}</div>
      ${showIast ? `<div class="akshara-sub">${escapeHtml(v.iast)}</div>` : ''}
    </div>`).join('');

    const groupsHtml = ak.consonantGroups.map(grp => `<div class="ref-sec-box">
      <div class="ref-sec-title"><span>${escapeHtml(T(grp.name))}</span><span>${escapeHtml(fmtNum(grp.items.length))}</span></div>
      <div class="akshara-grid">
        ${grp.items.map(pair => `<div class="akshara-cell">
          <div class="akshara-main">${escapeHtml(skt(pair[0]))}</div>
          ${showIast ? `<div class="akshara-sub">${escapeHtml(pair[1])}</div>` : ''}
        </div>`).join('')}
      </div>
    </div>`).join('');

    return `
      <div class="ref-sec-box">
        <div class="ref-sec-title"><span>${escapeHtml(T({
          en: 'Svarāḥ — Sanskrit Vowels & Mātrā Signs (with क)',
          dev: 'अक्षरमाला · स्वराः मात्राश्च (क-गुणितम्)',
          hi: 'अक्षरमाला · स्वर और मात्राएँ (क के साथ)',
          kn: 'ಅಕ್ಷರಮಾಲಾ · ಸ್ವರಗಳು ಮತ್ತು ಗುಣಿತಾಕ್ಷರಗಳು (ಕ ಜೊತೆ)',
        }))}</span><span>${escapeHtml(fmtNum(ak.vowels.length))}</span></div>
        <div class="akshara-grid">${vowelsHtml}</div>
      </div>
      ${groupsHtml}
      <div class="ref-sec-box">
        <div class="ref-sec-title"><span>${escapeHtml(T({
          en: 'Two-Letter Conjuncts (द्व्यक्षर-संयुक्ताक्षराणि)',
          dev: 'द्व्यक्षर-संयुक्ताक्षराणि',
          hi: 'दो-अक्षर संयुक्ताक्षर',
          kn: 'ಎರಡು ಅಕ್ಷರಗಳ ಸಂಯುಕ್ತಾಕ್ಷರಗಳು',
        }))}</span><span>${escapeHtml(fmtNum(ak.conjuncts2.length))}</span></div>
        <div class="akshara-conj-grid">${ak.conjuncts2.map(c => `<span class="akshara-conj-chip">${escapeHtml(skt(c))}</span>`).join('')}</div>
      </div>
      <div class="ref-sec-box">
        <div class="ref-sec-title"><span>${escapeHtml(T({
          en: 'Three-Letter Conjuncts (त्र्यक्षर-संयुक्ताक्षराणि)',
          dev: 'त्र्यक्षर-संयुक्ताक्षराणि',
          hi: 'तीन-अक्षर संयुक्ताक्षर',
          kn: 'ಮೂರು ಅಕ್ಷರಗಳ ಸಂಯುಕ್ತಾಕ್ಷರಗಳು',
        }))}</span><span>${escapeHtml(fmtNum(ak.conjuncts3.length))}</span></div>
        <div class="akshara-conj-grid">${ak.conjuncts3.map(c => `<span class="akshara-conj-chip">${escapeHtml(skt(c))}</span>`).join('')}</div>
      </div>
      ${typeof window.buildAksharamalaSupCardHtml === 'function' ? window.buildAksharamalaSupCardHtml() : ''}
    `;
  }

  let nkVerseIndex = null;
  function getNiruktaEntryHits(entry) {
    if (!nkVerseIndex) {
      nkVerseIndex = Object.create(null);
      const gloss = window.GITA_GLOSSARY || [];
      const byStem = Object.create(null);
      for (let i = 0; i < gloss.length; i++) {
        const g = gloss[i];
        if (!byStem[g.d]) byStem[g.d] = [];
        byStem[g.d].push(g);
      }
      const allEntries = window.NIRUKTA_WORD_ENTRIES || [];
      for (let i = 0; i < allEntries.length; i++) {
        const e = allEntries[i];
        const stems = [].concat(e.stems || [], e.compounds || []);
        const catCode = e.cat === 'tinganta' ? 't' : e.cat === 'avyaya' ? 'a' : e.cat === 'subanta' ? 's' : '*';
        const seenStem = Object.create(null);
        const matchedStems = [];
        const seenRef = Object.create(null);
        const refs = [];
        let totalUses = 0;
        for (let j = 0; j < stems.length; j++) {
          const st = stems[j];
          if (seenStem[st]) continue;
          seenStem[st] = true;
          const glist = byStem[st] || [];
          for (let k = 0; k < glist.length; k++) {
            const g = glist[k];
            if (catCode !== '*' && g.c !== catCode) continue;
            matchedStems.push({ d: g.d, c: g.c, n: g.n });
            totalUses += g.n;
            const gr = g.r || [];
            for (let r = 0; r < gr.length; r++) {
              const rk = gr[r][0] + ':' + gr[r][1];
              if (!seenRef[rk]) {
                seenRef[rk] = true;
                refs.push(gr[r]);
              }
            }
          }
        }
        const vm = e.verseMatches || [];
        for (let j = 0; j < vm.length; j++) {
          const vk = vm[j][0], dev = vm[j][1];
          const dup = refs.some(x => x[0] === vk && x[2] === dev);
          if (!dup) {
            refs.push([vk, null, dev]);
            totalUses += 1;
          }
        }
        refs.sort((a, b) => {
          const pa = a[0].split('.').map(Number), pb = b[0].split('.').map(Number);
          return (pa[0] - pb[0]) || (pa[1] - pb[1]);
        });
        nkVerseIndex[e.id] = { stems: matchedStems, refs, totalUses };
      }
    }
    return nkVerseIndex[entry.id] || { stems: [], refs: [], totalUses: 0 };
  }

  function nkEntryBucket(e) {
    if (e.kind === 'concept') return 'concept';
    if (e.kind === 'nipata') return 'nipata';
    const ch = parseInt(String(e.section).split('.')[0], 10) || 1;
    return ch >= 7 ? 'daivata' : 'etymology';
  }

  function nkSecCompare(a, b) {
    const pa = String(a.section || '0.0').split('.').map(Number);
    const pb = String(b.section || '0.0').split('.').map(Number);
    if ((pa[0] || 0) !== (pb[0] || 0)) return (pa[0] || 0) - (pb[0] || 0);
    if ((pa[1] || 0) !== (pb[1] || 0)) return (pa[1] || 0) - (pb[1] || 0);
    return String(a.headDev || '').localeCompare(String(b.headDev || ''));
  }

  function renderNiruktaTab() {
    const nkBase = window.NIRUKTA_BASE_URL || 'https://kvinayakpai.github.io/Nirukta/';
    const allWords = window.NIRUKTA_WORD_ENTRIES || [];
    const termMap = window.NIRUKTA_TERM_LINKS || {};
    const termIds = Object.keys(termMap);
    const upMap = window.NIRUKTA_UPASARGA_LINKS || {};
    const upKeys = Object.keys(upMap);
    const termsById = window.GRAMMAR_TERMS_BY_ID || {};
    const glossAll = window.GITA_GLOSSARY || [];
    const nkGlossTotal = glossAll.filter(it => typeof window.getNiruktaMatchForGlossary === 'function' && window.getNiruktaMatchForGlossary(it.d, it.c)).length;

    const counts = { etymology: 0, daivata: 0, concept: 0, nipata: 0 };
    const chapCounts = Object.create(null);
    allWords.forEach(e => {
      counts[nkEntryBucket(e)]++;
      const ch = String(e.section || '1.1').split('.')[0];
      chapCounts[ch] = (chapCounts[ch] || 0) + 1;
    });
    const chapList = Object.keys(chapCounts).sort((a, b) => Number(a) - Number(b));

    const q = refState.nkQuery.trim().toLowerCase();
    const cat = refState.nkCat || 'all';
    const chap = refState.nkChap || 'all';

    // Filter word entries
    const showWords = (cat !== 'terms' && cat !== 'upasargas');
    let wordItems = showWords ? allWords.filter(e => {
      if (cat !== 'all' && nkEntryBucket(e) !== cat) return false;
      const ch = String(e.section || '1.1').split('.')[0];
      if (chap !== 'all' && ch !== chap) return false;
      if (!q) return true;
      const hay = [
        e.id, e.section, e.headDev, devToKn(e.headDev), devToIast(e.headDev),
        e.mula, devToKn(e.mula),
        ...(e.stems || []), ...(e.compounds || []),
        (e.stems || []).map(devToIast).join(' '), (e.stems || []).map(devToKn).join(' '),
        e.gloss && e.gloss.en, e.gloss && e.gloss.dev, e.gloss && e.gloss.hi, e.gloss && e.gloss.kn,
        e.focusLabel && e.focusLabel.en, e.focusLabel && e.focusLabel.kn,
      ].join(' ').toLowerCase();
      return hay.includes(q);
    }) : [];

    wordItems = wordItems.slice().sort(refState.nkSort === 'alpha'
      ? (a, b) => String(a.headDev || '').localeCompare(String(b.headDev || ''))
      : nkSecCompare);

    // Filter grammar term parallels
    const showTerms = (cat === 'terms') || (cat === 'all' && chap === 'all');
    const termItems = showTerms ? termIds.filter(tid => {
      if (!q) return true;
      const link = termMap[tid];
      const gt = termsById[tid];
      const hay = [
        tid, link.section, link.mula, devToKn(link.mula),
        link.note && link.note.en, link.note && link.note.dev, link.note && link.note.hi, link.note && link.note.kn,
        link.focusLabel && link.focusLabel.en, link.focusLabel && link.focusLabel.kn,
        gt && gt.dev, gt && devToKn(gt.dev), gt && gt.iast,
        gt && gt.title && gt.title.en, gt && gt.title && gt.title.dev, gt && gt.title && gt.title.hi, gt && gt.title && gt.title.kn,
      ].join(' ').toLowerCase();
      return hay.includes(q);
    }) : [];

    // Filter 22 upasargas
    const showUps = (cat === 'upasargas') || (cat === 'all' && chap === 'all');
    const upItems = showUps ? upKeys.filter(u => {
      if (!q) return true;
      const info = upMap[u];
      const hay = [
        u, devToKn(u), devToIast(u), info.section, info.mula, devToKn(info.mula),
        info.gloss && info.gloss.en, info.gloss && info.gloss.dev, info.gloss && info.gloss.hi, info.gloss && info.gloss.kn,
      ].join(' ').toLowerCase();
      return hay.includes(q);
    }) : [];

    const bucketLabel = b => {
      if (b === 'daivata') return T({ en: 'Daivata · Deity', dev: 'दैवत-निर्वचनम्', hi: 'दैवत निर्वचन', kn: 'ದೈವತ ನಿರ್ವಚನ' });
      if (b === 'concept') return T({ en: 'Concept', dev: 'संकल्पना', hi: 'अवधारणा', kn: 'ಪರಿಕಲ್ಪನೆ' });
      if (b === 'nipata')  return T({ en: 'Nipāta', dev: 'निपातः', hi: 'निपात', kn: 'ನಿಪಾತ' });
      return T({ en: 'Etymology', dev: 'निर्वचनम्', hi: 'निर्वचन', kn: 'ನಿರ್ವಚನ' });
    };

    const wordCardsHtml = wordItems.map(e => {
      const b = nkEntryBucket(e);
      const secLoc = fmtNum(e.section);
      const hits = getNiruktaEntryHits(e);
      const isOpen = refState.nkOpenId === e.id;
      const secUrl = nkBase + '#section:' + encodeURIComponent(String(e.section));
      const focUrl = e.focus ? (nkBase + '#focus:' + encodeURIComponent(String(e.focus))) : '';
      const stemsHtml = hits.stems.length
        ? `<div class="nk-stems-row">${hits.stems.slice(0, 6).map(st =>
            `<span class="nk-stem-tag">${escapeHtml(skt(st.d))} · ${escapeHtml(fmtNum(st.n))}</span>`
          ).join('')}${hits.stems.length > 6 ? `<span class="nk-stem-tag">+${escapeHtml(fmtNum(hits.stems.length - 6))}</span>` : ''}</div>`
        : '';
      const verseBtnHtml = hits.refs.length
        ? `<button type="button" class="nk-verses-btn${isOpen ? ' open' : ''}" onclick="toggleNiruktaEntry('${escapeHtml(e.id)}')">${escapeHtml(T({
            en: `Gītā Verses (${hits.totalUses}) ${isOpen ? '▴' : '▾'}`,
            dev: `गीताश्लोकाः (${fmtNum(hits.totalUses)}) ${isOpen ? '▴' : '▾'}`,
            hi: `गीता श्लोक (${fmtNum(hits.totalUses)}) ${isOpen ? '▴' : '▾'}`,
            kn: `ಗೀತಾ ಶ್ಲೋಕಗಳು (${fmtNum(hits.totalUses)}) ${isOpen ? '▴' : '▾'}`,
          }))}</button>`
        : '';
      const drawerHtml = (isOpen && hits.refs.length) ? `
        <div class="ak-verse-drawer">
          <div class="ak-drawer-hd">${escapeHtml(T({
            en: `Showing ${hits.refs.length}${hits.totalUses > hits.refs.length ? ' of ' + hits.totalUses : ''} Gītā occurrences (tap any verse to inspect grammar):`,
            dev: `गीतायां ${fmtNum(hits.totalUses)} प्रयोगेषु ${fmtNum(hits.refs.length)} उल्लेखाः (व्याकरणाय श्लोकं नुदतु):`,
            hi: `गीता के ${fmtNum(hits.totalUses)} प्रयोगों में से ${fmtNum(hits.refs.length)} उल्लेख (व्याकरण देखने के लिए चुनें):`,
            kn: `ಗೀತೆಯ ${fmtNum(hits.totalUses)} ಬಳಕೆಗಳಲ್ಲಿ ${fmtNum(hits.refs.length)} ಶ್ಲೋಕ ಉಲ್ಲೇಖಗಳು (ವ್ಯಾಕರಣ ನೋಡಲು ಒತ್ತಿ):`,
          }))}</div>
          <div class="ak-verse-pills">
            ${hits.refs.map(hit => {
              const wiArg = (typeof hit[1] === 'number' && hit[1] >= 0) ? (', ' + hit[1]) : '';
              return `<button type="button" class="ak-vpill" onclick="openLearnVerse('${hit[0]}'${wiArg})">
                <strong>${escapeHtml(skt(hit[2]))}</strong>
                <span>${escapeHtml(fmtVerseRef(hit[0]))}</span>
              </button>`;
            }).join('')}
          </div>
        </div>` : '';

      return `<article id="nk-card-${escapeHtml(e.id)}" class="nk-card ${b}${isOpen ? ' open' : ''}">
        <div class="nk-card-top">
          <div class="nk-head-wrap">
            <span class="nk-head">${escapeHtml(skt(e.headDev))}</span>
            ${state.lang === 'en' ? `<span class="nk-iast">${escapeHtml(devToIast(e.headDev))}</span>` : ''}
          </div>
          <div class="nk-meta-pills">
            <span class="nk-kind-pill ${b}">${escapeHtml(bucketLabel(b))}</span>
            <span class="gl-nk-pill">${escapeHtml(T({ en: 'Nirukta ' + e.section, dev: 'निरुक्तम् ' + secLoc, hi: 'निरुक्त ' + secLoc, kn: 'ನಿರುಕ್ತ ' + secLoc }))}</span>
          </div>
        </div>
        <div class="gr-nk-mula">“${escapeHtml(skt(e.mula))}”</div>
        <div class="gr-nk-gloss">${escapeHtml(T(e.gloss))}</div>
        ${stemsHtml}
        <div class="gr-nk-links">
          ${verseBtnHtml}
          <a class="gr-nk-link primary" href="${escapeHtml(secUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(T({
            en: 'Read Nirukta ' + e.section + ' ↗',
            dev: 'निरुक्तम् ' + secLoc + ' पठतु ↗',
            hi: 'निरुक्त ' + secLoc + ' पढ़ें ↗',
            kn: 'ನಿರುಕ್ತ ' + secLoc + ' ಓದಿ ↗',
          }))}</a>
          ${focUrl ? `<a class="gr-nk-link" href="${escapeHtml(focUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(T({
            en: 'Concept: ' + T(e.focusLabel) + ' ↗',
            dev: 'संकल्पना: ' + T(e.focusLabel) + ' ↗',
            hi: 'अवधारणा: ' + T(e.focusLabel) + ' ↗',
            kn: 'ಪರಿಕಲ್ಪನೆ: ' + T(e.focusLabel) + ' ↗',
          }))}</a>` : ''}
        </div>
        ${drawerHtml}
      </article>`;
    }).join('');

    const termsSecHtml = (showTerms && termItems.length) ? `
      <div class="ref-sec-box" style="margin-top:14px">
        <div class="ref-sec-title">
          <span>${escapeHtml(T({
            en: `Paribhāṣākośa — ${termItems.length} Grammar-Term Parallels in Nirukta`,
            dev: `परिभाषाकोशः — निरुक्ते ${fmtNum(termItems.length)} व्याकरणसमानताः`,
            hi: `परिभाषाकोश — निरुक्त में ${fmtNum(termItems.length)} व्याकरण समानांतर`,
            kn: `ಪರಿಭಾಷಾಕೋಶ — ನಿರುಕ್ತದಲ್ಲಿ ${fmtNum(termItems.length)} ವ್ಯಾಕರಣ ಸಮಾನಾಂತರಗಳು`,
          }))}</span>
          <span>${escapeHtml(fmtNum(termItems.length))}</span>
        </div>
        <div class="nk-grid">
          ${termItems.map(tid => {
            const link = termMap[tid];
            const gt = termsById[tid];
            const secLoc = fmtNum(link.section);
            const secUrl = nkBase + '#section:' + encodeURIComponent(String(link.section));
            const focUrl = link.focus ? (nkBase + '#focus:' + encodeURIComponent(String(link.focus))) : '';
            const headTxt = gt ? skt(gt.dev) : T(link.focusLabel);
            const titleTxt = gt ? T(gt.title) : T(link.focusLabel);
            return `<article class="nk-card concept">
              <div class="nk-card-top">
                <div class="nk-head-wrap">
                  <span class="nk-head">${escapeHtml(headTxt)}</span>
                  <span class="nk-iast">${escapeHtml(titleTxt)}</span>
                </div>
                <span class="gl-nk-pill">${escapeHtml(T({ en: 'Nirukta ' + link.section, dev: 'निरुक्तम् ' + secLoc, hi: 'निरुक्त ' + secLoc, kn: 'ನಿರುಕ್ತ ' + secLoc }))}</span>
              </div>
              <div class="gr-nk-mula">“${escapeHtml(skt(link.mula))}”</div>
              <div class="gr-nk-gloss">${escapeHtml(T(link.note))}</div>
              <div class="gr-nk-links">
                <button type="button" class="nk-verses-btn" onclick="openGrammarTerm('${escapeHtml(tid)}', event)">${escapeHtml(T({
                  en: 'Inspect Grammar Term →',
                  dev: 'व्याकरणपदं पश्यतु →',
                  hi: 'व्याकरण शब्द देखें →',
                  kn: 'ವ್ಯಾಕರಣ ಪದ ನೋಡಿ →',
                }))}</button>
                <a class="gr-nk-link primary" href="${escapeHtml(secUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(T({
                  en: 'Read Nirukta ' + link.section + ' ↗',
                  dev: 'निरुक्तम् ' + secLoc + ' पठतु ↗',
                  hi: 'निरुक्त ' + secLoc + ' पढ़ें ↗',
                  kn: 'ನಿರುಕ್ತ ' + secLoc + ' ಓದಿ ↗',
                }))}</a>
                ${focUrl ? `<a class="gr-nk-link" href="${escapeHtml(focUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(T({
                  en: T(link.focusLabel) + ' ↗',
                  dev: T(link.focusLabel) + ' ↗',
                  hi: T(link.focusLabel) + ' ↗',
                  kn: T(link.focusLabel) + ' ↗',
                }))}</a>` : ''}
              </div>
            </article>`;
          }).join('')}
        </div>
      </div>` : '';

    const upsSecHtml = (showUps && upItems.length) ? `
      <div class="ref-sec-box" style="margin-top:14px">
        <div class="ref-sec-title">
          <span>${escapeHtml(T({
            en: `Nirukta 1.3 — Yāska’s ${upItems.length} Upasargas (Verbal Prefixes)`,
            dev: `निरुक्तम् १.३ — यास्कप्रतिपादिताः ${fmtNum(upItems.length)} उपसर्गाः`,
            hi: `निरुक्त १.३ — यास्क द्वारा निरूपित ${fmtNum(upItems.length)} उपसर्ग`,
            kn: `ನಿರುಕ್ತ ೧.೩ — ಯಾಸ್ಕರು ವಿವರಿಸಿದ ${fmtNum(upItems.length)} ಉಪಸರ್ಗಗಳು`,
          }))}</span>
          <div class="nk-sec-hd-acts">
            <button type="button" class="lr-jump-btn" onclick="openLearnAtStep(5)">${escapeHtml(T({
              en: 'Learn Step 5: Upasarga Explorer →',
              dev: 'सोपानम् ५: उपसर्ग-अभ्यासः →',
              hi: 'चरण ५: उपसर्ग अभ्यास →',
              kn: 'ಹಂತ ೫: ಉಪಸರ್ಗ ಅಭ್ಯಾಸ →',
            }))}</button>
            <a class="gr-nk-link primary" href="${escapeHtml(nkBase + '#section:1.3')}" target="_blank" rel="noopener noreferrer">${escapeHtml(T({
              en: 'Read Nirukta 1.3 ↗',
              dev: 'निरुक्तम् १.३ ↗',
              hi: 'निरुक्त १.३ ↗',
              kn: 'ನಿರುಕ್ತ ೧.೩ ↗',
            }))}</a>
          </div>
        </div>
        <div class="nk-up-grid">
          ${upItems.map(u => {
            const info = upMap[u];
            return `<div class="nk-up-card">
              <div class="nk-up-hd">
                <span class="nk-up-pre">${escapeHtml(skt(u))}${state.lang === 'en' ? ` <small class="nk-iast">(${escapeHtml(devToIast(u))})</small>` : ''}</span>
                <span class="gl-nk-pill">${escapeHtml(T({ en: '§1.3', dev: '§१.३', hi: '§१.३', kn: 'ಖಂಡ ೧.೩' }))}</span>
              </div>
              <div class="gr-nk-mula">“${escapeHtml(skt(info.mula))}”</div>
              <div class="gr-nk-gloss">${escapeHtml(T(info.gloss))}</div>
            </div>`;
          }).join('')}
        </div>
      </div>` : '';

    const nothingFound = !wordItems.length && !termItems.length && !upItems.length;

    const catPills = [
      { id: 'all',       label: { en: `All (${allWords.length + termIds.length + upKeys.length})`, dev: `सर्वे (${fmtNum(allWords.length + termIds.length + upKeys.length)})`, hi: `सभी (${fmtNum(allWords.length + termIds.length + upKeys.length)})`, kn: `ಎಲ್ಲಾ (${fmtNum(allWords.length + termIds.length + upKeys.length)})` } },
      { id: 'etymology', label: { en: `Etymologies · Ch. 1–6 (${counts.etymology})`, dev: `निर्वचनानि · अ. १–६ (${fmtNum(counts.etymology)})`, hi: `निर्वचन · अ. १–६ (${fmtNum(counts.etymology)})`, kn: `ನಿರ್ವಚನಗಳು · ಅ. ೧–೬ (${fmtNum(counts.etymology)})` } },
      { id: 'daivata',   label: { en: `Deities & Daivata · Ch. 7–12 (${counts.daivata})`, dev: `दैवतकाण्डम् · अ. ७–१२ (${fmtNum(counts.daivata)})`, hi: `देवता व दैवत · अ. ७–१२ (${fmtNum(counts.daivata)})`, kn: `ದೇವತೆ ಮತ್ತು ದೈವತ · ಅ. ೭–೧೨ (${fmtNum(counts.daivata)})` } },
      { id: 'concept',   label: { en: `Concepts (${counts.concept})`, dev: `संकल्पनाः (${fmtNum(counts.concept)})`, hi: `अवधारणाएँ (${fmtNum(counts.concept)})`, kn: `ಪರಿಕಲ್ಪನೆಗಳು (${fmtNum(counts.concept)})` } },
      { id: 'nipata',    label: { en: `Nipātas (${counts.nipata})`, dev: `निपाताः (${fmtNum(counts.nipata)})`, hi: `निपात (${fmtNum(counts.nipata)})`, kn: `ನಿಪಾತಗಳು (${fmtNum(counts.nipata)})` } },
      { id: 'terms',     label: { en: `Grammar Terms (${termIds.length})`, dev: `परिभाषापदानि (${fmtNum(termIds.length)})`, hi: `व्याकरण शब्द (${fmtNum(termIds.length)})`, kn: `ವ್ಯಾಕರಣ ಪದಗಳು (${fmtNum(termIds.length)})` } },
      { id: 'upasargas', label: { en: `22 Upasargas (1.3)`, dev: `२२ उपसर्गाः (१.३)`, hi: `२२ उपसर्ग (१.३)`, kn: `೨೨ ಉಪಸರ್ಗಗಳು (೧.೩)` } },
    ];

    const chapRowHtml = showWords ? `
      <div class="nk-chap-row">
        <div class="nk-chap-pills">
          <button type="button" class="nk-chap-pill${chap === 'all' ? ' active' : ''}" onclick="setNiruktaChap('all')">${escapeHtml(T({ en: 'All Ch.', dev: 'सर्वे अध्यायाः', hi: 'सभी अध्याय', kn: 'ಎಲ್ಲಾ ಅಧ್ಯಾಯಗಳು' }))}</button>
          ${chapList.map(c => `
            <button type="button" class="nk-chap-pill${chap === c ? ' active' : ''}" onclick="setNiruktaChap('${c}')">${escapeHtml(T({
              en: `Ch. ${c} (${chapCounts[c]})`,
              dev: `अ. ${fmtNum(c)} (${fmtNum(chapCounts[c])})`,
              hi: `अ. ${fmtNum(c)} (${fmtNum(chapCounts[c])})`,
              kn: `ಅ. ${fmtNum(c)} (${fmtNum(chapCounts[c])})`,
            }))}</button>
          `).join('')}
        </div>
        <div class="gr-seg" role="group">
          <button type="button" class="${refState.nkSort === 'sec' ? 'active' : ''}" onclick="setNiruktaSort('sec')">${escapeHtml(T({ en: 'Nirukta 1–12', dev: 'निरुक्तक्रमः', hi: 'निरुक्त क्रम', kn: 'ನಿರುಕ್ತ ಕ್ರಮ' }))}</button>
          <button type="button" class="${refState.nkSort === 'alpha' ? 'active' : ''}" onclick="setNiruktaSort('alpha')">${escapeHtml(T({ en: 'A–Z (अ–ह)', dev: 'अकारादिः', hi: 'वर्णक्रम', kn: 'ಅಕಾರಾದಿ' }))}</button>
        </div>
      </div>` : '';

    return `
      <div class="lr-hero" style="margin-bottom:12px">
        <div>
          <div class="lr-hero-title">${escapeHtml(T({
            en: 'Yāska’s Nirukta in the Bhagavad Gītā (Ch. 1–12)',
            dev: 'भगवद्गीतायां यास्कनिरुक्तम् (अध्यायाः १–१२)',
            hi: 'भगवद्गीता में यास्क का निरुक्त (अध्याय १–१२)',
            kn: 'ಭಗವದ್ಗೀತೆಯಲ್ಲಿ ಯಾಸ್ಕರ ನಿರುಕ್ತ (ಅಧ್ಯಾಯ ೧–೧೨)',
          }))}</div>
          <div class="lr-hero-sub">${escapeHtml(T({
            en: 'Every Bhagavad Gītā word, Vedic deity, grammatical foundation, and upasarga linked to Yāska’s Nirukta (Naighaṇṭuka Ch. 1–3, Naigama Ch. 4–6, Daivata Ch. 7–12) on one searchable page — expand any card to jump directly into Gītā verses or open the Nirukta companion.',
            dev: 'यास्काचार्यविरचितस्य निरुक्तस्य (नैघण्टुक-नैगम-दैवतकाण्डानां १–१२ अध्यायानाम्) भगवद्गीतापदनिर्वचनानि, परिभाषासमानताः, द्वाविंशतिः उपसर्गाश्च एकत्र अन्वेष्याः ।',
            hi: 'यास्काचार्य के निरुक्त (अध्याय १–१२: नैघण्टुक, नैगम व दैवत काण्ड) से जुड़े सभी गीता शब्द, देवता, व्याकरण सिद्धांत और २२ उपसर्ग एक ही पृष्ठ पर — किसी भी प्रविष्टि से सीधे गीता श्लोक या निरुक्त में जाएँ ।',
            kn: 'ಯಾಸ್ಕಾಚಾರ್ಯರ ನಿರುಕ್ತದ (ನೈಘಂಟುಕ ಅಧ್ಯಾಯ ೧–೩, ನೈಗಮ ೪–೬, ದೈವತ ೭–೧೨) ಎಲ್ಲಾ ಗೀತಾ ಪದ-ನಿರ್ವಚನಗಳು, ದೇವತೆಗಳು, ವ್ಯಾಕರಣ ಪರಿಕಲ್ಪನೆಗಳು ಮತ್ತು ೨೨ ಉಪಸರ್ಗಗಳು ಒಂದೇ ಪುಟದಲ್ಲಿ — ಯಾವುದೇ ಪದ ಒತ್ತಿ ನೇರವಾಗಿ ಗೀತಾ ಶ್ಲೋಕ ಅಥವಾ ನಿರುಕ್ತ ಕೋಶಕ್ಕೆ ತೆರಳಿ!',
          }))}</div>
        </div>
        <div class="lr-hero-acts">
          <button type="button" class="lr-pill-btn" onclick="setView('learn')">${escapeHtml(T({ en: '← Back to Visual Guide', dev: '← शिक्षणमार्गदर्शिका', hi: '← दृश्य शिक्षण मार्गदर्शिका', kn: '← ದೃಶ್ಯ ಕಲಿಕಾ ಮಾರ್ಗದರ್ಶಿ' }))}</button>
          <a class="gr-nk-link primary" style="padding:7px 13px;font-size:12px" href="${escapeHtml(nkBase)}" target="_blank" rel="noopener noreferrer">${escapeHtml(T({
            en: 'Open Full Nirukta Companion ↗',
            dev: 'सम्पूर्णं निरुक्तम् उद्घाटयतु ↗',
            hi: 'संपूर्ण निरुक्त कोष खोलें ↗',
            kn: 'ಸಂಪೂರ್ಣ ನಿರುಕ್ತ ಕೋಶ ತೆರೆಯಿರಿ ↗',
          }))}</a>
        </div>
      </div>

      <div class="ak-stats-bar">
        <div class="ak-stat-pill">
          <strong>${escapeHtml(fmtNum(allWords.length))}</strong>
          <span>${escapeHtml(T({ en: 'Nirukta Etymologies & Deities', dev: 'निरुक्तनिर्वचनानि', hi: 'निरुक्त निर्वचन व देवता', kn: 'ನಿರುಕ್ತ ನಿರ್ವಚನ ಮತ್ತು ದೇವತೆಗಳು' }))}</span>
        </div>
        <div class="ak-stat-pill">
          <strong>${escapeHtml(fmtNum(nkGlossTotal))}</strong>
          <span>${escapeHtml(T({ en: 'Linked Gītā Stems', dev: 'सम्बद्धाः गीताशब्दाः', hi: 'जुड़े गीता मूल शब्द', kn: 'ಸಂಪರ್ಕಿತ ಗೀತಾ ಮೂಲಪದಗಳು' }))}</span>
        </div>
        <div class="ak-stat-pill">
          <strong>${escapeHtml(fmtNum(termIds.length))}</strong>
          <span>${escapeHtml(T({ en: 'Grammar-Term Parallels', dev: 'व्याकरणपरिभाषाः', hi: 'व्याकरण समानांतर', kn: 'ವ್ಯಾಕರಣ ಪರಿಭಾಷಾ ಸಮಾನಾಂತರಗಳು' }))}</span>
        </div>
        <div class="ak-stat-pill">
          <strong>${escapeHtml(fmtNum(upKeys.length))}</strong>
          <span>${escapeHtml(T({ en: 'Upasargas (Nirukta 1.3)', dev: 'उपसर्गाः (निरुक्तम् १.३)', hi: 'उपसर्ग (निरुक्त १.३)', kn: 'ಉಪಸರ್ಗಗಳು (ನಿರುಕ್ತ ೧.೩)' }))}</span>
        </div>
      </div>

      <div class="ak-controls" style="margin-bottom:12px">
        <input id="nk-search-inp" class="ak-search" type="search"
          value="${escapeHtml(refState.nkQuery)}"
          oninput="setNiruktaQuery(this.value)"
          placeholder="${escapeHtml(T({
            en: 'Search any Nirukta word, deity, meaning, or section (e.g. आचार्य, विष्णु, आत्मन्, 10.21, upasarga)…',
            dev: 'निरुक्तपदं देवताम् अर्थं खण्डं वा अन्विष्यतु (यथा — आचार्य, विष्णु, आत्मन्, १०.२१)…',
            hi: 'कोई भी निरुक्त शब्द, देवता, अर्थ या खंड खोजें (जैसे — आचार्य, विष्णु, आत्मन्, १०.२१)…',
            kn: 'ಯಾವುದೇ ನಿರುಕ್ತ ಪದ, ದೇವತೆ, ಅರ್ಥ ಅಥವಾ ಖಂಡ ಹುಡುಕಿ (ಉದಾ: ಆಚಾರ್ಯ, ವಿಷ್ಣು, ಆತ್ಮನ್, ೧೦.೨೧)…',
          }))}" />
        <div class="ak-cat-bar">
          ${catPills.map(p => `
            <button type="button" class="lr-step-pill${cat === p.id ? ' active' : ''}" onclick="setNiruktaCat('${p.id}')">${escapeHtml(T(p.label))}</button>
          `).join('')}
        </div>
        ${chapRowHtml}
      </div>

      ${showWords && wordItems.length ? `
        <div class="ref-sec-box">
          <div class="ref-sec-title">
            <span>${escapeHtml(T({
              en: `Nirukta Word Etymologies, Deities & Concepts (${wordItems.length} shown)`,
              dev: `निरुक्त-पदनिर्वचनानि दैवतकोशश्च (${fmtNum(wordItems.length)} दर्शितानि)`,
              hi: `निरुक्त शब्द-निर्वचन, देवता व अवधारणाएँ (${fmtNum(wordItems.length)} प्रदर्शित)`,
              kn: `ನಿರುಕ್ತ ಪದ-ನಿರ್ವಚನಗಳು, ದೇವತೆಗಳು ಮತ್ತು ಪರಿಕಲ್ಪನೆಗಳು (${fmtNum(wordItems.length)} ತೋರಿಸಲಾಗಿದೆ)`,
            }))}</span>
            <span>${escapeHtml(fmtNum(wordItems.length))} / ${escapeHtml(fmtNum(allWords.length))}</span>
          </div>
          <div class="nk-grid">${wordCardsHtml}</div>
        </div>` : ''}

      ${termsSecHtml}
      ${upsSecHtml}

      ${nothingFound ? `<div class="lr-card" style="text-align:center;color:var(--ink-fade)">${escapeHtml(T({
        en: 'No Nirukta entries match your current filter or search.',
        dev: 'अस्य अन्वेषणस्य कृते न किमपि निरुक्तपदं प्राप्तम् ।',
        hi: 'आपकी खोज या फ़िल्टर के अनुसार कोई निरुक्त प्रविष्टि नहीं मिली ।',
        kn: 'ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಯಾವುದೇ ನಿರುಕ್ತ ಪ್ರವೇಶ ಸಿಗಲಿಲ್ಲ.',
      }))}</div>` : ''}
    `;
  }

  /* ===================== MAIN KOŚA HUB RENDERER ===================== */
  window.renderKoshaHub = function (preserveFocus, focusInputId) {
    const root = document.getElementById('view-kosha');
    if (!root) return;
    const sub = (typeof state !== 'undefined' && state.koshaSubTab) ? state.koshaSubTab : 'amarakosha';
    const nkCnt = (window.NIRUKTA_WORD_ENTRIES || []).length;
    const termCnt = (window.GRAMMAR_TERMS || []).length;
    const glossCnt = (window.GITA_GLOSSARY || []).length;

    const selStart = preserveFocus && focusInputId && document.activeElement && document.activeElement.id === focusInputId
      ? document.activeElement.selectionStart : null;
    const akSelStart = preserveFocus && !focusInputId && document.activeElement && document.activeElement.id === 'ak-search-inp'
      ? document.activeElement.selectionStart : null;

    const tabs = [
      { id: 'amarakosha', label: { en: 'Amarakośa (31)', dev: 'अमरकोशः (३१)', hi: 'अमरकोश (३१)', kn: 'ಅಮರಕೋಶ (೩೧)' } },
      { id: 'nirukta',    label: { en: `Nirukta (${nkCnt})`, dev: `निरुक्तम् (${fmtNum(nkCnt)})`, hi: `निरुक्त (${fmtNum(nkCnt)})`, kn: `ನಿರುಕ್ತ (${fmtNum(nkCnt)})` } },
      { id: 'companion',  label: { en: 'Study Companion', dev: 'अभ्यासकोशः', hi: 'अभ्यास कोश', kn: 'ಅಭ್ಯಾಸ ಕೋಶ' } },
      { id: 'terms',      label: { en: `? Grammar Terms (${termCnt})`, dev: `? परिभाषाकोशः (${fmtNum(termCnt)})`, hi: `? व्याकरण शब्द (${fmtNum(termCnt)})`, kn: `? ವ್ಯಾಕರಣ ಪದಗಳು (${fmtNum(termCnt)})` } },
      { id: 'glossary',   label: { en: `Gītā Glossary (${glossCnt})`, dev: `शब्दार्थकोशः (${fmtNum(glossCnt)})`, hi: `गीता शब्दकोश (${fmtNum(glossCnt)})`, kn: `ಗೀತಾ ಶಬ್ದಕೋಶ (${fmtNum(glossCnt)})` } },
      { id: 'appendix',   label: { en: 'Appendix & Drills', dev: 'परिशिष्टम् अभ्यासश्च', hi: 'परिशिष्ट व अभ्यास', kn: 'ಅನುಬಂಧ ಮತ್ತು ಅಭ್ಯಾಸ' } },
      { id: 'aksharamala',label: { en: 'Akṣaramālā (Script)', dev: 'अक्षरमाला', hi: 'अक्षरमाला', kn: 'ಅಕ್ಷರಮಾಲಾ' } },
    ];

    root.innerHTML = `
      <div class="kosa-tabs" role="tablist">
        ${tabs.map(tb => `<button type="button" class="kosa-tab${sub === tb.id ? ' active' : ''}" onclick="setKoshaSubTab('${tb.id}')">${escapeHtml(T(tb.label))}</button>`).join('')}
      </div>
      <div id="kosha-sub-body"></div>
    `;

    const slot = document.getElementById('kosha-sub-body');
    if (sub === 'amarakosha') {
      if (typeof window.renderAmarakoshaSection === 'function') {
        window.renderAmarakoshaSection(slot, false);
      }
      if (akSelStart !== null) {
        const inp = document.getElementById('ak-search-inp');
        if (inp) { inp.focus(); try { inp.setSelectionRange(akSelStart, akSelStart); } catch (_) {} }
      }
    } else if (sub === 'nirukta') {
      slot.innerHTML = renderNiruktaTab();
    } else if (sub === 'companion') {
      if (typeof window.renderGrammarCompanionTab === 'function') {
        slot.innerHTML = window.renderGrammarCompanionTab();
      }
    } else if (sub === 'terms') {
      slot.innerHTML = renderParibhashaTab();
    } else if (sub === 'glossary') {
      slot.innerHTML = renderGlossaryTab();
    } else if (sub === 'appendix') {
      slot.innerHTML = renderAppendixTab();
    } else if (sub === 'aksharamala') {
      slot.innerHTML = renderAksharamalaTab();
    }

    if (selStart !== null && focusInputId) {
      const inp = document.getElementById(focusInputId);
      if (inp) { inp.focus(); try { inp.setSelectionRange(selStart, selStart); } catch (_) {} }
    }
  };
})();
