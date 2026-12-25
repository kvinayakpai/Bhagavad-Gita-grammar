/* learn_grammar.js — Visual Step-by-Step Guide to Learning Sanskrit Grammar with the Bhagavad Gītā.
 * Renders into #view-learn using the exact color tokens and helpers of viewer-src.html.
 * Supports full English (with Devanāgarī + IAST) and 100% pure Kannada script (zero Devanāgarī, zero Latin, Kannada digits ೦–೯).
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

  function L(en, kn) {
    return state.lang === 'kn' ? kn : en;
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
    const lbl = state.lang === 'kn'
      ? `${fmtVerseRef(vk)} ವ್ಯಾಕರಣದಲ್ಲಿ ನೋಡಿ →`
      : `Inspect BG ${vk} →`;
    const wArg = (typeof wordIdx === 'number') ? wordIdx : -1;
    return `<button type="button" class="lr-jump-btn" onclick="openLearnVerse('${vk}', ${wArg})">${escapeHtml(lbl)}</button>`;
  }

  function refBadge(vk) {
    return `<span class="lr-ref-chip" onclick="openLearnVerse('${vk}', -1)">${escapeHtml(fmtVerseRef(vk))}</span>`;
  }

  const STEP_META = [
    { id: 1, en: '4-Step Reading Flow',     kn: '೪-ಹಂತದ ಶ್ಲೋಕ ಪಠಣ' },
    { id: 2, en: '3 Word Colors',           kn: '೩ ಪದವರ್ಗಗಳು' },
    { id: 3, en: '8 Vibhakti Roles',        kn: '೮ ವಿಭಕ್ತಿ ಪಾತ್ರಗಳು' },
    { id: 4, en: 'Verb Anatomy',            kn: 'ಕ್ರಿಯಾಪದ ರಚನೆ' },
    { id: 5, en: 'Sandhi Math',             kn: 'ಸಂಧಿ ಸೂತ್ರಗಳು' },
    { id: 6, en: 'Samāsa Trees',            kn: 'ಸಮಾಸ ವೃಕ್ಷಗಳು' },
    { id: 7, en: 'Full Verse Lab & Quiz',   kn: 'ಪೂರ್ಣ ಶ್ಲೋಕ ಅಭ್ಯಾಸ' },
  ];

  /* ===================== STEP 1: 4-STAGE PIPELINE ===================== */
  const PIPELINE_VERSES = [
    {
      vk: '18.66',
      chLabel: { en: 'Ch 18 · BG 18.66 (Surrender)', kn: 'ಅಧ್ಯಾಯ ೧೮ · ೧೮.೬೬ (ಶರಣಾಗತಿ)' },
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
        { role: { en: 'Prior action', kn: 'ಪೂರ್ವಕ್ರಿಯೆ' }, dev: 'सर्वधर्मान् परित्यज्य', cat: 'avyaya' },
        { role: { en: 'Object (Whom)', kn: 'ಕರ್ಮ (ಯಾರನ್ನು)' }, dev: 'माम् एकं शरणम्', cat: 'subanta' },
        { role: { en: 'Verb 1 (Command)', kn: 'ಕ್ರಿಯೆ ೧ (ಆಜ್ಞೆ)' }, dev: 'व्रज', cat: 'tinganta' },
        { role: { en: 'Subject (Who)', kn: 'ಕರ್ತೃ (ಯಾರು)' }, dev: 'अहम्', cat: 'subanta' },
        { role: { en: 'Object + From what', kn: 'ಕರ್ಮ + ಯಾವುದರಿಂದ' }, dev: 'त्वा सर्वपापेभ्यः', cat: 'subanta' },
        { role: { en: 'Verb 2 (Future)', kn: 'ಕ್ರಿಯೆ ೨ (ಭವಿಷ್ಯತ್)' }, dev: 'मोक्षयिष्यामि — मा शुचः', cat: 'tinganta' },
      ],
      meaning: {
        en: 'Relinquishing all lesser supports and fruit-attachment in duties, take refuge in Me alone. I shall liberate you from all sins — do not grieve!',
        kn: 'ಎಲ್ಲಾ ಕಾಮ್ಯಧರ್ಮಗಳನ್ನೂ (ಫಲಾಸಕ್ತಿಯನ್ನೂ, ಇತರ ಆಶ್ರಯಗಳನ್ನೂ) ಬಿಟ್ಟು ನನ್ನೊಬ್ಬನನ್ನೇ ಶರಣು ಹೊಂದು; ನಾನು ನಿನ್ನನ್ನು ಎಲ್ಲಾ ಪಾಪಗಳಿಂದ ಬಿಡುಗಡೆಗೊಳಿಸುತ್ತೇನೆ — ಚಿಂತಿಸಬೇಡ!',
      },
    },
    {
      vk: '1.1',
      chLabel: { en: 'Ch 1 · BG 1.1 (Opening Question)', kn: 'ಅಧ್ಯಾಯ ೧ · ೧.೧ (ಆರಂಭದ ಪ್ರಶ್ನೆ)' },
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
        { role: { en: 'Calling', kn: 'ಸಂಬೋಧನೆ' }, dev: 'सञ्जय', cat: 'subanta' },
        { role: { en: 'Where (7th)', kn: 'ಎಲ್ಲಿ (೭ನೇ ವಿಭಕ್ತಿ)' }, dev: 'धर्मक्षेत्रे कुरुक्षेत्रे', cat: 'subanta' },
        { role: { en: 'Who (1st · Subject)', kn: 'ಯಾರು (ಕರ್ತೃ)' }, dev: 'समवेताः युयुत्सवः मामकाः पाण्डवाः च एव', cat: 'subanta' },
        { role: { en: 'What (2nd)', kn: 'ಏನು (ಕರ್ಮ)' }, dev: 'किम्', cat: 'subanta' },
        { role: { en: 'Verb (Past)', kn: 'ಕ್ರಿಯೆ (ಭೂತಕಾಲ)' }, dev: 'अकुर्वत', cat: 'tinganta' },
      ],
      meaning: {
        en: 'O Sañjaya, assembled in the sacred field of Kurukṣetra eager to fight, what did my sons and the Pāṇḍavas do?',
        kn: 'ಸಂಜಯನೇ, ಧರ್ಮಕ್ಷೇತ್ರವಾದ ಕುರುಕ್ಷೇತ್ರದಲ್ಲಿ ಯುದ್ಧ ಮಾಡುವ ಇಚ್ಛೆಯಿಂದ ಸೇರಿದ ನನ್ನ ಮಕ್ಕಳು ಮತ್ತು ಪಾಂಡವರು ಏನು ಮಾಡಿದರು?',
      },
    },
  ];

  function renderStep1() {
    const isKn = state.lang === 'kn';
    const pv = PIPELINE_VERSES[learnState.pipelineVerse] || PIPELINE_VERSES[0];
    const st = learnState.pipelineStage;
    const stages = [
      { n: 1, en: 'Śloka (Sound)', kn: 'ಶ್ಲೋಕ (ಸೇರ್ಪಡೆ)', descEn: 'Words merge by sound rules (sandhi) to fit poetic meter.', descKn: 'ಛಂದಸ್ಸಿಗಾಗಿ ಪದಗಳು ಸಂಧಿಯಿಂದ ಒಂದಕ್ಕೊಂದು ಸೇರಿರುತ್ತವೆ.' },
      { n: 2, en: 'Padaccheda (Split)', kn: 'ಪದಚ್ಛೇದ (ಬೇರ್ಪಡಿಕೆ)', descEn: 'Separate every word back to its clean grammatical form.', descKn: 'ಪ್ರತಿ ಪದವನ್ನು ಅದರ ಮೂಲ ವ್ಯಾಕರಣ ರೂಪಕ್ಕೆ ಬೇರ್ಪಡಿಸಿ.' },
      { n: 3, en: 'Anvaya (Order)', kn: 'ಅನ್ವಯ (ವಾಕ್ಯಕ್ರಮ)', descEn: 'Rearrange into natural prose: Who → Where/Whom → Verb.', descKn: 'ಸಹಜ ವಾಕ್ಯಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸಿ: ಕರ್ತೃ → ಕರ್ಮ/ಸ್ಥಳ → ಕ್ರಿಯೆ.' },
      { n: 4, en: 'Meaning (Artha)', kn: 'ಅರ್ಥ (ತಾತ್ಪರ್ಯ)', descEn: 'Read the exact sentence meaning directly from the endings!', descKn: 'ವಿಭಕ್ತಿ ಮತ್ತು ಕ್ರಿಯಾಪ್ರತ್ಯಯಗಳಿಂದ ನೇರವಾಗಿ ಅರ್ಥ ಗ್ರಹಿಸಿ!' },
    ];

    let stageContent = '';
    if (st === 0) {
      stageContent = `
        <div class="lr-stage-box">
          <div class="lr-verse-big${isKn ? ' kn' : ''}">${escapeHtml(sktMain(pv.shloka))}</div>
          ${state.lang === 'en' ? `<div class="lr-iast">${escapeHtml(pv.shlokaIast)}</div>` : ''}
          <p class="lr-hint">${escapeHtml(L(
            'Notice how words stick together (e.g. सर्वधर्मान्परित्यज्य, मामेकं, सर्वपापेभ्यो). Never panic at long Sanskrit lines — Step 2 breaks them apart cleanly!',
            'ಪದಗಳು ಹೇಗೆ ಒಟ್ಟಾಗಿ ಸೇರಿವೆ ನೋಡಿ (ಉದಾ: ಸರ್ವಧರ್ಮಾನ್ಪರಿತ್ಯಜ್ಯ, ಮಾಮೇಕಂ). ಉದ್ದವಾದ ಸಾಲುಗಳನ್ನು ಕಂಡು ಭಯಪಡಬೇಡಿ — ಮುಂದಿನ ಹಂತದಲ್ಲಿ ಅವು ಸುಲಭವಾಗಿ ಬೇರೆಯಾಗುತ್ತವೆ!'
          ))}</p>
        </div>`;
    } else if (st === 1) {
      stageContent = `
        <div class="lr-stage-box">
          <div class="lr-chip-row">
            ${pv.padaccheda.map((w, i) => `<span class="lr-word-pill ${w.cat}"><small>${escapeHtml(fmtNum(i + 1))}</small> ${escapeHtml(sktMain(w.dev))}</span>`).join('')}
          </div>
          <p class="lr-hint">${escapeHtml(L(
            'Every long block splits into small, readable words. Color already hints at each word\'s job: Blue = Noun/Pronoun, Red = Verb, Green = Unchanging word.',
            'ಪ್ರತಿ ಉದ್ದವಾದ ಪದವೂ ಚಿಕ್ಕ ಪದಗಳಾಗಿ ಬೇರೆಯಾಗುತ್ತದೆ. ಬಣ್ಣವೇ ಪ್ರತಿ ಪದದ ಕೆಲಸವನ್ನು ಸೂಚಿಸುತ್ತದೆ: ನೀಲಿ = ಸುಬಂತ (ನಾಮಪದ), ಕೆಂಪು = ತಿಙಂತ (ಕ್ರಿಯಾಪದ), ಹಸಿರು = ಅವ್ಯಯ.'
          ))}</p>
        </div>`;
    } else if (st === 2) {
      stageContent = `
        <div class="lr-stage-box">
          <div class="lr-anvaya-flow">
            ${pv.anvayaBlocks.map((b, idx) => `
              ${idx > 0 ? '<span class="lr-arrow">→</span>' : ''}
              <div class="lr-flow-node ${b.cat}">
                <div class="lr-flow-role">${escapeHtml(L(b.role.en, b.role.kn))}</div>
                <div class="lr-flow-word">${escapeHtml(sktMain(b.dev))}</div>
              </div>
            `).join('')}
          </div>
          <p class="lr-hint">${escapeHtml(L(
            'Golden rule of Sanskrit: Word order is free because ENDINGS carry the grammar. Always find the Verb (Red) first, then ask Who? Whom? Where?',
            'ಸಂಸ್ಕೃತದ ಸುವರ್ಣ ನಿಯಮ: ಪದಗಳ ಸ್ಥಾನ ಬದಲಾದರೂ ಅರ್ಥ ಬದಲಾಗುವುದಿಲ್ಲ, ಏಕೆಂದರೆ ಪ್ರತ್ಯಯಗಳೇ ಪಾತ್ರವನ್ನು ಹೇಳುತ್ತವೆ. ಮೊದಲು ಕ್ರಿಯಾಪದ (ಕೆಂಪು) ಹುಡುಕಿ, ನಂತರ ಯಾರು? ಯಾರನ್ನು? ಎಲ್ಲಿ? ಎಂದು ಕೇಳಿ.'
          ))}</p>
        </div>`;
    } else {
      stageContent = `
        <div class="lr-stage-box lr-meaning-box">
          <div class="lr-meaning-text">${escapeHtml(L(pv.meaning.en, pv.meaning.kn))}</div>
          <div style="margin-top:10px">${refBtn(pv.vk)}</div>
        </div>`;
    }

    return `
      <section class="lr-card">
        <div class="lr-step-kicker">${escapeHtml(L('STEP 1 OF 7 · THE BIG PICTURE', 'ಹಂತ ೧ / ೭ · ಮೂಲ ವಿಧಾನ'))}</div>
        <h2 class="lr-h2">${escapeHtml(L('How to Decode Any Bhagavad Gītā Śloka in 4 Visual Steps', 'ಯಾವುದೇ ಗೀತಾ ಶ್ಲೋಕವನ್ನು ೪ ಸುಲಭ ಹಂತಗಳಲ್ಲಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು ಹೇಗೆ?'))}</h2>
        <p class="lr-lead">${escapeHtml(L(
          'Before memorizing any table, see the complete workflow. Every verse in the Grammar Explorer follows these exact 4 visual stages. Click each stage below to watch a real verse transform:',
          'ಯಾವುದೇ ಕೋಷ್ಟಕವನ್ನು ಕಂಠಪಾಠ ಮಾಡುವ ಮೊದಲು ಪೂರ್ಣ ವಿಧಾನವನ್ನು ನೋಡಿ. ವ್ಯಾಕರಣ ಅನ್ವೇಷಕದ ಪ್ರತಿ ಶ್ಲೋಕವೂ ಇದೇ ೪ ಹಂತಗಳನ್ನು ಅನುಸರಿಸುತ್ತದೆ. ಕೆಳಗಿನ ಪ್ರತಿ ಹಂತವನ್ನು ಒತ್ತಿ ಶ್ಲೋಕ ಹೇಗೆ ಬಿಡಿಸಲ್ಪಡುತ್ತದೆ ಎಂದು ನೋಡಿ:'
        ))}</p>

        <div class="lr-verse-switch">
          ${PIPELINE_VERSES.map((v, i) => `
            <button type="button" class="lr-pill-btn${learnState.pipelineVerse === i ? ' active' : ''}" onclick="setLearnPipelineVerse(${i})">${escapeHtml(L(v.chLabel.en, v.chLabel.kn))}</button>
          `).join('')}
          ${refBtn(pv.vk)}
        </div>

        <div class="lr-pipeline-bar">
          ${stages.map((s, i) => `
            ${i > 0 ? '<div class="lr-pipe-arrow">→</div>' : ''}
            <button type="button" class="lr-pipe-step${st === i ? ' active' : ''}" onclick="setLearnPipelineStage(${i})">
              <span class="lr-pipe-num">${escapeHtml(fmtNum(s.n))}</span>
              <strong>${escapeHtml(L(s.en, s.kn))}</strong>
              <small>${escapeHtml(L(s.descEn, s.descKn))}</small>
            </button>
          `).join('')}
        </div>

        ${stageContent}
      </section>`;
  }

  /* ===================== STEP 2: 3 WORD FAMILIES ===================== */
  const STEP2_WORDS_247 = [
    { dev: 'कर्मणि', iast: 'karmaṇi', cat: 'subanta', en: 'in action (7th case · Locative)', kn: 'ಕರ್ಮದಲ್ಲಿ (ಸಪ್ತಮೀ ವಿಭಕ್ತಿ)' },
    { dev: 'एव', iast: 'eva', cat: 'avyaya', en: 'only / alone (emphatic particle)', kn: 'ಮಾತ್ರ (ಅವಧಾರಣಾರ್ಥಕ ಅವ್ಯಯ)' },
    { dev: 'अधिकारः', iast: 'adhikāraḥ', cat: 'subanta', en: 'right / eligibility (1st case · Subject)', kn: 'ಅಧಿಕಾರವು (ಪ್ರಥಮಾ ವಿಭಕ್ತಿ · ಕರ್ತೃ)' },
    { dev: 'ते', iast: 'te', cat: 'subanta', en: 'your (6th case pronoun)', kn: 'ನಿನಗೆ / ನಿನ್ನ (ಷಷ್ಠೀ ಸರ್ವನಾಮ)' },
    { dev: 'मा', iast: 'mā', cat: 'avyaya', en: 'never / not (prohibitive particle)', kn: 'ಬೇಡ / ಇಲ್ಲ (ನಿಷೇಧಾರ್ಥಕ ಅವ್ಯಯ)' },
    { dev: 'फलेषु', iast: 'phaleṣu', cat: 'subanta', en: 'in the fruits (7th case · Plural)', kn: 'ಫಲಗಳಲ್ಲಿ (ಸಪ್ತಮೀ ಬಹುವಚನ)' },
    { dev: 'कदाचन', iast: 'kadācana', cat: 'avyaya', en: 'at any time / ever (adverb)', kn: 'ಎಂದಿಗೂ (ಕ್ರಿಯಾವಿಶೇಷಣ ಅವ್ಯಯ)' },
    { dev: 'अस्तु', iast: 'astu', cat: 'tinganta', en: 'let there be! (Verb · Imperative · 3rd Sg)', kn: 'ಇರಲಿ! (ಕ್ರಿಯಾಪದ · ಲೋಟ್ · ಪ್ರಥಮ ಪುರುಷ)' },
  ];

  function renderStep2() {
    const aw = STEP2_WORDS_247[learnState.activePadaIdx] || STEP2_WORDS_247[0];
    return `
      <section class="lr-card">
        <div class="lr-step-kicker">${escapeHtml(L('STEP 2 OF 7 · WORD FAMILIES (PADA-BHEDA)', 'ಹಂತ ೨ / ೭ · ಪದಭೇದಗಳು'))}</div>
        <h2 class="lr-h2">${escapeHtml(L('Every Word in Sanskrit Belongs to Just 3 Color Families', 'ಸಂಸ್ಕೃತದ ಪ್ರತಿ ಪದವೂ ಕೇವಲ ೩ ಬಣ್ಣದ ವರ್ಗಗಳಿಗೆ ಸೇರುತ್ತದೆ'))}</h2>
        <p class="lr-lead">${escapeHtml(L(
          'Pāṇini divides the entire Sanskrit language into two inflected groups (Subanta & Tiṅanta) plus one unchanging group (Avyaya). Our Grammar Explorer uses these exact 3 colors everywhere:',
          'ಪಾಣಿನಿಯು ಇಡೀ ಸಂಸ್ಕೃತ ಭಾಷೆಯನ್ನು ಎರಡು ಪ್ರತ್ಯಯಯುಕ್ತ ವರ್ಗಗಳು (ಸುಬಂತ ಮತ್ತು ತಿಙಂತ) ಹಾಗೂ ಬದಲಾಗದ ಒಂದು ವರ್ಗ (ಅವ್ಯಯ) ಎಂದು ವಿಂಗಡಿಸಿದ್ದಾರೆ. ನಮ್ಮ ವ್ಯಾಕರಣ ಅನ್ವೇಷಕದಲ್ಲಿ ಇದೇ ೩ ಬಣ್ಣಗಳನ್ನು ಎಲ್ಲೆಡೆ ಬಳಸಲಾಗಿದೆ:'
        ))}</p>

        <div class="lr-grid-3">
          <div class="lr-family-card subanta">
            <div class="lr-fam-head">
              <span class="lr-fam-badge subanta">${escapeHtml(L('1 · SUBANTA (सुबन्तम्)', '೧ · ಸುಬಂತ'))}</span>
              <span class="lr-fam-sub">${escapeHtml(L('Nouns · Pronouns · Adjectives', 'ನಾಮಪದ · ಸರ್ವನಾಮ · ವಿಶೇಷಣ'))}</span>
            </div>
            <p>${escapeHtml(L(
              'Takes 21 case endings (सुप्). Its ending tells you WHO, WHOM, WITH WHAT, WHERE, plus Singular/Dual/Plural.',
              'ಸುಪ್ ಪ್ರತ್ಯಯಗಳನ್ನು ಪಡೆಯುತ್ತದೆ. ಇದರ ಕೊನೆಯ ಪ್ರತ್ಯಯವೇ ಯಾರು, ಯಾರನ್ನು, ಎಲ್ಲಿ, ಏಕ/ದ್ವಿ/ಬಹುವಚನ ಎಂಬುದನ್ನು ತಿಳಿಸುತ್ತದೆ.'
            ))}</p>
            <div class="lr-ex-list">
              <div>${refBadge('1.1')} <strong>${escapeHtml(skt('धर्मक्षेत्रे', 'dharmakṣetre'))}</strong> — ${escapeHtml(L('in the field of dharma', 'ಧರ್ಮಕ್ಷೇತ್ರದಲ್ಲಿ'))}</div>
              <div>${refBadge('18.66')} <strong>${escapeHtml(skt('माम्', 'mām'))}</strong> — ${escapeHtml(L('Me (object)', 'ನನ್ನನ್ನು (ಕರ್ಮ)'))}</div>
              <div>${refBadge('15.15')} <strong>${escapeHtml(skt('सर्वस्य', 'sarvasya'))}</strong> — ${escapeHtml(L('of all beings', 'ಎಲ್ಲರ'))}</div>
            </div>
          </div>

          <div class="lr-family-card tinganta">
            <div class="lr-fam-head">
              <span class="lr-fam-badge tinganta">${escapeHtml(L('2 · TIṄANTA (तिङन्तम्)', '೨ · ತಿಙಂತ'))}</span>
              <span class="lr-fam-sub">${escapeHtml(L('Finite Action Verbs', 'ಪೂರ್ಣ ಕ್ರಿಯಾಪದಗಳು'))}</span>
            </div>
            <p>${escapeHtml(L(
              'The ENGINE of every sentence. Takes तिङ् endings that tell you WHO acts (I / You / He) and WHEN (Past / Present / Future / Command).',
              'ಪ್ರತಿ ವಾಕ್ಯದ ಎಂಜಿನ್! ತಿಙ್ ಪ್ರತ್ಯಯಗಳನ್ನು ಪಡೆದು ಯಾರು ಮಾಡುತ್ತಿದ್ದಾರೆ (ನಾನು/ನೀನು/ಅವನು) ಮತ್ತು ಯಾವ ಕಾಲ (ಭೂತ/ವರ್ತಮಾನ/ಭವಿಷ್ಯತ್/ಆಜ್ಞೆ) ಎಂಬುದನ್ನು ತಿಳಿಸುತ್ತದೆ.'
            ))}</p>
            <div class="lr-ex-list">
              <div>${refBadge('4.8')} <strong>${escapeHtml(skt('सम्भवामि', 'sambhavāmi'))}</strong> — ${escapeHtml(L('I incarnate (Present)', 'ನಾನು ಅವತರಿಸುತ್ತೇನೆ'))}</div>
              <div>${refBadge('6.5')} <strong>${escapeHtml(skt('उद्धरेत्', 'uddharet'))}</strong> — ${escapeHtml(L('one should lift (Potential)', 'ಮೇಲೆತ್ತಬೇಕು'))}</div>
              <div>${refBadge('18.66')} <strong>${escapeHtml(skt('मोक्षयिष्यामि', 'mokṣayiṣyāmi'))}</strong> — ${escapeHtml(L('I shall liberate (Future)', 'ಬಿಡುಗಡೆಗೊಳಿಸುತ್ತೇನೆ'))}</div>
            </div>
          </div>

          <div class="lr-family-card avyaya">
            <div class="lr-fam-head">
              <span class="lr-fam-badge avyaya">${escapeHtml(L('3 · AVYAYA (अव्ययम्)', '೩ · ಅವ್ಯಯ'))}</span>
              <span class="lr-fam-sub">${escapeHtml(L('Unchanging Words & Gerunds', 'ಬದಲಾಗದ ಪದಗಳು · ಪೂರ್ವಕ್ರಿಯೆ'))}</span>
            </div>
            <p>${escapeHtml(L(
              'Never changes for gender, case, or number! Includes connectors (च, तु), negatives (न, मा), emphasis (एव), and "having done..." (-त्वा / -य).',
              'ಲಿಂಗ, ವಿಭಕ್ತಿ, ವಚನಗಳಿಂದ ಎಂದೂ ಬದಲಾಗುವುದಿಲ್ಲ! ಸಂಯೋಜಕಗಳು (ಚ, ತು), ನಿಷೇಧ (ನ, ಮಾ), ಅವಧಾರಣೆ (ಏವ) ಮತ್ತು ಪೂರ್ವಕ್ರಿಯೆ (-ತ್ವಾ / -ಯ) ಇಲ್ಲಿ ಸೇರುತ್ತವೆ.'
            ))}</p>
            <div class="lr-ex-list">
              <div>${refBadge('1.2')} <strong>${escapeHtml(skt('दृष्ट्वा', 'dṛṣṭvā'))}</strong> — ${escapeHtml(L('having seen (-त्वा)', 'ನೋಡಿ (-ತ್ವಾ)'))}</div>
              <div>${refBadge('18.66')} <strong>${escapeHtml(skt('परित्यज्य', 'parityajya'))}</strong> — ${escapeHtml(L('having relinquished (-य)', 'ತ್ಯಜಿಸಿ (-ಯ)'))}</div>
              <div>${refBadge('2.47')} <strong>${escapeHtml(skt('एव', 'eva'))}</strong> — ${escapeHtml(L('only / alone', 'ಮಾತ್ರ / ಏ'))}</div>
            </div>
          </div>
        </div>

        <div class="lr-lab-box">
          <div class="lr-lab-hd">
            <span>${escapeHtml(L('Interactive Color Spotter — Click any word from BG 2.47:', 'ಬಣ್ಣ ಗುರುತಿಸುವ ಅಭ್ಯಾಸ — ೨.೪೭ ರ ಯಾವುದೇ ಪದವನ್ನು ಒತ್ತಿ:'))}</span>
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
            <span>${escapeHtml(L(aw.en, aw.kn))}</span>
          </div>
        </div>
      </section>`;
  }

  /* ===================== STEP 3: 8 VIBHAKTI & KARAKA WHEEL ===================== */
  const VIBHAKTI_DATA = [
    { num: '1', nameEn: 'Prathamā (1st · Nom)', nameKn: 'ಪ್ರಥಮಾ (೧ನೇ)', qEn: 'WHO acts? (Subject)', qKn: 'ಯಾರು? (ಕರ್ತೃ)', vk: '4.7', wordIdx: 8, dev: 'अहम्', iast: 'aham', glossEn: 'I (create Myself)', glossKn: 'ನಾನು (ಸೃಜಿಸುತ್ತೇನೆ)', ch: '4' },
    { num: '2', nameEn: 'Dvitīyā (2nd · Acc)', nameKn: 'ದ್ವಿತೀಯಾ (೨ನೇ)', qEn: 'WHOM / WHAT? (Object)', qKn: 'ಯಾರನ್ನು / ಏನನ್ನು? (ಕರ್ಮ)', vk: '18.66', wordIdx: 2, dev: 'माम्', iast: 'mām', glossEn: 'Me (take refuge in)', glossKn: 'ನನ್ನನ್ನು (ಶರಣು ಹೊಂದು)', ch: '18' },
    { num: '3', nameEn: 'Tṛtīyā (3rd · Inst)', nameKn: 'ತೃತೀಯಾ (೩ನೇ)', qEn: 'BY / WITH what? (Tool)', qKn: 'ಯಾವುದರಿಂದ? (ಕರಣ)', vk: '6.5', wordIdx: 1, dev: 'आत्मना', iast: 'ātmanā', glossEn: 'by the self (lift)', glossKn: 'ತನ್ನಿಂದಲೇ (ಮೇಲೆತ್ತಬೇಕು)', ch: '6' },
    { num: '4', nameEn: 'Caturthī (4th · Dat)', nameKn: 'ಚತುರ್ಥೀ (೪ನೇ)', qEn: 'FOR WHOM / PURPOSE?', qKn: 'ಯಾರಿಗಾಗಿ / ಏತಕ್ಕಾಗಿ? (ಸಂಪ್ರದಾನ)', vk: '4.8', wordIdx: 0, dev: 'परित्राणाय', iast: 'paritrāṇāya', glossEn: 'for the protection (of the good)', glossKn: 'ರಕ್ಷಣೆಗಾಗಿ (ಸಾಧುಗಳ)', ch: '4' },
    { num: '5', nameEn: 'Pañcamī (5th · Abl)', nameKn: 'ಪಂಚಮೀ (೫ನೇ)', qEn: 'FROM WHERE / WHAT?', qKn: 'ಎಲ್ಲಿಂದ / ಯಾವುದರಿಂದ? (ಅಪಾದಾನ)', vk: '18.66', wordIdx: 8, dev: 'सर्वपापेभ्यः', iast: 'sarvapāpebhyaḥ', glossEn: 'from all sins (liberate)', glossKn: 'ಎಲ್ಲಾ ಪಾಪಗಳಿಂದ (ಮುಕ್ತಗೊಳಿಸುವೆ)', ch: '18' },
    { num: '6', nameEn: 'Ṣaṣṭhī (6th · Gen)', nameKn: 'ಷಷ್ಠೀ (೬ನೇ)', qEn: 'WHOSE / OF WHAT?', qKn: 'ಯಾರ / ಯಾವುದರ? (ಸಂಬಂಧ)', vk: '15.15', wordIdx: 0, dev: 'सर्वस्य', iast: 'sarvasya', glossEn: 'of all beings (in the heart)', glossKn: 'ಎಲ್ಲರ (ಹೃದಯದಲ್ಲಿ)', ch: '15' },
    { num: '7', nameEn: 'Saptamī (7th · Loc)', nameKn: 'ಸಪ್ತಮೀ (೭ನೇ)', qEn: 'WHERE / WHEN / IN?', qKn: 'ಎಲ್ಲಿ / ಯಾವಾಗ? (ಅಧಿಕರಣ)', vk: '1.1', wordIdx: 0, dev: 'धर्मक्षेत्रे', iast: 'dharmakṣetre', glossEn: 'in the field of dharma', glossKn: 'ಧರ್ಮಕ್ಷೇತ್ರದಲ್ಲಿ', ch: '1' },
    { num: '8', nameEn: 'Sambodhana (Voc)', nameKn: 'ಸಂಬೋಧನೆ', qEn: 'CALLING! (O ...!)', qKn: 'ಕರೆಯುವುದು! (ಓ ...!)', vk: '2.3', wordIdx: 4, dev: 'पार्थ', iast: 'pārtha', glossEn: 'O Pārtha!', glossKn: 'ಓ ಪಾರ್ಥಾ!', ch: '2' },
  ];

  function renderKarakaSvg() {
    const isKn = state.lang === 'kn';
    const centerTitle = isKn ? 'ಕ್ರಿಯಾಪದ' : 'VERB (क्रिया)';
    const centerSub = isKn ? 'ವಾಕ್ಯದ ಕೇಂದ್ರ' : 'Sentence Hub';
    const spokes = [
      { x: 115, y: 46,  n: isKn ? '೧ · ಕರ್ತೃ' : '1 · Subject',   q: isKn ? 'ಯಾರು?' : 'Who?',        ex: sktMain('अहम्'),          color: '#2b4a7a' },
      { x: 565, y: 46,  n: isKn ? '೨ · ಕರ್ಮ' : '2 · Object',    q: isKn ? 'ಯಾರನ್ನು?' : 'Whom?',     ex: sktMain('माम्'),          color: '#2b4a7a' },
      { x: 90,  y: 128, n: isKn ? '೩ · ಕರಣ' : '3 · Tool',      q: isKn ? 'ಯಾವುದರಿಂದ?' : 'With?',   ex: sktMain('आत्मना'),        color: '#2e6b4a' },
      { x: 590, y: 128, n: isKn ? '೪ · ಸಂಪ್ರದಾನ' : '4 · For',   q: isKn ? 'ಏತಕ್ಕಾಗಿ?' : 'For what?', ex: sktMain('परित्राणाय'),    color: '#7c5218' },
      { x: 90,  y: 210, n: isKn ? '೫ · ಅಪಾದಾನ' : '5 · From',    q: isKn ? 'ಎಲ್ಲಿಂದ?' : 'From?',     ex: sktMain('सर्वपापेभ्यः'),   color: '#9e3a1a' },
      { x: 590, y: 210, n: isKn ? '೬ · ಸಂಬಂಧ' : '6 · Of',       q: isKn ? 'ಯಾರ?' : 'Whose?',        ex: sktMain('सर्वस्य'),        color: '#66337a' },
      { x: 145, y: 284, n: isKn ? '೭ · ಅಧಿಕರಣ' : '7 · Where',   q: isKn ? 'ಎಲ್ಲಿ?' : 'Where?',      ex: sktMain('धर्मक्षेत्रे'),   color: '#2b4a7a' },
      { x: 535, y: 284, n: isKn ? 'ಸಂಬೋಧನೆ' : 'Voc · Call',     q: isKn ? 'ಓ ...!' : 'O ...!',      ex: sktMain('पार्थ'),         color: '#7c5218' },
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

    return `
      <div class="lr-svg-wrap">
        <svg viewBox="0 0 680 330" class="lr-svg" role="img" aria-label="${escapeHtml(L('Vibhakti and Karaka hub-and-spoke diagram around the Verb', 'ಕ್ರಿಯಾಪದದ ಸುತ್ತಲಿನ ಎಂಟು ವಿಭಕ್ತಿ ಪಾತ್ರಗಳ ಚಿತ್ರ'))}">
          ${lines}
          <ellipse cx="${cx}" cy="${cy}" rx="72" ry="38" fill="#faeee9" stroke="#9e3a1a" stroke-width="2.4"/>
          <text x="${cx}" y="${cy - 3}" text-anchor="middle" font-size="14" font-weight="700" fill="#9e3a1a">${escapeHtml(centerTitle)}</text>
          <text x="${cx}" y="${cy + 15}" text-anchor="middle" font-size="11" fill="#6b5a48">${escapeHtml(centerSub)}</text>
          ${nodes}
        </svg>
      </div>`;
  }

  function renderStep3() {
    return `
      <section class="lr-card">
        <div class="lr-step-kicker">${escapeHtml(L('STEP 3 OF 7 · NOUN ENDINGS (VIBHAKTI & KĀRAKA)', 'ಹಂತ ೩ / ೭ · ವಿಭಕ್ತಿ ಮತ್ತು ಕಾರಕ'))}</div>
        <h2 class="lr-h2">${escapeHtml(L('The 8 Visual Roles Around the Verb', 'ಕ್ರಿಯಾಪದದ ಸುತ್ತಲಿನ ೮ ವಿಭಕ್ತಿ ಪಾತ್ರಗಳು'))}</h2>
        <p class="lr-lead">${escapeHtml(L(
          'English uses helper words ("in", "by", "for", "from", "of"). Sanskrit glues that job directly onto the END of the noun. Imagine every sentence as a wheel with the Verb at the hub:',
          'ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಬೇರೆ ಪದಗಳನ್ನು ಬಳಸುವಂತೆ, ಕನ್ನಡ ಮತ್ತು ಸಂಸ್ಕೃತದಲ್ಲಿ ಪದದ ಕೊನೆಗೆ ವಿಭಕ್ತಿ ಪ್ರತ್ಯಯ ಸೇರಿ ಪಾತ್ರವನ್ನು ತಿಳಿಸುತ್ತದೆ. ಪ್ರತಿ ವಾಕ್ಯವನ್ನೂ ಕ್ರಿಯಾಪದ ಕೇಂದ್ರವಿರುವ ಚಕ್ರದಂತೆ ಕಲ್ಪಿಸಿಕೊಳ್ಳಿ:'
        ))}</p>

        ${renderKarakaSvg()}

        <div class="lr-grid-4">
          ${VIBHAKTI_DATA.map(v => `
            <div class="lr-vib-card">
              <div class="lr-vib-top">
                <span class="lr-vib-num">${escapeHtml(fmtNum(v.num))}</span>
                <strong>${escapeHtml(L(v.nameEn, v.nameKn))}</strong>
              </div>
              <div class="lr-vib-q">${escapeHtml(L(v.qEn, v.qKn))}</div>
              <div class="lr-vib-word">${escapeHtml(skt(v.dev, v.iast))}</div>
              <div class="lr-vib-gloss">${escapeHtml(L(v.glossEn, v.glossKn))}</div>
              <div class="lr-vib-foot">${refBtn(v.vk, v.wordIdx)}</div>
            </div>
          `).join('')}
        </div>
      </section>`;
  }

  /* ===================== STEP 4: VERB ANATOMY ===================== */
  function renderStep4() {
    const isKn = state.lang === 'kn';
    const verbs = [
      {
        vk: '4.8', wordIdx: 6,
        form: 'सम्भवामि', iast: 'sambhavāmi',
        pieces: [
          { lblEn: 'Upasarga (Prefix)', lblKn: 'ಉಪಸರ್ಗ', dev: 'सम्', noteEn: 'fully / together', noteKn: 'ಸಮ್ಯಕ್ / ಪೂರ್ಣ' },
          { lblEn: '√Dhātu (Root)', lblKn: 'ಧಾತು', dev: '√भू', noteEn: 'to be / arise', noteKn: 'ಆಗು / ಹುಟ್ಟು' },
          { lblEn: 'Tense Sign', lblKn: 'ವಿಕರಣ', dev: 'अ (लट्)', noteEn: 'Present tense', noteKn: 'ವರ್ತಮಾನ ಕಾಲ' },
          { lblEn: 'Ending', lblKn: 'ತಿಙ್ ಪ್ರತ್ಯಯ', dev: 'मि', noteEn: 'I (1st Sg)', noteKn: 'ನಾನು (ಉತ್ತಮ ಏ.ವ.)' },
        ],
        meaningEn: '"I fully manifest / incarnate" (Ch 4)',
        meaningKn: '«ನಾನು ಅವತರಿಸುತ್ತೇನೆ» (ಅಧ್ಯಾಯ ೪)',
      },
      {
        vk: '3.19', wordIdx: 5,
        form: 'समाचर', iast: 'samācara',
        pieces: [
          { lblEn: 'Upasarga (Prefixes)', lblKn: 'ಉಪಸರ್ಗಗಳು', dev: 'सम् + आ', noteEn: 'thoroughly', noteKn: 'ಚೆನ್ನಾಗಿ' },
          { lblEn: '√Dhātu (Root)', lblKn: 'ಧಾತು', dev: '√चर्', noteEn: 'to practice / act', noteKn: 'ಆಚರಿಸು' },
          { lblEn: 'Mood Sign', lblKn: 'ಲಕಾರ', dev: 'अ (लोट्)', noteEn: 'Imperative command', noteKn: 'ಆಜ್ಞಾರ್ಥ (ಲೋಟ್)' },
          { lblEn: 'Ending', lblKn: 'ತಿಙ್ ಪ್ರತ್ಯಯ', dev: 'हि → ∅', noteEn: 'You! (2nd Sg)', noteKn: 'ನೀನು! (ಮಧ್ಯಮ ಏ.ವ.)' },
        ],
        meaningEn: '"Perform (duty) thoroughly!" (Ch 3)',
        meaningKn: '«ಚೆನ್ನಾಗಿ ಆಚರಿಸು!» (ಅಧ್ಯಾಯ ೩)',
      },
      {
        vk: '18.66', wordIdx: 9,
        form: 'मोक्षयिष्यामि', iast: 'mokṣayiṣyāmi',
        pieces: [
          { lblEn: '√Dhātu (Root)', lblKn: 'ಧಾತು', dev: '√मुच् / मोक्ष्', noteEn: 'release / free', noteKn: 'ಬಿಡುಗಡೆ ಮಾಡು' },
          { lblEn: 'Causative', lblKn: 'ಣಿಚ್ (ಪ್ರೇರಣಾರ್ಥ)', dev: 'अय (णिच्)', noteEn: 'cause to be free', noteKn: 'ಮುಕ್ತಗೊಳಿಸು' },
          { lblEn: 'Future Sign', lblKn: 'ಭವಿಷ್ಯತ್ ಚಿಹ್ನೆ', dev: 'स्य (लृट्)', noteEn: 'will / shall', noteKn: 'ಭವಿಷ್ಯತ್ಕಾಲ (ಲೃಟ್)' },
          { lblEn: 'Ending', lblKn: 'ತಿಙ್ ಪ್ರತ್ಯಯ', dev: 'मि', noteEn: 'I (1st Sg)', noteKn: 'ನಾನು (ಉತ್ತಮ ಏ.ವ.)' },
        ],
        meaningEn: '"I shall liberate (you)" (Ch 18)',
        meaningKn: '«ನಾನು ಬಿಡುಗಡೆಗೊಳಿಸುತ್ತೇನೆ» (ಅಧ್ಯಾಯ ೧೮)',
      },
    ];

    const lakaras = [
      { key: 'लङ्', en: 'Past (लङ् · Laṅ)', kn: 'ಭೂತಕಾಲ (ಲಙ್)', cueEn: 'Look for prefix अ- at the start!', cueKn: 'ಆರಂಭದಲ್ಲಿ ಅ- (ಅಟ್) ಗಮನಿಸಿ!', exDev: 'अकुर्वत', exIast: 'akurvata', trEn: 'they did', trKn: 'ಮಾಡಿದರು', vk: '1.1', wordIdx: 9 },
      { key: 'लट्', en: 'Present (लट् · Laṭ)', kn: 'ವರ್ತಮಾನ (ಲಟ್)', cueEn: 'Endings -ति / -सि / -मि', cueKn: '-ತಿ / -ಸಿ / -ಮಿ ಪ್ರತ್ಯಯಗಳು', exDev: 'वहामि', exIast: 'vahāmi', trEn: 'I carry / provide', trKn: 'ನಾನು ವಹಿಸುತ್ತೇನೆ', vk: '9.22', wordIdx: 9 },
      { key: 'लृट्', en: 'Future (लृट् · Lṛṭ)', kn: 'ಭವಿಷ್ಯತ್ (ಲೃಟ್)', cueEn: 'Look for -स्य- / -ष्य- inside!', cueKn: 'ಒಳಗೆ -ಸ್ಯ- / -ಷ್ಯ- ಗಮನಿಸಿ!', exDev: 'मोक्षयिष्यामि', exIast: 'mokṣayiṣyāmi', trEn: 'I shall liberate', trKn: 'ಬಿಡುಗಡೆಗೊಳಿಸುವೆನು', vk: '18.66', wordIdx: 9 },
      { key: 'लोट्', en: 'Command (लोट् · Loṭ)', kn: 'ಆಜ್ಞಾರ್ಥ (ಲೋಟ್)', cueEn: 'Direct command / blessing (-तु / -स्व / stem)', cueKn: 'ಆಜ್ಞೆ ಅಥವಾ ಹಾರೈಕೆ (-ತು / -ಸ್ವ)', exDev: 'व्रज', exIast: 'vraja', trEn: 'go! take refuge!', trKn: 'ಹೊಂದು / ಬಾ!', vk: '18.66', wordIdx: 5 },
      { key: 'विधिलिङ्', en: 'Should (विधिलिङ्)', kn: 'ವಿಧ್ಯರ್ಥ (ವಿಧಿಲಿಙ್)', cueEn: 'Look for -एत् / -ईत ("should / ought")', cueKn: '-ಏತ್ / -ಈತ («ಮಾಡಬೇಕು»)', exDev: 'उद्धरेत्', exIast: 'uddharet', trEn: 'one should lift up', trKn: 'ಮೇಲೆತ್ತಬೇಕು', vk: '6.5', wordIdx: 0 },
    ];

    return `
      <section class="lr-card">
        <div class="lr-step-kicker">${escapeHtml(L('STEP 4 OF 7 · VERB ANATOMY (TIṄANTA)', 'ಹಂತ ೪ / ೭ · ಕ್ರಿಯಾಪದದ ಒಳರಚನೆ'))}</div>
        <h2 class="lr-h2">${escapeHtml(L('Decode Any Sanskrit Verb Like 4 LEGO Blocks', 'ಯಾವುದೇ ಕ್ರಿಯಾಪದವನ್ನು ೪ ಭಾಗಗಳಾಗಿ ಬಿಡಿಸಿ ಓದಿ'))}</h2>
        <p class="lr-lead">${escapeHtml(L(
          'A Sanskrit verb looks long only because it packs prefix + root + tense + subject into one word. Snap it into its 4 visual blocks and the meaning pops right out:',
          'ಸಂಸ್ಕೃತ ಕ್ರಿಯಾಪದವು ಉಪಸರ್ಗ + ಧಾತು + ಕಾಲಚಿಹ್ನೆ + ಪುರುಷಪ್ರತ್ಯಯ ಎಲ್ಲವನ್ನೂ ಒಂದೇ ಪದದಲ್ಲಿ ಒಳಗೊಂಡಿರುತ್ತದೆ. ಅದನ್ನು ೪ ತುಂಡುಗಳಾಗಿ ನೋಡಿದರೆ ಅರ್ಥ ತಕ್ಷಣ ಹೊಳೆಯುತ್ತದೆ:'
        ))}</p>

        <div class="lr-verb-stack">
          ${verbs.map(vb => `
            <div class="lr-verb-row">
              <div class="lr-verb-pieces">
                ${vb.pieces.map((p, idx) => `
                  ${idx > 0 ? '<span class="lr-plus">+</span>' : ''}
                  <div class="lr-lego b${idx}">
                    <span class="lr-lego-lbl">${escapeHtml(L(p.lblEn, p.lblKn))}</span>
                    <strong>${escapeHtml(sktMain(p.dev))}</strong>
                    <small>${escapeHtml(L(p.noteEn, p.noteKn))}</small>
                  </div>
                `).join('')}
                <span class="lr-plus">=</span>
                <div class="lr-lego result">
                  <span class="lr-lego-lbl">${escapeHtml(L('Result', 'ಪೂರ್ಣ ಪದ'))}</span>
                  <strong>${escapeHtml(skt(vb.form, vb.iast))}</strong>
                  <small>${escapeHtml(L(vb.meaningEn, vb.meaningKn))}</small>
                </div>
              </div>
              <div class="lr-verb-act">${refBtn(vb.vk, vb.wordIdx)}</div>
            </div>
          `).join('')}
        </div>

        <div class="lr-callout">
          <strong>${escapeHtml(L('Visual Tip — The 3 Puruṣas (Persons) Order:', 'ಮುಖ್ಯ ಗಮನಿಸಿ — ಮೂರು ಪುರುಷಗಳ ಕ್ರಮ:'))}</strong>
          <div class="lr-grid-3" style="margin-top:8px">
            <div class="lr-mini-box">
              <strong>${escapeHtml(L('उत्तमपुरुषः (Uttama = I / We)', 'ಉತ್ತಮ ಪುರುಷ (ನಾನು / ನಾವು)'))}</strong>
              <div>${escapeHtml(L('Endings: -मि / -वः / -मः · e.g.', 'ಪ್ರತ್ಯಯ: -ಮಿ / -ವಃ / -ಮಃ · ಉದಾ:'))} <b>${escapeHtml(sktMain('वहामि'))}</b> ${refBadge('9.22')}</div>
            </div>
            <div class="lr-mini-box">
              <strong>${escapeHtml(L('मध्यमपुरुषः (Madhyama = You)', 'ಮಧ್ಯಮ ಪುರುಷ (ನೀನು / ನೀವು)'))}</strong>
              <div>${escapeHtml(L('Endings: -सि / -थः / -थ · e.g.', 'ಪ್ರತ್ಯಯ: -ಸಿ / -ಥಃ / -ಥ · ಉದಾ:'))} <b>${escapeHtml(sktMain('व्रज'))}</b> ${refBadge('18.66')}</div>
            </div>
            <div class="lr-mini-box">
              <strong>${escapeHtml(L('प्रथमपुरुषः (Prathama = He / She / They)', 'ಪ್ರಥಮ ಪುರುಷ (ಅವನು / ಅವಳು / ಅವರು)'))}</strong>
              <div>${escapeHtml(L('In Sanskrit, "first" means 3rd person! e.g.', 'ಸಂಸ್ಕೃತದಲ್ಲಿ ಪ್ರಥಮ ಪುರುಷ ಎಂದರೆ ಅನ್ಯಪುರುಷ! ಉದಾ:'))} <b>${escapeHtml(sktMain('अकुर्वत'))}</b> ${refBadge('1.1')}</div>
            </div>
          </div>
        </div>

        <h3 class="lr-h3">${escapeHtml(L('The 5 Most Common Lakāras (Tenses & Moods) in the Gītā', 'ಗೀತೆಯಲ್ಲಿ ಅತಿ ಹೆಚ್ಚು ಬಳಕೆಯಾಗುವ ೫ ಲಕಾರಗಳು (ಕಾಲ ಮತ್ತು ಭಾವ)'))}</h3>
        <div class="lr-grid-5">
          ${lakaras.map(lk => `
            <div class="lr-lak-card">
              <div class="lr-lak-title">${escapeHtml(L(lk.en, lk.kn))}</div>
              <div class="lr-lak-cue">${escapeHtml(L(lk.cueEn, lk.cueKn))}</div>
              <div class="lr-lak-ex">${escapeHtml(skt(lk.exDev, lk.exIast))}</div>
              <div class="lr-lak-tr">${escapeHtml(L(lk.trEn, lk.trKn))}</div>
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
        titleEn: '1 · Svara Sandhi (Vowel + Vowel)', titleKn: '೧ · ಸ್ವರಸಂಧಿ (ಸ್ವರ + ಸ್ವರ)',
        descEn: 'When two vowels collide across words, they blend smoothly like watercolors.',
        descKn: 'ಎರಡು ಸ್ವರಗಳು ಪಕ್ಕಪಕ್ಕ ಬಂದಾಗ ಸುಗಮ ಉಚ್ಚಾರಣೆಗಾಗಿ ಒಂದಾಗಿ ಬೆರೆಯುತ್ತವೆ.',
        items: [
          { formulaEn: 'अ/आ + अ/आ → आ', formulaKn: 'ಅ/ಆ + ಅ/ಆ → ಆ', nameEn: 'Savarṇa-dīrgha (6.1.101)', nameKn: 'ಸವರ್ಣದೀರ್ಘ (೬.೧.೧೦೧)', split: 'च + अहम्', joined: 'चाहम्', vk: '15.15' },
          { formulaEn: 'अ/आ + इ/ई → ए', formulaKn: 'ಅ/ಆ + ಇ/ಈ → ಏ', nameEn: 'Guṇa (6.1.87)', nameKn: 'ಗುಣ ಸಂಧಿ (೬.೧.೮೭)', split: 'तव + इदम्', joined: 'तवेदम्', vk: '11.20' },
          { formulaEn: 'अ/आ + ए/ऐ → ऐ', formulaKn: 'ಅ/ಆ + ಏ/ಐ → ಐ', nameEn: 'Vṛddhi (6.1.88)', nameKn: 'ವೃದ್ಧಿ ಸಂಧಿ (೬.೧.೮೮)', split: 'च + एव', joined: 'चैव', vk: '1.1' },
          { formulaEn: 'इ/ई + other vowel → य्', formulaKn: 'ಇ/ಈ + ಭಿನ್ನಸ್ವರ → ಯ್', nameEn: 'Yaṇ (6.1.77)', nameKn: 'ಯಣ್ ಸಂಧಿ (೬.೧.೭೭)', split: 'कर्मणि + एव', joined: 'कर्मण्येव', vk: '2.47' },
        ],
      },
      {
        titleEn: '2 · Vyañjana Sandhi (Consonant)', titleKn: '೨ · ವ್ಯಂಜನಸಂಧಿ (ವ್ಯಂಜನ ಬದಲಾವಣೆ)',
        descEn: 'Final consonants soften or assimilate to match the next consonant.',
        descKn: 'ಪದದ ಕೊನೆಯ ವ್ಯಂಜನವು ಮುಂದಿನ ಅಕ್ಷರಕ್ಕೆ ಹೊಂದಿಕೊಳ್ಳಲು ಮೃದುವಾಗುತ್ತದೆ ಅಥವಾ ಬದಲಾಗುತ್ತದೆ.',
        items: [
          { formulaEn: 'म् + consonant → ं', formulaKn: 'ಮ್ + ವ್ಯಂಜನ → ಂ', nameEn: 'Anusvāra (8.3.23)', nameKn: 'ಅನುಸ್ವಾರ ಸಂಧಿ (೮.೩.೨೩)', split: 'शरणम् + व्रज', joined: 'शरणं व्रज', vk: '18.66' },
          { formulaEn: 'त् + vowel/voiced → द्', formulaKn: 'ತ್ + ಸ್ವರ/ಘೋಷ → ದ್', nameEn: 'Jaśtva Voicing (8.2.39)', nameKn: 'ಜಶ್ತ್ವ ಸಂಧಿ (೮.೨.೩೯)', split: 'तत् + अस्माकम्', joined: 'तदस्माकम्', vk: '1.10' },
          { formulaEn: 'न् + त/थ → ंस्त्', formulaKn: 'ನ್ + ತ/ಥ → ಂಸ್ತ್', nameEn: 'Naśchavyapraśān (8.3.7)', nameKn: 'ರುತ್ವ + ಸತ್ವ (೮.೩.೭)', split: 'अर्थकामान् + तु', joined: 'अर्थकामांस्तु', vk: '2.5' },
        ],
      },
      {
        titleEn: '3 · Visarga Sandhi (Final ः)', titleKn: '೩ · ವಿಸರ್ಗಸಂಧಿ (ಕೊನೆಯ ಃ)',
        descEn: 'The breathy visarga (ः) transforms into ओ, र्, स्/श्, or drops depending on what follows!',
        descKn: 'ಪದಾಂತ ವಿಸರ್ಗವು (ಃ) ಮುಂದಿನ ಅಕ್ಷರಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಓ, ರ್, ಸ್/ಶ್ ಆಗುತ್ತದೆ ಅಥವಾ ಲೋಪವಾಗುತ್ತದೆ.',
        items: [
          { formulaEn: 'अः + voiced → ओ', formulaKn: 'ಅಃ + ಘೋಷ → ಓ', nameEn: 'Utva + Guṇa (6.1.114)', nameKn: 'ಉತ್ವ + ಗುಣ (೬.೧.೧೧೪)', split: 'सर्वपापेभ्यः + मोक्षयिष्यामि', joined: 'सर्वपापेभ्यो मोक्षयिष्यामि', vk: '18.66' },
          { formulaEn: 'इः/उः + voiced → र्', formulaKn: 'ಇಃ/ಉಃ + ಘೋಷ → ರ್', nameEn: 'Repha (8.2.66)', nameKn: 'ವಿಸರ್ಗ ರೇಫ (೮.೨.೬೬)', split: 'स्मृतिः + ज्ञानम्', joined: 'स्मृतिर्ज्ञानम्', vk: '15.15' },
          { formulaEn: 'ः + च/छ → श्', formulaKn: 'ಃ + ಚ/ಛ → ಶ್', nameEn: 'Satva + Ścutva (8.3.34)', nameKn: 'ಸತ್ವ + ಶ್ಚುತ್ವ (೮.೩.೩೪)', split: 'वेदैः + च', joined: 'वेदैश्च', vk: '15.15' },
        ],
      },
    ];

    return `
      <section class="lr-card">
        <div class="lr-step-kicker">${escapeHtml(L('STEP 5 OF 7 · SOUND MERGERS (SANDHI)', 'ಹಂತ ೫ / ೭ · ಸಂಧಿ ನಿಯಮಗಳು'))}</div>
        <h2 class="lr-h2">${escapeHtml(L('Sandhi Visualized: Sound Math at Word Boundaries', 'ಸಂಧಿ ದೃಶ್ಯರೂಪ: ಎರಡು ಪದಗಳು ಸೇರುವಾಗ ಆಗುವ ಧ್ವನಿ ಬದಲಾವಣೆ'))}</h2>
        <p class="lr-lead">${escapeHtml(L(
          'Sandhi is simply natural mouth-physics: speaking two words smoothly without pausing. Just 10 core patterns cover over 85% of the entire Bhagavad Gītā!',
          'ಸಂಧಿ ಎಂದರೆ ನಿಲ್ಲಿಸದೆ ಸರಾಗವಾಗಿ ಉಚ್ಚರಿಸುವಾಗ ಆಗುವ ಸಹಜ ಧ್ವನಿಬದಲಾವಣೆ. ಕೇವಲ ೧೦ ಮುಖ್ಯ ಸೂತ್ರಗಳನ್ನು ಅರಿತರೆ ಭಗವದ್ಗೀತೆಯ ೮೫% ಕ್ಕೂ ಹೆಚ್ಚು ಸಂಧಿಗಳು ಸುಲಭವಾಗಿ ಅರ್ಥವಾಗುತ್ತವೆ!'
        ))}</p>

        ${groups.map(gr => `
          <div class="lr-sandhi-group">
            <h3 class="lr-h3">${escapeHtml(L(gr.titleEn, gr.titleKn))}</h3>
            <p class="lr-subp">${escapeHtml(L(gr.descEn, gr.descKn))}</p>
            <div class="lr-sandhi-grid">
              ${gr.items.map(it => `
                <div class="lr-sandhi-card">
                  <div class="lr-formula-badge">${escapeHtml(L(it.formulaEn, it.formulaKn))}</div>
                  <div class="lr-sandhi-eq">
                    <span class="lr-sp">${escapeHtml(sktMain(it.split))}</span>
                    <span class="lr-arrow">→</span>
                    <strong class="lr-jn">${escapeHtml(sktMain(it.joined))}</strong>
                  </div>
                  <div class="lr-sandhi-foot">
                    <span>${escapeHtml(L(it.nameEn, it.nameKn))}</span>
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
        bossEn: '[1st BOSS] + 2nd', bossKn: '[ಮೊದಲ ಪದ ಪ್ರಧಾನ] + ೨ನೇ ಪದ',
        nameEn: '1 · Avyayībhāva (Adverbial)', nameKn: '೧ · ಅವ್ಯಯೀಭಾವ ಸಮಾಸ',
        ruleEn: '1st word (an indeclinable like यथा / प्रति) leads; the whole compound acts as an adverb.',
        ruleKn: 'ಪೂರ್ವಪದ (ಅವ್ಯಯ) ಪ್ರಧಾನವಾಗಿರುತ್ತದೆ; ಇಡೀ ಸಮಸ್ತಪದವು ಅವ್ಯಯವಾಗಿ ಬಳಕೆಯಾಗುತ್ತದೆ.',
        examples: [
          { comp: 'यथाभागम्', vig: 'भागम् अनतिक्रम्य', meanEn: 'according to one\'s assigned division', meanKn: 'ತಮ್ಮ ತಮ್ಮ ಹಂಚಿದ ಭಾಗದ ಪ್ರಕಾರ', vk: '1.11' },
        ],
      },
      {
        bossEn: '1st + [2nd BOSS]', bossKn: '೧ನೇ ಪದ + [ಎರಡನೇ ಪದ ಪ್ರಧಾನ]',
        nameEn: '2 · Tatpuruṣa Family (Includes Karmadhāraya, Nañ, Upapada)', nameKn: '೨ · ತತ್ಪುರುಷ ಕುಟುಂಬ (ಕರ್ಮಧಾರಯ, ನಞ್, ಉಪಪದ)',
        ruleEn: '2nd word is the boss; the 1st word narrows/describes it (case relation, adjective, "not", or object of a root).',
        ruleKn: 'ಉತ್ತರಪದ (ಎರಡನೇ ಪದ) ಪ್ರಧಾನವಾಗಿರುತ್ತದೆ; ಪೂರ್ವಪದವು ಅದನ್ನು ವಿವರಿಸುತ್ತದೆ.',
        examples: [
          { comp: 'धर्मक्षेत्रे', vig: 'धर्मस्य क्षेत्रम्, तस्मिन्', meanEn: 'in the field of dharma (Ṣaṣṭhī-tatpuruṣa)', meanKn: 'ಧರ್ಮದ ಕ್ಷೇತ್ರದಲ್ಲಿ (ಷಷ್ಠೀ ತತ್ಪುರುಷ)', vk: '1.1' },
          { comp: 'मणिगणाः', vig: 'मणीनां गणाः', meanEn: 'clusters of gems (Ṣaṣṭhī-tatpuruṣa)', meanKn: 'ಮಣಿಗಳ ಸಮೂಹ (ಷಷ್ಠೀ ತತ್ಪುರುಷ)', vk: '7.7' },
          { comp: 'अद्वेष्टा', vig: 'न द्वेष्टा', meanEn: 'non-hater (Nañ-tatpuruṣa)', meanKn: 'ದ್ವೇಷವಿಲ್ಲದವನು (ನಞ್ ತತ್ಪುರುಷ)', vk: '12.13' },
          { comp: 'वेदवित्', vig: 'वेदं वेत्ति इति', meanEn: 'knower of the Veda (Upapada-tatpuruṣa)', meanKn: 'ವೇದವನ್ನು ತಿಳಿದವನು (ಉಪಪದ ತತ್ಪುರುಷ)', vk: '15.15' },
        ],
      },
      {
        bossEn: '[1st BOSS] + [2nd BOSS]', bossKn: '[ಎರಡೂ ಪದಗಳು ಸಮಾನ ಪ್ರಧಾನ]',
        nameEn: '3 · Dvandva (Paired "A and B")', nameKn: '೩ · ದ್ವಂದ್ವ ಸಮಾಸ («ಮತ್ತು» ಜೋಡಿ)',
        ruleEn: 'Both words carry equal weight, joined by an invisible "च" (and).',
        ruleKn: 'ಎರಡೂ ಪದಗಳಿಗೆ ಸಮಾನ ಪ್ರಾಧಾನ್ಯ; ನಡುವೆ «ಚ» (ಮತ್ತು) ಅಡಗಿರುತ್ತದೆ.',
        examples: [
          { comp: 'सुखदुःखे', vig: 'सुखं च दुःखं च इति', meanEn: 'pleasure and pain (Dual)', meanKn: 'ಸುಖ ಮತ್ತು ದುಃಖ (ದ್ವಿವಚನ)', vk: '2.38' },
        ],
      },
      {
        bossEn: '1st + 2nd → [3rd OUTSIDE BOSS]', bossKn: '೧ನೇ + ೨ನೇ → [ಹೊರಗಿನ ೩ನೇ ವ್ಯಕ್ತಿ ಪ್ರಧಾನ]',
        nameEn: '4 · Bahuvrīhi (Possessive "Whose... Is...")', nameKn: '೪ · ಬಹುವ್ರೀಹಿ ಸಮಾಸ (ಅನ್ಯಪದಾರ್ಥ ಪ್ರಧಾನ)',
        ruleEn: 'Neither word is the boss — together they act as an adjective pointing to SOMEONE ELSE ("one whose X is Y")!',
        ruleKn: 'ಒಳಗಿನ ಯಾವ ಪದವೂ ಪ್ರಧಾನವಲ್ಲ — ಎರಡೂ ಸೇರಿ ಹೊರಗಿನ ಬೇರೊಬ್ಬ ವ್ಯಕ್ತಿಯನ್ನು («ಯಾವನಿಗೆ ... ಇದೆಯೋ ಅವನು») ಸೂಚಿಸುತ್ತವೆ!',
        examples: [
          { comp: 'स्थितप्रज्ञस्य', vig: 'स्थिता प्रज्ञा यस्य सः, तस्य', meanEn: 'of one whose wisdom is steady', meanKn: 'ಪ್ರಜ್ಞೆಯು ಸ್ಥಿರವಾಗಿರುವವನ', vk: '2.54' },
          { comp: 'महेष्वासाः', vig: 'महान् इष्वासः येषां ते', meanEn: 'those who wield mighty bows (great archers)', meanKn: 'ದೊಡ್ಡ ಬಿಲ್ಲುಗಳನ್ನು ಉಳ್ಳವರು', vk: '1.4' },
        ],
      },
    ];

    return `
      <section class="lr-card">
        <div class="lr-step-kicker">${escapeHtml(L('STEP 6 OF 7 · COMPOUND WORDS (SAMĀSA)', 'ಹಂತ ೬ / ೭ · ಸಮಾಸ ವಿಗ್ರಹ'))}</div>
        <h2 class="lr-h2">${escapeHtml(L('Unpacking Samāsas: Just Ask "Which Word Is the Boss?"', 'ಸಮಾಸಗಳನ್ನು ಬಿಡಿಸುವ ಸುಲಭ ದಾರಿ: «ಯಾವ ಪದ ಪ್ರಧಾನ?» ಎಂದು ಕೇಳಿ'))}</h2>
        <p class="lr-lead">${escapeHtml(L(
          'Sanskrit loves compressing whole phrases into one compound word (Samāsa). To identify any compound instantly, look at which member holds the main meaning:',
          'ಸಂಸ್ಕೃತವು ಹಲವು ಪದಗಳನ್ನು ಸೇರಿಸಿ ಒಂದೇ ಸುಂದರ ಸಮಸ್ತಪದ ಮಾಡುತ್ತದೆ. ಯಾವುದೇ ಸಮಾಸವನ್ನು ಗುರುತಿಸಲು «ಇದರಲ್ಲಿ ಯಾವ ಪದ ಮುಖ್ಯ?» ಎಂದು ನೋಡಿದರೆ ಸಾಕು:'
        ))}</p>

        <div class="lr-samasa-stack">
          ${fams.map(f => `
            <div class="lr-samasa-box">
              <div class="lr-samasa-hd">
                <strong>${escapeHtml(L(f.nameEn, f.nameKn))}</strong>
                <span class="lr-boss-pill">${escapeHtml(L(f.bossEn, f.bossKn))}</span>
              </div>
              <p class="lr-subp">${escapeHtml(L(f.ruleEn, f.ruleKn))}</p>
              <div class="lr-sam-ex-grid">
                ${f.examples.map(ex => `
                  <div class="lr-sam-ex">
                    <div class="lr-sam-eq">
                      <strong>${escapeHtml(sktMain(ex.comp))}</strong>
                      <span class="lr-arrow">→</span>
                      <span>${escapeHtml(sktMain(ex.vig))}</span>
                    </div>
                    <div class="lr-sam-foot">
                      <span>${escapeHtml(L(ex.meanEn, ex.meanKn))}</span>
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
      qEn: 'In BG 1.1, धर्मक्षेत्रे (dharmakṣetre — "in the field of dharma") ends in -ए. Which Vibhakti (case) answers "WHERE?"',
      qKn: '೧.೧ ರಲ್ಲಿ ಧರ್ಮಕ್ಷೇತ್ರೇ («ಧರ್ಮಕ್ಷೇತ್ರದಲ್ಲಿ») ಎಂಬ ಪದವು «ಎಲ್ಲಿ?» ಎಂಬ ಪ್ರಶ್ನೆಗೆ ಉತ್ತರಿಸುತ್ತದೆ. ಇದು ಯಾವ ವಿಭಕ್ತಿ?',
      opts: [
        { en: 'Prathamā (1st · Subject)', kn: 'ಪ್ರಥಮಾ ವಿಭಕ್ತಿ (ಕರ್ತೃ)' },
        { en: 'Saptamī (7th · Locative / Locus)', kn: 'ಸಪ್ತಮೀ ವಿಭಕ್ತಿ (ಅಧಿಕರಣ)' },
        { en: 'Pañcamī (5th · Ablative / From)', kn: 'ಪಂಚಮೀ ವಿಭಕ್ತಿ (ಅಪಾದಾನ)' },
      ],
      ans: 1,
      expEn: 'Correct! Saptamī (7th case) marks location ("in / on / at"). धर्मक्षेत्रे = "in the field of dharma".',
      expKn: 'ಸರಿ! ಸಪ್ತಮೀ ವಿಭಕ್ತಿಯು ಸ್ಥಳ/ಅಧಿಕರಣವನ್ನು («-ಅಲ್ಲಿ») ಸೂಚಿಸುತ್ತದೆ. ಧರ್ಮಕ್ಷೇತ್ರೇ = «ಧರ್ಮಕ್ಷೇತ್ರದಲ್ಲಿ».',
    },
    {
      vk: '18.66',
      qEn: 'In BG 18.66, मोक्षयिष्यामि (mokṣayiṣyāmi — "I shall liberate") has -ष्य- and ends in -मि. What tense and person is it?',
      qKn: '೧೮.೬೬ ರಲ್ಲಿ ಮೋಕ್ಷಯಿಷ್ಯಾಮಿ («ನಾನು ಬಿಡುಗಡೆಗೊಳಿಸುತ್ತೇನೆ») ಪದದಲ್ಲಿ -ಷ್ಯ- ಮತ್ತು ಕೊನೆಯಲ್ಲಿ -ಮಿ ಇದೆ. ಇದು ಯಾವ ಕಾಲ ಮತ್ತು ಪುರುಷ?',
      opts: [
        { en: 'Future (लृट्) · Uttama Puruṣa (I)', kn: 'ಭವಿಷ್ಯತ್ಕಾಲ (ಲೃಟ್) · ಉತ್ತಮ ಪುರುಷ (ನಾನು)' },
        { en: 'Past (लङ्) · Prathama Puruṣa (He)', kn: 'ಭೂತಕಾಲ (ಲಙ್) · ಪ್ರಥಮ ಪುರುಷ (ಅವನು)' },
        { en: 'Imperative (लोट्) · Madhyama Puruṣa (You)', kn: 'ಆಜ್ಞಾರ್ಥ (ಲೋಟ್) · ಮಧ್ಯಮ ಪುರುಷ (ನೀನು)' },
      ],
      ans: 0,
      expEn: 'Spot on! -स्य-/-ष्य- signals Future (लृट्), and -मि signals Uttama Puruṣa Singular ("I").',
      expKn: 'ಅದ್ಭುತ! -ಸ್ಯ-/-ಷ್ಯ- ಭವಿಷ್ಯತ್ಕಾಲವನ್ನು (ಲೃಟ್) ಮತ್ತು -ಮಿ ಉತ್ತಮ ಪುರುಷ ಏಕವಚನವನ್ನು («ನಾನು») ಸೂಚಿಸುತ್ತದೆ.',
    },
    {
      vk: '2.47',
      qEn: 'In BG 2.47, कर्मणि + एव merges into कर्मण्येव (karmaṇyeva). Why did इ turn into य्?',
      qKn: '೨.೪೭ ರಲ್ಲಿ ಕರ್ಮಣಿ + ಏವ ಸೇರಿ ಕರ್ಮಣ್ಯೇವ ಆಗುತ್ತದೆ. ಇಕಾರವು ಯ್ ಆಗಲು ಕಾರಣ ಯಾವ ಸಂಧಿ?',
      opts: [
        { en: 'Vṛddhi Sandhi (6.1.88)', kn: 'ವೃದ್ಧಿ ಸಂಧಿ (೬.೧.೮೮)' },
        { en: 'Yaṇ Sandhi — इको यणचि (6.1.77)', kn: 'ಯಣ್ ಸಂಧಿ — ಇಕೋ ಯಣಚಿ (೬.೧.೭೭)' },
        { en: 'Visarga Sandhi (8.3.34)', kn: 'ವಿಸರ್ಗ ಸಂಧಿ (೮.೩.೩೪)' },
      ],
      ans: 1,
      expEn: 'Right! By इको यणचि (6.1.77), इ/ई before a dissimilar vowel (ए) becomes य्.',
      expKn: 'ಸರಿ! ಇಕೋ ಯಣಚಿ (೬.೧.೭೭) ಸೂತ್ರದಂತೆ ಇ/ಈ ಮುಂದೆ ಭಿನ್ನ ಸ್ವರ (ಏ) ಬಂದಾಗ ಯ್ ಆಗುತ್ತದೆ.',
    },
    {
      vk: '2.54',
      qEn: 'In BG 2.54, स्थितप्रज्ञस्य ("of one whose wisdom is steady") points to a PERSON outside the two words. Which Samāsa is this?',
      qKn: '೨.೫೪ ರಲ್ಲಿ ಸ್ಥಿತಪ್ರಜ್ಞಸ್ಯ («ಯಾವನ ಪ್ರಜ್ಞೆ ಸ್ಥಿರವಾಗಿದೆಯೋ ಅವನ») ಎಂಬ ಪದವು ಹೊರಗಿನ ವ್ಯಕ್ತಿಯನ್ನು ಸೂಚಿಸುತ್ತದೆ. ಇದು ಯಾವ ಸಮಾಸ?',
      opts: [
        { en: 'Dvandva ("A and B")', kn: 'ದ್ವಂದ್ವ ಸಮಾಸ' },
        { en: 'Avyayībhāva (Adverbial)', kn: 'ಅವ್ಯಯೀಭಾವ ಸಮಾಸ' },
        { en: 'Bahuvrīhi (3rd-party possessive)', kn: 'ಬಹುವ್ರೀಹಿ ಸಮಾಸ (ಅನ್ಯಪದಾರ್ಥ ಪ್ರಧಾನ)' },
      ],
      ans: 2,
      expEn: 'Exactly! Whenever a compound means "one whose X is Y", it is a Bahuvrīhi.',
      expKn: 'ಸರಿ! «ಯಾವನಿಗೆ ಆ ಗುಣವು ಇದೆಯೋ ಅವನು» ಎಂಬ ಅನ್ಯಪದಾರ್ಥ ಬರುವಾಗ ಅದು ಬಹುವ್ರೀಹಿ ಸಮಾಸ.',
    },
    {
      vk: '18.66',
      qEn: 'In BG 18.66, परित्यज्य ("having completely relinquished") never changes for gender or number. Which color family is it?',
      qKn: '೧೮.೬೬ ರಲ್ಲಿ ಪರಿತ್ಯಜ್ಯ («ಸಂಪೂರ್ಣವಾಗಿ ತ್ಯಜಿಸಿ») ಪದವು ಲಿಂಗ-ವಚನದಿಂದ ಬದಲಾಗುವುದಿಲ್ಲ. ಇದು ಯಾವ ವರ್ಗಕ್ಕೆ ಸೇರುತ್ತದೆ?',
      opts: [
        { en: 'Avyaya (Green — Indeclinable / Prefixed Absolutive)', kn: 'ಅವ್ಯಯ (ಹಸಿರು — ಲ್ಯಬಂತ ಪೂರ್ವಕಾಲಿಕ ಕ್ರಿಯೆ)' },
        { en: 'Tiṅanta (Red — Finite Verb)', kn: 'ತಿಙಂತ (ಕೆಂಪು — ಪೂರ್ಣ ಕ್ರಿಯಾಪದ)' },
        { en: 'Subanta (Blue — Noun)', kn: 'ಸುಬಂತ (ನೀಲಿ — ನಾಮಪದ)' },
      ],
      ans: 0,
      expEn: 'Yes! Words ending in -त्वा (दृष्ट्वा) or -य with a prefix (परित्यज्य) are Avyayas expressing a prior action.',
      expKn: 'ಹೌದು! -ತ್ವಾ (ದೃಷ್ಟ್ವಾ) ಅಥವಾ ಉಪಸರ್ಗಸಹಿತ -ಯ (ಪರಿತ್ಯಜ್ಯ) ಅಂತದ ಪದಗಳು ಪೂರ್ವಕಾಲಿಕ ಕ್ರಿಯೆ ತೋರಿಸುವ ಅವ್ಯಯಗಳು.',
    },
  ];

  function renderBg65Svg() {
    const isKn = state.lang === 'kn';
    return `
      <div class="lr-svg-wrap">
        <svg viewBox="0 0 680 220" class="lr-svg" role="img" aria-label="${escapeHtml(L('Visual sentence diagram of BG 6.5', '೬.೫ ಶ್ಲೋಕದ ವಾಕ್ಯ ರಚನಾ ಚಿತ್ರ'))}">
          <line x1="210" y1="74" x2="120" y2="145" stroke="#2e6b4a" stroke-width="2" stroke-dasharray="4 3"/>
          <line x1="210" y1="74" x2="300" y2="145" stroke="#2b4a7a" stroke-width="2" stroke-dasharray="4 3"/>
          <line x1="510" y1="74" x2="430" y2="145" stroke="#2e6b4a" stroke-width="2" stroke-dasharray="4 3"/>
          <line x1="510" y1="74" x2="585" y2="145" stroke="#2b4a7a" stroke-width="2" stroke-dasharray="4 3"/>

          <rect x="120" y="24" width="180" height="52" rx="10" fill="#faeee9" stroke="#9e3a1a" stroke-width="2"/>
          <text x="210" y="46" text-anchor="middle" font-size="14" font-weight="700" fill="#9e3a1a">${escapeHtml(sktMain('उद्धरेत्'))}</text>
          <text x="210" y="64" text-anchor="middle" font-size="11" fill="#6b5a48">${escapeHtml(L('Verb 1 · Vidhiliṅ ("should lift")', 'ಕ್ರಿಯೆ ೧ · ವಿಧಿಲಿಙ್ (ಮೇಲೆತ್ತಬೇಕು)'))}</text>

          <rect x="420" y="24" width="180" height="52" rx="10" fill="#faeee9" stroke="#9e3a1a" stroke-width="2"/>
          <text x="510" y="46" text-anchor="middle" font-size="14" font-weight="700" fill="#9e3a1a">${escapeHtml(sktMain('अवसादयेत्'))}</text>
          <text x="510" y="64" text-anchor="middle" font-size="11" fill="#6b5a48">${escapeHtml(L('Verb 2 · Vidhiliṅ ("should degrade")', 'ಕ್ರಿಯೆ ೨ · ವಿಧಿಲಿಙ್ (ಕುಗ್ಗಿಸಬೇಕು)'))}</text>

          <rect x="35" y="145" width="170" height="54" rx="10" fill="#edf2fa" stroke="#2b4a7a" stroke-width="1.6"/>
          <text x="120" y="167" text-anchor="middle" font-size="13.5" font-weight="700" fill="#2b4a7a">${escapeHtml(sktMain('आत्मना'))}</text>
          <text x="120" y="186" text-anchor="middle" font-size="11" fill="#4b5563">${escapeHtml(L('3rd Inst · "by the self"', '೩ನೇ ಕರಣ · «ತನ್ನಿಂದಲೇ»'))}</text>

          <rect x="220" y="145" width="160" height="54" rx="10" fill="#edf2fa" stroke="#2b4a7a" stroke-width="1.6"/>
          <text x="300" y="167" text-anchor="middle" font-size="13.5" font-weight="700" fill="#2b4a7a">${escapeHtml(sktMain('आत्मानम्'))}</text>
          <text x="300" y="186" text-anchor="middle" font-size="11" fill="#4b5563">${escapeHtml(L('2nd Obj · "oneself"', '೨ನೇ ಕರ್ಮ · «ತನ್ನನ್ನು»'))}</text>

          <rect x="392" y="145" width="84" height="54" rx="10" fill="#eaf5ee" stroke="#2e6b4a" stroke-width="1.6"/>
          <text x="434" y="167" text-anchor="middle" font-size="14" font-weight="700" fill="#2e6b4a">${escapeHtml(sktMain('न'))}</text>
          <text x="434" y="186" text-anchor="middle" font-size="11" fill="#2e6b4a">${escapeHtml(L('Avyaya · "not"', 'ಅವ್ಯಯ · «ಬೇಡ»'))}</text>

          <rect x="492" y="145" width="170" height="54" rx="10" fill="#edf2fa" stroke="#2b4a7a" stroke-width="1.6"/>
          <text x="577" y="167" text-anchor="middle" font-size="13.5" font-weight="700" fill="#2b4a7a">${escapeHtml(sktMain('आत्मानम्'))}</text>
          <text x="577" y="186" text-anchor="middle" font-size="11" fill="#4b5563">${escapeHtml(L('2nd Obj · "oneself"', '೨ನೇ ಕರ್ಮ · «ತನ್ನನ್ನು»'))}</text>
        </svg>
      </div>`;
  }

  function renderStep7() {
    const answered = Object.keys(learnState.quizAnswers).length;
    const correct = QUIZ_ITEMS.reduce((acc, q, i) => acc + (learnState.quizAnswers[i] === q.ans ? 1 : 0), 0);
    const starterTrack = [
      { vk: '18.66', en: 'Best first verse — clear commands, future verb, 2nd & 5th cases, -य gerund', kn: 'ಮೊದಲ ಅಭ್ಯಾಸಕ್ಕೆ ಉತ್ತಮ — ಆಜ್ಞೆ, ಭವಿಷ್ಯತ್, ೨ನೇ/೫ನೇ ವಿಭಕ್ತಿ, ಲ್ಯಬಂತ ಅವ್ಯಯ' },
      { vk: '6.5',   en: 'Short & visual — Vidhiliṅ ("should"), 3rd case instrument, clean vowel sandhis', kn: 'ಚಿಕ್ಕದು ಮತ್ತು ಸ್ಪಷ್ಟ — ವಿಧಿಲಿಙ್, ತೃತೀಯಾ ಕರಣ, ಸುಲಭ ಸ್ವರಸಂಧಿಗಳು' },
      { vk: '2.47',  en: 'Iconic Karma-yoga — Yaṇ sandhi, 7th case locative, emphatic एव & prohibitive मा', kn: 'ಪ್ರಸಿದ್ಧ ಕರ್ಮಯೋಗ ಶ್ಲೋಕ — ಯಣ್ ಸಂಧಿ, ಸಪ್ತಮೀ ವಿಭಕ್ತಿ, ಏವ ಮತ್ತು ಮಾ ಅವ್ಯಯ' },
      { vk: '4.8',   en: 'Caturthī purpose ("for protection") + clear Upasarga + √Dhātu verb सम्भवामि', kn: 'ಚತುರ್ಥೀ ವಿಭಕ್ತಿ («ರಕ್ಷಣೆಗಾಗಿ») + ಸ್ಪಷ್ಟ ಉಪಸರ್ಗ-ಧಾತು ಕ್ರಿಯಾಪದ ಸಂಭವಾಮಿ' },
      { vk: '15.15', en: 'Rich sandhi & Upapada samāsa showcase (वेदान्तकृत्, वेदवित्, स्मृतिर्ज्ञानम्)', kn: 'ಸಂಧಿ ಮತ್ತು ಉಪಪದ ಸಮಾಸಗಳ ಸುಂದರ ಉದಾಹರಣೆ (ವೇದಾಂತಕೃತ್, ವೇದವಿತ್)' },
    ];

    return `
      <section class="lr-card">
        <div class="lr-step-kicker">${escapeHtml(L('STEP 7 OF 7 · FULL VERSE LAB & PRACTICE', 'ಹಂತ ೭ / ೭ · ಪೂರ್ಣ ಶ್ಲೋಕ ಅಭ್ಯಾಸ ಮತ್ತು ಪರೀಕ್ಷೆ'))}</div>
        <h2 class="lr-h2">${escapeHtml(L('Put It All Together: Visual Sentence Map of BG 6.5', 'ಎಲ್ಲವನ್ನೂ ಒಟ್ಟಾಗಿ ನೋಡಿ: ೬.೫ ಶ್ಲೋಕದ ದೃಶ್ಯ ವಾಕ್ಯಚಿತ್ರ'))}</h2>
        <p class="lr-lead">${escapeHtml(L(
          'Look at the first half of BG 6.5 — उद्धरेदात्मनात्मानं नात्मानमवसादयेत् — notice how 3 sandhis (उद्धरेत् + आत्मना, आत्मना + आत्मानम्, न + आत्मानम्) unpack into two crystal-clear mirror clauses:',
          '೬.೫ ರ ಪೂರ್ವಾರ್ಧವನ್ನು ನೋಡಿ — ಉದ್ಧರೇದಾತ್ಮನಾತ್ಮಾನಂ ನಾತ್ಮಾನಮವಸಾದಯೇತ್ — ಮೂರು ಸಂಧಿಗಳನ್ನು ಬಿಡಿಸಿದಾಗ ಎರಡು ಕನ್ನಡಿಯಂತಹ ಸ್ಪಷ್ಟ ವಾಕ್ಯಗಳು ಕಾಣುತ್ತವೆ:'
        ))}</p>

        ${renderBg65Svg()}

        <div class="lr-meaning-box" style="margin-top:8px">
          <div class="lr-meaning-text">${escapeHtml(L(
            '"One should lift oneself up by one\'s own self (mind/effort), and should not degrade oneself."',
            '«ತನ್ನನ್ನು ತಾನೇ (ಮನಸ್ಸು ಮತ್ತು ಪ್ರಯತ್ನದಿಂದ) ಮೇಲೆತ್ತಿಕೊಳ್ಳಬೇಕು; ತನ್ನನ್ನು ತಾನೇ ಕುಗ್ಗಿಸಿಕೊಳ್ಳಬಾರದು.»'
          ))}</div>
          <div style="margin-top:8px">${refBtn('6.5')}</div>
        </div>

        <h3 class="lr-h3" style="margin-top:22px">${escapeHtml(L('Quick 5-Question Visual Check', '೫ ಪ್ರಶ್ನೆಗಳ ಕಿರು ಅಭ್ಯಾಸ ಪರೀಕ್ಷೆ'))}</h3>
        <div class="lr-quiz-bar">
          <span>${escapeHtml(state.lang === 'kn'
            ? `ಉತ್ತರಿಸಿದವು: ${fmtNum(answered)}/${fmtNum(QUIZ_ITEMS.length)} · ಸರಿ: ${fmtNum(correct)}`
            : `Answered: ${answered}/${QUIZ_ITEMS.length} · Correct: ${correct}`)}</span>
          ${answered > 0 ? `<button type="button" class="lr-jump-btn" onclick="resetLearnQuiz()">${escapeHtml(L('Reset Quiz', 'ಮರುಹೊಂದಿಸಿ'))}</button>` : ''}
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
                  <span>${escapeHtml(L(q.qEn, q.qKn))}</span>
                </div>
                <div class="lr-q-opts">
                  ${q.opts.map((o, oi) => {
                    let cls = 'lr-opt-btn';
                    if (isDone) {
                      if (oi === q.ans) cls += ' right';
                      else if (oi === chosen) cls += ' wrong';
                    }
                    return `<button type="button" class="${cls}" onclick="answerLearnQuiz(${qi}, ${oi})">${escapeHtml(L(o.en, o.kn))}</button>`;
                  }).join('')}
                </div>
                ${isDone ? `
                  <div class="lr-q-fb ${isRight ? 'right' : 'wrong'}">
                    <span>${escapeHtml(L(q.expEn, q.expKn))}</span>
                    ${refBtn(q.vk)}
                  </div>
                ` : ''}
              </div>`;
          }).join('')}
        </div>

        <h3 class="lr-h3" style="margin-top:22px">${escapeHtml(L('Your Recommended 5-Verse Beginner Path', 'ಆರಂಭಿಕರಿಗೆ ಸೂಚಿಸಲಾದ ೫ ಶ್ಲೋಕಗಳ ಅಭ್ಯಾಸ ಕ್ರಮ'))}</h3>
        <div class="lr-track-list">
          ${starterTrack.map((t, i) => `
            <div class="lr-track-row">
              <span class="lr-vib-num">${escapeHtml(fmtNum(i + 1))}</span>
              <div class="lr-track-txt">
                <strong>${escapeHtml(fmtVerseRef(t.vk))}</strong> — ${escapeHtml(L(t.en, t.kn))}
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
      ? `<button type="button" class="gr-step-btn" onclick="setLearnStep(${cur - 1})">${escapeHtml(L('← Previous Step', '← ಹಿಂದಿನ ಹಂತ'))}</button>`
      : '';
    const nextBtn = (cur >= 1 && cur < 7)
      ? `<button type="button" class="gr-step-btn lr-next-primary" onclick="setLearnStep(${cur + 1})">${escapeHtml(L(`Next: Step ${cur + 1} →`, `ಮುಂದಿನದು: ಹಂತ ${fmtNum(cur + 1)} →`))}</button>`
      : (cur === 7 ? `<button type="button" class="gr-step-btn lr-next-primary" onclick="setView('grammar', '18.66')">${escapeHtml(L('Open Grammar Explorer →', 'ವ್ಯಾಕರಣ ಅನ್ವೇಷಕ ತೆರೆಯಿರಿ →'))}</button>` : '');

    root.innerHTML = `
      <div class="lr-hero">
        <div>
          <div class="lr-hero-title">${escapeHtml(L('Visual Step-by-Step Guide: Learn Sanskrit Grammar with the Gītā', 'ಭಗವದ್ಗೀತೆಯೊಂದಿಗೆ ಸಂಸ್ಕೃತ ವ್ಯಾಕರಣ: ದೃಶ್ಯ ಹಂತ-ಹಂತದ ಮಾರ್ಗದರ್ಶಿ'))}</div>
          <div class="lr-hero-sub">${escapeHtml(L('Start from zero with color-coded diagrams, sound equations, and real examples across Chapters 1 to 18.', 'ಬಣ್ಣದ ಚಿತ್ರಗಳು, ಪದರಚನೆ ಮತ್ತು ಅಧ್ಯಾಯ ೧ ರಿಂದ ೧೮ ರ ನೈಜ ಶ್ಲೋಕ ಉದಾಹರಣೆಗಳೊಂದಿಗೆ ಸುಲಭವಾಗಿ ಕಲಿಯಿರಿ.'))}</div>
        </div>
        <button type="button" class="lr-pill-btn${cur === 0 ? ' active' : ''}" onclick="setLearnStep(${cur === 0 ? 1 : 0})">
          ${escapeHtml(cur === 0 ? L('Step-by-Step View', 'ಒಂದೊಂದೇ ಹಂತ ನೋಡಿ') : L('Show All 7 Steps', 'ಎಲ್ಲಾ ೭ ಹಂತಗಳನ್ನು ನೋಡಿ'))}
        </button>
      </div>

      <div class="lr-stepper">
        ${STEP_META.map(s => `
          <button type="button" class="lr-step-pill${cur === s.id ? ' active' : ''}" onclick="setLearnStep(${s.id})">
            <span class="lr-step-n">${escapeHtml(fmtNum(s.id))}</span>
            <span>${escapeHtml(L(s.en, s.kn))}</span>
          </button>
        `).join('')}
      </div>

      ${bodyHtml}

      ${cur > 0 ? `<div class="lr-foot-nav">${prevBtn}<span style="flex:1"></span>${nextBtn}</div>` : ''}
    `;
  };
})();
