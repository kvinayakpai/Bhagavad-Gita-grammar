/* learn_grammar.js — Visual Step-by-Step Guide to Learning Sanskrit Grammar with the Bhagavad Gītā.
 * Full quad-lingual support:
 *   - en  : English (with Devanāgarī + IAST)
 *   - dev : 100% pure Sanskrit in Devanāgarī (०–९, zero Latin/English)
 *   - hi  : 100% pure Hindi in Devanāgarī (०–९, zero Latin/English)
 *   - kn  : 100% pure Kannada script (೦–೯, zero Devanāgarī, zero Latin/English)
 */
(function () {
  'use strict';

  const learnState = {
    step: 1,          // 1..7, or 0 for "All Steps"
    pipelineStage: 0, // 0..3 interactive stage in Step 1
    pipelineVerse: 0, // 0 = BG 18.66, 1 = BG 1.1
    activePadaIdx: 0, // interactive highlight in Step 2 (BG 2.47)
    quizAnswers: {},  // qIdx -> selected option index
  };

  window.setLearnStep = function (step) {
    learnState.step = step;
    renderLearn();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.setLearnPipelineStage = function (stage) {
    learnState.pipelineStage = stage;
    renderLearn();
  };

  window.setLearnPipelineVerse = function (vIdx) {
    learnState.pipelineVerse = vIdx;
    renderLearn();
  };

  window.setLearnActivePada = function (idx) {
    learnState.activePadaIdx = idx;
    renderLearn();
  };

  window.answerLearnQuiz = function (qIdx, optIdx) {
    learnState.quizAnswers[qIdx] = optIdx;
    renderLearn();
  };

  window.resetLearnQuiz = function () {
    learnState.quizAnswers = {};
    renderLearn();
  };

  window.openLearnVerse = function (vk, wordIdx) {
    setView('grammar', vk);
    if (typeof wordIdx === 'number' && wordIdx >= 0) {
      setTimeout(() => {
        if (typeof window.setGrammarVerse === 'function') {
          window.setGrammarVerse(vk, wordIdx);
        }
      }, 60);
    }
  };

  // Quad-lingual picker: accepts ({en, dev, hi, kn}) OR (en, kn, dev, hi)
  function T(obj) {
    if (!obj) return '';
    const lang = state.lang;
    if (lang === 'kn') return obj.kn || obj.en || '';
    if (lang === 'dev') return obj.dev || obj.hi || obj.en || '';
    if (lang === 'hi') return obj.hi || obj.dev || obj.en || '';
    return obj.en || '';
  }

  function skt(dev, iast) {
    if (state.lang === 'kn') return devToKn(dev);
    if (state.lang === 'en' && iast) return `${dev} (${iast})`;
    return dev;
  }

  function sktMain(dev) {
    return state.lang === 'kn' ? devToKn(dev) : dev;
  }

  function refBtn(vk, wordIdx) {
    const ref = fmtVerseRef(vk);
    const lbl = T({
      en: `Inspect ${ref} →`,
      dev: `${ref} व्याकरणे पश्यतु →`,
      hi: `${ref} व्याकरण में देखें →`,
      kn: `${ref} ವ್ಯಾಕರಣದಲ್ಲಿ ನೋಡಿ →`,
    });
    const wArg = (typeof wordIdx === 'number') ? wordIdx : -1;
    return `<button type="button" class="lr-jump-btn" onclick="openLearnVerse('${vk}', ${wArg})">${escapeHtml(lbl)}</button>`;
  }

  function refBadge(vk) {
    return `<span class="lr-ref-chip" onclick="openLearnVerse('${vk}', -1)">${escapeHtml(fmtVerseRef(vk))}</span>`;
  }

  const STEP_META = [
    { id: 1, en: '4-Step Reading Flow',   dev: '४-सोपान-पठनक्रमः',    hi: '४-चरणीय श्लोक पठन',  kn: '೪-ಹಂತದ ಶ್ಲೋಕ ಪಠಣ' },
    { id: 2, en: '3 Word Colors',         dev: '३ पदवर्गाः',          hi: '३ शब्द-वर्ग',         kn: '೩ ಪದವರ್ಗಗಳು' },
    { id: 3, en: '8 Vibhakti Roles',      dev: '८ विभक्ति-पात्राणि',  hi: '८ विभक्ति भूमिकाएँ',  kn: '೮ ವಿಭಕ್ತಿ ಪಾತ್ರಗಳು' },
    { id: 4, en: 'Verb Anatomy',          dev: 'क्रियापद-रचना',       hi: 'क्रियापद की रचना',    kn: 'ಕ್ರಿಯಾಪದ ರಚನೆ' },
    { id: 5, en: 'Sandhi Math',           dev: 'सन्धि-सूत्राणि',      hi: 'संधि के नियम',        kn: 'ಸಂಧಿ ಸೂತ್ರಗಳು' },
    { id: 6, en: 'Samāsa Trees',          dev: 'समास-वृक्षाः',        hi: 'समास के प्रकार',      kn: 'ಸಮಾಸ ವೃಕ್ಷಗಳು' },
    { id: 7, en: 'Full Verse Lab & Quiz', dev: 'पूर्णश्लोक-अभ्यासः',  hi: 'पूर्ण श्लोक अभ्यास',  kn: 'ಪೂರ್ಣ ಶ್ಲೋಕ ಅಭ್ಯಾಸ' },
  ];

  /* ===================== STEP 1: 4-STAGE PIPELINE ===================== */
  const PIPELINE_VERSES = [
    {
      vk: '18.66',
      chLabel: {
        en: 'Ch 18 · BG 18.66 (Surrender)',
        dev: 'अध्यायः १८ · भ.गी. १८.६६ (शरणागतिः)',
        hi: 'अध्याय १८ · भ.गी. १८.६६ (शरणागति)',
        kn: 'ಅಧ್ಯಾಯ ೧೮ · ಭ.ಗೀ. ೧೮.೬೬ (ಶರಣಾಗತಿ)',
      },
      shloka: 'सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज ।\nअहं त्वा सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः ॥',
      shlokaIast: 'sarvadharmān parityajya mām ekaṁ śaraṇaṁ vraja | ahaṁ tvā sarvapāpebhyo mokṣayiṣyāmi mā śucaḥ ||',
      padaccheda: [
        { dev: 'सर्वधर्मान्', cat: 'subanta' },
        { dev: 'परित्यज्य', cat: 'avyaya' },
        { dev: 'माम्', cat: 'subanta' },
        { dev: 'एकम्', cat: 'subanta' },
        { dev: 'शरणम्', cat: 'subanta' },
        { dev: 'व्रज', cat: 'tinganta' },
        { dev: 'अहम्', cat: 'subanta' },
        { dev: 'त्वा', cat: 'subanta' },
        { dev: 'सर्वपापेभ्यः', cat: 'subanta' },
        { dev: 'मोक्षयिष्यामि', cat: 'tinganta' },
        { dev: 'मा', cat: 'avyaya' },
        { dev: 'शुचः', cat: 'tinganta' },
      ],
      anvayaBlocks: [
        { role: { en: 'Prior action', dev: 'पूर्वकालिकक्रिया', hi: 'पूर्वक्रिया', kn: 'ಪೂರ್ವಕ್ರಿಯೆ' }, dev: 'सर्वधर्मान् परित्यज्य', cat: 'avyaya' },
        { role: { en: 'Object (Whom)', dev: 'कर्म (कम्)', hi: 'कर्म (किसे)', kn: 'ಕರ್ಮ (ಯಾರನ್ನು)' }, dev: 'माम् एकं शरणम्', cat: 'subanta' },
        { role: { en: 'Verb 1 (Command)', dev: 'क्रिया १ (आज्ञा)', hi: 'क्रिया १ (आज्ञा)', kn: 'ಕ್ರಿಯೆ ೧ (ಆಜ್ಞೆ)' }, dev: 'व्रज', cat: 'tinganta' },
        { role: { en: 'Subject (Who)', dev: 'कर्ता (कः)', hi: 'कर्ता (कौन)', kn: 'ಕರ್ತೃ (ಯಾರು)' }, dev: 'अहम्', cat: 'subanta' },
        { role: { en: 'Object + From what', dev: 'कर्म + अपादानम्', hi: 'कर्म + किससे', kn: 'ಕರ್ಮ + ಯಾವುದರಿಂದ' }, dev: 'त्वा सर्वपापेभ्यः', cat: 'subanta' },
        { role: { en: 'Verb 2 (Future)', dev: 'क्रिया २ (भविष्यत्)', hi: 'क्रिया २ (भविष्यत्)', kn: 'ಕ್ರಿಯೆ ೨ (ಭವಿಷ್ಯತ್)' }, dev: 'मोक्षयिष्यामि — मा शुचः', cat: 'tinganta' },
      ],
      meaning: {
        en: 'Relinquishing all lesser supports and fruit-attachment in duties, take refuge in Me alone. I shall liberate you from all sins — do not grieve!',
        dev: 'सर्वान् काम्यधर्मान् फलासक्तिं च परित्यज्य माम् एकमेव शरणं गच्छ । अहं त्वां सर्वेभ्यः पापेभ्यः मोचयिष्यामि — शोकं मा कुरु !',
        hi: 'सभी काम्य धर्मों (फलासक्ति और अन्य आश्रयों) को छोड़कर केवल मेरी ही शरण में आओ । मैं तुम्हें समस्त पापों से मुक्त कर दूँगा — शोक मत करो !',
        kn: 'ಎಲ್ಲಾ ಕಾಮ್ಯಧರ್ಮಗಳನ್ನೂ (ಫಲಾಸಕ್ತಿಯನ್ನೂ, ಇತರ ಆಶ್ರಯಗಳನ್ನೂ) ಬಿಟ್ಟು ನನ್ನೊಬ್ಬನನ್ನೇ ಶರಣು ಹೊಂದು; ನಾನು ನಿನ್ನನ್ನು ಎಲ್ಲಾ ಪಾಪಗಳಿಂದ ಬಿಡುಗಡೆಗೊಳಿಸುತ್ತೇನೆ — ಚಿಂತಿಸಬೇಡ!',
      },
    },
    {
      vk: '1.1',
      chLabel: {
        en: 'Ch 1 · BG 1.1 (Opening Question)',
        dev: 'अध्यायः १ · भ.गी. १.१ (आरम्भप्रश्नः)',
        hi: 'अध्याय १ · भ.गी. १.१ (आरंभिक प्रश्न)',
        kn: 'ಅಧ್ಯಾಯ ೧ · ಭ.ಗೀ. ೧.೧ (ಆರಂಭದ ಪ್ರಶ್ನೆ)',
      },
      shloka: 'धर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः ।\nमामकाः पाण्डवाश्चैव किमकुर्वत सञ्जय ॥',
      shlokaIast: 'dharmakṣetre kurukṣetre samavetā yuyutsavaḥ | māmakāḥ pāṇḍavāś caiva kim akurvata sañjaya ||',
      padaccheda: [
        { dev: 'धर्मक्षेत्रे', cat: 'subanta' },
        { dev: 'कुरुक्षेत्रे', cat: 'subanta' },
        { dev: 'समवेताः', cat: 'subanta' },
        { dev: 'युयुत्सवः', cat: 'subanta' },
        { dev: 'मामकाः', cat: 'subanta' },
        { dev: 'पाण्डवाः', cat: 'subanta' },
        { dev: 'च', cat: 'avyaya' },
        { dev: 'एव', cat: 'avyaya' },
        { dev: 'किम्', cat: 'subanta' },
        { dev: 'अकुर्वत', cat: 'tinganta' },
        { dev: 'सञ्जय', cat: 'subanta' },
      ],
      anvayaBlocks: [
        { role: { en: 'Calling', dev: 'सम्बोधनम्', hi: 'संबोधन', kn: 'ಸಂಬೋಧನೆ' }, dev: 'सञ्जय', cat: 'subanta' },
        { role: { en: 'Where (7th)', dev: 'अधिकरणम् (कुत्र)', hi: 'कहाँ (७वीं विभक्ति)', kn: 'ಎಲ್ಲಿ (೭ನೇ ವಿಭಕ್ತಿ)' }, dev: 'धर्मक्षेत्रे कुरुक्षेत्रे', cat: 'subanta' },
        { role: { en: 'Who (1st · Subject)', dev: 'कर्ता (के)', hi: 'कौन (कर्ता)', kn: 'ಯಾರು (ಕರ್ತೃ)' }, dev: 'समवेताः युयुत्सवः मामकाः पाण्डवाः च एव', cat: 'subanta' },
        { role: { en: 'What (2nd)', dev: 'कर्म (किम्)', hi: 'क्या (कर्म)', kn: 'ಏನು (ಕರ್ಮ)' }, dev: 'किम्', cat: 'subanta' },
        { role: { en: 'Verb (Past)', dev: 'क्रिया (भूतकालः)', hi: 'क्रिया (भूतकाल)', kn: 'ಕ್ರಿಯೆ (ಭೂತಕಾಲ)' }, dev: 'अकुर्वत', cat: 'tinganta' },
      ],
      meaning: {
        en: 'O Sañjaya, assembled in the sacred field of Kurukṣetra eager to fight, what did my sons and the Pāṇḍavas do?',
        dev: 'हे सञ्जय ! धर्मक्षेत्रे कुरुक्षेत्रे युद्धार्थं समवेताः मम पुत्राः पाण्डवाश्च किम् अकुर्वत ?',
        hi: 'हे संजय ! धर्मक्षेत्र कुरुक्षेत्र में युद्ध की इच्छा से एकत्र हुए मेरे पुत्रों और पांडवों ने क्या किया ?',
        kn: 'ಸಂಜಯನೇ, ಧರ್ಮಕ್ಷೇತ್ರವಾದ ಕುರುಕ್ಷೇತ್ರದಲ್ಲಿ ಯುದ್ಧ ಮಾಡುವ ಇಚ್ಛೆಯಿಂದ ಸೇರಿದ ನನ್ನ ಮಕ್ಕಳು ಮತ್ತು ಪಾಂಡವರು ಏನು ಮಾಡಿದರು?',
      },
    },
  ];

  function renderStep1() {
    const isKn = state.lang === 'kn';
    const pv = PIPELINE_VERSES[learnState.pipelineVerse] || PIPELINE_VERSES[0];
    const st = learnState.pipelineStage;
    const stages = [
      {
        n: 1,
        title: { en: 'Śloka (Sound)', dev: 'श्लोकः (संहिता)', hi: 'श्लोक (जुड़ा रूप)', kn: 'ಶ್ಲೋಕ (ಸೇರ್ಪಡೆ)' },
        desc: {
          en: 'Words merge by sound rules (sandhi) to fit poetic meter.',
          dev: 'छन्दोऽनुरोधेन पदानि सन्धिना मिलितानि भवन्ति ।',
          hi: 'छंद के लिए शब्द संधि से आपस में जुड़े रहते हैं ।',
          kn: 'ಛಂದಸ್ಸಿಗಾಗಿ ಪದಗಳು ಸಂಧಿಯಿಂದ ಒಂದಕ್ಕೊಂದು ಸೇರಿರುತ್ತವೆ.',
        },
      },
      {
        n: 2,
        title: { en: 'Padaccheda (Split)', dev: 'पदच्छेदः (विभागः)', hi: 'पदच्छेद (पृथक्करण)', kn: 'ಪದಚ್ಛೇದ (ಬೇರ್ಪಡಿಕೆ)' },
        desc: {
          en: 'Separate every word back to its clean grammatical form.',
          dev: 'प्रत्येकं पदं तस्य शुद्धव्याकरणरूपे विभजतु ।',
          hi: 'हर शब्द को उसके शुद्ध व्याकरण रूप में अलग करें ।',
          kn: 'ಪ್ರತಿ ಪದವನ್ನು ಅದರ ಮೂಲ ವ್ಯಾಕರಣ ರೂಪಕ್ಕೆ ಬೇರ್ಪಡಿಸಿ.',
        },
      },
      {
        n: 3,
        title: { en: 'Anvaya (Order)', dev: 'अन्वयः (गद्यक्रमः)', hi: 'अन्वय (वाक्यक्रम)', kn: 'ಅನ್ವಯ (ವಾಕ್ಯಕ್ರಮ)' },
        desc: {
          en: 'Rearrange into natural prose: Who → Where/Whom → Verb.',
          dev: 'सहजगद्यक्रमेण योजयतु — कर्ता → कर्म/स्थानम् → क्रिया ।',
          hi: 'सहज क्रम में रखें — कर्ता → कर्म/स्थान → क्रिया ।',
          kn: 'ಸಹಜ ವಾಕ್ಯಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸಿ: ಕರ್ತೃ → ಕರ್ಮ/ಸ್ಥಳ → ಕ್ರಿಯೆ.',
        },
      },
      {
        n: 4,
        title: { en: 'Meaning (Artha)', dev: 'अर्थः (तात्पर्यम्)', hi: 'अर्थ (भावार्थ)', kn: 'ಅರ್ಥ (ತಾತ್ಪರ್ಯ)' },
        desc: {
          en: 'Read the exact sentence meaning directly from the endings!',
          dev: 'विभक्ति-तिङ्प्रत्ययेभ्यः साक्षात् वाक्यार्थम् अवगच्छतु !',
          hi: 'विभक्ति और क्रिया प्रत्ययों से सीधा सटीक अर्थ समझें !',
          kn: 'ವಿಭಕ್ತಿ ಮತ್ತು ಕ್ರಿಯಾಪ್ರತ್ಯಯಗಳಿಂದ ನೇರವಾಗಿ ಅರ್ಥ ಗ್ರಹಿಸಿ!',
        },
      },
    ];

    let stageContent = '';
    if (st === 0) {
      stageContent = `
        <div class="lr-stage-box">
          <div class="lr-verse-big${isKn ? ' kn' : ''}">${escapeHtml(sktMain(pv.shloka))}</div>
          ${state.lang === 'en' ? `<div class="lr-iast">${escapeHtml(pv.shlokaIast)}</div>` : ''}
          <p class="lr-hint">${escapeHtml(T({
            en: 'Notice how words stick together (e.g. सर्वधर्मान्परित्यज्य, मामेकं, सर्वपापेभ्यो). Never panic at long Sanskrit lines — Step 2 breaks them apart cleanly!',
            dev: 'पश्यतु कथं पदानि परस्परं मिलितानि (यथा — सर्वधर्मान्परित्यज्य, मामेकम्) । दीर्घपङ्क्तिं दृष्ट्वा मा बिभीहि — द्वितीये सोपाने तानि सुखेन विभज्यन्ते !',
            hi: 'देखिए शब्द कैसे आपस में जुड़े हैं (जैसे — सर्वधर्मान्परित्यज्य, मामेकं) । लंबी पंक्ति देखकर घबराएँ नहीं — चरण २ इन्हें साफ़-साफ़ अलग कर देता है !',
            kn: 'ಪದಗಳು ಹೇಗೆ ಒಟ್ಟಾಗಿ ಸೇರಿವೆ ನೋಡಿ (ಉದಾ: ಸರ್ವಧರ್ಮಾನ್ಪರಿತ್ಯಜ್ಯ, ಮಾಮೇಕಂ). ಉದ್ದವಾದ ಸಾಲುಗಳನ್ನು ಕಂಡು ಭಯಪಡಬೇಡಿ — ಮುಂದಿನ ಹಂತದಲ್ಲಿ ಅವು ಸುಲಭವಾಗಿ ಬೇರೆಯಾಗುತ್ತವೆ!',
          }))}</p>
        </div>`;
    } else if (st === 1) {
      stageContent = `
        <div class="lr-stage-box">
          <div class="lr-chip-row">
            ${pv.padaccheda.map((w, i) => `<span class="lr-word-pill ${w.cat}"><small>${escapeHtml(fmtNum(i + 1))}</small> ${escapeHtml(sktMain(w.dev))}</span>`).join('')}
          </div>
          <p class="lr-hint">${escapeHtml(T({
            en: 'Every long block splits into small, readable words. Color already hints at each word\'s job: Blue = Noun/Pronoun, Red = Verb, Green = Unchanging word.',
            dev: 'प्रत्येकं दीर्घपदं लघुसुबोधपदेषु विभक्तम् । वर्णः एव पदस्य कार्यं सूचयति — नीलः = सुबन्तम्, रक्तः = तिङन्तम् (क्रिया), हरितः = अव्ययम् ।',
            hi: 'हर लंबा शब्द छोटे, पढ़ने योग्य शब्दों में टूट जाता है । रंग ही हर शब्द का काम बताता है — नीला = सुबंत (संज्ञा/सर्वनाम), लाल = तिङंत (क्रिया), हरा = अव्यय ।',
            kn: 'ಪ್ರತಿ ಉದ್ದವಾದ ಪದವೂ ಚಿಕ್ಕ ಪದಗಳಾಗಿ ಬೇರೆಯಾಗುತ್ತದೆ. ಬಣ್ಣವೇ ಪ್ರತಿ ಪದದ ಕೆಲಸವನ್ನು ಸೂಚಿಸುತ್ತದೆ: ನೀಲಿ = ಸುಬಂತ (ನಾಮಪದ), ಕೆಂಪು = ತಿಙಂತ (ಕ್ರಿಯಾಪದ), ಹಸಿರು = ಅವ್ಯಯ.',
          }))}</p>
        </div>`;
    } else if (st === 2) {
      stageContent = `
        <div class="lr-stage-box">
          <div class="lr-anvaya-flow">
            ${pv.anvayaBlocks.map((b, idx) => `
              ${idx > 0 ? '<span class="lr-arrow">→</span>' : ''}
              <div class="lr-flow-node ${b.cat}">
                <div class="lr-flow-role">${escapeHtml(T(b.role))}</div>
                <div class="lr-flow-word">${escapeHtml(sktMain(b.dev))}</div>
              </div>
            `).join('')}
          </div>
          <p class="lr-hint">${escapeHtml(T({
            en: 'Golden rule of Sanskrit: Word order is free because ENDINGS carry the grammar. Always find the Verb (Red) first, then ask Who? Whom? Where?',
            dev: 'संस्कृतस्य सुवर्णनियमः — पदक्रमः स्वतन्त्रः, यतो हि प्रत्ययाः एव व्याकरणं वहन्ति । प्रथमं क्रियापदं (रक्तम्) अन्विष्यतु, ततः कः? कम्? कुत्र? इति पृच्छतु ।',
            hi: 'संस्कृत का स्वर्ण नियम — शब्द-क्रम स्वतंत्र होता है, क्योंकि प्रत्यय ही व्याकरण बताते हैं । पहले क्रियापद (लाल) खोजें, फिर पूछें — कौन? किसे? कहाँ?',
            kn: 'ಸಂಸ್ಕೃತದ ಸುವರ್ಣ ನಿಯಮ: ಪದಗಳ ಸ್ಥಾನ ಬದಲಾದರೂ ಅರ್ಥ ಬದಲಾಗುವುದಿಲ್ಲ, ಏಕೆಂದರೆ ಪ್ರತ್ಯಯಗಳೇ ಪಾತ್ರವನ್ನು ಹೇಳುತ್ತವೆ. ಮೊದಲು ಕ್ರಿಯಾಪದ (ಕೆಂಪು) ಹುಡುಕಿ, ನಂತರ ಯಾರು? ಯಾರನ್ನು? ಎಲ್ಲಿ? ಎಂದು ಕೇಳಿ.',
          }))}</p>
        </div>`;
    } else {
      stageContent = `
        <div class="lr-stage-box lr-meaning-box">
          <div class="lr-meaning-text">${escapeHtml(T(pv.meaning))}</div>
          <div style="margin-top:10px">${refBtn(pv.vk)}</div>
        </div>`;
    }

    return `
      <section class="lr-card">
        <div class="lr-step-kicker">${escapeHtml(T({
          en: 'STEP 1 OF 7 · THE BIG PICTURE',
          dev: 'सोपानम् १ / ७ · मूलपद्धतिः',
          hi: 'चरण १ / ७ · मूल विधि',
          kn: 'ಹಂತ ೧ / ೭ · ಮೂಲ ವಿಧಾನ',
        }))}</div>
        <h2 class="lr-h2">${escapeHtml(T({
          en: 'How to Decode Any Bhagavad Gītā Śloka in 4 Visual Steps',
          dev: 'कस्यचिदपि गीताश्लोकस्य ४ दृश्यसोपानेषु अवगमनविधिः',
          hi: 'किसी भी गीता श्लोक को ४ आसान दृश्य चरणों में कैसे समझें',
          kn: 'ಯಾವುದೇ ಗೀತಾ ಶ್ಲೋಕವನ್ನು ೪ ಸುಲಭ ಹಂತಗಳಲ್ಲಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು ಹೇಗೆ?',
        }))}</h2>
        <p class="lr-lead">${escapeHtml(T({
          en: 'Before memorizing any table, see the complete workflow. Every verse in the Grammar Explorer follows these exact 4 visual stages. Click each stage below to watch a real verse transform:',
          dev: 'कोष्ठककण्ठस्थीकरणात् पूर्वं सम्पूर्णं क्रमं पश्यतु । व्याकरण-अन्वेषके प्रत्येकः श्लोकः एतानि एव ४ सोपानानि अनुसरति । अधः प्रत्येकं सोपानं स्पृष्ट्वा परिवर्तनं पश्यतु —',
          hi: 'कोई भी सारणी रटने से पहले पूरी प्रक्रिया देखें । व्याकरण अन्वेषक में हर श्लोक इन्हीं ४ चरणों का पालन करता है । नीचे हर चरण पर क्लिक करके श्लोक का रूपांतरण देखें —',
          kn: 'ಯಾವುದೇ ಕೋಷ್ಟಕವನ್ನು ಕಂಠಪಾಠ ಮಾಡುವ ಮೊದಲು ಪೂರ್ಣ ವಿಧಾನವನ್ನು ನೋಡಿ. ವ್ಯಾಕರಣ ಅನ್ವೇಷಕದ ಪ್ರತಿ ಶ್ಲೋಕವೂ ಇದೇ ೪ ಹಂತಗಳನ್ನು ಅನುಸರಿಸುತ್ತದೆ. ಕೆಳಗಿನ ಪ್ರತಿ ಹಂತವನ್ನು ಒತ್ತಿ ಶ್ಲೋಕ ಹೇಗೆ ಬಿಡಿಸಲ್ಪಡುತ್ತದೆ ಎಂದು ನೋಡಿ:',
        }))}</p>

        <div class="lr-verse-switch">
          ${PIPELINE_VERSES.map((v, i) => `
            <button type="button" class="lr-pill-btn${learnState.pipelineVerse === i ? ' active' : ''}" onclick="setLearnPipelineVerse(${i})">${escapeHtml(T(v.chLabel))}</button>
          `).join('')}
          ${refBtn(pv.vk)}
        </div>

        <div class="lr-pipeline-bar">
          ${stages.map((s, i) => `
            ${i > 0 ? '<div class="lr-pipe-arrow">→</div>' : ''}
            <button type="button" class="lr-pipe-step${st === i ? ' active' : ''}" onclick="setLearnPipelineStage(${i})">
              <span class="lr-pipe-num">${escapeHtml(fmtNum(s.n))}</span>
              <strong>${escapeHtml(T(s.title))}</strong>
              <small>${escapeHtml(T(s.desc))}</small>
            </button>
          `).join('')}
        </div>

        ${stageContent}
      </section>`;
  }

  /* ===================== STEP 2: 3 WORD FAMILIES ===================== */
  const STEP2_WORDS_247 = [
    { dev: 'कर्मणि', iast: 'karmaṇi', cat: 'subanta', en: 'in action (7th case · Locative)', devT: 'कर्मणि (सप्तमी विभक्तिः · अधिकरणम्)', hi: 'कर्म में (सप्तमी विभक्ति · अधिकरण)', kn: 'ಕರ್ಮದಲ್ಲಿ (ಸಪ್ತಮೀ ವಿಭಕ್ತಿ)' },
    { dev: 'एव', iast: 'eva', cat: 'avyaya', en: 'only / alone (emphatic particle)', devT: 'एव (अवधारणार्थकः निपातः)', hi: 'ही / केवल (अवधारणार्थक अव्यय)', kn: 'ಮಾತ್ರ (ಅವಧಾರಣಾರ್ಥಕ ಅವ್ಯಯ)' },
    { dev: 'अधिकारः', iast: 'adhikāraḥ', cat: 'subanta', en: 'right / eligibility (1st case · Subject)', devT: 'अधिकारः (प्रथमा विभक्तिः · कर्ता)', hi: 'अधिकार (प्रथमा विभक्ति · कर्ता)', kn: 'ಅಧಿಕಾರವು (ಪ್ರಥಮಾ ವಿಭಕ್ತಿ · ಕರ್ತೃ)' },
    { dev: 'ते', iast: 'te', cat: 'subanta', en: 'your (6th case pronoun)', devT: 'तव (षष्ठी-सर्वनाम · सम्बन्धः)', hi: 'तुम्हारा (षष्ठी सर्वनाम · संबंध)', kn: 'ನಿನಗೆ / ನಿನ್ನ (ಷಷ್ಠೀ ಸರ್ವನಾಮ)' },
    { dev: 'मा', iast: 'mā', cat: 'avyaya', en: 'never / not (prohibitive particle)', devT: 'मा (निषेधार्थकः निपातः)', hi: 'नहीं / मत (निषेधार्थक अव्यय)', kn: 'ಬೇಡ / ಇಲ್ಲ (ನಿಷೇಧಾರ್ಥಕ ಅವ್ಯಯ)' },
    { dev: 'फलेषु', iast: 'phaleṣu', cat: 'subanta', en: 'in the fruits (7th case · Plural)', devT: 'फलेषु (सप्तमी बहुवचनम्)', hi: 'फलों में (सप्तमी बहुवचन)', kn: 'ಫಲಗಳಲ್ಲಿ (ಸಪ್ತಮೀ ಬಹುವಚನ)' },
    { dev: 'कदाचन', iast: 'kadācana', cat: 'avyaya', en: 'at any time / ever (adverb)', devT: 'कदापि (क्रियाविशेषण-अव्ययम्)', hi: 'कभी भी (क्रियाविशेषण अव्यय)', kn: 'ಎಂದಿಗೂ (ಕ್ರಿಯಾವಿಶೇಷಣ ಅವ್ಯಯ)' },
    { dev: 'अस्तु', iast: 'astu', cat: 'tinganta', en: 'let there be! (Verb · Imperative · 3rd Sg)', devT: 'अस्तु (क्रियापदम् · लोट् · प्रथमपुरुषः एकवचनम्)', hi: 'हो (क्रियापद · लोट् आज्ञार्थ · एकवचन)', kn: 'ಇರಲಿ! (ಕ್ರಿಯಾಪದ · ಲೋಟ್ · ಪ್ರಥಮ ಪುರುಷ)' },
  ];

  function renderStep2() {
    const aw = STEP2_WORDS_247[learnState.activePadaIdx] || STEP2_WORDS_247[0];
    return `
      <section class="lr-card">
        <div class="lr-step-kicker">${escapeHtml(T({
          en: 'STEP 2 OF 7 · WORD FAMILIES (PADA-BHEDA)',
          dev: 'सोपानम् २ / ७ · पदभेदाः',
          hi: 'चरण २ / ७ · पद-भेद',
          kn: 'ಹಂತ ೨ / ೭ · ಪದಭೇದಗಳು',
        }))}</div>
        <h2 class="lr-h2">${escapeHtml(T({
          en: 'Every Word in Sanskrit Belongs to Just 3 Color Families',
          dev: 'संस्कृतस्य प्रत्येकं पदं केवलं त्रिषु वर्णवर्गेषु अन्तर्भवति',
          hi: 'संस्कृत का हर शब्द केवल ३ रंग-वर्गों में आता है',
          kn: 'ಸಂಸ್ಕೃತದ ಪ್ರತಿ ಪದವೂ ಕೇವಲ ೩ ಬಣ್ಣದ ವರ್ಗಗಳಿಗೆ ಸೇರುತ್ತದೆ',
        }))}</h2>
        <p class="lr-lead">${escapeHtml(T({
          en: 'Pāṇini divides the entire Sanskrit language into two inflected groups (Subanta & Tiṅanta) plus one unchanging group (Avyaya). Our Grammar Explorer uses these exact 3 colors everywhere:',
          dev: 'पाणिनिः समग्रं संस्कृतं द्वयोः प्रत्ययान्तवर्गयोः (सुबन्तम्, तिङन्तम्) एकस्मिन् अविकारिवर्गे (अव्ययम्) च विभजति । अस्माकं व्याकरण-अन्वेषके एते एव ३ वर्णाः सर्वत्र प्रयुक्ताः —',
          hi: 'पाणिनि संपूर्ण संस्कृत भाषा को दो प्रत्यययुक्त वर्गों (सुबंत और तिङंत) तथा एक अपरिवर्तनीय वर्ग (अव्यय) में बाँटते हैं । हमारे व्याकरण अन्वेषक में यही ३ रंग हर जगह उपयोग होते हैं —',
          kn: 'ಪಾಣಿನಿಯು ಇಡೀ ಸಂಸ್ಕೃತ ಭಾಷೆಯನ್ನು ಎರಡು ಪ್ರತ್ಯಯಯುಕ್ತ ವರ್ಗಗಳು (ಸುಬಂತ ಮತ್ತು ತಿಙಂತ) ಹಾಗೂ ಬದಲಾಗದ ಒಂದು ವರ್ಗ (ಅವ್ಯಯ) ಎಂದು ವಿಂಗಡಿಸಿದ್ದಾರೆ. ನಮ್ಮ ವ್ಯಾಕರಣ ಅನ್ವೇಷಕದಲ್ಲಿ ಇದೇ ೩ ಬಣ್ಣಗಳನ್ನು ಎಲ್ಲೆಡೆ ಬಳಸಲಾಗಿದೆ:',
        }))}</p>

        <div class="lr-grid-3">
          <div class="lr-family-card subanta">
            <div class="lr-fam-head">
              <span class="lr-fam-badge subanta">${escapeHtml(T({ en: '1 · SUBANTA (सुबन्तम्)', dev: '१ · सुबन्तम्', hi: '१ · सुबंत', kn: '೧ · ಸುಬಂತ' }))}</span>
              <span class="lr-fam-sub">${escapeHtml(T({ en: 'Nouns · Pronouns · Adjectives', dev: 'नामानि · सर्वनामानि · विशेषणानि', hi: 'संज्ञा · सर्वनाम · विशेषण', kn: 'ನಾಮಪದ · ಸರ್ವನಾಮ · ವಿಶೇಷಣ' }))}</span>
            </div>
            <p>${escapeHtml(T({
              en: 'Takes 21 case endings (सुप्). Its ending tells you WHO, WHOM, WITH WHAT, WHERE, plus Singular/Dual/Plural.',
              dev: '२१ सुप्-प्रत्ययान् गृह्णाति । अन्त्यप्रत्ययः एव कः, कम्, केन, कुत्र, वचनं च सूचयति ।',
              hi: '२१ सुप् प्रत्यय लेता है । अंतिम प्रत्यय ही बताता है — कौन, किसे, किससे, कहाँ और एक/द्वि/बहुवचन ।',
              kn: 'ಸುಪ್ ಪ್ರತ್ಯಯಗಳನ್ನು ಪಡೆಯುತ್ತದೆ. ಇದರ ಕೊನೆಯ ಪ್ರತ್ಯಯವೇ ಯಾರು, ಯಾರನ್ನು, ಎಲ್ಲಿ, ಏಕ/ದ್ವಿ/ಬಹುವಚನ ಎಂಬುದನ್ನು ತಿಳಿಸುತ್ತದೆ.',
            }))}</p>
            <div class="lr-ex-list">
              <div>${refBadge('1.1')} <strong>${escapeHtml(skt('धर्मक्षेत्रे', 'dharmakṣetre'))}</strong> — ${escapeHtml(T({ en: 'in the field of dharma', dev: 'धर्मस्य क्षेत्रे', hi: 'धर्मक्षेत्र में', kn: 'ಧರ್ಮಕ್ಷೇತ್ರದಲ್ಲಿ' }))}</div>
              <div>${refBadge('18.66')} <strong>${escapeHtml(skt('माम्', 'mām'))}</strong> — ${escapeHtml(T({ en: 'Me (object)', dev: 'माम् (कर्म)', hi: 'मुझको (कर्म)', kn: 'ನನ್ನನ್ನು (ಕರ್ಮ)' }))}</div>
              <div>${refBadge('15.15')} <strong>${escapeHtml(skt('सर्वस्य', 'sarvasya'))}</strong> — ${escapeHtml(T({ en: 'of all beings', dev: 'सर्वेषां प्राणिनाम्', hi: 'सबका', kn: 'ಎಲ್ಲರ' }))}</div>
            </div>
          </div>

          <div class="lr-family-card tinganta">
            <div class="lr-fam-head">
              <span class="lr-fam-badge tinganta">${escapeHtml(T({ en: '2 · TIṄANTA (तिङन्तम्)', dev: '२ · तिङन्तम्', hi: '२ · तिङंत', kn: '೨ · ತಿಙಂತ' }))}</span>
              <span class="lr-fam-sub">${escapeHtml(T({ en: 'Finite Action Verbs', dev: 'पूर्णक्रियापदानि', hi: 'पूर्ण क्रियापद', kn: 'ಪೂರ್ಣ ಕ್ರಿಯಾಪದಗಳು' }))}</span>
            </div>
            <p>${escapeHtml(T({
              en: 'The ENGINE of every sentence. Takes तिङ् endings that tell you WHO acts (I / You / He) and WHEN (Past / Present / Future / Command).',
              dev: 'वाक्यस्य मुख्यं केन्द्रम् । तिङ्-प्रत्ययाः कर्तृपुरुषं (अहम्/त्वम्/सः) कालं च (भूत-वर्तमान-भविष्यत्-आज्ञा) सूचयन्ति ।',
              hi: 'हर वाक्य का मुख्य केंद्र । तिङ् प्रत्यय बताते हैं कि कार्य कौन कर रहा है (मैं/तुम/वह) और कब (भूत/वर्तमान/भविष्यत्/आज्ञा) ।',
              kn: 'ಪ್ರತಿ ವಾಕ್ಯದ ಎಂಜಿನ್! ತಿಙ್ ಪ್ರತ್ಯಯಗಳನ್ನು ಪಡೆದು ಯಾರು ಮಾಡುತ್ತಿದ್ದಾರೆ (ನಾನು/ನೀನು/ಅವನು) ಮತ್ತು ಯಾವ ಕಾಲ (ಭೂತ/ವರ್ತಮಾನ/ಭವಿಷ್ಯತ್/ಆಜ್ಞೆ) ಎಂಬುದನ್ನು ತಿಳಿಸುತ್ತದೆ.',
            }))}</p>
            <div class="lr-ex-list">
              <div>${refBadge('4.8')} <strong>${escapeHtml(skt('सम्भवामि', 'sambhavāmi'))}</strong> — ${escapeHtml(T({ en: 'I incarnate (Present)', dev: 'अवतरिष्यामि / प्रकटो भवामि', hi: 'मैं प्रकट होता हूँ (वर्तमान)', kn: 'ನಾನು ಅವತರಿಸುತ್ತೇನೆ' }))}</div>
              <div>${refBadge('6.5')} <strong>${escapeHtml(skt('उद्धरेत्', 'uddharet'))}</strong> — ${escapeHtml(T({ en: 'one should lift (Potential)', dev: 'उद्धारं कुर्यात् (विधिलिङ्)', hi: 'ऊपर उठाना चाहिए (विधिलिङ्)', kn: 'ಮೇಲೆತ್ತಬೇಕು' }))}</div>
              <div>${refBadge('18.66')} <strong>${escapeHtml(skt('मोक्षयिष्यामि', 'mokṣayiṣyāmi'))}</strong> — ${escapeHtml(T({ en: 'I shall liberate (Future)', dev: 'मोचयिष्यामि (भविष्यत्)', hi: 'मैं मुक्त कर दूँगा (भविष्यत्)', kn: 'ಬಿಡುಗಡೆಗೊಳಿಸುತ್ತೇನೆ' }))}</div>
            </div>
          </div>

          <div class="lr-family-card avyaya">
            <div class="lr-fam-head">
              <span class="lr-fam-badge avyaya">${escapeHtml(T({ en: '3 · AVYAYA (अव्ययम्)', dev: '३ · अव्ययम्', hi: '३ · अव्यय', kn: '೩ · ಅವ್ಯಯ' }))}</span>
              <span class="lr-fam-sub">${escapeHtml(T({ en: 'Unchanging Words & Gerunds', dev: 'अविकारिपदानि · क्त्वा/ल्यबन्तानि', hi: 'अपरिवर्तनीय शब्द व पूर्वकालिक', kn: 'ಬದಲಾಗದ ಪದಗಳು · ಪೂರ್ವಕ್ರಿಯೆ' }))}</span>
            </div>
            <p>${escapeHtml(T({
              en: 'Never changes for gender, case, or number! Includes connectors (च, तु), negatives (न, मा), emphasis (एव), and "having done..." (-त्वा / -य).',
              dev: 'लिङ्ग-विभक्ति-वचनैः कदापि न परिवर्तते ! निपाताः (च, तु, न, मा, एव) तथा पूर्वकालिकक्रियाः (-त्वा, -य) अत्र अन्तर्भवन्ति ।',
              hi: 'लिंग, विभक्ति या वचन से कभी नहीं बदलते ! इसमें समुच्चय (च, तु), निषेध (न, मा), बल (एव) और «करके» (-त्वा/-य) आते हैं ।',
              kn: 'ಲಿಂಗ, ವಿಭಕ್ತಿ, ವಚನಗಳಿಂದ ಎಂದೂ ಬದಲಾಗುವುದಿಲ್ಲ! ಸಂಯೋಜಕಗಳು (ಚ, ತು), ನಿಷೇಧ (ನ, ಮಾ), ಅವಧಾರಣೆ (ಏವ) ಮತ್ತು ಪೂರ್ವಕ್ರಿಯೆ (-ತ್ವಾ / -ಯ) ಇಲ್ಲಿ ಸೇರುತ್ತವೆ.',
            }))}</p>
            <div class="lr-ex-list">
              <div>${refBadge('1.2')} <strong>${escapeHtml(skt('दृष्ट्वा', 'dṛṣṭvā'))}</strong> — ${escapeHtml(T({ en: 'having seen (-त्वा)', dev: 'विलोक्य (-त्वा)', hi: 'देखकर (-त्वा)', kn: 'ನೋಡಿ (-ತ್ವಾ)' }))}</div>
              <div>${refBadge('18.66')} <strong>${escapeHtml(skt('परित्यज्य', 'parityajya'))}</strong> — ${escapeHtml(T({ en: 'having relinquished (-य)', dev: 'सन्त्यज्य (-य)', hi: 'त्यागकर (-य)', kn: 'ತ್ಯಜಿಸಿ (-ಯ)' }))}</div>
              <div>${refBadge('2.47')} <strong>${escapeHtml(skt('एव', 'eva'))}</strong> — ${escapeHtml(T({ en: 'only / alone', dev: 'केवलम् (अवधारणम्)', hi: 'ही / केवल', kn: 'ಮಾತ್ರ / ಏ' }))}</div>
            </div>
          </div>
        </div>

        <div class="lr-lab-box">
          <div class="lr-lab-hd">
            <span>${escapeHtml(T({
              en: 'Interactive Color Spotter — Click any word from BG 2.47:',
              dev: 'वर्णपरिचय-अभ्यासः — भ.गी. २.४७ श्लोकस्य किमपि पदं स्पृशतु —',
              hi: 'रंग पहचान अभ्यास — भ.गी. २.४७ के किसी भी शब्द पर क्लिक करें —',
              kn: 'ಬಣ್ಣ ಗುರುತಿಸುವ ಅಭ್ಯಾಸ — ಭ.ಗೀ. ೨.೪೭ ರ ಯಾವುದೇ ಪದವನ್ನು ಒತ್ತಿ:',
            }))}</span>
            ${refBtn('2.47')}
          </div>
          <div class="lr-chip-row">
            ${STEP2_WORDS_247.map((w, i) => `
              <button type="button" class="lr-word-pill ${w.cat}${learnState.activePadaIdx === i ? ' selected' : ''}" onclick="setLearnActivePada(${i})">${escapeHtml(sktMain(w.dev))}</button>
            `).join('')}
          </div>
          <div class="lr-spot-detail ${aw.cat}">
            <strong>${escapeHtml(skt(aw.dev, aw.iast))}</strong>
            <span class="lr-fam-badge ${aw.cat}">${escapeHtml(catLabel(aw.cat))}</span>
            <span>${escapeHtml(T({ en: aw.en, dev: aw.devT, hi: aw.hi, kn: aw.kn }))}</span>
          </div>
        </div>
      </section>`;
  }

  /* ===================== STEP 3: 8 VIBHAKTI & KARAKA WHEEL ===================== */
  const VIBHAKTI_DATA = [
    {
      num: '1',
      name: { en: 'Prathamā (1st · Nom)', dev: 'प्रथमा (१)', hi: 'प्रथमा (पहली)', kn: 'ಪ್ರಥಮಾ (೧ನೇ)' },
      q: { en: 'WHO acts? (Subject)', dev: 'कः करोति? (कर्ता)', hi: 'कौन करता है? (कर्ता)', kn: 'ಯಾರು? (ಕರ್ತೃ)' },
      vk: '4.7', wordIdx: 8, dev: 'अहम्', iast: 'aham',
      gloss: { en: 'I (create Myself)', dev: 'अहम् (आत्मानं सृजामि)', hi: 'मैं (स्वयं को प्रकट करता हूँ)', kn: 'ನಾನು (ಸೃಜಿಸುತ್ತೇನೆ)' },
    },
    {
      num: '2',
      name: { en: 'Dvitīyā (2nd · Acc)', dev: 'द्वितीया (२)', hi: 'द्वितीया (दूसरी)', kn: 'ದ್ವಿತೀಯಾ (೨ನೇ)' },
      q: { en: 'WHOM / WHAT? (Object)', dev: 'कम् / किम्? (कर्म)', hi: 'किसे / क्या? (कर्म)', kn: 'ಯಾರನ್ನು / ಏನನ್ನು? (ಕರ್ಮ)' },
      vk: '18.66', wordIdx: 2, dev: 'माम्', iast: 'mām',
      gloss: { en: 'Me (take refuge in)', dev: 'माम् (शरणं व्रज)', hi: 'मेरी / मुझको (शरण में आओ)', kn: 'ನನ್ನನ್ನು (ಶರಣು ಹೊಂದು)' },
    },
    {
      num: '3',
      name: { en: 'Tṛtīyā (3rd · Inst)', dev: 'तृतीया (३)', hi: 'तृतीया (तीसरी)', kn: 'ತೃತೀಯಾ (೩ನೇ)' },
      q: { en: 'BY / WITH what? (Tool)', dev: 'केन साधनेन? (करणम्)', hi: 'किसके द्वारा? (करण)', kn: 'ಯಾವುದರಿಂದ? (ಕರಣ)' },
      vk: '6.5', wordIdx: 1, dev: 'आत्मना', iast: 'ātmanā',
      gloss: { en: 'by the self (lift)', dev: 'स्वेनैव मनसा (उद्धरेत्)', hi: 'अपने ही द्वारा (उद्धार करे)', kn: 'ತನ್ನಿಂದಲೇ (ಮೇಲೆತ್ತಬೇಕು)' },
    },
    {
      num: '4',
      name: { en: 'Caturthī (4th · Dat)', dev: 'चतुर्थी (४)', hi: 'चतुर्थी (चौथी)', kn: 'ಚತುರ್ಥೀ (೪ನೇ)' },
      q: { en: 'FOR WHOM / PURPOSE?', dev: 'कस्मै / किमर्थम्? (सम्प्रदानम्)', hi: 'किसके लिए? (संप्रदान)', kn: 'ಯಾರಿಗಾಗಿ / ಏತಕ್ಕಾಗಿ? (ಸಂಪ್ರದಾನ)' },
      vk: '4.8', wordIdx: 0, dev: 'परित्राणाय', iast: 'paritrāṇāya',
      gloss: { en: 'for the protection (of the good)', dev: 'रक्षणार्थम् (साधूनाम्)', hi: 'रक्षा के लिए (सज्जनों की)', kn: 'ರಕ್ಷಣೆಗಾಗಿ (ಸಾಧುಗಳ)' },
    },
    {
      num: '5',
      name: { en: 'Pañcamī (5th · Abl)', dev: 'पञ्चमी (५)', hi: 'पंचमी (पाँचवीं)', kn: 'ಪಂಚಮೀ (೫ನೇ)' },
      q: { en: 'FROM WHERE / WHAT?', dev: 'कस्मात्? (अपादानम्)', hi: 'किससे / कहाँ से? (अपादान)', kn: 'ಎಲ್ಲಿಂದ / ಯಾವುದರಿಂದ? (ಅಪಾದಾನ)' },
      vk: '18.66', wordIdx: 8, dev: 'सर्वपापेभ्यः', iast: 'sarvapāpebhyaḥ',
      gloss: { en: 'from all sins (liberate)', dev: 'सर्वेभ्यः पापेभ्यः (मोक्षयिष्यामि)', hi: 'सब पापों से (मुक्त करूँगा)', kn: 'ಎಲ್ಲಾ ಪಾಪಗಳಿಂದ (ಮುಕ್ತಗೊಳಿಸುವೆ)' },
    },
    {
      num: '6',
      name: { en: 'Ṣaṣṭhī (6th · Gen)', dev: 'षष्ठी (६)', hi: 'षष्ठी (छठी)', kn: 'ಷಷ್ಠೀ (೬ನೇ)' },
      q: { en: 'WHOSE / OF WHAT?', dev: 'कस्य? (सम्बन्धः)', hi: 'किसका / किसके? (संबंध)', kn: 'ಯಾರ / ಯಾವುದರ? (ಸಂಬಂಧ)' },
      vk: '15.15', wordIdx: 0, dev: 'सर्वस्य', iast: 'sarvasya',
      gloss: { en: 'of all beings (in the heart)', dev: 'सर्वस्य जीवस्य (हृदि)', hi: 'सब प्राणियों के (हृदय में)', kn: 'ಎಲ್ಲರ (ಹೃದಯದಲ್ಲಿ)' },
    },
    {
      num: '7',
      name: { en: 'Saptamī (7th · Loc)', dev: 'सप्तमी (७)', hi: 'सप्तमी (सातवीं)', kn: 'ಸಪ್ತಮೀ (೭ನೇ)' },
      q: { en: 'WHERE / WHEN / IN?', dev: 'कुत्र / कदा? (अधिकरणम्)', hi: 'कहाँ / किसमें? (अधिकरण)', kn: 'ಎಲ್ಲಿ / ಯಾವಾಗ? (ಅಧಿಕರಣ)' },
      vk: '1.1', wordIdx: 0, dev: 'धर्मक्षेत्रे', iast: 'dharmakṣetre',
      gloss: { en: 'in the field of dharma', dev: 'धर्मस्य क्षेत्रे', hi: 'धर्मक्षेत्र में', kn: 'ಧರ್ಮಕ್ಷೇತ್ರದಲ್ಲಿ' },
    },
    {
      num: '8',
      name: { en: 'Sambodhana (Voc)', dev: 'सम्बोधनम्', hi: 'संबोधन', kn: 'ಸಂಬೋಧನೆ' },
      q: { en: 'CALLING! (O ...!)', dev: 'आह्वानम् (हे ...!)', hi: 'पुकारना (हे ...!)', kn: 'ಕರೆಯುವುದು! (ಓ ...!)' },
      vk: '2.3', wordIdx: 4, dev: 'पार्थ', iast: 'pārtha',
      gloss: { en: 'O Pārtha!', dev: 'हे पार्थ !', hi: 'हे पार्थ !', kn: 'ಓ ಪಾರ್ಥಾ!' },
    },
  ];

  function renderKarakaSvg() {
    const centerTitle = T({ en: 'VERB (क्रिया)', dev: 'क्रियापदम्', hi: 'क्रियापद', kn: 'ಕ್ರಿಯಾಪದ' });
    const centerSub = T({ en: 'Sentence Hub', dev: 'वाक्यकेन्द्रम्', hi: 'वाक्य का केंद्र', kn: 'ವಾಕ್ಯದ ಕೇಂದ್ರ' });
    const spokes = [
      { x: 115, y: 46,  n: T({ en: '1 · Subject', dev: '१ · कर्ता', hi: '१ · कर्ता', kn: '೧ · ಕರ್ತೃ' }),       q: T({ en: 'Who?', dev: 'कः?', hi: 'कौन?', kn: 'ಯಾರು?' }),           ex: sktMain('अहम्'),        color: '#2b4a7a' },
      { x: 565, y: 46,  n: T({ en: '2 · Object', dev: '२ · कर्म', hi: '२ · कर्म', kn: '೨ · ಕರ್ಮ' }),         q: T({ en: 'Whom?', dev: 'कम्?', hi: 'किसे?', kn: 'ಯಾರನ್ನು?' }),       ex: sktMain('माम्'),        color: '#2b4a7a' },
      { x: 90,  y: 128, n: T({ en: '3 · Tool', dev: '३ · करणम्', hi: '३ · करण', kn: '೩ · ಕರಣ' }),           q: T({ en: 'With?', dev: 'केन?', hi: 'किससे?', kn: 'ಯಾವುದರಿಂದ?' }),   ex: sktMain('आत्मना'),      color: '#2e6b4a' },
      { x: 590, y: 128, n: T({ en: '4 · For', dev: '४ · सम्प्रदानम्', hi: '४ · संप्रदान', kn: '೪ · ಸಂಪ್ರದಾನ' }), q: T({ en: 'For what?', dev: 'किमर्थम्?', hi: 'किसलिए?', kn: 'ಏತಕ್ಕಾಗಿ?' }), ex: sktMain('परित्राणाय'), color: '#7c5218' },
      { x: 90,  y: 210, n: T({ en: '5 · From', dev: '५ · अपादानम्', hi: '५ · अपादान', kn: '೫ · ಅಪಾದಾನ' }),    q: T({ en: 'From?', dev: 'कस्मात्?', hi: 'किससे?', kn: 'ಎಲ್ಲಿಂದ?' }),  ex: sktMain('सर्वपापेभ्यः'), color: '#9e3a1a' },
      { x: 590, y: 210, n: T({ en: '6 · Of', dev: '६ · सम्बन्धः', hi: '६ · संबंध', kn: '೬ · ಸಂಬಂಧ' }),       q: T({ en: 'Whose?', dev: 'कस्य?', hi: 'किसका?', kn: 'ಯಾರ?' }),       ex: sktMain('सर्वस्य'),      color: '#66337a' },
      { x: 145, y: 284, n: T({ en: '7 · Where', dev: '७ · अधिकरणम्', hi: '७ · अधिकरण', kn: '೭ · ಅಧಿಕರಣ' }),   q: T({ en: 'Where?', dev: 'कुत्र?', hi: 'कहाँ?', kn: 'ಎಲ್ಲಿ?' }),      ex: sktMain('धर्मक्षेत्रे'), color: '#2b4a7a' },
      { x: 535, y: 284, n: T({ en: 'Voc · Call', dev: 'सम्बोधनम्', hi: 'संबोधन', kn: 'ಸಂಬೋಧನೆ' }),           q: T({ en: 'O ...!', dev: 'हे ...!', hi: 'हे ...!', kn: 'ಓ ...!' }),   ex: sktMain('पार्थ'),       color: '#7c5218' },
    ];
    const cx = 340, cy = 165;
    const lines = spokes.map(sp => {
      const dx = sp.x - cx, dy = sp.y - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const x1 = cx + (dx / dist) * 66;
      const y1 = cy + (dy / dist) * 34;
      const x2 = sp.x - (dx / dist) * 76;
      const y2 = sp.y - (dy / dist) * 24;
      return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${sp.color}" stroke-width="1.8" stroke-dasharray="4 3" opacity="0.65"/>`;
    }).join('');

    const nodes = spokes.map(sp => `
      <g>
        <rect x="${sp.x - 82}" y="${sp.y - 24}" width="164" height="48" rx="10" fill="#fffdf8" stroke="${sp.color}" stroke-width="1.6"/>
        <text x="${sp.x}" y="${sp.y - 6}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${sp.color}">${escapeHtml(sp.n)} · ${escapeHtml(sp.q)}</text>
        <text x="${sp.x}" y="${sp.y + 13}" text-anchor="middle" font-size="13" font-weight="600" fill="#2c241b">${escapeHtml(sp.ex)}</text>
      </g>
    `).join('');

    const mobileNodes = spokes.map(sp => `
      <div class="lr-mwheel-node" style="border-color:${sp.color}">
        <div class="lr-mw-role" style="color:${sp.color}">${escapeHtml(sp.n)} · ${escapeHtml(sp.q)}</div>
        <div class="lr-mw-word">${escapeHtml(sp.ex)}</div>
      </div>
    `).join('');

    return `
      <div class="lr-svg-wrap lr-desktop-svg">
        <svg viewBox="0 0 680 330" class="lr-svg" role="img" aria-label="${escapeHtml(T({
          en: 'Vibhakti and Karaka hub-and-spoke diagram around the Verb',
          dev: 'क्रियापदं परितः अष्टविभक्ति-चक्रचित्रम्',
          hi: 'क्रियापद के चारों ओर आठ विभक्ति भूमिकाओं का चित्र',
          kn: 'ಕ್ರಿಯಾಪದದ ಸುತ್ತಲಿನ ಎಂಟು ವಿಭಕ್ತಿ ಪಾತ್ರಗಳ ಚಿತ್ರ',
        }))}">
          ${lines}
          <ellipse cx="${cx}" cy="${cy}" rx="72" ry="38" fill="#faeee9" stroke="#9e3a1a" stroke-width="2.4"/>
          <text x="${cx}" y="${cy - 3}" text-anchor="middle" font-size="14" font-weight="700" fill="#9e3a1a">${escapeHtml(centerTitle)}</text>
          <text x="${cx}" y="${cy + 15}" text-anchor="middle" font-size="11" fill="#6b5a48">${escapeHtml(centerSub)}</text>
          ${nodes}
        </svg>
      </div>
      <div class="lr-svg-wrap lr-mobile-diagram">
        <div class="lr-mwheel-hub">
          <strong>${escapeHtml(centerTitle)}</strong>
          <small>${escapeHtml(centerSub)}</small>
        </div>
        <div class="lr-mwheel-stem"></div>
        <div class="lr-mwheel-grid">${mobileNodes}</div>
      </div>`;
  }

  function renderStep3() {
    return `
      <section class="lr-card">
        <div class="lr-step-kicker">${escapeHtml(T({
          en: 'STEP 3 OF 7 · NOUN ENDINGS (VIBHAKTI & KĀRAKA)',
          dev: 'सोपानम् ३ / ७ · विभक्तिः कारकं च',
          hi: 'चरण ३ / ७ · विभक्ति और कारक',
          kn: 'ಹಂತ ೩ / ೭ · ವಿಭಕ್ತಿ ಮತ್ತು ಕಾರಕ',
        }))}</div>
        <h2 class="lr-h2">${escapeHtml(T({
          en: 'The 8 Visual Roles Around the Verb',
          dev: 'क्रियापदं परितः अष्टौ विभक्ति-पात्राणि',
          hi: 'क्रियापद के चारों ओर ८ विभक्ति भूमिकाएँ',
          kn: 'ಕ್ರಿಯಾಪದದ ಸುತ್ತಲಿನ ೮ ವಿಭಕ್ತಿ ಪಾತ್ರಗಳು',
        }))}</h2>
        <p class="lr-lead">${escapeHtml(T({
          en: 'English uses helper words ("in", "by", "for", "from", "of"). Sanskrit glues that job directly onto the END of the noun. Imagine every sentence as a wheel with the Verb at the hub:',
          dev: 'संस्कृते विभक्तिप्रत्ययः नामपदस्य अन्ते एव युज्यते, स च वाक्ये तस्य कार्यं बोधयति । प्रत्येकं वाक्यं क्रियापदकेन्द्रकम् एकं चक्रमिव चिन्तयतु —',
          hi: 'हिंदी के «ने, को, से, के लिए, में» की तरह संस्कृत में विभक्ति प्रत्यय सीधे शब्द के अंत में जुड़ जाते हैं । हर वाक्य को एक चक्र समझें जिसके केंद्र में क्रियापद है —',
          kn: 'ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಬೇರೆ ಪದಗಳನ್ನು ಬಳಸುವಂತೆ, ಕನ್ನಡ ಮತ್ತು ಸಂಸ್ಕೃತದಲ್ಲಿ ಪದದ ಕೊನೆಗೆ ವಿಭಕ್ತಿ ಪ್ರತ್ಯಯ ಸೇರಿ ಪಾತ್ರವನ್ನು ತಿಳಿಸುತ್ತದೆ. ಪ್ರತಿ ವಾಕ್ಯವನ್ನೂ ಕ್ರಿಯಾಪದ ಕೇಂದ್ರವಿರುವ ಚಕ್ರದಂತೆ ಕಲ್ಪಿಸಿಕೊಳ್ಳಿ:',
        }))}</p>

        ${renderKarakaSvg()}

        <div class="lr-grid-4">
          ${VIBHAKTI_DATA.map(v => `
            <div class="lr-vib-card">
              <div class="lr-vib-top">
                <span class="lr-vib-num">${escapeHtml(fmtNum(v.num))}</span>
                <strong>${escapeHtml(T(v.name))}</strong>
              </div>
              <div class="lr-vib-q">${escapeHtml(T(v.q))}</div>
              <div class="lr-vib-word">${escapeHtml(skt(v.dev, v.iast))}</div>
              <div class="lr-vib-gloss">${escapeHtml(T(v.gloss))}</div>
              <div class="lr-vib-foot">${refBtn(v.vk, v.wordIdx)}</div>
            </div>
          `).join('')}
        </div>
      </section>`;
  }

  /* ===================== STEP 4: VERB ANATOMY ===================== */
  function renderStep4() {
    const verbs = [
      {
        vk: '4.8', wordIdx: 6,
        form: 'सम्भवामि', iast: 'sambhavāmi',
        pieces: [
          { lbl: { en: 'Upasarga (Prefix)', dev: 'उपसर्गः', hi: 'उपसर्ग', kn: 'ಉಪಸರ್ಗ' }, dev: 'सम्', note: { en: 'fully / together', dev: 'सम्यक्', hi: 'पूर्ण रूप से', kn: 'ಸಮ್ಯಕ್ / ಪೂರ್ಣ' } },
          { lbl: { en: '√Dhātu (Root)', dev: 'धातुः', hi: 'धातु', kn: 'ಧಾತು' }, dev: '√भू', note: { en: 'to be / arise', dev: 'सत्तायाम्', hi: 'होना / प्रकट होना', kn: 'ಆಗು / ಹುಟ್ಟು' } },
          { lbl: { en: 'Tense Sign', dev: 'विकरणम्', hi: 'काल-चिह्न', kn: 'ವಿಕರಣ' }, dev: 'अ (लट्)', note: { en: 'Present tense', dev: 'वर्तमानकालः', hi: 'वर्तमान काल', kn: 'ವರ್ತಮಾನ ಕಾಲ' } },
          { lbl: { en: 'Ending', dev: 'तिङ्-प्रत्ययः', hi: 'तिङ् प्रत्यय', kn: 'ತಿಙ್ ಪ್ರತ್ಯಯ' }, dev: 'मि', note: { en: 'I (1st Sg)', dev: 'अहम् (उत्तम-एकवचनम्)', hi: 'मैं (उत्तम एकवचन)', kn: 'ನಾನು (ಉತ್ತಮ ಏ.ವ.)' } },
        ],
        meaning: {
          en: '"I fully manifest / incarnate" (Ch 4)',
          dev: '«अहं सम्यक् प्रकटो भवामि» (अध्यायः ४)',
          hi: '«मैं भलीभाँति अवतरित होता हूँ» (अध्याय ४)',
          kn: '«ನಾನು ಅವತರಿಸುತ್ತೇನೆ» (ಅಧ್ಯಾಯ ೪)',
        },
      },
      {
        vk: '3.19', wordIdx: 5,
        form: 'समाचर', iast: 'samācara',
        pieces: [
          { lbl: { en: 'Upasarga (Prefixes)', dev: 'उपसर्गौ', hi: 'उपसर्ग', kn: 'ಉಪಸರ್ಗಗಳು' }, dev: 'सम् + आ', note: { en: 'thoroughly', dev: 'सम्यक्', hi: 'भलीभाँति', kn: 'ಚೆನ್ನಾಗಿ' } },
          { lbl: { en: '√Dhātu (Root)', dev: 'धातुः', hi: 'धातु', kn: 'ಧಾತು' }, dev: '√चर्', note: { en: 'to practice / act', dev: 'आचरणे', hi: 'आचरण करना', kn: 'ಆಚರಿಸು' } },
          { lbl: { en: 'Mood Sign', dev: 'लकारः', hi: 'लकार', kn: 'ಲಕಾರ' }, dev: 'अ (लोट्)', note: { en: 'Imperative command', dev: 'आज्ञार्थः (लोट्)', hi: 'आज्ञार्थ (लोट्)', kn: 'ಆಜ್ಞಾರ್ಥ (ಲೋಟ್)' } },
          { lbl: { en: 'Ending', dev: 'तिङ्-प्रत्ययः', hi: 'तिङ् प्रत्यय', kn: 'ತಿಙ್ ಪ್ರತ್ಯಯ' }, dev: 'हि → ∅', note: { en: 'You! (2nd Sg)', dev: 'त्वम् (मध्यम-एकवचनम्)', hi: 'तुम! (मध्यम एकवचन)', kn: 'ನೀನು! (ಮಧ್ಯಮ ಏ.ವ.)' } },
        ],
        meaning: {
          en: '"Perform (duty) thoroughly!" (Ch 3)',
          dev: '«सम्यक् कर्म आचर !» (अध्यायः ३)',
          hi: '«भलीभाँति कर्तव्य का आचरण करो !» (अध्याय ३)',
          kn: '«ಚೆನ್ನಾಗಿ ಆಚರಿಸು!» (ಅಧ್ಯಾಯ ೩)',
        },
      },
      {
        vk: '18.66', wordIdx: 9,
        form: 'मोक्षयिष्यामि', iast: 'mokṣayiṣyāmi',
        pieces: [
          { lbl: { en: '√Dhātu (Root)', dev: 'धातुः', hi: 'धातु', kn: 'ಧಾತು' }, dev: '√मुच् / मोक्ष्', note: { en: 'release / free', dev: 'मोचने', hi: 'मुक्त करना', kn: 'ಬಿಡುಗಡೆ ಮಾಡು' } },
          { lbl: { en: 'Causative', dev: 'णिच् (प्रेरणार्थः)', hi: 'णिच् (प्रेरणार्थक)', kn: 'ಣಿಚ್ (ಪ್ರೇರಣಾರ್ಥ)' }, dev: 'अय (णिच्)', note: { en: 'cause to be free', dev: 'मोचयितुम्', hi: 'मुक्त करवाना', kn: 'ಮುಕ್ತಗೊಳಿಸು' } },
          { lbl: { en: 'Future Sign', dev: 'भविष्यत्-चिह्नम्', hi: 'भविष्यत् चिह्न', kn: 'ಭವಿಷ್ಯತ್ ಚಿಹ್ನೆ' }, dev: 'स्य (लृट्)', note: { en: 'will / shall', dev: 'भविष्यत्कालः (लृट्)', hi: 'भविष्यत्काल (लृट्)', kn: 'ಭವಿಷ್ಯತ್ಕಾಲ (ಲೃಟ್)' } },
          { lbl: { en: 'Ending', dev: 'तिङ्-प्रत्ययः', hi: 'तिङ् प्रत्यय', kn: 'ತಿಙ್ ಪ್ರತ್ಯಯ' }, dev: 'मि', note: { en: 'I (1st Sg)', dev: 'अहम् (उत्तम-एकवचनम्)', hi: 'मैं (उत्तम एकवचन)', kn: 'ನಾನು (ಉತ್ತಮ ಏ.ವ.)' } },
        ],
        meaning: {
          en: '"I shall liberate (you)" (Ch 18)',
          dev: '«अहं त्वां मोचयिष्यामि» (अध्यायः १८)',
          hi: '«मैं तुम्हें मुक्त कर दूँगा» (अध्याय १८)',
          kn: '«ನಾನು ಬಿಡುಗಡೆಗೊಳಿಸುತ್ತೇನೆ» (ಅಧ್ಯಾಯ ೧೮)',
        },
      },
    ];

    const lakaras = [
      {
        title: { en: 'Past (लङ् · Laṅ)', dev: 'भूतकालः (लङ्)', hi: 'भूतकाल (लङ्)', kn: 'ಭೂತಕಾಲ (ಲಙ್)' },
        cue: { en: 'Look for prefix अ- at the start!', dev: 'आरम्भे अ- (अट्) आगमं पश्यतु !', hi: 'शुरू में अ- (अट्) को पहचानें !', kn: 'ಆರಂಭದಲ್ಲಿ ಅ- (ಅಟ್) ಗಮನಿಸಿ!' },
        exDev: 'अकुर्वत', exIast: 'akurvata',
        tr: { en: 'they did', dev: 'ते अकुर्वत', hi: 'उन्होंने किया', kn: 'ಮಾಡಿದರು' },
        vk: '1.1', wordIdx: 9,
      },
      {
        title: { en: 'Present (लट् · Laṭ)', dev: 'वर्तमानः (लट्)', hi: 'वर्तमान (लट्)', kn: 'ವರ್ತಮಾನ (ಲಟ್)' },
        cue: { en: 'Endings -ति / -सि / -मि', dev: 'अन्ते -ति / -सि / -मि प्रत्ययाः', hi: 'अंत में -ति / -सि / -मि प्रत्यय', kn: '-ತಿ / -ಸಿ / -ಮಿ ಪ್ರತ್ಯಯಗಳು' },
        exDev: 'वहामि', exIast: 'vahāmi',
        tr: { en: 'I carry / provide', dev: 'अहं वहामि', hi: 'मैं वहन करता हूँ', kn: 'ನಾನು ವಹಿಸುತ್ತೇನೆ' },
        vk: '9.22', wordIdx: 9,
      },
      {
        title: { en: 'Future (लृट् · Lṛṭ)', dev: 'भविष्यत् (लृट्)', hi: 'भविष्यत् (लृट्)', kn: 'ಭವಿಷ್ಯತ್ (ಲೃಟ್)' },
        cue: { en: 'Look for -स्य- / -ष्य- inside!', dev: 'मध्ये -स्य- / -ष्य- इति पश्यतु !', hi: 'बीच में -स्य- / -ष्य- देखें !', kn: 'ಒಳಗೆ -ಸ್ಯ- / -ಷ್ಯ- ಗಮನಿಸಿ!' },
        exDev: 'मोक्षयिष्यामि', exIast: 'mokṣayiṣyāmi',
        tr: { en: 'I shall liberate', dev: 'अहं मोचयिष्यामि', hi: 'मैं मुक्त कर दूँगा', kn: 'ಬಿಡುಗಡೆಗೊಳಿಸುವೆನು' },
        vk: '18.66', wordIdx: 9,
      },
      {
        title: { en: 'Command (लोट् · Loṭ)', dev: 'आज्ञार्थः (लोट्)', hi: 'आज्ञार्थ (लोट्)', kn: 'ಆಜ್ಞಾರ್ಥ (ಲೋಟ್)' },
        cue: { en: 'Direct command / blessing (-तु / -स्व / stem)', dev: 'आज्ञा प्रार्थना वा (-तु / -स्व)', hi: 'आज्ञा या प्रार्थना (-तु / -स्व)', kn: 'ಆಜ್ಞೆ ಅಥವಾ ಹಾರೈಕೆ (-ತು / -ಸ್ವ)' },
        exDev: 'व्रज', exIast: 'vraja',
        tr: { en: 'go! take refuge!', dev: 'गच्छ / शरणं व्रज !', hi: 'जाओ / शरण में आओ !', kn: 'ಹೊಂದು / ಬಾ!' },
        vk: '18.66', wordIdx: 5,
      },
      {
        title: { en: 'Should (विधिलिङ्)', dev: 'विध्यर्थः (विधिलिङ्)', hi: 'चाहिए अर्थ (विधिलिङ्)', kn: 'ವಿಧ್ಯರ್ಥ (ವಿಧಿಲಿಙ್)' },
        cue: { en: 'Look for -एत् / -ईत ("should / ought")', dev: '-एत् / -ईत («कुर्यात्» इति अर्थे)', hi: '-एत् / -ईत («करना चाहिए» अर्थ में)', kn: '-ಏತ್ / -ಈತ («ಮಾಡಬೇಕು»)' },
        exDev: 'उद्धरेत्', exIast: 'uddharet',
        tr: { en: 'one should lift up', dev: 'उद्धारं कुर्यात्', hi: 'उद्धार करना चाहिए', kn: 'ಮೇಲೆತ್ತಬೇಕು' },
        vk: '6.5', wordIdx: 0,
      },
    ];

    return `
      <section class="lr-card">
        <div class="lr-step-kicker">${escapeHtml(T({
          en: 'STEP 4 OF 7 · VERB ANATOMY (TIṄANTA)',
          dev: 'सोपानम् ४ / ७ · क्रियापदस्य अङ्गरचना',
          hi: 'चरण ४ / ७ · क्रियापद की संरचना',
          kn: 'ಹಂತ ೪ / ೭ · ಕ್ರಿಯಾಪದದ ಒಳರಚನೆ',
        }))}</div>
        <h2 class="lr-h2">${escapeHtml(T({
          en: 'Decode Any Sanskrit Verb Like 4 LEGO Blocks',
          dev: 'कस्यापि क्रियापदस्य ४ खण्डेषु विभाजनम्',
          hi: 'किसी भी संस्कृत क्रियापद को ४ खंडों में जोड़कर समझें',
          kn: 'ಯಾವುದೇ ಕ್ರಿಯಾಪದವನ್ನು ೪ ಭಾಗಗಳಾಗಿ ಬಿಡಿಸಿ ಓದಿ',
        }))}</h2>
        <p class="lr-lead">${escapeHtml(T({
          en: 'A Sanskrit verb looks long only because it packs prefix + root + tense + subject into one word. Snap it into its 4 visual blocks and the meaning pops right out:',
          dev: 'संस्कृतक्रियापदं दीर्घं भासते यतो हि तस्मिन् उपसर्गः + धातुः + कालचिह्नं + पुरुषप्रत्ययः एकस्मिन्नेव पदे भवन्ति । चतुर्षु खण्डेषु विभज्य पश्यतु —',
          hi: 'संस्कृत का क्रियापद लंबा इसलिए दिखता है क्योंकि उसमें उपसर्ग + धातु + काल-चिह्न + पुरुष-प्रत्यय एक ही शब्द में जुड़े होते हैं । इसे ४ भागों में तोड़कर देखें —',
          kn: 'ಸಂಸ್ಕೃತ ಕ್ರಿಯಾಪದವು ಉಪಸರ್ಗ + ಧಾತು + ಕಾಲಚಿಹ್ನೆ + ಪುರುಷಪ್ರತ್ಯಯ ಎಲ್ಲವನ್ನೂ ಒಂದೇ ಪದದಲ್ಲಿ ಒಳಗೊಂಡಿರುತ್ತದೆ. ಅದನ್ನು ೪ ತುಂಡುಗಳಾಗಿ ನೋಡಿದರೆ ಅರ್ಥ ತಕ್ಷಣ ಹೊಳೆಯುತ್ತದೆ:',
        }))}</p>

        <div class="lr-verb-stack">
          ${verbs.map(vb => `
            <div class="lr-verb-row">
              <div class="lr-verb-pieces">
                ${vb.pieces.map((p, idx) => `
                  ${idx > 0 ? '<span class="lr-plus">+</span>' : ''}
                  <div class="lr-lego b${idx}">
                    <span class="lr-lego-lbl">${escapeHtml(T(p.lbl))}</span>
                    <strong>${escapeHtml(sktMain(p.dev))}</strong>
                    <small>${escapeHtml(T(p.note))}</small>
                  </div>
                `).join('')}
                <span class="lr-plus">=</span>
                <div class="lr-lego result">
                  <span class="lr-lego-lbl">${escapeHtml(T({ en: 'Result', dev: 'निष्पन्नं पदम्', hi: 'पूर्ण पद', kn: 'ಪೂರ್ಣ ಪದ' }))}</span>
                  <strong>${escapeHtml(skt(vb.form, vb.iast))}</strong>
                  <small>${escapeHtml(T(vb.meaning))}</small>
                </div>
              </div>
              <div class="lr-verb-act">${refBtn(vb.vk, vb.wordIdx)}</div>
            </div>
          `).join('')}
        </div>

        <div class="lr-callout">
          <strong>${escapeHtml(T({
            en: 'Visual Tip — The 3 Puruṣas (Persons) Order:',
            dev: 'विशेषध्यातव्यम् — त्रयाणां पुरुषाणां क्रमः —',
            hi: 'विशेष ध्यान दें — तीनों पुरुषों का क्रम —',
            kn: 'ಮುಖ್ಯ ಗಮನಿಸಿ — ಮೂರು ಪುರುಷಗಳ ಕ್ರಮ:',
          }))}</strong>
          <div class="lr-grid-3" style="margin-top:8px">
            <div class="lr-mini-box">
              <strong>${escapeHtml(T({ en: 'उत्तमपुरुषः (Uttama = I / We)', dev: 'उत्तमपुरुषः (अहम् / वयम्)', hi: 'उत्तम पुरुष (मैं / हम)', kn: 'ಉತ್ತಮ ಪುರುಷ (ನಾನು / ನಾವು)' }))}</strong>
              <div>${escapeHtml(T({ en: 'Endings: -मि / -वः / -मः · e.g.', dev: 'प्रत्ययाः — -मि / -वः / -मः · उदा.', hi: 'प्रत्यय — -मि / -वः / -मः · उदा.', kn: 'ಪ್ರತ್ಯಯ: -ಮಿ / -ವಃ / -ಮಃ · ಉದಾ:' }))} <b>${escapeHtml(sktMain('वहामि'))}</b> ${refBadge('9.22')}</div>
            </div>
            <div class="lr-mini-box">
              <strong>${escapeHtml(T({ en: 'मध्यमपुरुषः (Madhyama = You)', dev: 'मध्यमपुरुषः (त्वम् / यूयम्)', hi: 'मध्यम पुरुष (तुम / आप)', kn: 'ಮಧ್ಯಮ ಪುರುಷ (ನೀನು / ನೀವು)' }))}</strong>
              <div>${escapeHtml(T({ en: 'Endings: -सि / -थः / -थ · e.g.', dev: 'प्रत्ययाः — -सि / -थः / -थ · उदा.', hi: 'प्रत्यय — -सि / -थः / -थ · उदा.', kn: 'ಪ್ರತ್ಯಯ: -ಸಿ / -ಥಃ / -ಥ · ಉದಾ:' }))} <b>${escapeHtml(sktMain('व्रज'))}</b> ${refBadge('18.66')}</div>
            </div>
            <div class="lr-mini-box">
              <strong>${escapeHtml(T({ en: 'प्रथमपुरुषः (Prathama = He / She / They)', dev: 'प्रथमपुरुषः (सः / सा / ते)', hi: 'प्रथम पुरुष (वह / वे)', kn: 'ಪ್ರಥಮ ಪುರುಷ (ಅವನು / ಅವಳು / ಅವರು)' }))}</strong>
              <div>${escapeHtml(T({ en: 'In Sanskrit, "first" means 3rd person! e.g.', dev: 'संस्कृते अन्यपुरुषः एव प्रथमपुरुषः उच्यते · उदा.', hi: 'संस्कृत में अन्य पुरुष को ही प्रथम पुरुष कहते हैं · उदा.', kn: 'ಸಂಸ್ಕೃತದಲ್ಲಿ ಪ್ರಥಮ ಪುರುಷ ಎಂದರೆ ಅನ್ಯಪುರುಷ! ಉದಾ:' }))} <b>${escapeHtml(sktMain('अकुर्वत'))}</b> ${refBadge('1.1')}</div>
            </div>
          </div>
        </div>

        <h3 class="lr-h3">${escapeHtml(T({
          en: 'The 5 Most Common Lakāras (Tenses & Moods) in the Gītā',
          dev: 'गीतायां सर्वाधिकप्रयुक्ताः पञ्च लकाराः',
          hi: 'गीता में सबसे अधिक प्रयुक्त होने वाले ५ लकार (काल व भाव)',
          kn: 'ಗೀತೆಯಲ್ಲಿ ಅತಿ ಹೆಚ್ಚು ಬಳಕೆಯಾಗುವ ೫ ಲಕಾರಗಳು (ಕಾಲ ಮತ್ತು ಭಾವ)',
        }))}</h3>
        <div class="lr-grid-5">
          ${lakaras.map(lk => `
            <div class="lr-lak-card">
              <div class="lr-lak-title">${escapeHtml(T(lk.title))}</div>
              <div class="lr-lak-cue">${escapeHtml(T(lk.cue))}</div>
              <div class="lr-lak-ex">${escapeHtml(skt(lk.exDev, lk.exIast))}</div>
              <div class="lr-lak-tr">${escapeHtml(T(lk.tr))}</div>
              ${refBtn(lk.vk, lk.wordIdx)}
            </div>
          `).join('')}
        </div>
      </section>`;
  }

  /* ===================== STEP 5: SANDHI VISUALIZED ===================== */
  function renderStep5() {
    const groups = [
      {
        title: { en: '1 · Svara Sandhi (Vowel + Vowel)', dev: '१ · स्वरसन्धिः (स्वरः + स्वरः)', hi: '१ · स्वर संधि (स्वर + स्वर)', kn: '೧ · ಸ್ವರಸಂಧಿ (ಸ್ವರ + ಸ್ವರ)' },
        desc: {
          en: 'When two vowels collide across words, they blend smoothly like watercolors.',
          dev: 'द्वयोः स्वरयोः सन्निकर्षे सुखेन उच्चारणार्थं एकः नूतनः स्वरः जायते ।',
          hi: 'जब दो स्वर पास-पास आते हैं तो सहज उच्चारण के लिए आपस में मिल जाते हैं ।',
          kn: 'ಎರಡು ಸ್ವರಗಳು ಪಕ್ಕಪಕ್ಕ ಬಂದಾಗ ಸುಗಮ ಉಚ್ಚಾರಣೆಗಾಗಿ ಒಂದಾಗಿ ಬೆರೆಯುತ್ತವೆ.',
        },
        items: [
          { formula: { en: 'अ/आ + अ/आ → आ', dev: 'अ/आ + अ/आ → आ', hi: 'अ/आ + अ/आ → आ', kn: 'ಅ/ಆ + ಅ/ಆ → ಆ' }, name: { en: 'Savarṇa-dīrgha (6.1.101)', dev: 'सवर्णदीर्घः (६.१.१०१)', hi: 'सवर्णदीर्घ (६.१.१०१)', kn: 'ಸವರ್ಣದೀರ್ಘ (೬.೧.೧೦೧)' }, split: 'च + अहम्', joined: 'चाहम्', vk: '15.15' },
          { formula: { en: 'अ/आ + इ/ई → ए', dev: 'अ/आ + इ/ई → ए', hi: 'अ/आ + इ/ई → ए', kn: 'ಅ/ಆ + ಇ/ಈ → ಏ' }, name: { en: 'Guṇa (6.1.87)', dev: 'गुणसन्धिः (६.१.८७)', hi: 'गुण संधि (६.१.८७)', kn: 'ಗುಣ ಸಂಧಿ (೬.೧.೮೭)' }, split: 'तव + इदम्', joined: 'तवेदम्', vk: '11.20' },
          { formula: { en: 'अ/आ + ए/ऐ → ऐ', dev: 'अ/आ + ए/ऐ → ऐ', hi: 'अ/आ + ए/ऐ → ऐ', kn: 'ಅ/ಆ + ಏ/ಐ → ಐ' }, name: { en: 'Vṛddhi (6.1.88)', dev: 'वृद्धिसन्धिः (६.१.८८)', hi: 'वृद्धि संधि (६.१.८८)', kn: 'ವೃದ್ಧಿ ಸಂಧಿ (೬.೧.೮೮)' }, split: 'च + एव', joined: 'चैव', vk: '1.1' },
          { formula: { en: 'इ/ई + other vowel → य्', dev: 'इ/ई + असवर्णस्वरः → य्', hi: 'इ/ई + भिन्न स्वर → य्', kn: 'ಇ/ಈ + ಭಿನ್ನಸ್ವರ → ಯ್' }, name: { en: 'Yaṇ (6.1.77)', dev: 'यण्-सन्धिः (६.१.७७)', hi: 'यण् संधि (६.१.७७)', kn: 'ಯಣ್ ಸಂಧಿ (೬.೧.೭೭)' }, split: 'कर्मणि + एव', joined: 'कर्मण्येव', vk: '2.47' },
        ],
      },
      {
        title: { en: '2 · Vyañjana Sandhi (Consonant)', dev: '२ · व्यञ्जनसन्धिः (हल्-सन्धिः)', hi: '२ · व्यंजन संधि', kn: '೨ · ವ್ಯಂಜನಸಂಧಿ (ವ್ಯಂಜನ ಬದಲಾವಣೆ)' },
        desc: {
          en: 'Final consonants soften or assimilate to match the next consonant.',
          dev: 'पदान्तव्यञ्जनं परवर्णानुगुणं मृदु भवति परिवर्तते वा ।',
          hi: 'शब्द के अंत का व्यंजन अगले अक्षर के अनुसार कोमल होता है या बदल जाता है ।',
          kn: 'ಪದದ ಕೊನೆಯ ವ್ಯಂಜನವು ಮುಂದಿನ ಅಕ್ಷರಕ್ಕೆ ಹೊಂದಿಕೊಳ್ಳಲು ಮೃದುವಾಗುತ್ತದೆ ಅಥವಾ ಬದಲಾಗುತ್ತದೆ.',
        },
        items: [
          { formula: { en: 'म् + consonant → ं', dev: 'म् + व्यञ्जनम् → ं', hi: 'म् + व्यंजन → ं', kn: 'ಮ್ + ವ್ಯಂಜನ → ಂ' }, name: { en: 'Anusvāra (8.3.23)', dev: 'अनुस्वारसन्धिः (८.३.२३)', hi: 'अनुस्वार संधि (८.३.२३)', kn: 'ಅನುಸ್ವಾರ ಸಂಧಿ (೮.೩.೨೩)' }, split: 'शरणम् + व्रज', joined: 'शरणं व्रज', vk: '18.66' },
          { formula: { en: 'त् + vowel/voiced → द्', dev: 'त् + स्वरः/घोषः → द्', hi: 'त् + स्वर/घोष → द्', kn: 'ತ್ + ಸ್ವರ/ಘೋಷ → ದ್' }, name: { en: 'Jaśtva Voicing (8.2.39)', dev: 'जश्त्वसन्धिः (८.२.३९)', hi: 'जश्त्व संधि (८.२.३९)', kn: 'ಜಶ್ತ್ವ ಸಂಧಿ (೮.೨.೩೯)' }, split: 'तत् + अस्माकम्', joined: 'तदस्माकम्', vk: '1.10' },
          { formula: { en: 'न् + त/थ → ंस्त्', dev: 'न् + त/थ → ंस्त्', hi: 'न् + त/थ → ंस्त्', kn: 'ನ್ + ತ/ಥ → ಂಸ್ತ್' }, name: { en: 'Naśchavyapraśān (8.3.7)', dev: 'रुत्व-सत्वसन्धिः (८.३.७)', hi: 'रुत्व + सत्व संधि (८.३.७)', kn: 'ರುತ್ವ + ಸತ್ವ (೮.೩.೭)' }, split: 'अर्थकामान् + तु', joined: 'अर्थकामांस्तु', vk: '2.5' },
        ],
      },
      {
        title: { en: '3 · Visarga Sandhi (Final ः)', dev: '३ · विसर्गसन्धिः (पदान्तः ः)', hi: '३ · विसर्ग संधि (अंतिम ः)', kn: '೩ · ವಿಸರ್ಗಸಂಧಿ (ಕೊನೆಯ ಃ)' },
        desc: {
          en: 'The breathy visarga (ः) transforms into ओ, र्, स्/श्, or drops depending on what follows!',
          dev: 'पदान्तविसर्गः (ः) परवर्णानुगुणं ओ, र्, स्/श् रूपं प्राप्नोति अथवा लुप्यते ।',
          hi: 'अंतिम विसर्ग (ः) अगले अक्षर के अनुसार ओ, र्, स्/श् बन जाता है या लोप हो जाता है ।',
          kn: 'ಪದಾಂತ ವಿಸರ್ಗವು (ಃ) ಮುಂದಿನ ಅಕ್ಷರಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಓ, ರ್, ಸ್/ಶ್ ಆಗುತ್ತದೆ ಅಥವಾ ಲೋಪವಾಗುತ್ತದೆ.',
        },
        items: [
          { formula: { en: 'अः + voiced → ओ', dev: 'अः + घोषवर्णः → ओ', hi: 'अः + घोष व्यंजन → ओ', kn: 'ಅಃ + ಘೋಷ → ಓ' }, name: { en: 'Utva + Guṇa (6.1.114)', dev: 'उत्व + गुणः (६.१.११४)', hi: 'उत्व + गुण (६.१.११४)', kn: 'ಉತ್ವ + ಗುಣ (೬.೧.೧೧೪)' }, split: 'सर्वपापेभ्यः + मोक्षयिष्यामि', joined: 'सर्वपापेभ्यो मोक्षयिष्यामि', vk: '18.66' },
          { formula: { en: 'इः/उः + voiced → र्', dev: 'इः/उः + घोषवर्णः → र्', hi: 'इः/उः + घोष → र्', kn: 'ಇಃ/ಉಃ + ಘೋಷ → ರ್' }, name: { en: 'Repha (8.2.66)', dev: 'विसर्गरेफः (८.२.६६)', hi: 'विसर्ग रेफ (८.२.६६)', kn: 'ವಿಸರ್ಗ ರೇಫ (೮.೨.೬೬)' }, split: 'स्मृतिः + ज्ञानम्', joined: 'स्मृतिर्ज्ञानम्', vk: '15.15' },
          { formula: { en: 'ः + च/छ → श्', dev: 'ः + च/छ → श्', hi: 'ः + च/छ → श्', kn: 'ಃ + ಚ/ಛ → ಶ್' }, name: { en: 'Satva + Ścutva (8.3.34)', dev: 'सत्व + श्चुत्वम् (८.३.३४)', hi: 'सत्व + श्चुत्व (८.३.३४)', kn: 'ಸತ್ವ + ಶ್ಚುತ್ವ (೮.೩.೩೪)' }, split: 'वेदैः + च', joined: 'वेदैश्च', vk: '15.15' },
        ],
      },
    ];

    return `
      <section class="lr-card">
        <div class="lr-step-kicker">${escapeHtml(T({
          en: 'STEP 5 OF 7 · SOUND MERGERS (SANDHI)',
          dev: 'सोपानम् ५ / ७ · सन्धिनियमाः',
          hi: 'चरण ५ / ७ · संधि के नियम',
          kn: 'ಹಂತ ೫ / ೭ · ಸಂಧಿ ನಿಯಮಗಳು',
        }))}</div>
        <h2 class="lr-h2">${escapeHtml(T({
          en: 'Sandhi Visualized: Sound Math at Word Boundaries',
          dev: 'सन्धिदर्शनम् — पदसीम्नि ध्वनिपरिवर्तनम्',
          hi: 'संधि का दृश्य रूप — दो शब्दों के मेल का ध्वनि-गणित',
          kn: 'ಸಂಧಿ ದೃಶ್ಯರೂಪ: ಎರಡು ಪದಗಳು ಸೇರುವಾಗ ಆಗುವ ಧ್ವನಿ ಬದಲಾವಣೆ',
        }))}</h2>
        <p class="lr-lead">${escapeHtml(T({
          en: 'Sandhi is simply natural mouth-physics: speaking two words smoothly without pausing. Just 10 core patterns cover over 85% of the entire Bhagavad Gītā!',
          dev: 'सन्धिः नाम अविरत-उच्चारणे जायमानं सहजं ध्वनिपरिवर्तनम् । केवलं १० मुख्यसूत्रैः समग्रगीतायाः ८५% अधिकसन्धयः सुबोध्याः भवन्ति !',
          hi: 'संधि का अर्थ है बिना रुके सहज उच्चारण में होने वाला ध्वनि परिवर्तन । केवल १० प्रमुख नियम पूरी भगवद्गीता के ८५% से अधिक संधियों को समझा देते हैं !',
          kn: 'ಸಂಧಿ ಎಂದರೆ ನಿಲ್ಲಿಸದೆ ಸರಾಗವಾಗಿ ಉಚ್ಚರಿಸುವಾಗ ಆಗುವ ಸಹಜ ಧ್ವನಿಬದಲಾವಣೆ. ಕೇವಲ ೧೦ ಮುಖ್ಯ ಸೂತ್ರಗಳನ್ನು ಅರಿತರೆ ಭಗವದ್ಗೀತೆಯ ೮೫% ಕ್ಕೂ ಹೆಚ್ಚು ಸಂಧಿಗಳು ಸುಲಭವಾಗಿ ಅರ್ಥವಾಗುತ್ತವೆ!',
        }))}</p>

        ${groups.map(gr => `
          <div class="lr-sandhi-group">
            <h3 class="lr-h3">${escapeHtml(T(gr.title))}</h3>
            <p class="lr-subp">${escapeHtml(T(gr.desc))}</p>
            <div class="lr-sandhi-grid">
              ${gr.items.map(it => `
                <div class="lr-sandhi-card">
                  <div class="lr-formula-badge">${escapeHtml(T(it.formula))}</div>
                  <div class="lr-sandhi-eq">
                    <span class="lr-sp">${escapeHtml(sktMain(it.split))}</span>
                    <span class="lr-arrow">→</span>
                    <strong class="lr-jn">${escapeHtml(sktMain(it.joined))}</strong>
                  </div>
                  <div class="lr-sandhi-foot">
                    <span>${escapeHtml(T(it.name))}</span>
                    ${refBtn(it.vk)}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </section>`;
  }

  /* ===================== STEP 6: SAMASA TREES ===================== */
  function renderStep6() {
    const fams = [
      {
        boss: { en: '[1st BOSS] + 2nd', dev: '[पूर्वपदं प्रधानम्] + उत्तरपदम्', hi: '[पहला पद प्रधान] + दूसरा पद', kn: '[ಮೊದಲ ಪದ ಪ್ರಧಾನ] + ೨ನೇ ಪದ' },
        name: { en: '1 · Avyayībhāva (Adverbial)', dev: '१ · अव्ययीभावसमासः', hi: '१ · अव्ययीभाव समास', kn: '೧ · ಅವ್ಯಯೀಭಾವ ಸಮಾಸ' },
        rule: {
          en: '1st word (an indeclinable like यथा / प्रति) leads; the whole compound acts as an adverb.',
          dev: 'पूर्वपदम् (अव्ययम् यथा/प्रति) प्रधानं भवति; समस्तं पदम् अव्ययरूपेण प्रयुज्यते ।',
          hi: 'पहला पद (अव्यय जैसे यथा/प्रति) प्रधान होता है; पूरा समस्तपद अव्यय बन जाता है ।',
          kn: 'ಪೂರ್ವಪದ (ಅವ್ಯಯ) ಪ್ರಧಾನವಾಗಿರುತ್ತದೆ; ಇಡೀ ಸಮಸ್ತಪದವು ಅವ್ಯಯವಾಗಿ ಬಳಕೆಯಾಗುತ್ತದೆ.',
        },
        examples: [
          { comp: 'यथाभागम्', vig: 'भागम् अनतिक्रम्य', mean: { en: 'according to one\'s assigned division', dev: 'स्वकीयं भागम् अनतिक्रम्य', hi: 'अपने-अपने निर्धारित स्थान के अनुसार', kn: 'ತಮ್ಮ ತಮ್ಮ ಹಂಚಿದ ಭಾಗದ ಪ್ರಕಾರ' }, vk: '1.11' },
        ],
      },
      {
        boss: { en: '1st + [2nd BOSS]', dev: 'पूर्वपदम् + [उत्तरपदं प्रधानम्]', hi: 'पहला पद + [दूसरा पद प्रधान]', kn: '೧ನೇ ಪದ + [ಎರಡನೇ ಪದ ಪ್ರಧಾನ]' },
        name: { en: '2 · Tatpuruṣa Family (Includes Karmadhāraya, Nañ, Upapada)', dev: '२ · तत्पुरुषवर्गः (कर्मधारयः, नञ्, उपपदश्च)', hi: '२ · तत्पुरुष वर्ग (कर्मधारय, नञ्, उपपद सहित)', kn: '೨ · ತತ್ಪುರುಷ ಕುಟುಂಬ (ಕರ್ಮಧಾರಯ, ನಞ್, ಉಪಪದ)' },
        rule: {
          en: '2nd word is the boss; the 1st word narrows/describes it (case relation, adjective, "not", or object of a root).',
          dev: 'उत्तरपदं प्रधानं भवति; पूर्वपदं तस्य विशेषणं सम्बन्धं वा प्रदर्शयति ।',
          hi: 'दूसरा पद प्रधान होता है; पहला पद उसकी विशेषता, संबंध या कर्म बताता है ।',
          kn: 'ಉತ್ತರಪದ (ಎರಡನೇ ಪದ) ಪ್ರಧಾನವಾಗಿರುತ್ತದೆ; ಪೂರ್ವಪದವು ಅದನ್ನು ವಿವರಿಸುತ್ತದೆ.',
        },
        examples: [
          { comp: 'धर्मक्षेत्रे', vig: 'धर्मस्य क्षेत्रम्, तस्मिन्', mean: { en: 'in the field of dharma (Ṣaṣṭhī-tatpuruṣa)', dev: 'धर्मस्य क्षेत्रे (षष्ठी-तत्पुरुषः)', hi: 'धर्म के क्षेत्र में (षष्ठी तत्पुरुष)', kn: 'ಧರ್ಮದ ಕ್ಷೇತ್ರದಲ್ಲಿ (ಷಷ್ಠೀ ತತ್ಪುರುಷ)' }, vk: '1.1' },
          { comp: 'मणिगणाः', vig: 'मणीनां गणाः', mean: { en: 'clusters of gems (Ṣaṣṭhī-tatpuruṣa)', dev: 'मणीनां समूहाः (षष्ठी-तत्पुरुषः)', hi: 'मणियों के समूह (षष्ठी तत्पुरुष)', kn: 'ಮಣಿಗಳ ಸಮೂಹ (ಷಷ್ಠೀ ತತ್ಪುರುಷ)' }, vk: '7.7' },
          { comp: 'अद्वेष्टा', vig: 'न द्वेष्टा', mean: { en: 'non-hater (Nañ-tatpuruṣa)', dev: 'द्वेषरहितः (नञ्-तत्पुरुषः)', hi: 'द्वेषरहित (नञ् तत्पुरुष)', kn: 'ದ್ವೇಷವಿಲ್ಲದವನು (ನಞ್ ತತ್ಪುರುಷ)' }, vk: '12.13' },
          { comp: 'वेदवित्', vig: 'वेदं वेत्ति इति', mean: { en: 'knower of the Veda (Upapada-tatpuruṣa)', dev: 'वेदस्य ज्ञाता (उपपद-तत्पुरुषः)', hi: 'वेद को जानने वाला (उपपद तत्पुरुष)', kn: 'ವೇದವನ್ನು ತಿಳಿದವನು (ಉಪಪದ ತತ್ಪುರುಷ)' }, vk: '15.15' },
        ],
      },
      {
        boss: { en: '[1st BOSS] + [2nd BOSS]', dev: '[पूर्वपदं प्रधानम्] + [उत्तरपदं प्रधानम्]', hi: '[दोनों पद समान प्रधान]', kn: '[ಎರಡೂ ಪದಗಳು ಸಮಾನ ಪ್ರಧಾನ]' },
        name: { en: '3 · Dvandva (Paired "A and B")', dev: '३ · द्वन्द्वसमासः («च» युग्मम्)', hi: '३ · द्वंद्व समास («और» जोड़ी)', kn: '೩ · ದ್ವಂದ್ವ ಸಮಾಸ («ಮತ್ತು» ಜೋಡಿ)' },
        rule: {
          en: 'Both words carry equal weight, joined by an invisible "च" (and).',
          dev: 'उभयोः पदयोः समानं प्राधान्यम्; मध्ये «च» इति अर्थः निहितः भवति ।',
          hi: 'दोनों पदों का समान महत्व होता है; बीच में «और» (च) छिपा रहता है ।',
          kn: 'ಎರಡೂ ಪದಗಳಿಗೆ ಸಮಾನ ಪ್ರಾಧಾನ್ಯ; ನಡುವೆ «ಚ» (ಮತ್ತು) ಅಡಗಿರುತ್ತದೆ.',
        },
        examples: [
          { comp: 'सुखदुःखे', vig: 'सुखं च दुःखं च इति', mean: { en: 'pleasure and pain (Dual)', dev: 'सुखं दुःखं च (द्विवचनम्)', hi: 'सुख और दुःख (द्विवचन)', kn: 'ಸುಖ ಮತ್ತು ದುಃಖ (ದ್ವಿವಚನ)' }, vk: '2.38' },
        ],
      },
      {
        boss: { en: '1st + 2nd → [3rd OUTSIDE BOSS]', dev: 'पूर्वम् + उत्तरम् → [अन्यपदार्थः प्रधानः]', hi: 'पहला + दूसरा → [तीसरा व्यक्ति प्रधान]', kn: '೧ನೇ + ೨ನೇ → [ಹೊರಗಿನ ೩ನೇ ವ್ಯಕ್ತಿ ಪ್ರಧಾನ]' },
        name: { en: '4 · Bahuvrīhi (Possessive "Whose... Is...")', dev: '४ · बहुव्रीहिसमासः (अन्यपदार्थप्रधानः)', hi: '४ · बहुव्रीहि समास (अन्यपदार्थ प्रधान)', kn: '೪ · ಬಹುವ್ರೀಹಿ ಸಮಾಸ (ಅನ್ಯಪದಾರ್ಥ ಪ್ರಧಾನ)' },
        rule: {
          en: 'Neither word is the boss — together they act as an adjective pointing to SOMEONE ELSE ("one whose X is Y")!',
          dev: 'अत्र पूर्वोत्तरयोः न कोऽपि प्रधानः — उभे मिलित्वा बाह्यम् अन्यं पुरुषं («यस्य ... सः») सूचयतः !',
          hi: 'इसमें भीतर का कोई पद प्रधान नहीं होता — दोनों मिलकर किसी तीसरे व्यक्ति («जिसका ... वह») की ओर संकेत करते हैं !',
          kn: 'ಒಳಗಿನ ಯಾವ ಪದವೂ ಪ್ರಧಾನವಲ್ಲ — ಎರಡೂ ಸೇರಿ ಹೊರಗಿನ ಬೇರೊಬ್ಬ ವ್ಯಕ್ತಿಯನ್ನು («ಯಾವನಿಗೆ ... ಇದೆಯೋ ಅವನು») ಸೂಚಿಸುತ್ತವೆ!',
        },
        examples: [
          { comp: 'स्थितप्रज्ञस्य', vig: 'स्थिता प्रज्ञा यस्य सः, तस्य', mean: { en: 'of one whose wisdom is steady', dev: 'यस्य प्रज्ञा स्थिरा तस्य', hi: 'जिसकी बुद्धि स्थिर है, उसका', kn: 'ಪ್ರಜ್ಞೆಯು ಸ್ಥಿರವಾಗಿರುವವನ' }, vk: '2.54' },
          { comp: 'महेष्वासाः', vig: 'महान् इष्वासः येषां ते', mean: { en: 'those who wield mighty bows (great archers)', dev: 'महान् धनुर्धराः', hi: 'बड़े धनुष वाले (महान धनुर्धर)', kn: 'ದೊಡ್ಡ ಬಿಲ್ಲುಗಳನ್ನು ಉಳ್ಳವರು' }, vk: '1.4' },
        ],
      },
    ];

    return `
      <section class="lr-card">
        <div class="lr-step-kicker">${escapeHtml(T({
          en: 'STEP 6 OF 7 · COMPOUND WORDS (SAMĀSA)',
          dev: 'सोपानम् ६ / ७ · समासविग्रहः',
          hi: 'चरण ६ / ७ · समास-विग्रह',
          kn: 'ಹಂತ ೬ / ೭ · ಸಮಾಸ ವಿಗ್ರಹ',
        }))}</div>
        <h2 class="lr-h2">${escapeHtml(T({
          en: 'Unpacking Samāsas: Just Ask "Which Word Is the Boss?"',
          dev: 'समासपरिचयस्य सरलः उपायः — «किं पदं प्रधानम्?» इति पृच्छतु',
          hi: 'समास पहचानने का आसान सूत्र — बस पूछें «कौन-सा पद प्रधान है?»',
          kn: 'ಸಮಾಸಗಳನ್ನು ಬಿಡಿಸುವ ಸುಲಭ ದಾರಿ: «ಯಾವ ಪದ ಪ್ರಧಾನ?» ಎಂದು ಕೇಳಿ',
        }))}</h2>
        <p class="lr-lead">${escapeHtml(T({
          en: 'Sanskrit loves compressing whole phrases into one compound word (Samāsa). To identify any compound instantly, look at which member holds the main meaning:',
          dev: 'संस्कृते अनेकपदानि मिलित्वा एकं सुन्दरं समस्तपदं रच्यते । कस्यापि समासस्य झटिति ज्ञानाय पश्यतु — अत्र मुख्यः अर्थः कुत्र अस्ति —',
          hi: 'संस्कृत कई शब्दों को जोड़कर एक संक्षिप्त समस्तपद बनाती है । किसी भी समास को तुरंत पहचानने के लिए देखें कि मुख्य अर्थ किस भाग में है —',
          kn: 'ಸಂಸ್ಕೃತವು ಹಲವು ಪದಗಳನ್ನು ಸೇರಿಸಿ ಒಂದೇ ಸುಂದರ ಸಮಸ್ತಪದ ಮಾಡುತ್ತದೆ. ಯಾವುದೇ ಸಮಾಸವನ್ನು ಗುರುತಿಸಲು «ಇದರಲ್ಲಿ ಯಾವ ಪದ ಮುಖ್ಯ?» ಎಂದು ನೋಡಿದರೆ ಸಾಕು:',
        }))}</p>

        <div class="lr-samasa-stack">
          ${fams.map(f => `
            <div class="lr-samasa-box">
              <div class="lr-samasa-hd">
                <strong>${escapeHtml(T(f.name))}</strong>
                <span class="lr-boss-pill">${escapeHtml(T(f.boss))}</span>
              </div>
              <p class="lr-subp">${escapeHtml(T(f.rule))}</p>
              <div class="lr-sam-ex-grid">
                ${f.examples.map(ex => `
                  <div class="lr-sam-ex">
                    <div class="lr-sam-eq">
                      <strong>${escapeHtml(sktMain(ex.comp))}</strong>
                      <span class="lr-arrow">→</span>
                      <span>${escapeHtml(sktMain(ex.vig))}</span>
                    </div>
                    <div class="lr-sam-foot">
                      <span>${escapeHtml(T(ex.mean))}</span>
                      ${refBtn(ex.vk)}
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </section>`;
  }

  /* ===================== STEP 7: FULL VERSE VISUAL LAB + QUIZ ===================== */
  const QUIZ_ITEMS = [
    {
      vk: '1.1',
      q: {
        en: 'In BG 1.1, धर्मक्षेत्रे (dharmakṣetre — "in the field of dharma") ends in -ए. Which Vibhakti (case) answers "WHERE?"',
        dev: 'भ.गी. १.१ श्लोके «धर्मक्षेत्रे» इति पदं «कुत्र?» इति प्रश्नस्य उत्तरं ददाति । अत्र का विभक्तिः ?',
        hi: 'भ.गी. १.१ में «धर्मक्षेत्रे» («धर्मक्षेत्र में») पद «कहाँ?» का उत्तर देता है । इसमें कौन-सी विभक्ति है ?',
        kn: 'ಭ.ಗೀ. ೧.೧ ರಲ್ಲಿ ಧರ್ಮಕ್ಷೇತ್ರೇ («ಧರ್ಮಕ್ಷೇತ್ರದಲ್ಲಿ») ಎಂಬ ಪದವು «ಎಲ್ಲಿ?» ಎಂಬ ಪ್ರಶ್ನೆಗೆ ಉತ್ತರಿಸುತ್ತದೆ. ಇದು ಯಾವ ವಿಭಕ್ತಿ?',
      },
      opts: [
        { en: 'Prathamā (1st · Subject)', dev: 'प्रथमा विभक्तिः (कर्ता)', hi: 'प्रथमा विभक्ति (कर्ता)', kn: 'ಪ್ರಥಮಾ ವಿಭಕ್ತಿ (ಕರ್ತೃ)' },
        { en: 'Saptamī (7th · Locative / Locus)', dev: 'सप्तमी विभक्तिः (अधिकरणम्)', hi: 'सप्तमी विभक्ति (अधिकरण)', kn: 'ಸಪ್ತಮೀ ವಿಭಕ್ತಿ (ಅಧಿಕರಣ)' },
        { en: 'Pañcamī (5th · Ablative / From)', dev: 'पञ्चमी विभक्तिः (अपादानम्)', hi: 'पंचमी विभक्ति (अपादान)', kn: 'ಪಂಚಮೀ ವಿಭಕ್ತಿ (ಅಪಾದಾನ)' },
      ],
      ans: 1,
      exp: {
        en: 'Correct! Saptamī (7th case) marks location ("in / on / at"). धर्मक्षेत्रे = "in the field of dharma".',
        dev: 'सम्यक् ! सप्तमी विभक्तिः स्थानम् अधिकरणं वा बोधयति । धर्मक्षेत्रे = धर्मस्य क्षेत्रे ।',
        hi: 'बिलकुल सही ! सप्तमी विभक्ति स्थान («में / पर») बताती है । धर्मक्षेत्रे = «धर्मक्षेत्र में» ।',
        kn: 'ಸರಿ! ಸಪ್ತಮೀ ವಿಭಕ್ತಿಯು ಸ್ಥಳ/ಅಧಿಕರಣವನ್ನು («-ಅಲ್ಲಿ») ಸೂಚಿಸುತ್ತದೆ. ಧರ್ಮಕ್ಷೇತ್ರೇ = «ಧರ್ಮಕ್ಷೇತ್ರದಲ್ಲಿ».',
      },
    },
    {
      vk: '18.66',
      q: {
        en: 'In BG 18.66, मोक्षयिष्यामि (mokṣayiṣyāmi — "I shall liberate") has -ष्य- and ends in -मि. What tense and person is it?',
        dev: 'भ.गी. १८.६६ श्लोके «मोक्षयिष्यामि» इति पदे -ष्य- तथा अन्ते -मि दृश्यते । अत्र कः लकारः कश्च पुरुषः ?',
        hi: 'भ.गी. १८.६६ में «मोक्षयिष्यामि» («मैं मुक्त कर दूँगा») में -ष्य- और अंत में -मि है । यह कौन-सा काल और पुरुष है ?',
        kn: 'ಭ.ಗೀ. ೧೮.೬೬ ರಲ್ಲಿ ಮೋಕ್ಷಯಿಷ್ಯಾಮಿ («ನಾನು ಬಿಡುಗಡೆಗೊಳಿಸುತ್ತೇನೆ») ಪದದಲ್ಲಿ -ಷ್ಯ- ಮತ್ತು ಕೊನೆಯಲ್ಲಿ -ಮಿ ಇದೆ. ಇದು ಯಾವ ಕಾಲ ಮತ್ತು ಪುರುಷ?',
      },
      opts: [
        { en: 'Future (लृट्) · Uttama Puruṣa (I)', dev: 'भविष्यत्कालः (लृट्) · उत्तमपुरुषः (अहम्)', hi: 'भविष्यत्काल (लृट्) · उत्तम पुरुष (मैं)', kn: 'ಭವಿಷ್ಯತ್ಕಾಲ (ಲೃಟ್) · ಉತ್ತಮ ಪುರುಷ (ನಾನು)' },
        { en: 'Past (लङ्) · Prathama Puruṣa (He)', dev: 'भूतकालः (लङ्) · प्रथमपुरुषः (सः)', hi: 'भूतकाल (लङ्) · प्रथम पुरुष (वह)', kn: 'ಭೂತಕಾಲ (ಲಙ್) · ಪ್ರಥಮ ಪುರುಷ (ಅವನು)' },
        { en: 'Imperative (लोट्) · Madhyama Puruṣa (You)', dev: 'आज्ञार्थः (लोट्) · मध्यमपुरुषः (त्वम्)', hi: 'आज्ञार्थ (लोट्) · मध्यम पुरुष (तुम)', kn: 'ಆಜ್ಞಾರ್ಥ (ಲೋಟ್) · ಮಧ್ಯಮ ಪುರುಷ (ನೀನು)' },
      ],
      ans: 0,
      exp: {
        en: 'Spot on! -स्य-/-ष्य- signals Future (लृट्), and -मि signals Uttama Puruṣa Singular ("I").',
        dev: 'उत्तमम् ! -स्य-/-ष्य- भविष्यत्कालं (लृट्) तथा -मि उत्तमपुरुष-एकवचनम् («अहम्») सूचयति ।',
        hi: 'एकदम सही ! -स्य-/-ष्य- भविष्यत्काल (लृट्) और -मि उत्तम पुरुष एकवचन («मैं») का चिह्न है ।',
        kn: 'ಅದ್ಭುತ! -ಸ್ಯ-/-ಷ್ಯ- ಭವಿಷ್ಯತ್ಕಾಲವನ್ನು (ಲೃಟ್) ಮತ್ತು -ಮಿ ಉತ್ತಮ ಪುರುಷ ಏಕವಚನವನ್ನು («ನಾನು») ಸೂಚಿಸುತ್ತದೆ.',
      },
    },
    {
      vk: '2.47',
      q: {
        en: 'In BG 2.47, कर्मणि + एव merges into कर्मण्येव (karmaṇyeva). Why did इ turn into य्?',
        dev: 'भ.गी. २.४७ श्लोके «कर्मणि + एव» मिलित्वा «कर्मण्येव» भवति । इकारस्य यकारः केन सन्धिना जातः ?',
        hi: 'भ.गी. २.४७ में «कर्मणि + एव» मिलकर «कर्मण्येव» बनता है । इ का य् किस संधि से हुआ ?',
        kn: 'ಭ.ಗೀ. ೨.೪೭ ರಲ್ಲಿ ಕರ್ಮಣಿ + ಏವ ಸೇರಿ ಕರ್ಮಣ್ಯೇವ ಆಗುತ್ತದೆ. ಇಕಾರವು ಯ್ ಆಗಲು ಕಾರಣ ಯಾವ ಸಂಧಿ?',
      },
      opts: [
        { en: 'Vṛddhi Sandhi (6.1.88)', dev: 'वृद्धिसन्धिः (६.१.८८)', hi: 'वृद्धि संधि (६.१.८८)', kn: 'ವೃದ್ಧಿ ಸಂಧಿ (೬.೧.೮೮)' },
        { en: 'Yaṇ Sandhi — इको यणचि (6.1.77)', dev: 'यण्-सन्धिः — इको यणचि (६.१.७७)', hi: 'यण् संधि — इको यणचि (६.१.७७)', kn: 'ಯಣ್ ಸಂಧಿ — ಇಕೋ ಯಣಚಿ (೬.೧.೭೭)' },
        { en: 'Visarga Sandhi (8.3.34)', dev: 'विसर्गसन्धिः (८.३.३४)', hi: 'विसर्ग संधि (८.३.३४)', kn: 'ವಿಸರ್ಗ ಸಂಧಿ (೮.೩.೩೪)' },
      ],
      ans: 1,
      exp: {
        en: 'Right! By इको यणचि (6.1.77), इ/ई before a dissimilar vowel (ए) becomes य्.',
        dev: 'साधु ! «इको यणचि» (६.१.७७) सूत्रेण असवर्णस्वरे (ए) परे इकारस्य यकारः भवति ।',
        hi: 'सही ! «इको यणचि» (६.१.७७) के अनुसार भिन्न स्वर (ए) आगे होने पर इ/ई का य् हो जाता है ।',
        kn: 'ಸರಿ! ಇಕೋ ಯಣಚಿ (೬.೧.೭೭) ಸೂತ್ರದಂತೆ ಇ/ಈ ಮುಂದೆ ಭಿನ್ನ ಸ್ವರ (ಏ) ಬಂದಾಗ ಯ್ ಆಗುತ್ತದೆ.',
      },
    },
    {
      vk: '2.54',
      q: {
        en: 'In BG 2.54, स्थितप्रज्ञस्य ("of one whose wisdom is steady") points to a PERSON outside the two words. Which Samāsa is this?',
        dev: 'भ.गी. २.५४ श्लोके «स्थितप्रज्ञस्य» (स्थिता प्रज्ञा यस्य सः, तस्य) बाह्यम् अन्यं पुरुषं सूचयति । अत्र कः समासः ?',
        hi: 'भ.गी. २.५४ में «स्थितप्रज्ञस्य» («जिसकी बुद्धि स्थिर है, उसका») किसी तीसरे व्यक्ति को बताता है । यह कौन-सा समास है ?',
        kn: 'ಭ.ಗೀ. ೨.೫೪ ರಲ್ಲಿ ಸ್ಥಿತಪ್ರಜ್ಞಸ್ಯ («ಯಾವನ ಪ್ರಜ್ಞೆ ಸ್ಥಿರವಾಗಿದೆಯೋ ಅವನ») ಎಂಬ ಪದವು ಹೊರಗಿನ ವ್ಯಕ್ತಿಯನ್ನು ಸೂಚಿಸುತ್ತದೆ. ಇದು ಯಾವ ಸಮಾಸ?',
      },
      opts: [
        { en: 'Dvandva ("A and B")', dev: 'द्वन्द्वसमासः', hi: 'द्वंद्व समास', kn: 'ದ್ವಂದ್ವ ಸಮಾಸ' },
        { en: 'Avyayībhāva (Adverbial)', dev: 'अव्ययीभावसमासः', hi: 'अव्ययीभाव समास', kn: 'ಅವ್ಯಯೀಭಾವ ಸಮಾಸ' },
        { en: 'Bahuvrīhi (3rd-party possessive)', dev: 'बहुव्रीहिसमासः (अन्यपदार्थप्रधानः)', hi: 'बहुव्रीहि समास (अन्यपदार्थ प्रधान)', kn: 'ಬಹುವ್ರೀಹಿ ಸಮಾಸ (ಅನ್ಯಪದಾರ್ಥ ಪ್ರಧಾನ)' },
      ],
      ans: 2,
      exp: {
        en: 'Exactly! Whenever a compound means "one whose X is Y", it is a Bahuvrīhi.',
        dev: 'यथार्थम् ! यदा समस्तपदं «यस्य तत् सः» इति अन्यपदार्थं बोधयति, तदा बहुव्रीहिसमासः भवति ।',
        hi: 'बिलकुल सही ! जब समस्तपद किसी तीसरे व्यक्ति («जिसका ... वह») की ओर संकेत करे, तब वह बहुव्रीहि समास होता है ।',
        kn: 'ಸರಿ! «ಯಾವನಿಗೆ ಆ ಗುಣವು ಇದೆಯೋ ಅವನು» ಎಂಬ ಅನ್ಯಪದಾರ್ಥ ಬರುವಾಗ ಅದು ಬಹುವ್ರೀಹಿ ಸಮಾಸ.',
      },
    },
    {
      vk: '18.66',
      q: {
        en: 'In BG 18.66, परित्यज्य ("having completely relinquished") never changes for gender or number. Which color family is it?',
        dev: 'भ.गी. १८.६६ श्लोके «परित्यज्य» इति पदं लिङ्ग-वचनैः न परिवर्तते । इदं कस्मिन् वर्गे अन्तर्भवति ?',
        hi: 'भ.गी. १८.६६ में «परित्यज्य» («पूर्णतः त्यागकर») लिंग-वचन से कभी नहीं बदलता । यह किस वर्ग में आता है ?',
        kn: 'ಭ.ಗೀ. ೧೮.೬೬ ರಲ್ಲಿ ಪರಿತ್ಯಜ್ಯ («ಸಂಪೂರ್ಣವಾಗಿ ತ್ಯಜಿಸಿ») ಪದವು ಲಿಂಗ-ವಚನದಿಂದ ಬದಲಾಗುವುದಿಲ್ಲ. ಇದು ಯಾವ ವರ್ಗಕ್ಕೆ ಸೇರುತ್ತದೆ?',
      },
      opts: [
        { en: 'Avyaya (Green — Indeclinable / Prefixed Absolutive)', dev: 'अव्ययम् (हरितः — ल्यबन्त-पूर्वकालिकक्रिया)', hi: 'अव्यय (हरा — ल्यबंत पूर्वकालिक क्रिया)', kn: 'ಅವ್ಯಯ (ಹಸಿರು — ಲ್ಯಬಂತ ಪೂರ್ವಕಾಲಿಕ ಕ್ರಿಯೆ)' },
        { en: 'Tiṅanta (Red — Finite Verb)', dev: 'तिङन्तम् (रक्तः — पूर्णक्रियापदम्)', hi: 'तिङंत (लाल — पूर्ण क्रियापद)', kn: 'ತಿಙಂತ (ಕೆಂಪು — ಪೂರ್ಣ ಕ್ರಿಯಾಪದ)' },
        { en: 'Subanta (Blue — Noun)', dev: 'सुबन्तम् (नीलः — नामपदम्)', hi: 'सुबंत (नीला — संज्ञा)', kn: 'ಸುಬಂತ (ನೀಲಿ — ನಾಮಪದ)' },
      ],
      ans: 0,
      exp: {
        en: 'Yes! Words ending in -त्वा (दृष्ट्वा) or -य with a prefix (परित्यज्य) are Avyayas expressing a prior action.',
        dev: 'आम् ! -त्वा (दृष्ट्वा) अथवा उपसर्गपूर्वक -य (परित्यज्य) अन्तानि पदानि पूर्वकालिकक्रिया-अव्ययानि भवन्ति ।',
        hi: 'हाँ ! -त्वा (दृष्ट्वा) या उपसर्ग सहित -य (परित्यज्य) अंत वाले शब्द पूर्वकालिक क्रिया बताने वाले अव्यय हैं ।',
        kn: 'ಹೌದು! -ತ್ವಾ (ದೃಷ್ಟ್ವಾ) ಅಥವಾ ಉಪಸರ್ಗಸಹಿತ -ಯ (ಪರಿತ್ಯಜ್ಯ) ಅಂತದ ಪದಗಳು ಪೂರ್ವಕಾಲಿಕ ಕ್ರಿಯೆ ತೋರಿಸುವ ಅವ್ಯಯಗಳು.',
      },
    },
  ];

  function renderBg65Svg() {
    const v1Sub = T({ en: 'Verb 1 · Vidhiliṅ ("should lift")', dev: 'क्रिया १ · विधिलिङ् (उद्धरेत्)', hi: 'क्रिया १ · विधिलिङ् (उठाए)', kn: 'ಕ್ರಿಯೆ ೧ · ವಿಧಿಲಿಙ್ (ಮೇಲೆತ್ತಬೇಕು)' });
    const v2Sub = T({ en: 'Verb 2 · Vidhiliṅ ("should degrade")', dev: 'क्रिया २ · विधिलिङ् (अवसादयेत्)', hi: 'क्रिया २ · विधिलिङ् (गिराए)', kn: 'ಕ್ರಿಯೆ ೨ · ವಿಧಿಲಿಙ್ (ಕುಗ್ಗಿಸಬೇಕು)' });
    const nInst = T({ en: '3rd Inst · "by the self"', dev: '३ करणम् · «स्वेनैव»', hi: '३ करण · «अपने द्वारा»', kn: '೩ನೇ ಕರಣ · «ತನ್ನಿಂದಲೇ»' });
    const nObj = T({ en: '2nd Obj · "oneself"', dev: '२ कर्म · «आत्मानम्»', hi: '२ कर्म · «स्वयं को»', kn: '೨ನೇ ಕರ್ಮ · «ತನ್ನನ್ನು»' });
    const nNeg = T({ en: 'Avyaya · "not"', dev: 'अव्ययम् · «न»', hi: 'अव्यय · «नहीं»', kn: 'ಅವ್ಯಯ · «ಬೇಡ»' });
    return `
      <div class="lr-svg-wrap lr-desktop-svg">
        <svg viewBox="0 0 680 220" class="lr-svg" role="img" aria-label="${escapeHtml(T({
          en: 'Visual sentence diagram of BG 6.5',
          dev: 'भ.गी. ६.५ श्लोकस्य वाक्यरचनाचित्रम्',
          hi: 'भ.गी. ६.५ श्लोक का वाक्य संरचना चित्र',
          kn: 'ಭ.ಗೀ. ೬.೫ ಶ್ಲೋಕದ ವಾಕ್ಯ ರಚನಾ ಚಿತ್ರ',
        }))}">
          <line x1="210" y1="74" x2="120" y2="145" stroke="#2e6b4a" stroke-width="2" stroke-dasharray="4 3"/>
          <line x1="210" y1="74" x2="300" y2="145" stroke="#2b4a7a" stroke-width="2" stroke-dasharray="4 3"/>
          <line x1="510" y1="74" x2="430" y2="145" stroke="#2e6b4a" stroke-width="2" stroke-dasharray="4 3"/>
          <line x1="510" y1="74" x2="585" y2="145" stroke="#2b4a7a" stroke-width="2" stroke-dasharray="4 3"/>

          <rect x="120" y="24" width="180" height="52" rx="10" fill="#faeee9" stroke="#9e3a1a" stroke-width="2"/>
          <text x="210" y="46" text-anchor="middle" font-size="14" font-weight="700" fill="#9e3a1a">${escapeHtml(sktMain('उद्धरेत्'))}</text>
          <text x="210" y="64" text-anchor="middle" font-size="11" fill="#6b5a48">${escapeHtml(v1Sub)}</text>

          <rect x="420" y="24" width="180" height="52" rx="10" fill="#faeee9" stroke="#9e3a1a" stroke-width="2"/>
          <text x="510" y="46" text-anchor="middle" font-size="14" font-weight="700" fill="#9e3a1a">${escapeHtml(sktMain('अवसादयेत्'))}</text>
          <text x="510" y="64" text-anchor="middle" font-size="11" fill="#6b5a48">${escapeHtml(v2Sub)}</text>

          <rect x="35" y="145" width="170" height="54" rx="10" fill="#edf2fa" stroke="#2b4a7a" stroke-width="1.6"/>
          <text x="120" y="167" text-anchor="middle" font-size="13.5" font-weight="700" fill="#2b4a7a">${escapeHtml(sktMain('आत्मना'))}</text>
          <text x="120" y="186" text-anchor="middle" font-size="11" fill="#4b5563">${escapeHtml(nInst)}</text>

          <rect x="220" y="145" width="160" height="54" rx="10" fill="#edf2fa" stroke="#2b4a7a" stroke-width="1.6"/>
          <text x="300" y="167" text-anchor="middle" font-size="13.5" font-weight="700" fill="#2b4a7a">${escapeHtml(sktMain('आत्मानम्'))}</text>
          <text x="300" y="186" text-anchor="middle" font-size="11" fill="#4b5563">${escapeHtml(nObj)}</text>

          <rect x="392" y="145" width="84" height="54" rx="10" fill="#eaf5ee" stroke="#2e6b4a" stroke-width="1.6"/>
          <text x="434" y="167" text-anchor="middle" font-size="14" font-weight="700" fill="#2e6b4a">${escapeHtml(sktMain('न'))}</text>
          <text x="434" y="186" text-anchor="middle" font-size="11" fill="#2e6b4a">${escapeHtml(nNeg)}</text>

          <rect x="492" y="145" width="170" height="54" rx="10" fill="#edf2fa" stroke="#2b4a7a" stroke-width="1.6"/>
          <text x="577" y="167" text-anchor="middle" font-size="13.5" font-weight="700" fill="#2b4a7a">${escapeHtml(sktMain('आत्मानम्'))}</text>
          <text x="577" y="186" text-anchor="middle" font-size="11" fill="#4b5563">${escapeHtml(nObj)}</text>
        </svg>
      </div>
      <div class="lr-svg-wrap lr-mobile-diagram">
        <div class="lr-mwheel-hub">
          <strong>${escapeHtml(sktMain('उद्धरेत्'))}</strong>
          <small>${escapeHtml(v1Sub)}</small>
        </div>
        <div class="lr-mwheel-stem"></div>
        <div class="lr-mwheel-grid" style="margin-bottom:14px">
          <div class="lr-mwheel-node" style="border-color:#2b4a7a">
            <div class="lr-mw-role" style="color:#2b4a7a">${escapeHtml(nInst)}</div>
            <div class="lr-mw-word">${escapeHtml(sktMain('आत्मना'))}</div>
          </div>
          <div class="lr-mwheel-node" style="border-color:#2b4a7a">
            <div class="lr-mw-role" style="color:#2b4a7a">${escapeHtml(nObj)}</div>
            <div class="lr-mw-word">${escapeHtml(sktMain('आत्मानम्'))}</div>
          </div>
        </div>
        <div class="lr-mwheel-hub">
          <strong>${escapeHtml(sktMain('अवसादयेत्'))}</strong>
          <small>${escapeHtml(v2Sub)}</small>
        </div>
        <div class="lr-mwheel-stem"></div>
        <div class="lr-mwheel-grid">
          <div class="lr-mwheel-node" style="border-color:#2e6b4a">
            <div class="lr-mw-role" style="color:#2e6b4a">${escapeHtml(nNeg)}</div>
            <div class="lr-mw-word">${escapeHtml(sktMain('न'))}</div>
          </div>
          <div class="lr-mwheel-node" style="border-color:#2b4a7a">
            <div class="lr-mw-role" style="color:#2b4a7a">${escapeHtml(nObj)}</div>
            <div class="lr-mw-word">${escapeHtml(sktMain('आत्मानम्'))}</div>
          </div>
        </div>
      </div>`;
  }

  function renderStep7() {
    const answered = Object.keys(learnState.quizAnswers).length;
    const correct = QUIZ_ITEMS.reduce((acc, q, i) => acc + (learnState.quizAnswers[i] === q.ans ? 1 : 0), 0);
    const starterTrack = [
      {
        vk: '18.66',
        en: 'Best first verse — clear commands, future verb, 2nd & 5th cases, -य gerund',
        dev: 'प्रथम-अभ्यासाय उत्तमः — लोट्, लृट्, द्वितीया-पञ्चमी, ल्यबन्तम् अव्ययम्',
        hi: 'पहले अभ्यास के लिए श्रेष्ठ — आज्ञार्थ, भविष्यत्, द्वितीया/पंचमी विभक्ति, ल्यबंत अव्यय',
        kn: 'ಮೊದಲ ಅಭ್ಯಾಸಕ್ಕೆ ಉತ್ತಮ — ಆಜ್ಞೆ, ಭವಿಷ್ಯತ್, ೨ನೇ/೫ನೇ ವಿಭಕ್ತಿ, ಲ್ಯಬಂತ ಅವ್ಯಯ',
      },
      {
        vk: '6.5',
        en: 'Short & visual — Vidhiliṅ ("should"), 3rd case instrument, clean vowel sandhis',
        dev: 'लघुः स्पष्टश्च — विधिलिङ्, तृतीया करणम्, सरलाः स्वरसन्धयः',
        hi: 'संक्षिप्त व स्पष्ट — विधिलिङ्, तृतीया करण, सरल स्वर संधियाँ',
        kn: 'ಚಿಕ್ಕದು ಮತ್ತು ಸ್ಪಷ್ಟ — ವಿಧಿಲಿಙ್, ತೃತೀಯಾ ಕರಣ, ಸುಲಭ ಸ್ವರಸಂಧಿಗಳು',
      },
      {
        vk: '2.47',
        en: 'Iconic Karma-yoga — Yaṇ sandhi, 7th case locative, emphatic एव & prohibitive मा',
        dev: 'प्रसिद्धः कर्मयोगश्लोकः — यण्-सन्धिः, सप्तमी, एव-मा निपातौ',
        hi: 'प्रसिद्ध कर्मयोग श्लोक — यण् संधि, सप्तमी विभक्ति, एव और मा अव्यय',
        kn: 'ಪ್ರಸಿದ್ಧ ಕರ್ಮಯೋಗ ಶ್ಲೋಕ — ಯಣ್ ಸಂಧಿ, ಸಪ್ತಮೀ ವಿಭಕ್ತಿ, ಏವ ಮತ್ತು ಮಾ ಅವ್ಯಯ',
      },
      {
        vk: '4.8',
        en: 'Caturthī purpose ("for protection") + clear Upasarga + √Dhātu verb सम्भवामि',
        dev: 'चतुर्थी विभक्तिः («परित्राणाय») + स्पष्टं सूपसर्गं क्रियापदं सम्भवामि',
        hi: 'चतुर्थी विभक्ति («रक्षा के लिए») + स्पष्ट उपसर्ग-धातु क्रियापद सम्भवामि',
        kn: 'ಚತುರ್ಥೀ ವಿಭಕ್ತಿ («ರಕ್ಷಣೆಗಾಗಿ») + ಸ್ಪಷ್ಟ ಉಪಸರ್ಗ-ಧಾತು ಕ್ರಿಯಾಪದ ಸಂಭವಾಮಿ',
      },
      {
        vk: '15.15',
        en: 'Rich sandhi & Upapada samāsa showcase (वेदान्तकृत्, वेदवित्, स्मृतिर्ज्ञानम्)',
        dev: 'सन्धि-उपपदसमासयोः सुन्दरम् उदाहरणम् (वेदान्तकृत्, वेदवित्, स्मृतिर्ज्ञानम्)',
        hi: 'संधि और उपपद समास का सुंदर उदाहरण (वेदान्तकृत्, वेदवित्, स्मृतिर्ज्ञानम्)',
        kn: 'ಸಂಧಿ ಮತ್ತು ಉಪಪದ ಸಮಾಸಗಳ ಸುಂದರ ಉದಾಹರಣೆ (ವೇದಾಂತಕೃತ್, ವೇದವಿತ್)',
      },
    ];

    return `
      <section class="lr-card">
        <div class="lr-step-kicker">${escapeHtml(T({
          en: 'STEP 7 OF 7 · FULL VERSE LAB & PRACTICE',
          dev: 'सोपानम् ७ / ७ · पूर्णश्लोक-अभ्यासः प्रश्नोत्तरी च',
          hi: 'चरण ७ / ७ · पूर्ण श्लोक अभ्यास और प्रश्नोत्तरी',
          kn: 'ಹಂತ ೭ / ೭ · ಪೂರ್ಣ ಶ್ಲೋಕ ಅಭ್ಯಾಸ ಮತ್ತು ಪರೀಕ್ಷೆ',
        }))}</div>
        <h2 class="lr-h2">${escapeHtml(T({
          en: 'Put It All Together: Visual Sentence Map of BG 6.5',
          dev: 'सर्वं संयुज्य पश्यतु — भ.गी. ६.५ श्लोकस्य वाक्यचित्रम्',
          hi: 'सब कुछ एक साथ देखें — भ.गी. ६.५ श्लोक का दृश्य वाक्यचित्र',
          kn: 'ಎಲ್ಲವನ್ನೂ ಒಟ್ಟಾಗಿ ನೋಡಿ: ಭ.ಗೀ. ೬.೫ ಶ್ಲೋಕದ ದೃಶ್ಯ ವಾಕ್ಯಚಿತ್ರ',
        }))}</h2>
        <p class="lr-lead">${escapeHtml(T({
          en: 'Look at the first half of BG 6.5 — उद्धरेदात्मनात्मानं नात्मानमवसादयेत् — notice how 3 sandhis (उद्धरेत् + आत्मना, आत्मना + आत्मानम्, न + आत्मानम्) unpack into two crystal-clear mirror clauses:',
          dev: 'भ.गी. ६.५ श्लोकस्य पूर्वार्धं पश्यतु — उद्धरेदात्मनात्मानं नात्मानमवसादयेत् — त्रयाणां सन्धीनां विच्छेदे द्वे दर्पणसदृशे स्पष्टे वाक्ये प्रकाशेते —',
          hi: 'भ.गी. ६.५ का पूर्वार्ध देखें — उद्धरेदात्मनात्मानं नात्मानमवसादयेत् — तीन संधियाँ टूटते ही दो दर्पण जैसे स्पष्ट वाक्य सामने आते हैं —',
          kn: 'ಭ.ಗೀ. ೬.೫ ರ ಪೂರ್ವಾರ್ಧವನ್ನು ನೋಡಿ — ಉದ್ಧರೇದಾತ್ಮನಾತ್ಮಾನಂ ನಾತ್ಮಾನಮವಸಾದಯೇತ್ — ಮೂರು ಸಂಧಿಗಳನ್ನು ಬಿಡಿಸಿದಾಗ ಎರಡು ಕನ್ನಡಿಯಂತಹ ಸ್ಪಷ್ಟ ವಾಕ್ಯಗಳು ಕಾಣುತ್ತವೆ:',
        }))}</p>

        ${renderBg65Svg()}

        <div class="lr-meaning-box" style="margin-top:8px">
          <div class="lr-meaning-text">${escapeHtml(T({
            en: '"One should lift oneself up by one\'s own self (mind/effort), and should not degrade oneself."',
            dev: '«मनुष्यः आत्मानम् आत्मना (स्वेन मनसा प्रयत्नेन) उद्धरेत्; आत्मानं न अवसादयेत् ।»',
            hi: '«मनुष्य को अपने द्वारा (अपने मन व प्रयत्न से) अपना उद्धार करना चाहिए; स्वयं को नीचे नहीं गिराना चाहिए ।»',
            kn: '«ತನ್ನನ್ನು ತಾನೇ (ಮನಸ್ಸು ಮತ್ತು ಪ್ರಯತ್ನದಿಂದ) ಮೇಲೆತ್ತಿಕೊಳ್ಳಬೇಕು; ತನ್ನನ್ನು ತಾನೇ ಕುಗ್ಗಿಸಿಕೊಳ್ಳಬಾರದು.»',
          }))}</div>
          <div style="margin-top:8px">${refBtn('6.5')}</div>
        </div>

        <h3 class="lr-h3" style="margin-top:22px">${escapeHtml(T({
          en: 'Quick 5-Question Visual Check',
          dev: 'पञ्चप्रश्नानाम् अभ्यासपरीक्षा',
          hi: '५ प्रश्नों की त्वरित अभ्यास परीक्षा',
          kn: '೫ ಪ್ರಶ್ನೆಗಳ ಕಿರು ಅಭ್ಯಾಸ ಪರೀಕ್ಷೆ',
        }))}</h3>
        <div class="lr-quiz-bar">
          <span>${escapeHtml(T({
            en: `Answered: ${answered}/${QUIZ_ITEMS.length} · Correct: ${correct}`,
            dev: `उत्तरिताः — ${fmtNum(answered)}/${fmtNum(QUIZ_ITEMS.length)} · साधवः — ${fmtNum(correct)}`,
            hi: `उत्तर दिए — ${fmtNum(answered)}/${fmtNum(QUIZ_ITEMS.length)} · सही — ${fmtNum(correct)}`,
            kn: `ಉತ್ತರಿಸಿದವು: ${fmtNum(answered)}/${fmtNum(QUIZ_ITEMS.length)} · ಸರಿ: ${fmtNum(correct)}`,
          }))}</span>
          ${answered > 0 ? `<button type="button" class="lr-jump-btn" onclick="resetLearnQuiz()">${escapeHtml(T({ en: 'Reset Quiz', dev: 'पुनः आरभतु', hi: 'पुनः प्रारंभ करें', kn: 'ಮರುಹೊಂದಿಸಿ' }))}</button>` : ''}
        </div>

        <div class="lr-quiz-list">
          ${QUIZ_ITEMS.map((q, qi) => {
            const chosen = learnState.quizAnswers[qi];
            const isDone = chosen !== undefined;
            const isRight = chosen === q.ans;
            return `
              <div class="lr-q-card">
                <div class="lr-q-head">
                  <span class="lr-vib-num">${escapeHtml(fmtNum(qi + 1))}</span>
                  <span>${escapeHtml(T(q.q))}</span>
                </div>
                <div class="lr-q-opts">
                  ${q.opts.map((o, oi) => {
                    let cls = 'lr-opt-btn';
                    if (isDone) {
                      if (oi === q.ans) cls += ' right';
                      else if (oi === chosen) cls += ' wrong';
                    }
                    return `<button type="button" class="${cls}" onclick="answerLearnQuiz(${qi}, ${oi})">${escapeHtml(T(o))}</button>`;
                  }).join('')}
                </div>
                ${isDone ? `
                  <div class="lr-q-fb ${isRight ? 'right' : 'wrong'}">
                    <span>${escapeHtml(T(q.exp))}</span>
                    ${refBtn(q.vk)}
                  </div>
                ` : ''}
              </div>`;
          }).join('')}
        </div>

        <h3 class="lr-h3" style="margin-top:22px">${escapeHtml(T({
          en: 'Your Recommended 5-Verse Beginner Path',
          dev: 'आरम्भिकानां कृते पञ्चश्लोक-अभ्यासक्रमः',
          hi: 'प्रारंभिक शिक्षार्थियों के लिए ५ श्लोकों का अभ्यास क्रम',
          kn: 'ಆರಂಭಿಕರಿಗೆ ಸೂಚಿಸಲಾದ ೫ ಶ್ಲೋಕಗಳ ಅಭ್ಯಾಸ ಕ್ರಮ',
        }))}</h3>
        <div class="lr-track-list">
          ${starterTrack.map((t, i) => `
            <div class="lr-track-row">
              <span class="lr-vib-num">${escapeHtml(fmtNum(i + 1))}</span>
              <div class="lr-track-txt">
                <strong>${escapeHtml(fmtVerseRef(t.vk))}</strong> — ${escapeHtml(T(t))}
              </div>
              ${refBtn(t.vk)}
            </div>
          `).join('')}
        </div>
      </section>`;
  }

  window.renderLearn = function () {
    const root = document.getElementById('view-learn');
    if (!root) return;
    const cur = learnState.step;

    const stepRenderers = [null, renderStep1, renderStep2, renderStep3, renderStep4, renderStep5, renderStep6, renderStep7];
    const bodyHtml = cur === 0
      ? [1, 2, 3, 4, 5, 6, 7].map(i => stepRenderers[i]()).join('')
      : stepRenderers[cur]();

    const prevBtn = cur > 1
      ? `<button type="button" class="gr-step-btn" onclick="setLearnStep(${cur - 1})">${escapeHtml(T({ en: '← Previous Step', dev: '← पूर्वं सोपानम्', hi: '← पिछला चरण', kn: '← ಹಿಂದಿನ ಹಂತ' }))}</button>`
      : '';
    const nextBtn = (cur >= 1 && cur < 7)
      ? `<button type="button" class="gr-step-btn lr-next-primary" onclick="setLearnStep(${cur + 1})">${escapeHtml(T({
          en: `Next: Step ${cur + 1} →`,
          dev: `अग्रिमम् — सोपानम् ${fmtNum(cur + 1)} →`,
          hi: `अगला — चरण ${fmtNum(cur + 1)} →`,
          kn: `ಮುಂದಿನದು: ಹಂತ ${fmtNum(cur + 1)} →`,
        }))}</button>`
      : (cur === 7 ? `<button type="button" class="gr-step-btn lr-next-primary" onclick="setView('grammar', '18.66')">${escapeHtml(T({
          en: 'Open Grammar Explorer →',
          dev: 'व्याकरण-अन्वेषकम् उद्घाटयतु →',
          hi: 'व्याकरण अन्वेषक खोलें →',
          kn: 'ವ್ಯಾಕರಣ ಅನ್ವೇಷಕ ತೆರೆಯಿರಿ →',
        }))}</button>` : '');

    root.innerHTML = `
      <div class="lr-hero">
        <div>
          <div class="lr-hero-title">${escapeHtml(T({
            en: 'Visual Step-by-Step Guide: Learn Sanskrit Grammar with the Gītā',
            dev: 'भगवद्गीतया सह संस्कृतव्याकरणम् — दृश्य-सोपानक्रम-मार्गदर्शिका',
            hi: 'भगवद्गीता के साथ संस्कृत व्याकरण — दृश्य चरण-दर-चरण मार्गदर्शिका',
            kn: 'ಭಗವದ್ಗೀತೆಯೊಂದಿಗೆ ಸಂಸ್ಕೃತ ವ್ಯಾಕರಣ: ದೃಶ್ಯ ಹಂತ-ಹಂತದ ಮಾರ್ಗದರ್ಶಿ',
          }))}</div>
          <div class="lr-hero-sub">${escapeHtml(T({
            en: 'Start from zero with color-coded diagrams, sound equations, and real examples across Chapters 1 to 18.',
            dev: 'वर्णमय-चित्रैः, सन्धिसूत्रैः, अध्याय १ तः १८ पर्यन्तं श्लोक-उदाहरणैश्च मूलतः व्याकरणं शिक्षतु ।',
            hi: 'रंगीन चित्रों, संधि सूत्रों और अध्याय १ से १८ के वास्तविक श्लोक उदाहरणों के साथ शून्य से व्याकरण सीखें ।',
            kn: 'ಬಣ್ಣದ ಚಿತ್ರಗಳು, ಪದರಚನೆ ಮತ್ತು ಅಧ್ಯಾಯ ೧ ರಿಂದ ೧೮ ರ ನೈಜ ಶ್ಲೋಕ ಉದಾಹರಣೆಗಳೊಂದಿಗೆ ಸುಲಭವಾಗಿ ಕಲಿಯಿರಿ.',
          }))}</div>
        </div>
        <button type="button" class="lr-pill-btn${cur === 0 ? ' active' : ''}" onclick="setLearnStep(${cur === 0 ? 1 : 0})">
          ${escapeHtml(cur === 0
            ? T({ en: 'Step-by-Step View', dev: 'एकैकसोपान-दर्शनम्', hi: 'एक-एक चरण देखें', kn: 'ಒಂದೊಂದೇ ಹಂತ ನೋಡಿ' })
            : T({ en: 'Show All 7 Steps', dev: 'सर्वाणि ७ सोपानानि पश्यतु', hi: 'सभी ७ चरण एक साथ देखें', kn: 'ಎಲ್ಲಾ ೭ ಹಂತಗಳನ್ನು ನೋಡಿ' }))}
        </button>
      </div>

      <div class="lr-stepper">
        ${STEP_META.map(s => `
          <button type="button" class="lr-step-pill${cur === s.id ? ' active' : ''}" onclick="setLearnStep(${s.id})">
            <span class="lr-step-n">${escapeHtml(fmtNum(s.id))}</span>
            <span>${escapeHtml(T(s))}</span>
          </button>
        `).join('')}
      </div>

      ${bodyHtml}

      ${cur > 0 ? `<div class="lr-foot-nav">${prevBtn}<span style="flex:1"></span>${nextBtn}</div>` : ''}
    `;
  };
})();
