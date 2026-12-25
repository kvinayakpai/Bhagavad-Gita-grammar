/* word_charts.js — Interactive Pāṇinian Śabda-rūpa (8×3 Declension) & Dhātu-rūpa (3×3 Conjugation)
 * Chart Engine for every word in the Bhagavad Gītā (Subanta, Tiṅanta, Avyaya).
 * Supports all 4 languages (EN, DEV, HI, KN) with 100% script purity in KN/DEV/HI.
 */
(function () {
  'use strict';

  const VIB_ROWS = [
    { key: 'प्रथमा (1st · Nom)',  en: '1 · Nom', dev: 'प्रथमा',  hi: '१ · प्रथमा',  kn: '೧ · ಪ್ರಥಮಾ' },
    { key: 'द्वितीया (2nd · Acc)', en: '2 · Acc', dev: 'द्वितीया', hi: '२ · द्वितीया', kn: '೨ · ದ್ವಿತೀಯಾ' },
    { key: 'तृतीया (3rd · Inst)', en: '3 · Inst',dev: 'तृतीया',  hi: '३ · तृतीया',  kn: '೩ · ತೃತೀಯಾ' },
    { key: 'चतुर्थी (4th · Dat)', en: '4 · Dat', dev: 'चतुर्थी', hi: '४ · चतुर्थी', kn: '೪ · ಚತುರ್ಥೀ' },
    { key: 'पञ्चमी (5th · Abl)',  en: '5 · Abl', dev: 'पञ्चमी',  hi: '५ · पंचमी',   kn: '೫ · ಪಂಚಮೀ' },
    { key: 'षष्ठी (6th · Gen)',   en: '6 · Gen', dev: 'षष्ठी',   hi: '६ · षष्ठी',   kn: '೬ · ಷಷ್ಠೀ' },
    { key: 'सप्तमी (7th · Loc)',  en: '7 · Loc', dev: 'सप्तमी',  hi: '७ · सप्तमी',  kn: '೭ · ಸಪ್ತಮೀ' },
    { key: 'सम्बोधनम् (Voc)',     en: 'Voc',     dev: 'सम्बो.',  hi: 'संबोधन',     kn: 'ಸಂಬೋಧನೆ' },
  ];

  const VAC_COLS = [
    { key: 'एकवचनम् (Sg)',  en: 'Singular', dev: 'एकवचनम्', hi: 'एकवचन', kn: 'ಏಕವಚನ' },
    { key: 'द्विवचनम् (Du)', en: 'Dual',     dev: 'द्विवचनम्', hi: 'द्विवचन', kn: 'ದ್ವಿವಚನ' },
    { key: 'बहुवचनम् (Pl)', en: 'Plural',   dev: 'बहुवचनम्', hi: 'बहुवचन', kn: 'ಬಹುವಚನ' },
  ];

  const PUR_ROWS = [
    { key: 'प्रथमपुरुषः (3rd)',  en: '3rd · He/They (प्रथम)', dev: 'प्रथमपुरुषः (सः/ते)',   hi: 'प्रथम पुरुष (वह/वे)',   kn: 'ಪ್ರಥಮ ಪುರುಷ (ಅವನು/ಅವರು)' },
    { key: 'मध्यमपुरुषः (2nd)', en: '2nd · You (मध्यम)',     dev: 'मध्यमपुरुषः (त्वम्)',   hi: 'मध्यम पुरुष (तुम)',     kn: 'ಮಧ್ಯಮ ಪುರುಷ (ನೀನು/ನೀವು)' },
    { key: 'उत्तमपुरुषः (1st)',  en: '1st · I/We (उत्तम)',    dev: 'उत्तमपुरुषः (अहम्)',    hi: 'उत्तम पुरुष (मैं/हम)', kn: 'ಉತ್ತಮ ಪುರುಷ (ನಾನು/ನಾವು)' },
  ];

  /* Exact 7×3 pronoun & irregular noun tables (no vocative for pronouns) */
  const PRONOUN_TABLES = {
    'तद्': {
      M: [
        ['सः', 'तौ', 'ते'],
        ['तम्', 'तौ', 'तान्'],
        ['तेन', 'ताभ्याम्', 'तैः'],
        ['तस्मै', 'ताभ्याम्', 'तेभ्यः'],
        ['तस्मात्', 'ताभ्याम्', 'तेभ्यः'],
        ['तस्य', 'तयोः', 'तेषाम्'],
        ['तस्मिन्', 'तयोः', 'तेषु'],
      ],
      F: [
        ['सा', 'ते', 'ताः'],
        ['ताम्', 'ते', 'ताः'],
        ['तया', 'ताभ्याम्', 'ताभिः'],
        ['तस्यै', 'ताभ्याम्', 'ताभ्यः'],
        ['तस्याः', 'ताभ्याम्', 'ताभ्यः'],
        ['तस्याः', 'तयोः', 'तासाम्'],
        ['तस्याम्', 'तयोः', 'तासु'],
      ],
      N: [
        ['तत्', 'ते', 'तानि'],
        ['तत्', 'ते', 'तानि'],
        ['तेन', 'ताभ्याम्', 'तैः'],
        ['तस्मै', 'ताभ्याम्', 'तेभ्यः'],
        ['तस्मात्', 'ताभ्याम्', 'तेभ्यः'],
        ['तस्य', 'तयोः', 'तेषाम्'],
        ['तस्मिन्', 'तयोः', 'तेषु'],
      ],
    },
    'एतद्': {
      M: [
        ['एषः', 'एतौ', 'एते'],
        ['एतम्', 'एतौ', 'एतान्'],
        ['एतेन', 'एताभ्याम्', 'एतैः'],
        ['एतस्मै', 'एताभ्याम्', 'एतेभ्यः'],
        ['एतस्मात्', 'एताभ्याम्', 'एतेभ्यः'],
        ['एतस्य', 'एतयोः', 'एतेषाम्'],
        ['एतस्मिन्', 'एतयोः', 'एतेषु'],
      ],
      F: [
        ['एषा', 'एते', 'एताः'],
        ['एताम्', 'एते', 'एताः'],
        ['एतया', 'एताभ्याम्', 'एताभिः'],
        ['एतस्यै', 'एताभ्याम्', 'एताभ्यः'],
        ['एतस्याः', 'एताभ्याम्', 'एताभ्यः'],
        ['एतस्याः', 'एतयोः', 'एतासाम्'],
        ['एतस्याम्', 'एतयोः', 'एतासु'],
      ],
      N: [
        ['एतत्', 'एते', 'एतानि'],
        ['एतत्', 'एते', 'एतानि'],
        ['एतेन', 'एताभ्याम्', 'एतैः'],
        ['एतस्मै', 'एताभ्याम्', 'एतेभ्यः'],
        ['एतस्मात्', 'एताभ्याम्', 'एतेभ्यः'],
        ['एतस्य', 'एतयोः', 'एतेषाम्'],
        ['एतस्मिन्', 'एतयोः', 'एतेषु'],
      ],
    },
    'यद्': {
      M: [
        ['यः', 'यौ', 'ये'],
        ['यम्', 'यौ', 'यान्'],
        ['येन', 'याभ्याम्', 'यैः'],
        ['यस्मै', 'याभ्याम्', 'येभ्यः'],
        ['यस्मात्', 'याभ्याम्', 'येभ्यः'],
        ['यस्य', 'ययोः', 'येषाम्'],
        ['यस्मिन्', 'ययोः', 'येषु'],
      ],
      F: [
        ['या', 'ये', 'याः'],
        ['याम्', 'ये', 'याः'],
        ['यया', 'याभ्याम्', 'याभिः'],
        ['यस्यै', 'याभ्याम्', 'याभ्यः'],
        ['यस्याः', 'याभ्याम्', 'याभ्यः'],
        ['यस्याः', 'ययोः', 'यासाम्'],
        ['यस्याम्', 'ययोः', 'यासु'],
      ],
      N: [
        ['यत्', 'ये', 'यानि'],
        ['यत्', 'ये', 'यानि'],
        ['येन', 'याभ्याम्', 'यैः'],
        ['यस्मै', 'याभ्याम्', 'येभ्यः'],
        ['यस्मात्', 'याभ्याम्', 'येभ्यः'],
        ['यस्य', 'ययोः', 'येषाम्'],
        ['यस्मिन्', 'ययोः', 'येषु'],
      ],
    },
    'किम्': {
      M: [
        ['कः', 'कौ', 'के'],
        ['कम्', 'कौ', 'कान्'],
        ['केन', 'काभ्याम्', 'कैः'],
        ['कस्मै', 'काभ्याम्', 'केभ्यः'],
        ['कस्मात्', 'काभ्याम्', 'केभ्यः'],
        ['कस्य', 'कयोः', 'केषाम्'],
        ['कस्मिन्', 'कयोः', 'केषु'],
      ],
      F: [
        ['का', 'के', 'काः'],
        ['काम्', 'के', 'काः'],
        ['कया', 'काभ्याम्', 'काभिः'],
        ['कस्यै', 'काभ्याम्', 'काभ्यः'],
        ['कस्याः', 'काभ्याम्', 'काभ्यः'],
        ['कस्याः', 'कयोः', 'कासाम्'],
        ['कस्याम्', 'कयोः', 'कासु'],
      ],
      N: [
        ['किम्', 'के', 'कानि'],
        ['किम्', 'के', 'कानि'],
        ['केन', 'काभ्याम्', 'कैः'],
        ['कस्मै', 'काभ्याम्', 'केभ्यः'],
        ['कस्मात्', 'काभ्याम्', 'केभ्यः'],
        ['कस्य', 'कयोः', 'केषाम्'],
        ['कस्मिन्', 'कयोः', 'केषु'],
      ],
    },
    'इदम्': {
      M: [
        ['अयम्', 'इमौ', 'इमे'],
        ['इमम् / एनम्', 'इमौ / एनौ', 'इमान् / एनान्'],
        ['अनेन / एनेन', 'आभ्याम्', 'एभिः'],
        ['अस्मै', 'आभ्याम्', 'एभ्यः'],
        ['अस्मात्', 'आभ्याम्', 'एभ्यः'],
        ['अस्य', 'अनयोः / एनयोः', 'एषाम्'],
        ['अस्मिन्', 'अनयोः / एनयोः', 'एषु'],
      ],
      F: [
        ['इयम्', 'इमे', 'इमाः'],
        ['इमाम् / एनाम्', 'इमे / एने', 'इमाः / एनाः'],
        ['अनया / एनया', 'आभ्याम्', 'आभिः'],
        ['अस्यै', 'आभ्याम्', 'आभ्यः'],
        ['अस्याः', 'आभ्याम्', 'आभ्यः'],
        ['अस्याः', 'अनयोः / एनयोः', 'आसाम्'],
        ['अस्याम्', 'अनयोः / एनयोः', 'आसु'],
      ],
      N: [
        ['इदम्', 'इमे', 'इमानि'],
        ['इदम् / एनत्', 'इमे / एने', 'इमानि / एनानि'],
        ['अनेन / एनेन', 'आभ्याम्', 'एभिः'],
        ['अस्मै', 'आभ्याम्', 'एभ्यः'],
        ['अस्मात्', 'आभ्याम्', 'एभ्यः'],
        ['अस्य', 'अनयोः / एनयोः', 'एषाम्'],
        ['अस्मिन्', 'अनयोः / एनयोः', 'एषु'],
      ],
    },
    'अस्मद्': {
      ALL: [
        ['अहम्', 'आवाम्', 'वयम्'],
        ['माम् / मा', 'आवाम् / नौ', 'अस्मान् / नः'],
        ['मया', 'आवाभ्याम्', 'अस्माभिः'],
        ['मह्यम् / मे', 'आवाभ्याम् / नौ', 'अस्मभ्यम् / नः'],
        ['मत्', 'आवाभ्याम्', 'अस्मत्'],
        ['मम / मे', 'आवयोः / नौ', 'अस्माकम् / नः'],
        ['मयि', 'आवयोः', 'अस्मासु'],
      ],
    },
    'युष्मद्': {
      ALL: [
        ['त्वम्', 'युवाम्', 'यूयम्'],
        ['त्वाम् / त्वा', 'युवाम् / वाम्', 'युष्मान् / वः'],
        ['त्वया', 'युवाभ्याम्', 'युष्माभिः'],
        ['तुभ्यम् / ते', 'युवाभ्याम् / वाम्', 'युष्मभ्यम् / वः'],
        ['त्वत्', 'युवाभ्याम्', 'युष्मत्'],
        ['तव / ते', 'युवयोः / वाम्', 'युष्माकम् / वः'],
        ['त्वयि', 'युवयोः', 'युष्मासु'],
      ],
    },
    'भवत्': {
      M: [
        ['भवान्', 'भवन्तौ', 'भवन्तः'],
        ['भवन्तम्', 'भवन्तौ', 'भवतः'],
        ['भवता', 'भवद्भ्याम्', 'भवद्भिः'],
        ['भवते', 'भवद्भ्याम्', 'भवद्भ्यः'],
        ['भवतः', 'भवद्भ्याम्', 'भवद्भ्यः'],
        ['भवतः', 'भवतोः', 'भवताम्'],
        ['भवति', 'भवतोः', 'भवत्सु'],
        ['भवन्', 'भवन्तौ', 'भवन्तः'],
      ],
      F: [
        ['भवती', 'भवत्यौ', 'भवत्यः'],
        ['भवतीम्', 'भवत्यौ', 'भवतीः'],
        ['भवत्या', 'भवतीभ्याम्', 'भवतीभिः'],
        ['भवत्यै', 'भवतीभ्याम्', 'भवतीभ्यः'],
        ['भवत्याः', 'भवतीभ्याम्', 'भवतीभ्यः'],
        ['भवत्याः', 'भवत्योः', 'भवतीनाम्'],
        ['भवत्याम्', 'भवत्योः', 'भवतीषु'],
        ['भवति', 'भवत्यौ', 'भवत्यः'],
      ],
    },
    'द्वि': {
      M: [['', 'द्वौ', ''], ['', 'द्वौ', ''], ['', 'द्वाभ्याम्', ''], ['', 'द्वाभ्याम्', ''], ['', 'द्वाभ्याम्', ''], ['', 'द्वयोः', ''], ['', 'द्वयोः', '']],
      F: [['', 'द्वे', ''], ['', 'द्वे', ''], ['', 'द्वाभ्याम्', ''], ['', 'द्वाभ्याम्', ''], ['', 'द्वाभ्याम्', ''], ['', 'द्वयोः', ''], ['', 'द्वयोः', '']],
      N: [['', 'द्वे', ''], ['', 'द्वे', ''], ['', 'द्वाभ्याम्', ''], ['', 'द्वाभ्याम्', ''], ['', 'द्वाभ्याम्', ''], ['', 'द्वयोः', ''], ['', 'द्वयोः', '']],
    },
    'त्रि': {
      M: [['', '', 'त्रयः'], ['', '', 'त्रीन्'], ['', '', 'त्रिभिः'], ['', '', 'त्रिभ्यः'], ['', '', 'त्रिभ्यः'], ['', '', 'त्रयाणाम्'], ['', '', 'त्रिषु']],
      F: [['', '', 'तिस्रः'], ['', '', 'तिस्रः'], ['', '', 'तिसृभिः'], ['', '', 'तिसृभ्यः'], ['', '', 'तिसृभ्यः'], ['', '', 'तिसृणाम्'], ['', '', 'तिसृषु']],
      N: [['', '', 'त्रीणि'], ['', '', 'त्रीणि'], ['', '', 'त्रिभिः'], ['', '', 'त्रिभ्यः'], ['', '', 'त्रिभ्यः'], ['', '', 'त्रयाणाम्'], ['', '', 'त्रिषु']],
    },
  };

  /* Exact irregular verb tables keyed by root + lakara + pada */
  const IRREG_VERBS = {
    '√अस्|लट्|परस्मैपदम्': [
      ['अस्ति', 'स्तः', 'सन्ति'],
      ['असि', 'स्थः', 'स्थ'],
      ['अस्मि', 'स्वः', 'स्मः'],
    ],
    '√अस्|लोट्|परस्मैपदम्': [
      ['अस्तु', 'स्ताम्', 'सन्तु'],
      ['एधि', 'स्तम्', 'स्त'],
      ['असानि', 'असाव', 'असाम'],
    ],
    '√अस्|विधिलिङ्|परस्मैपदम्': [
      ['स्यात्', 'स्याताम्', 'स्युः'],
      ['स्याः', 'स्यातम्', 'स्यात'],
      ['स्याम्', 'स्याव', 'स्याम'],
    ],
    '√अस्|लङ्|परस्मैपदम्': [
      ['आसीत्', 'आस्ताम्', 'आसन्'],
      ['आसीः', 'आस्तम्', 'आस्त'],
      ['आसम्', 'आस्व', 'आस्म'],
    ],
    '√कृ|लट्|परस्मैपदम्': [
      ['करोति', 'कुरुतः', 'कुर्वन्ति'],
      ['करोषि', 'कुरुथः', 'कुरुथ'],
      ['करोमि', 'कुर्वः', 'कुर्मः'],
    ],
    '√कृ|लट्|आत्मनेपदम्': [
      ['कुरुते', 'कुर्वाते', 'कुर्वते'],
      ['कुरुषे', 'कुर्वाथे', 'कुरुध्वे'],
      ['कुर्वे', 'कुर्वहे', 'कुर्महे'],
    ],
    '√कृ|लोट्|परस्मैपदम्': [
      ['करोतु', 'कुरुताम्', 'कुर्वन्तु'],
      ['कुरु', 'कुरुतम्', 'कुरुत'],
      ['करवाणि', 'करवाव', 'करवाम'],
    ],
    '√कृ|विधिलिङ्|परस्मैपदम्': [
      ['कुर्यात्', 'कुर्याताम्', 'कुर्युः'],
      ['कुर्याः', 'कुर्यातम्', 'कुर्यात'],
      ['कुर्याम्', 'कुर्याव', 'कुर्याम'],
    ],
    '√कृ|लङ्|आत्मनेपदम्': [
      ['अकुरुत', 'अकुर्वाताम्', 'अकुर्वत'],
      ['अकुरुथाः', 'अकुर्वाथाम्', 'अकुरुध्वम्'],
      ['अकुर्वि', 'अकुर्वहि', 'अकुर्महि'],
    ],
    '√विद्|लट्|परस्मैपदम्': [
      ['वेत्ति / वेद', 'वित्तः / विदतुः', 'विदन्ति / विदुः'],
      ['वेत्सि / वेत्थ', 'वित्थः / विदथुः', 'वित्थ / विद'],
      ['वेद्मि / वेद', 'विद्वः / विद्म', 'विद्मः / विद्म'],
    ],
    '√विद्|लोट्|परस्मैपदम्': [
      ['वेत्तु', 'वित्ताम्', 'विदन्तु'],
      ['विद्धि', 'वित्तम्', 'वित्त'],
      ['वेदानि', 'वेदाव', 'वेदाम'],
    ],
    '√ब्रू|लट्|परस्मैपदम्': [
      ['ब्रवीति / आह', 'ब्रूतः / आहतुः', 'ब्रुवन्ति / आहुः'],
      ['ब्रवीषि / आत्थ', 'ब्रूथः / आहथुः', 'ब्रूथ'],
      ['ब्रवीमि', 'ब्रूवः', 'ब्रूमः'],
    ],
    '√ब्रू|लङ्|परस्मैपदम्': [
      ['अब्रवीत्', 'अब्रूताम्', 'अब्रुवन्'],
      ['अब्रवीः', 'अब्रूतम्', 'अब्रूत'],
      ['अब्रवम्', 'अब्रूव', 'अब्रूम'],
    ],
    '√श्रु|लोट्|परस्मैपदम्': [
      ['शृणोतु', 'शृणुताम्', 'शृण्वन्तु'],
      ['शृणु', 'शृणुतम्', 'शृणुत'],
      ['शृणवानि', 'शृणवाव', 'शृणवाम'],
    ],
    '√ज्ञा|लट्|परस्मैपदम्': [
      ['जानाति', 'जानीतः', 'जानन्ति'],
      ['जानासि', 'जानीथः', 'जानीथ'],
      ['जानामि', 'जानीवः', 'जानीमः'],
    ],
    '√ज्ञा|लोट्|परस्मैपदम्': [
      ['जानातु', 'जानीताम्', 'जानन्तु'],
      ['जानीहि', 'जानीतम्', 'जानीत'],
      ['जानानि', 'जानाव', 'जानाम'],
    ],
    '√आप्|लट्|परस्मैपदम्': [
      ['आप्नोति', 'आप्नुतः', 'आप्नुवन्ति'],
      ['आप्नोषि', 'आप्नुथः', 'आप्नुथ'],
      ['आप्नोमि', 'आप्नुवः', 'आप्नुमः'],
    ],
    '√शक्|लट्|परस्मैपदम्': [
      ['शक्नोति', 'शक्नुतः', 'शक्नुवन्ति'],
      ['शक्नोषि', 'शक्नुथः', 'शक्नुथ'],
      ['शक्नोमि', 'शक्नुवः', 'शक्नुमः'],
    ],
    '√दा|लट्|परस्मैपदम्': [
      ['ददाति', 'दत्तः', 'ददति'],
      ['ददासि', 'दत्थः', 'दत्थ'],
      ['ददामि', 'दद्वः', 'दद्मः'],
    ],
    '√हन्|लट्|परस्मैपदम्': [
      ['हन्ति', 'हतः', 'घ्नन्ति'],
      ['हंसि', 'हथः', 'हथ'],
      ['हन्मि', 'हन्वः', 'हन्मः'],
    ],
    '√या|लट्|परस्मैपदम्': [
      ['याति', 'यातः', 'यान्ति'],
      ['यासि', 'याथः', 'याथ'],
      ['यामि', 'यावः', 'यामः'],
    ],
    '√इ|लट्|परस्मैपदम्': [
      ['एति', 'इतः', 'यन्ति'],
      ['एषि', 'इथः', 'इथ'],
      ['एमि', 'इवः', 'इमः'],
    ],
    '√आस्|लट्|आत्मनेपदम्': [
      ['आस्ते', 'आसाते', 'आसते'],
      ['आस्से', 'आसाथे', 'आध्वे'],
      ['आसे', 'आस्वहे', 'आस्महे'],
    ],
    '√आस्|विधिलिङ्|आत्मनेपदम्': [
      ['आसीत', 'आसीयाताम्', 'आसीरन्'],
      ['आसीथाः', 'आसीयाथाम्', 'आसीध्वम्'],
      ['आसीय', 'आसीवहि', 'आसीमहि'],
    ],
    '√वच्|लिट्|परस्मैपदम्': [
      ['उवाच', 'ऊचतुः', 'ऊचुः'],
      ['उवक्थ', 'ऊचथुः', 'ऊच'],
      ['उवाच', 'ऊचिव', 'ऊचिम'],
    ],
    '√द्विष्|लट्|परस्मैपदम्': [
      ['द्वेष्टि', 'द्विष्टः', 'द्विषन्ति'],
      ['द्वेक्षि', 'द्विष्ठः', 'द्विष्ठ'],
      ['द्वेष्मि', 'द्विष्वः', 'द्विष्मः'],
    ],
    '√अश्|लट्|आत्मनेपदम्': [
      ['अश्नुते', 'अश्नुवाते', 'अश्नुवते'],
      ['अश्नुषे', 'अश्नुवाथे', 'अश्नुध्वे'],
      ['अश्नुवे', 'अश्नुवहे', 'अश्नुमहे'],
    ],
    '√हु|लट्|परस्मैपदम्': [
      ['जुहोति', 'जुहुतः', 'जुह्वति'],
      ['जुहोषि', 'जुहुथः', 'जुहुथ'],
      ['जुहोमि', 'जुहुवः', 'जुहुमः'],
    ],
    '√ब्रू|लोट्|परस्मैपदम्': [
      ['ब्रवीतु', 'ब्रूताम्', 'ब्रुवन्तु'],
      ['ब्रूहि', 'ब्रूतम्', 'ब्रूत'],
      ['ब्रवाणि', 'ब्रवाव', 'ब्रवाम'],
    ],
    '√भू|लुट्|परस्मैपदम्': [
      ['भविता', 'भवितारौ', 'भवितारः'],
      ['भवितासि', 'भवितास्थः', 'भवितास्थ'],
      ['भवितास्मि', 'भवितास्वः', 'भवितास्मः'],
    ],
  };

  /* Helper: Pāṇinian ṇatva check (र/ष/ऋ before न with only vowels, velars, labials, य/व/ह/ं between) */
  function needsNatva(stem) {
    return /[ऋॠरष][अ-औा-ौक-ङप-मयहवँं्]*$/.test(stem);
  }

  const PRONOMINAL_A = new Set(['सर्व', 'अन्य', 'अपर', 'पर', 'अवर', 'पूर्व', 'उत्तर', 'दक्षिण', 'एक', 'उभय', 'विश्व', 'सम', 'इतर', 'कतर', 'कतम']);

  /* Generate 8×3 declension table from clean Devanāgarī stem + gender code ('M'|'F'|'N') */
  function declineStem(stem, gCode, isPronoun) {
    if (!stem) return null;
    if (PRONOUN_TABLES[stem]) {
      const tbl = PRONOUN_TABLES[stem];
      return tbl[gCode] || tbl.ALL || tbl.M || tbl.N || tbl.F;
    }
    const nChar = needsNatva(stem) ? 'ण' : 'न';
    const last = stem[stem.length - 1];

    // Special consonant stems ending with ्
    if (last === '्' && stem.length >= 2) {
      const c2 = stem.slice(-2);
      // -इन् stems (योगिन्, देहिन्, ज्ञानिन्)
      if (stem.endsWith('िन्') && stem.length >= 4) {
        const base = stem.slice(0, -3); // before िन्
        if (gCode === 'N') {
          return [
            [base + 'ि', base + 'िनी', base + 'ीनि'],
            [base + 'ि', base + 'िनी', base + 'ीनि'],
            [base + 'िना', base + 'िभ्याम्', base + 'िभिः'],
            [base + 'िने', base + 'िभ्याम्', base + 'िभ्यः'],
            [base + 'िनः', base + 'िभ्याम्', base + 'िभ्यः'],
            [base + 'िनः', base + 'िनोः', base + 'िनाम्'],
            [base + 'िनि', base + 'िनोः', base + 'िषु'],
            [base + 'ि / ' + base + 'िन्', base + 'िनी', base + 'ीनि'],
          ];
        }
        return [
          [base + 'ी', base + 'िनौ', base + 'िनः'],
          [base + 'िनम्', base + 'िनौ', base + 'िनः'],
          [base + 'िना', base + 'िभ्याम्', base + 'िभिः'],
          [base + 'िने', base + 'िभ्याम्', base + 'िभ्यः'],
          [base + 'िनः', base + 'िभ्याम्', base + 'िभ्यः'],
          [base + 'िनः', base + 'िनोः', base + 'िनाम्'],
          [base + 'िनि', base + 'िनोः', base + 'िषु'],
          [base + 'िन्', base + 'िनौ', base + 'िनः'],
        ];
      }
      // -अन् stems (आत्मन्, कर्मन्, ब्रह्मन्, राजन्)
      if (c2 === 'न्' && stem.length >= 3 && !/[ािीुूृेैोौ्]$/.test(stem.slice(0, -2))) {
        const base = stem.slice(0, -2); // ends with consonant carrying inherent अ (e.g. आत्म, कर्म)
        const sync = /[मव]$/.test(base) ? (base + 'न') : (base.endsWith('ज') ? base.slice(0, -1) + 'ज्ञ' : base + 'न');
        // Handle आत्मन्/ब्रह्मन्/कर्मन्/जन्मन् (no vowel syncope after conjunct + म/व)
        const isConjM = /्[मव]$/.test(base);
        const wk = isConjM ? (base + 'न') : (base.endsWith('ज') ? base.slice(0, -1) + 'ज्ञ' : base + '्न');
        const wkN = isConjM ? 'न' : '्न';
        if (gCode === 'N') {
          const n2 = needsNatva(base) ? 'ण' : 'न';
          return [
            [base, base + n2 + 'ी', base + 'ा' + n2 + 'ि'],
            [base, base + n2 + 'ी', base + 'ा' + n2 + 'ि'],
            [base + (isConjM ? (n2 + 'ा') : ('्' + n2 + 'ा')), base + 'भ्याम्', base + 'भिः'],
            [base + (isConjM ? (n2 + 'े') : ('्' + n2 + 'े')), base + 'भ्याम्', base + 'भ्यः'],
            [base + (isConjM ? (n2 + 'ः') : ('्' + n2 + 'ः')), base + 'भ्याम्', base + 'भ्यः'],
            [base + (isConjM ? (n2 + 'ः') : ('्' + n2 + 'ः')), base + (isConjM ? (n2 + 'ोः') : ('्' + n2 + 'ोः')), base + (isConjM ? (n2 + 'ाम्') : ('्' + n2 + 'ाम्'))],
            [base + (isConjM ? (n2 + 'ि') : ('्' + n2 + 'ि')), base + (isConjM ? (n2 + 'ोः') : ('्' + n2 + 'ोः')), base + 'सु'],
            [base + ' / ' + stem, base + n2 + 'ी', base + 'ा' + n2 + 'ि'],
          ];
        }
        // Masculine -अन् (आत्मन्, राजन्, महात्मन्)
        const n1 = needsNatva(base) ? 'ण' : 'न';
        const wkStem = base.endsWith('ज') ? (base.slice(0, -1) + 'ज्ञ') : (isConjM ? (base + n1) : (base + '्' + n1));
        return [
          [base + 'ा', base + 'ा' + n1 + 'ौ', base + 'ा' + n1 + 'ः'],
          [base + 'ा' + n1 + 'म्', base + 'ा' + n1 + 'ौ', wkStem + 'ः'],
          [wkStem + 'ा', base + 'भ्याम्', base + 'भिः'],
          [wkStem + 'े', base + 'भ्याम्', base + 'भ्यः'],
          [wkStem + 'ः', base + 'भ्याम्', base + 'भ्यः'],
          [wkStem + 'ः', wkStem + 'ोः', wkStem + 'ाम्'],
          [wkStem + 'ि', wkStem + 'ोः', base + 'सु'],
          [stem, base + 'ा' + n1 + 'ौ', base + 'ा' + n1 + 'ः'],
        ];
      }
      // -अस् stems (मनस्, तेजस्, तपस्, यशस्, चेतस्, श्रेयस्)
      if (c2 === 'स्' && stem.length >= 3 && !/[ािीुूृेैोौ्]$/.test(stem.slice(0, -2))) {
        const base = stem.slice(0, -2);
        if (gCode === 'N') {
          return [
            [base + 'ः', base + 'सी', base + 'ांसि'],
            [base + 'ः', base + 'सी', base + 'ांसि'],
            [base + 'सा', base + 'ोभ्याम्', base + 'ोभिः'],
            [base + 'से', base + 'ोभ्याम्', base + 'ोभ्यः'],
            [base + 'सः', base + 'ोभ्याम्', base + 'ोभ्यः'],
            [base + 'सः', base + 'सोः', base + 'साम्'],
            [base + 'सि', base + 'सोः', base + 'ःसु'],
            [base + 'ः', base + 'सी', base + 'ांसि'],
          ];
        }
        return [
          [base + 'ाः', base + 'सौ', base + 'सः'],
          [base + 'सम्', base + 'सौ', base + 'सः'],
          [base + 'सा', base + 'ोभ्याम्', base + 'ोभिः'],
          [base + 'से', base + 'ोभ्याम्', base + 'ोभ्यः'],
          [base + 'सः', base + 'ोभ्याम्', base + 'ोभ्यः'],
          [base + 'सः', base + 'सोः', base + 'साम्'],
          [base + 'सि', base + 'सोः', base + 'ःसु'],
          [base + 'ः', base + 'सौ', base + 'सः'],
        ];
      }
      // -मत् / -वत् / -अत् (भगवत्, महत्, पश्यत्, जगत्, सत्)
      if (c2 === 'त्' && stem.length >= 3 && !/[ािीुूृेैोौ्]$/.test(stem.slice(0, -2))) {
        const base = stem.slice(0, -2);
        const isVatMat = ((base.endsWith('व') && !stem.endsWith('कुर्वत्')) || base.endsWith('म') || stem === 'महत्' || stem.endsWith('महत्'));
        if (gCode === 'N') {
          const pl = (stem === 'जगत्' || stem.endsWith('जगत्') || isVatMat) ? (base + 'न्ति') : (base + 'न्ति');
          return [
            [stem, base + 'ती', pl],
            [stem, base + 'ती', pl],
            [base + 'ता', base + 'द्भ्याम्', base + 'द्भिः'],
            [base + 'ते', base + 'द्भ्याम्', base + 'द्भ्यः'],
            [base + 'तः', base + 'द्भ्याम्', base + 'द्भ्यः'],
            [base + 'तः', base + 'तोः', base + 'ताम्'],
            [base + 'ति', base + 'तोः', base + 'त्सु'],
            [stem, base + 'ती', pl],
          ];
        }
        const nomSg = isVatMat ? (base + 'ान्') : (base + 'न्');
        const vocSg = base + 'न्';
        return [
          [nomSg, base + 'न्तौ', base + 'न्तः'],
          [base + 'न्तम्', base + 'न्तौ', base + 'तः'],
          [base + 'ता', base + 'द्भ्याम्', base + 'द्भिः'],
          [base + 'ते', base + 'द्भ्याम्', base + 'द्भ्यः'],
          [base + 'तः', base + 'द्भ्याम्', base + 'द्भ्यः'],
          [base + 'तः', base + 'तोः', base + 'ताम्'],
          [base + 'ति', base + 'तोः', base + 'त्सु'],
          [vocSg, base + 'न्तौ', base + 'न्तः'],
        ];
      }
      return null;
    }

    // Vowel stems
    if (last === 'ा') {
      const b = stem.slice(0, -1);
      if (gCode === 'F') {
        if (isPronoun || PRONOMINAL_A.has(b)) {
          return [
            [b + 'ा', b + 'े', b + 'ाः'],
            [b + 'ाम्', b + 'े', b + 'ाः'],
            [b + 'या', b + 'ाभ्याम्', b + 'ाभिः'],
            [b + 'स्यै', b + 'ाभ्याम्', b + 'ाभ्यः'],
            [b + 'स्याः', b + 'ाभ्याम्', b + 'ाभ्यः'],
            [b + 'स्याः', b + 'योः', b + 'ासाम्'],
            [b + 'स्याम्', b + 'योः', b + 'ासु'],
          ];
        }
        return [
          [b + 'ा', b + 'े', b + 'ाः'],
          [b + 'ाम्', b + 'े', b + 'ाः'],
          [b + 'या', b + 'ाभ्याम्', b + 'ाभिः'],
          [b + 'ायै', b + 'ाभ्याम्', b + 'ाभ्यः'],
          [b + 'ायाः', b + 'ाभ्याम्', b + 'ाभ्यः'],
          [b + 'ायाः', b + 'योः', b + 'ा' + nChar + 'ाम्'],
          [b + 'ायाम्', b + 'योः', b + 'ासु'],
          [b + 'े', b + 'े', b + 'ाः'],
        ];
      }
      return null;
    }
    if (last === 'ि') {
      const b = stem.slice(0, -1);
      if (gCode === 'F') {
        return [
          [b + 'िः', b + 'ी', b + 'यः'],
          [b + 'िम्', b + 'ी', b + 'ीः'],
          [b + '्या', b + 'िभ्याम्', b + 'िभिः'],
          [b + 'ये / ' + b + '्यै', b + 'िभ्याम्', b + 'िभ्यः'],
          [b + 'ेः / ' + b + '्याः', b + 'िभ्याम्', b + 'िभ्यः'],
          [b + 'ेः / ' + b + '्याः', b + '्योः', b + 'ी' + nChar + 'ाम्'],
          [b + 'ौ / ' + b + '्याम्', b + '्योः', b + 'िषु'],
          [b + 'े', b + 'ी', b + 'यः'],
        ];
      }
      if (gCode === 'N') {
        return [
          [b + 'ि', b + 'ि' + nChar + 'ी', b + 'ी' + nChar + 'ि'],
          [b + 'ि', b + 'ि' + nChar + 'ी', b + 'ी' + nChar + 'ि'],
          [b + 'ि' + nChar + 'ा', b + 'िभ्याम्', b + 'िभिः'],
          [b + 'ि' + nChar + 'े', b + 'िभ्याम्', b + 'िभ्यः'],
          [b + 'ि' + nChar + 'ः', b + 'िभ्याम्', b + 'िभ्यः'],
          [b + 'ि' + nChar + 'ः', b + 'ि' + nChar + 'ोः', b + 'ी' + nChar + 'ाम्'],
          [b + 'ि' + nChar + 'ि', b + 'ि' + nChar + 'ोः', b + 'िषु'],
          [b + 'ि / ' + b + 'े', b + 'ि' + nChar + 'ी', b + 'ी' + nChar + 'ि'],
        ];
      }
      // Masculine -इ (हरि, मुनि, अग्नि)
      return [
        [b + 'िः', b + 'ी', b + 'यः'],
        [b + 'िम्', b + 'ी', b + 'ीन्'],
        [b + 'ि' + nChar + 'ा', b + 'िभ्याम्', b + 'िभिः'],
        [b + 'ये', b + 'िभ्याम्', b + 'िभ्यः'],
        [b + 'ेः', b + 'िभ्याम्', b + 'िभ्यः'],
        [b + 'ेः', b + '्योः', b + 'ी' + nChar + 'ाम्'],
        [b + 'ौ', b + '्योः', b + 'िषु'],
        [b + 'े', b + 'ी', b + 'यः'],
      ];
    }
    if (last === 'ी') {
      const b = stem.slice(0, -1);
      if (gCode === 'F') {
        return [
          [b + 'ी', b + '्यौ', b + '्यः'],
          [b + 'ीम्', b + '्यौ', b + 'ीः'],
          [b + '्या', b + 'ीभ्याम्', b + 'ीभिः'],
          [b + '्यै', b + 'ीभ्याम्', b + 'ीभ्यः'],
          [b + '्याः', b + 'ीभ्याम्', b + 'ीभ्यः'],
          [b + '्याः', b + '्योः', b + 'ी' + nChar + 'ाम्'],
          [b + '्याम्', b + '्योः', b + 'ीषु'],
          [b + 'ि', b + '्यौ', b + '्यः'],
        ];
      }
      return null;
    }
    if (last === 'ु') {
      const b = stem.slice(0, -1);
      if (gCode === 'N') {
        return [
          [b + 'ु', b + 'ु' + nChar + 'ी', b + 'ू' + nChar + 'ि'],
          [b + 'ु', b + 'ु' + nChar + 'ी', b + 'ू' + nChar + 'ि'],
          [b + 'ु' + nChar + 'ा', b + 'ुभ्याम्', b + 'ुभिः'],
          [b + 'ु' + nChar + 'े', b + 'ुभ्याम्', b + 'ुभ्यः'],
          [b + 'ु' + nChar + 'ः', b + 'ुभ्याम्', b + 'ुभ्यः'],
          [b + 'ु' + nChar + 'ः', b + 'ु' + nChar + 'ोः', b + 'ू' + nChar + 'ाम्'],
          [b + 'ु' + nChar + 'ि', b + 'ु' + nChar + 'ोः', b + 'ुषु'],
          [b + 'ु / ' + b + 'ो', b + 'ु' + nChar + 'ी', b + 'ू' + nChar + 'ि'],
        ];
      }
      if (gCode === 'F') {
        return [
          [b + 'ुः', b + 'ू', b + 'वः'],
          [b + 'ुम्', b + 'ू', b + 'ूः'],
          [b + '्वा', b + 'ुभ्याम्', b + 'ुभिः'],
          [b + 'वे / ' + b + '्वै', b + 'ुभ्याम्', b + 'ुभ्यः'],
          [b + 'ोः / ' + b + '्वाः', b + 'ुभ्याम्', b + 'ुभ्यः'],
          [b + 'ोः / ' + b + '्वाः', b + '्वोः', b + 'ू' + nChar + 'ाम्'],
          [b + 'ौ / ' + b + '्वाम्', b + '्वोः', b + 'ुषु'],
          [b + 'ो', b + 'ू', b + 'वः'],
        ];
      }
      return [
        [b + 'ुः', b + 'ू', b + 'वः'],
        [b + 'ुम्', b + 'ू', b + 'ून्'],
        [b + 'ु' + nChar + 'ा', b + 'ुभ्याम्', b + 'ुभिः'],
        [b + 'वे', b + 'ुभ्याम्', b + 'ुभ्यः'],
        [b + 'ोः', b + 'ुभ्याम्', b + 'ुभ्यः'],
        [b + 'ोः', b + '्वोः', b + 'ू' + nChar + 'ाम्'],
        [b + 'ौ', b + '्वोः', b + 'ुषु'],
        [b + 'ो', b + 'ू', b + 'वः'],
      ];
    }
    if (last === 'ू' && gCode === 'F') {
      const b = stem.slice(0, -1);
      return [
        [b + 'ूः', b + '्वौ', b + '्वः'],
        [b + 'ूम्', b + '्वौ', b + 'ूः'],
        [b + '्वा', b + 'ूभ्याम्', b + 'ूभिः'],
        [b + '्वै', b + 'ूभ्याम्', b + 'ूभ्यः'],
        [b + '्वाः', b + 'ूभ्याम्', b + 'ूभ्यः'],
        [b + '्वाः', b + '्वोः', b + 'ू' + nChar + 'ाम्'],
        [b + '्वाम्', b + '्वोः', b + 'ूषु'],
        [b + 'ु', b + '्वौ', b + '्वः'],
      ];
    }
    if (last === 'ृ') {
      const b = stem.slice(0, -1);
      const isKin = ['पितृ', 'भ्रातृ', 'मातृ'].includes(stem);
      const longA = isKin ? '' : 'ा';
      const accPl = gCode === 'F' ? (b + 'ॄः') : (b + 'ॄन्');
      return [
        [b + 'ा', b + longA + 'रौ', b + longA + 'रः'],
        [b + longA + 'रम्', b + longA + 'रौ', accPl],
        [b + '्रा', b + 'ृभ्याम्', b + 'ृभिः'],
        [b + '्रे', b + 'ृभ्याम्', b + 'ृभ्यः'],
        [b + 'ुः', b + 'ृभ्याम्', b + 'ृभ्यः'],
        [b + 'ुः', b + '्रोः', b + 'ॄणाम्'],
        [b + 'रि', b + '्रोः', b + 'ृषु'],
        [b + 'ः', b + longA + 'रौ', b + longA + 'रः'],
      ];
    }

    // Default: अ-कारान्त (M / N / F adjective)
    if (/[क-ह]$/.test(stem)) {
      if (gCode === 'F') {
        // Feminine adjectives in -अ usually decline as -आ (रमा) or pronominal -आ
        return declineStem(stem + 'ा', 'F', isPronoun);
      }
      const pron = isPronoun || PRONOMINAL_A.has(stem);
      if (gCode === 'N') {
        if (pron) {
          const nSg = ['अन्य', 'इतर', 'कतर', 'कतम'].includes(stem) ? (stem + 'त्') : (stem + 'म्');
          return [
            [nSg, stem + 'े', stem + 'ा' + nChar + 'ि'],
            [nSg, stem + 'े', stem + 'ा' + nChar + 'ि'],
            [stem + 'े' + nChar, stem + 'ाभ्याम्', stem + 'ैः'],
            [stem + 'स्मै', stem + 'ाभ्याम्', stem + 'ेभ्यः'],
            [stem + 'स्मात्', stem + 'ाभ्याम्', stem + 'ेभ्यः'],
            [stem + 'स्य', stem + 'योः', stem + 'ेषाम्'],
            [stem + 'स्मिन्', stem + 'योः', stem + 'ेषु'],
          ];
        }
        return [
          [stem + 'म्', stem + 'े', stem + 'ा' + nChar + 'ि'],
          [stem + 'म्', stem + 'े', stem + 'ा' + nChar + 'ि'],
          [stem + 'े' + nChar, stem + 'ाभ्याम्', stem + 'ैः'],
          [stem + 'ाय', stem + 'ाभ्याम्', stem + 'ेभ्यः'],
          [stem + 'ात्', stem + 'ाभ्याम्', stem + 'ेभ्यः'],
          [stem + 'स्य', stem + 'योः', stem + 'ा' + nChar + 'ाम्'],
          [stem + 'े', stem + 'योः', stem + 'ेषु'],
          [stem, stem + 'े', stem + 'ा' + nChar + 'ि'],
        ];
      }
      if (pron) {
        return [
          [stem + 'ः', stem + 'ौ', stem + 'े'],
          [stem + 'म्', stem + 'ौ', stem + 'ान्'],
          [stem + 'े' + nChar, stem + 'ाभ्याम्', stem + 'ैः'],
          [stem + 'स्मै', stem + 'ाभ्याम्', stem + 'ेभ्यः'],
          [stem + 'स्मात्', stem + 'ाभ्याम्', stem + 'ेभ्यः'],
          [stem + 'स्य', stem + 'योः', stem + 'ेषाम्'],
          [stem + 'स्मिन्', stem + 'योः', stem + 'ेषु'],
        ];
      }
      return [
        [stem + 'ः', stem + 'ौ', stem + 'ाः'],
        [stem + 'म्', stem + 'ौ', stem + 'ान्'],
        [stem + 'े' + nChar, stem + 'ाभ्याम्', stem + 'ैः'],
        [stem + 'ाय', stem + 'ाभ्याम्', stem + 'ेभ्यः'],
        [stem + 'ात्', stem + 'ाभ्याम्', stem + 'ेभ्यः'],
        [stem + 'स्य', stem + 'योः', stem + 'ा' + nChar + 'ाम्'],
        [stem + 'े', stem + 'योः', stem + 'ेषु'],
        [stem, stem + 'ौ', stem + 'ाः'],
      ];
    }
    return null;
  }

  /* Conjugate thematic verb directly from word form + (lakara, pada, purusha, vacana) */
  const VERB_ENDINGS = {
    'लट्|परस्मैपदम्': [['ति', 'तः', 'न्ति'], ['सि', 'थः', 'थ'], ['ामि', 'ावः', 'ामः']],
    'लट्|आत्मनेपदम्': [['ते', 'ेते', 'न्ते'], ['से', 'ेथे', 'ध्वे'], ['े', 'ावहे', 'ामहे']],
    'लृट्|परस्मैपदम्': [['ति', 'तः', 'न्ति'], ['सि', 'थः', 'थ'], ['ामि', 'ावः', 'ामः']],
    'लृट्|आत्मनेपदम्': [['ते', 'ेते', 'न्ते'], ['से', 'ेथे', 'ध्वे'], ['े', 'ावहे', 'ामहे']],
    'लोट्|परस्मैपदम्': [['तु', 'ताम्', 'न्तु'], ['', 'तम्', 'त'], ['ानि', 'ाव', 'ाम']],
    'लोट्|आत्मनेपदम्': [['ताम्', 'ेताम्', 'न्ताम्'], ['स्व', 'ेथाम्', 'ध्वम्'], ['ै', 'ावहै', 'ामहै']],
    'विधिलिङ्|परस्मैपदम्': [['ेत्', 'ेताम्', 'ेयुः'], ['ेः', 'ेतम्', 'ेत'], ['ेयम्', 'ेव', 'ेम']],
    'विधिलिङ्|आत्मनेपदम्': [['ेत', 'ेयाताम्', 'ेरन्'], ['ेथाः', 'ेयाथाम्', 'ेध्वम्'], ['ेय', 'ेवहि', 'ेमहि']],
    'लङ्|परस्मैपदम्': [['त्', 'ताम्', 'न्'], ['ः', 'तम्', 'त'], ['म्', 'ाव', 'ाम']],
    'लङ्|आत्मनेपदम्': [['त', 'ेताम्', 'न्त'], ['थाः', 'ेथाम्', 'ध्वम्'], ['े', 'ावहि', 'ामहि']],
  };

  const MODEL_VERBS = {
    'लट्|परस्मैपदम्': { label: '√भू (लट् · परस्मैपदम्)', rows: [['भवति', 'भवतः', 'भवन्ति'], ['भवसि', 'भवथः', 'भवथ'], ['भवामि', 'भवावः', 'भवामः']] },
    'लट्|आत्मनेपदम्': { label: '√लभ् (लट् · आत्मनेपदम्)', rows: [['लभते', 'लभेते', 'लभन्ते'], ['लभसे', 'लभेथे', 'लभध्वे'], ['लभे', 'लभावहे', 'लभामहे']] },
    'लृट्|परस्मैपदम्': { label: '√भू (लृट् · परस्मैपदम्)', rows: [['भविष्यति', 'भविष्यतः', 'भविष्यन्ति'], ['भविष्यसि', 'भविष्यथः', 'भविष्यथ'], ['भविष्यामि', 'भविष्यावः', 'भविष्यामः']] },
    'लृट्|आत्मनेपदम्': { label: '√लभ् (लृट् · आत्मनेपदम्)', rows: [['लप्स्यते', 'लप्स्येते', 'लप्स्यन्ते'], ['लप्स्यसे', 'लप्स्येथे', 'लप्स्यध्वे'], ['लप्स्ये', 'लप्स्यावहे', 'लप्स्यामहे']] },
    'लोट्|परस्मैपदम्': { label: '√भू (लोट् · परस्मैपदम्)', rows: [['भवतु', 'भवताम्', 'भवन्तु'], ['भव', 'भवतम्', 'भवत'], ['भवानि', 'भवाव', 'भवाम']] },
    'लोट्|आत्मनेपदम्': { label: '√लभ् (लोट् · आत्मनेपदम्)', rows: [['लभताम्', 'लभेताम्', 'लभन्ताम्'], ['लभस्व', 'लभेथाम्', 'लभध्वम्'], ['लभै', 'लभावहै', 'लभामहै']] },
    'विधिलिङ्|परस्मैपदम्': { label: '√भू (विधिलिङ् · परस्मैपदम्)', rows: [['भवेत्', 'भवेताम्', 'भवेयुः'], ['भवेः', 'भवेतम्', 'भवेत'], ['भवेयम्', 'भवेव', 'भवेम']] },
    'विधिलिङ्|आत्मनेपदम्': { label: '√लभ् (विधिलिङ् · आत्मनेपदम्)', rows: [['लभेत', 'लभेयाताम्', 'लभेरन्'], ['लभेथाः', 'लभेयाथाम्', 'लभेध्वम्'], ['लभेय', 'लभेवहि', 'लभेमहि']] },
    'लङ्|परस्मैपदम्': { label: '√भू (लङ् · परस्मैपदम्)', rows: [['अभवत्', 'अभवताम्', 'अभवन्'], ['अभवः', 'अभवतम्', 'अभवत'], ['अभवम्', 'अभवाव', 'अभवाम']] },
    'लङ्|आत्मनेपदम्': { label: '√लभ् (लङ् · आत्मनेपदम्)', rows: [['अलभत', 'अलभेताम्', 'अलभन्त'], ['अलभथाः', 'अलभेथाम्', 'अलभध्वम्'], ['अलभे', 'अलभावहि', 'अलभामहि']] },
    'लिट्|परस्मैपदम्': { label: '√वच् (लिट् · परस्मैपदम्)', rows: [['उवाच', 'ऊचतुः', 'ऊचुः'], ['उवक्थ', 'ऊचथुः', 'ऊच'], ['उवाच', 'ऊचिव', 'ऊचिम']] },
    'लुङ्|परस्मैपदम्': { label: '√भू (लुङ् · परस्मैपदम्)', rows: [['अभूत्', 'अभूताम्', 'अभूवन्'], ['अभूः', 'अभूतम्', 'अभूत'], ['अभूवम्', 'अभूव', 'अभूम']] },
    'लुट्|परस्मैपदम्': { label: '√भू (लुट् · परस्मैपदम्)', rows: [['भविता', 'भवितारौ', 'भवितारः'], ['भवितासि', 'भवितास्थः', 'भवितास्थ'], ['भवितास्मि', 'भवितास्वः', 'भवितास्मः']] },
  };

  function normCmp(s) {
    return String(s || '').replace(/ं/g, 'म्').replace(/[।॥\s]/g, '');
  }

  function cellMatchesWord(cellText, wordDev) {
    if (!cellText || !wordDev) return false;
    const target = normCmp(wordDev);
    return cellText.split('/').some(part => normCmp(part) === target);
  }

  function extractCleanStem(w) {
    const raw = (w.stem_or_dhatu && w.stem_or_dhatu.en) ? w.stem_or_dhatu.en : '';
    const first = raw.split('(')[0].split('←')[0].split(',')[0].trim().split(/\s+/)[0] || '';
    return first;
  }

  function genderCode(linga) {
    if (!linga) return 'M';
    if (linga.includes('स्त्री')) return 'F';
    if (linga.includes('नपुंसक')) return 'N';
    if (linga.includes('त्रिलिङ्ग')) return 'ALL';
    return 'M';
  }

  function buildSubantaChart(w, overrideGender) {
    const stem = extractCleanStem(w);
    const origG = genderCode(w.linga);
    const gCode = overrideGender || (origG === 'ALL' ? 'ALL' : origG);
    const isPron = Boolean(w.subcategory && w.subcategory.en && w.subcategory.en.includes('सर्वनाम'));
    const vIdx = VIB_ROWS.findIndex(r => r.key === w.vibhakti);
    const cIdx = VAC_COLS.findIndex(c => c.key === w.vacana);

    const has3Genders = Boolean(
      (PRONOUN_TABLES[stem] && PRONOUN_TABLES[stem].M && PRONOUN_TABLES[stem].F) ||
      (!PRONOUN_TABLES[stem] && /[क-ह]$/.test(stem) && (isPron || (w.subcategory && /विशेषण|कृदन्त|तद्धित/.test(w.subcategory.en))))
    );

    let rows = declineStem(stem, gCode === 'ALL' ? 'M' : gCode, isPron);
    if (PRONOUN_TABLES[stem] && PRONOUN_TABLES[stem].ALL) rows = PRONOUN_TABLES[stem].ALL;

    let isExact = false;
    if (rows && vIdx >= 0 && cIdx >= 0 && rows[vIdx] && rows[vIdx][cIdx]) {
      if (!overrideGender || overrideGender === origG) {
        isExact = cellMatchesWord(rows[vIdx][cIdx], w.dev);
      } else {
        isExact = true; // user switched gender tab (e.g. M/F/N on किम्/तद्)
      }
    }

    // Try alternate feminine -ई if stem ended in -अ and linga is F (e.g. महती)
    if (!isExact && !overrideGender && gCode === 'F' && w.dev && /[ीि]/.test(w.dev) && /[क-ह]$/.test(stem)) {
      const alt = declineStem(stem + 'ी', 'F', false);
      if (alt && vIdx >= 0 && cIdx >= 0 && alt[vIdx] && cellMatchesWord(alt[vIdx][cIdx], w.dev)) {
        rows = alt;
        isExact = true;
      }
    }

    let modelTitle = null;
    if (!isExact) {
      // Fall back to clean canonical model paradigm so we NEVER display fabricated wrong forms!
      const modelMap = {
        M: { stem: 'राम', desc: 'राम (अ-कारान्त पुंलिङ्गम्)' },
        F: { stem: 'रमा', desc: 'रमा (आ-कारान्त स्त्रीलिङ्गम्)' },
        N: { stem: 'फल',  desc: 'फल (अ-कारान्त नपुंसकलिङ्गम्)' },
      };
      const pick = modelMap[gCode === 'F' ? 'F' : (gCode === 'N' ? 'N' : 'M')];
      rows = declineStem(pick.stem, gCode === 'F' ? 'F' : (gCode === 'N' ? 'N' : 'M'), false);
      modelTitle = pick.desc;
    }

    return {
      kind: 'subanta',
      stem,
      gCode: (PRONOUN_TABLES[stem] && PRONOUN_TABLES[stem].ALL) ? 'ALL' : (gCode === 'ALL' ? 'M' : gCode),
      origG,
      has3Genders,
      rows,
      hiRow: (!overrideGender || overrideGender === origG) ? vIdx : -1,
      hiCol: (!overrideGender || overrideGender === origG) ? cIdx : -1,
      isExact,
      modelTitle,
      wordDev: w.dev,
    };
  }

  function buildTingantaChart(w) {
    const lak = (w.lakara && w.lakara.en) ? w.lakara.en.split(' ')[0] : 'लट्';
    const pada = (w.pada || 'परस्मैपदम्').split(' ')[0];
    const pIdx = PUR_ROWS.findIndex(r => r.key === w.purusha);
    const cIdx = VAC_COLS.findIndex(c => c.key === w.vacana);
    const stRaw = (w.stem_or_dhatu && w.stem_or_dhatu.en) ? w.stem_or_dhatu.en : '';
    const rootM = stRaw.match(/√[^\s(,+]+/);
    const root = rootM ? rootM[0] : '';
    const irKey = `${root}|${lak}|${pada}`;

    // 1. Check exact irregular table (unprefixed OR prefixed like अभि+जानाति, उप+आसते)
    if (IRREG_VERBS[irKey] && pIdx >= 0 && cIdx >= 0) {
      const tbl = IRREG_VERBS[irKey];
      if (cellMatchesWord(tbl[pIdx][cIdx], w.dev)) {
        return { kind: 'tinganta', title: `${root} (${lak} · ${pada})`, rows: tbl, hiRow: pIdx, hiCol: cIdx, isExact: true, wordDev: w.dev };
      }
      const targetCell = tbl[pIdx][cIdx].split('/')[0].trim();
      if (targetCell && w.dev.endsWith(targetCell) && w.dev.length > targetCell.length) {
        const pref = w.dev.slice(0, w.dev.length - targetCell.length);
        const prefTbl = tbl.map(r => r.map(c => c.split('/').map(p => pref + p.trim()).join(' / ')));
        return { kind: 'tinganta', title: `${pref}+${root} (${lak} · ${pada})`, rows: prefTbl, hiRow: pIdx, hiCol: cIdx, isExact: true, wordDev: w.dev };
      }
    }

    // 2. Try thematic stem extraction directly from w.dev + exact ending table
    const eKey = `${lak}|${pada}`;
    if (VERB_ENDINGS[eKey] && pIdx >= 0 && cIdx >= 0) {
      const ends = VERB_ENDINGS[eKey];
      const curEnd = ends[pIdx][cIdx];
      if (curEnd === '' || w.dev.endsWith(curEnd)) {
        const stem = curEnd ? w.dev.slice(0, w.dev.length - curEnd.length) : w.dev;
        if (stem.length >= 1 && /[क-ह]$/.test(stem)) {
          const rows = ends.map(r => r.map(e => stem + e));
          if (cellMatchesWord(rows[pIdx][cIdx], w.dev)) {
            return { kind: 'tinganta', title: `${root || stem} (${lak} · ${pada})`, rows, hiRow: pIdx, hiCol: cIdx, isExact: true, wordDev: w.dev };
          }
        }
      }
    }

    // 3. Fallback to canonical model verb chart (भवति / लभते / भविष्यति / भवेत्...)
    const model = MODEL_VERBS[eKey] || MODEL_VERBS[`${lak}|परस्मैपदम्`] || MODEL_VERBS['लट्|परस्मैपदम्'];
    return { kind: 'tinganta', title: model.label, rows: model.rows, hiRow: pIdx, hiCol: cIdx, isExact: false, modelTitle: model.label, wordDev: w.dev };
  }

  /* Format Sanskrit text according to active language */
  function fmtCell(dev) {
    if (!dev) return '—';
    if (state.lang === 'kn') return devToKn(dev);
    return dev;
  }

  function fmtCellSub(dev) {
    if (!dev || state.lang !== 'en') return '';
    return `<small class="gr-ch-iast">${escapeHtml(devToIast(dev))}</small>`;
  }

  function Q(obj) {
    const l = state.lang;
    if (l === 'kn') return obj.kn || obj.en;
    if (l === 'dev') return obj.dev || obj.hi || obj.en;
    if (l === 'hi') return obj.hi || obj.dev || obj.en;
    return obj.en;
  }

  const openCharts = {}; // key: "vk|idx" -> { open: bool, g: 'M'|'F'|'N'|null }

  window.toggleWordChart = function (vk, idx, ev) {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    const k = vk + '|' + idx;
    const cur = openCharts[k] || { open: false, g: null };
    cur.open = !cur.open;
    openCharts[k] = cur;
    refreshWordChartSlot(vk, idx);
  };

  window.setWordChartGender = function (vk, idx, g, ev) {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    const k = vk + '|' + idx;
    openCharts[k] = { open: true, g };
    refreshWordChartSlot(vk, idx);
  };

  function refreshWordChartSlot(vk, idx) {
    const gStore = (typeof window !== 'undefined' && window.GITA_GRAMMAR) ? window.GITA_GRAMMAR : {};
    const v = gStore[vk];
    if (!v || !v.words || !v.words[idx]) return;
    const w = v.words[idx];
    const safeVk = vk.replace('.', '_');
    ['grfull', 'grinline'].forEach(pref => {
      const slot = document.getElementById(`${pref}-${safeVk}-chart-${idx}`);
      const btn = document.getElementById(`${pref}-${safeVk}-chbtn-${idx}`);
      const st = openCharts[vk + '|' + idx] || { open: false, g: null };
      if (btn) btn.textContent = window.wordChartBtnLabel(w, st.open);
      if (slot) slot.innerHTML = st.open ? window.buildWordChartHtml(vk, idx, w, st.g) : '';
    });
  }

  window.wordChartBtnLabel = function (w, isOpen) {
    if (w.category === 'tinganta') {
      return isOpen
        ? Q({ en: 'Hide Verb Chart ▴', dev: 'धातुरूपं गोपयतु ▴', hi: 'धातुरूप छिपाएँ ▴', kn: 'ಧಾತುರೂಪ ಮುಚ್ಚಿ ▴' })
        : Q({ en: 'Verb Chart ▾', dev: 'धातुरूप-कोष्ठकम् ▾', hi: 'धातुरूप सारणी ▾', kn: 'ಕ್ರಿಯಾರೂಪ ಕೋಷ್ಟಕ ▾' });
    }
    if (w.category === 'avyaya') {
      return isOpen
        ? Q({ en: 'Hide Pattern ▴', dev: 'रूपं गोपयतु ▴', hi: 'नियम छिपाएँ ▴', kn: 'ನಿಯಮ ಮುಚ್ಚಿ ▴' })
        : Q({ en: 'Why No Chart? ▾', dev: 'अव्ययनियमः ▾', hi: 'रूप क्यों नहीं बदलता? ▾', kn: 'ರೂಪ ಏಕೆ ಬದಲಾಗದು? ▾' });
    }
    return isOpen
      ? Q({ en: 'Hide Chart ▴', dev: 'रूपावलीं गोपयतु ▴', hi: 'रूपावली छिपाएँ ▴', kn: 'ರೂಪಾವಳಿ ಮುಚ್ಚಿ ▴' })
      : Q({ en: 'Declension Chart ▾', dev: 'शब्दरूपावली ▾', hi: 'शब्दरूपावली ▾', kn: 'ಶಬ್ದರೂಪಾವಳಿ ▾' });
  };

  window.isWordChartOpen = function (vk, idx) {
    return Boolean(openCharts[vk + '|' + idx] && openCharts[vk + '|' + idx].open);
  };

  window.getWordChartGender = function (vk, idx) {
    return (openCharts[vk + '|' + idx] && openCharts[vk + '|' + idx].g) || null;
  };

  window.buildWordChartHtml = function (vk, idx, w, overrideGender) {
    if (!w) return '';
    // Avyaya chart card
    if (w.category === 'avyaya') {
      const form = fmtCell(w.dev);
      return `<div class="gr-chart-box avyaya" onclick="event.stopPropagation()">
        <div class="gr-chart-hd">
          <strong>${escapeHtml(Q({ en: 'Avyaya — Unchanging in Every Gender, Case & Number', dev: 'अव्ययम् — त्रिषु लिङ्गेषु सर्वासु विभक्तिषु समानम्', hi: 'अव्यय — हर लिंग, विभक्ति और वचन में एक समान', kn: 'ಅವ್ಯಯ — ಎಲ್ಲಾ ಲಿಂಗ, ವಿಭಕ್ತಿ, ವಚನಗಳಲ್ಲಿ ಒಂದೇ ರೂಪ' }))}</strong>
        </div>
        <div class="gr-avy-grid">
          <div class="gr-avy-cell"><small>${escapeHtml(Q({ en: 'Masculine', dev: 'पुंलिङ्गम्', hi: 'पुल्लिंग', kn: 'ಪುಂಲಿಂಗ' }))}</small><strong>${escapeHtml(form)}</strong></div>
          <div class="gr-avy-cell"><small>${escapeHtml(Q({ en: 'Feminine', dev: 'स्त्रीलिङ्गम्', hi: 'स्त्रीलिंग', kn: 'ಸ್ತ್ರೀಲಿಂಗ' }))}</small><strong>${escapeHtml(form)}</strong></div>
          <div class="gr-avy-cell"><small>${escapeHtml(Q({ en: 'Neuter', dev: 'नपुंसकलिङ्गम्', hi: 'नपुंसकलिंग', kn: 'ನಪುಂಸಕಲಿಂಗ' }))}</small><strong>${escapeHtml(form)}</strong></div>
          <div class="gr-avy-cell"><small>${escapeHtml(Q({ en: 'Sg / Du / Pl', dev: 'एक / द्वि / बहु', hi: 'एक / द्वि / बहु', kn: 'ಏಕ / ದ್ವಿ / ಬಹು' }))}</small><strong>${escapeHtml(form)}</strong></div>
        </div>
        <div class="gr-chart-note">${escapeHtml(Q({
          en: 'Unlike nouns (सः तौ ते) or verbs (भवति भवतः भवन्ति), an Avyaya never changes its ending — once you learn it, you recognize it everywhere in the Gītā!',
          dev: 'सदृशं त्रिषु लिङ्गेषु सर्वासु च विभक्तिषु । वचनेषु च सर्वेषु यन्न व्येति तदव्ययम् ॥',
          hi: 'संज्ञा (सः तौ ते) या क्रिया (भवति भवतः भवन्ति) के विपरीत अव्यय कभी नहीं बदलते — एक बार सीखने पर पूरी गीता में तुरंत पहचान आ जाती है ।',
          kn: 'ನಾಮಪದ (ಸಃ ತೌ ತೇ) ಅಥವಾ ಕ್ರಿಯಾಪದದಂತೆ (ಭವತಿ ಭವತಃ ಭವಂತಿ) ಅವ್ಯಯವು ಎಂದಿಗೂ ಬದಲಾಗುವುದಿಲ್ಲ — ಒಮ್ಮೆ ಕಲಿತರೆ ಇಡೀ ಗೀತೆಯಲ್ಲಿ ತಕ್ಷಣ ಗುರುತಿಸಬಹುದು!',
        }))}</div>
      </div>`;
    }

    // Tiṅanta 3×3 verb conjugation chart
    if (w.category === 'tinganta') {
      const ch = buildTingantaChart(w);
      const headerTxt = ch.isExact
        ? Q({
            en: `Verb Conjugation Chart · ${ch.title}`,
            dev: `धातुरूप-कोष्ठकम् · ${ch.title}`,
            hi: `धातुरूप सारणी · ${ch.title}`,
            kn: `ಕ್ರಿಯಾರೂಪ ಕೋಷ್ಟಕ · ${devToKn(ch.title)}`,
          })
        : Q({
            en: `Model Conjugation Pattern · ${ch.modelTitle} (this word: ${w.dev})`,
            dev: `आदर्श-धातुरूपम् · ${ch.modelTitle} (अस्मिन् श्लोके — ${w.dev})`,
            hi: `आदर्श धातुरूप · ${ch.modelTitle} (इस श्लोक में — ${w.dev})`,
            kn: `ಮಾದರಿ ಕ್ರಿಯಾರೂಪ · ${devToKn(ch.modelTitle)} (ಈ ಶ್ಲೋಕದಲ್ಲಿ — ${devToKn(w.dev)})`,
          });

      return `<div class="gr-chart-box tinganta" onclick="event.stopPropagation()">
        <div class="gr-chart-hd"><strong>${escapeHtml(headerTxt)}</strong></div>
        <div class="gr-chart-scroll">
          <table class="gr-chart-tbl">
            <thead>
              <tr>
                <th>${escapeHtml(Q({ en: 'Person', dev: 'पुरुषः', hi: 'पुरुष', kn: 'ಪುರುಷ' }))}</th>
                ${VAC_COLS.map(c => `<th>${escapeHtml(Q(c))}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${ch.rows.map((row, ri) => `
                <tr>
                  <th class="gr-row-hd">${escapeHtml(Q(PUR_ROWS[ri]))}</th>
                  ${row.map((cell, ci) => {
                    const isHi = (ri === ch.hiRow && ci === ch.hiCol);
                    const disp = (!ch.isExact && isHi) ? `${fmtCell(w.dev)} (${fmtCell(cell)})` : fmtCell(cell);
                    return `<td class="${isHi ? 'active tinganta' : ''}"><span>${escapeHtml(disp)}</span>${fmtCellSub(cell)}</td>`;
                  }).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>`;
    }

    // Subanta 8×3 (or 7×3) declension chart
    const ch = buildSubantaChart(w, overrideGender);
    const gTabs = ch.has3Genders ? `
      <div class="gr-seg gr-chart-gseg">
        ${[
          { g: 'M', en: 'M', dev: 'पुं', hi: 'पुं', kn: 'ಪುಂ' },
          { g: 'F', en: 'F', dev: 'स्त्री', hi: 'स्त्री', kn: 'ಸ್ತ್ರೀ' },
          { g: 'N', en: 'N', dev: 'नपुं', hi: 'नपुं', kn: 'ನಪುಂ' },
        ].map(t => `<button type="button" class="${ch.gCode === t.g ? 'active' : ''}" onclick="setWordChartGender('${vk}', ${idx}, '${t.g}', event)">${escapeHtml(Q(t))}</button>`).join('')}
      </div>` : '';

    const gName = ch.gCode === 'F' ? Q({ en: 'Fem', dev: 'स्त्रीलिङ्गम्', hi: 'स्त्रीलिंग', kn: 'ಸ್ತ್ರೀಲಿಂಗ' })
                : ch.gCode === 'N' ? Q({ en: 'Neut', dev: 'नपुंसकलिङ्गम्', hi: 'नपुंसकलिंग', kn: 'ನಪುಂಸಕಲಿಂಗ' })
                : ch.gCode === 'ALL' ? Q({ en: 'All 3 Genders', dev: 'त्रिलिङ्गम्', hi: 'तीनों लिंग', kn: 'ತ್ರಿಲಿಂಗ' })
                : Q({ en: 'Masc', dev: 'पुंलिङ्गम्', hi: 'पुल्लिंग', kn: 'ಪುಂಲಿಂಗ' });

    const headerTxt = ch.isExact
      ? Q({
          en: `Declension Chart · ${ch.stem} (${gName})`,
          dev: `शब्दरूपावली · ${ch.stem} (${gName})`,
          hi: `शब्दरूपावली · ${ch.stem} (${gName})`,
          kn: `ಶಬ್ದರೂಪಾವಳಿ · ${devToKn(ch.stem)} (${gName})`,
        })
      : Q({
          en: `Model Declension · ${ch.modelTitle} (this word: ${w.dev})`,
          dev: `आदर्श-शब्दरूपावली · ${ch.modelTitle} (अस्मिन् श्लोके — ${w.dev})`,
          hi: `आदर्श रूपावली · ${ch.modelTitle} (इस श्लोक में — ${w.dev})`,
          kn: `ಮಾದರಿ ರೂಪಾವಳಿ · ${devToKn(ch.modelTitle)} (ಈ ಶ್ಲೋಕದಲ್ಲಿ — ${devToKn(w.dev)})`,
        });

    return `<div class="gr-chart-box subanta" onclick="event.stopPropagation()">
      <div class="gr-chart-hd">
        <strong>${escapeHtml(headerTxt)}</strong>
        ${gTabs}
      </div>
      <div class="gr-chart-scroll">
        <table class="gr-chart-tbl">
          <thead>
            <tr>
              <th>${escapeHtml(Q({ en: 'Vibhakti', dev: 'विभक्तिः', hi: 'विभक्ति', kn: 'ವಿಭಕ್ತಿ' }))}</th>
              ${VAC_COLS.map(c => `<th>${escapeHtml(Q(c))}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${ch.rows.map((row, ri) => `
              <tr>
                <th class="gr-row-hd">${escapeHtml(Q(VIB_ROWS[ri]))}</th>
                ${row.map((cell, ci) => {
                  const isHi = (ri === ch.hiRow && ci === ch.hiCol);
                  const disp = (!ch.isExact && isHi) ? `${fmtCell(w.dev)} (${fmtCell(cell)})` : fmtCell(cell);
                  return `<td class="${isHi ? 'active subanta' : ''}"><span>${escapeHtml(disp)}</span>${fmtCellSub(cell)}</td>`;
                }).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>`;
  };
})();
