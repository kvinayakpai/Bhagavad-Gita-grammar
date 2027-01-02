/* grammar_terms.js — Comprehensive 72-Term Quad-Script Pāṇinian Technical Terms Dictionary (परिभाषाकोशः)
 * Tailored to the Bhagavad Gītā (all 18 chapters · 702 ślokas). 100% pure Kannada in kn mode.
 * Languages: EN · DEV · HI · KN
 */
(function () {
  'use strict';

  window.GRAMMAR_TERM_CATEGORIES = [
  {
    "id": "families",
    "en": "3 Word Families (Pada-Bheda)",
    "dev": "पदभेदाः (३ वर्गाः)",
    "hi": "३ शब्द-वर्ग (पदभेद)",
    "kn": "೩ ಪದವರ್ಗಗಳು (ಪದಭೇದ)"
  },
  {
    "id": "nominal",
    "en": "Nominal Grammar (Subanta & Vibhakti)",
    "dev": "सुबन्तव्याकरणम् (विभक्ति-कारकाणि)",
    "hi": "सुबंत व्याकरण (विभक्ति व कारक)",
    "kn": "ಸುಬಂತ ವ್ಯಾಕರಣ (ವಿಭಕ್ತಿ-ಕಾರಕ)"
  },
  {
    "id": "verbal",
    "en": "Verbal Grammar (Tiṅanta, Lakāra & Voice)",
    "dev": "तिङन्तव्याकरणम् (धातु-लकार-वाच्यानि)",
    "hi": "तिङंत व्याकरण (धातु, लकार व वाच्य)",
    "kn": "ತಿಙಂತ ವ್ಯಾಕರಣ (ಧಾತು, ಲಕಾರ, ವಾಚ್ಯ)"
  },
  {
    "id": "pratyaya",
    "en": "Suffixes & Participles (Pratyaya)",
    "dev": "प्रत्ययाः कृदन्ताश्च",
    "hi": "प्रत्यय और कृदंत",
    "kn": "ಪ್ರತ್ಯಯಗಳು ಮತ್ತು ಕೃದಂತಗಳು"
  },
  {
    "id": "sandhi",
    "en": "Sandhi (Sound Junction Rules)",
    "dev": "सन्धिप्रकाराः",
    "hi": "संधि के प्रकार",
    "kn": "ಸಂಧಿ ಪ್ರಕಾರಗಳು"
  },
  {
    "id": "samasa",
    "en": "Samāsa (Compound Words)",
    "dev": "समासप्रकाराः",
    "hi": "समास के प्रकार",
    "kn": "ಸಮಾಸ ಪ್ರಕಾರಗಳು"
  },
  {
    "id": "reading",
    "en": "Text Reading & Verse Structure",
    "dev": "पठनक्रमः छन्दश्च",
    "hi": "पाठ पठन व छंद",
    "kn": "ಪಠಣ ಕ್ರಮ ಮತ್ತು ಛಂದಸ್ಸು"
  }
];

  const TERMS = [
    {
      "id": "subanta",
      "cat": "families",
      "dev": "सुबन्तम्",
      "iast": "Subanta",
      "title": {
        "en": "Subanta (Nominal Word)",
        "dev": "सुबन्तम् (नामपदम्)",
        "hi": "सुबंत (संज्ञा / सर्वनाम / विशेषण)",
        "kn": "ಸುಬಂತ (ನಾಮಪದ / ಸರ್ವನಾಮ / ವಿಶೇಷಣ)"
      },
      "etymology": {
        "en": "सुप् (the 21 nominal case suffixes: सु, औ, जस् … सुप्) + अन्त (\"ending in\") = a word ending in a case suffix.",
        "dev": "सुप्-प्रत्ययाः अन्ते यस्य तत् सुबन्तम् (सु-औ-जस् इत्यादि २१ प्रत्ययाः) ।",
        "hi": "सुप् (२१ विभक्ति प्रत्यय) + अंत = विभक्ति प्रत्यय से समाप्त होने वाला शब्द ।",
        "kn": "ಸುಪ್ (೨೧ ವಿಭಕ್ತಿ ಪ್ರತ್ಯಯಗಳು) + ಅಂತ = ವಿಭಕ್ತಿ ಪ್ರತ್ಯಯದಿಂದ ಕೊನೆಗೊಳ್ಳುವ ಪದ."
      },
      "plain": {
        "en": "Any declined word in Sanskrit — nouns (धर्मः dharma, आत्मा self), pronouns (अहम् I, त्वम् you, सः he), adjectives (स्थितप्रज्ञः steady-minded), and participles (समवेताः assembled). Its ending tells you its exact role in the verse (Who, Whom, With what, Where).",
        "dev": "संज्ञा, सर्वनाम, विशेषणं, कृदन्तं च सुबन्तवर्गे अन्तर्भवन्ति । अस्य अन्तः वाक्ये कर्तृ-कर्म-करणादि-भूमिकां सूचयति ।",
        "hi": "संस्कृत में सभी संज्ञा, सर्वनाम, विशेषण और कृदंत शब्द «सुबंत» कहलाते हैं । इनके अंतिम रूप से वाक्य में इनकी भूमिका (कर्ता, कर्म, करण आदि) पता चलती है ।",
        "kn": "ನಾಮಪದ, ಸರ್ವನಾಮ, ವಿಶೇಷಣ ಮತ್ತು ಕೃದಂತ ಪದಗಳೆಲ್ಲವೂ ಸುಬಂತಗಳು. ಇವುಗಳ ಕೊನೆಯ ರೂಪವು ವಾಕ್ಯದಲ್ಲಿ ಅವುಗಳ ಪಾತ್ರವನ್ನು (ಕರ್ತೃ, ಕರ್ಮ, ಅಧಿಕರಣ ಇತ್ಯಾದಿ) ತಿಳಿಸುತ್ತದೆ."
      },
      "howToSpot": {
        "en": "Color-coded BLUE across this app. Always carries 3 properties: Gender (Liṅga), Case (Vibhakti 1–7 + Voc), and Number (Vacana: Sg/Du/Pl). Tap any blue word card to open its full 8×3 Śabda-rūpa declension chart!",
        "dev": "अत्र नीलवर्णेन चिह्नितम् । लिङ्गं, विभक्तिः, वचनं च अस्य त्रयः गुणाः । नीलपदं स्पृष्ट्वा ८×३ शब्दरूपावलीं पश्यतु ।",
        "hi": "इस ऐप में नीले रंग से चिह्नित । हर सुबंत में लिंग, विभक्ति और वचन होते हैं । किसी भी नीले कार्ड पर क्लिक करके ८×३ शब्दरूपावली देखें!",
        "kn": "ಈ ಆ್ಯಪ್‌ನಲ್ಲಿ ನೀಲಿ ಬಣ್ಣದಲ್ಲಿ ಗುರುತಿಸಲಾಗಿದೆ. ಪ್ರತಿ ಸುಬಂತಕ್ಕೂ ಲಿಂಗ, ವಿಭಕ್ತಿ, ವಚನ ಇರುತ್ತವೆ. ಯಾವುದೇ ನೀಲಿ ಪದ ಒತ್ತಿದರೆ ೮×೩ ಶಬ್ದರೂಪಾವಳಿ ತೆರೆಯುತ್ತದೆ!"
      },
      "examples": [
        {
          "dev": "धर्मक्षेत्रे",
          "gloss": {
            "en": "in the field of dharma (Neut · 7th Loc · Sg)",
            "dev": "नपुं. सप्तमी एक.",
            "hi": "धर्मक्षेत्र में (नपुं. सप्तमी एक.)",
            "kn": "ಧರ್ಮಕ್ಷೇತ್ರದಲ್ಲಿ (ನಪುಂ. ಸಪ್ತಮೀ ಏ.)"
          },
          "key": "1.1"
        },
        {
          "dev": "समवेताः",
          "gloss": {
            "en": "assembled (Masc · 1st Nom · Pl)",
            "dev": "पुं. प्रथमा बहु.",
            "hi": "एकत्रित हुए (पुं. प्रथमा बहु.)",
            "kn": "ಸೇರಿದವರು (ಪುಂ. ಪ್ರಥಮಾ ಬಹು.)"
          },
          "key": "1.1"
        },
        {
          "dev": "कर्मणि",
          "gloss": {
            "en": "in action (Neut · 7th Loc · Sg)",
            "dev": "नपुं. सप्तमी एक.",
            "hi": "कर्म में (नपुं. सप्तमी एक.)",
            "kn": "ಕರ್ಮದಲ್ಲಿ (ನಪುಂ. ಸಪ್ತಮೀ ಏ.)"
          },
          "key": "2.47"
        }
      ],
      "related": [
        "pratipadika",
        "vibhakti",
        "karaka",
        "linga",
        "vacana",
        "tinganta",
        "avyaya"
      ],
      "filter": {
        "field": "cat",
        "value": "subanta"
      }
    },
    {
      "id": "tinganta",
      "cat": "families",
      "dev": "तिङन्तम्",
      "iast": "Tiṅanta",
      "title": {
        "en": "Tiṅanta (Finite Verb)",
        "dev": "तिङन्तम् (क्रियापदम्)",
        "hi": "तिङंत (क्रियापद)",
        "kn": "ತಿಙಂತ (ಕ್ರಿಯಾಪದ)"
      },
      "etymology": {
        "en": "तिङ् (the 18 verbal endings: तिप्, तस्, झि … महिङ्) + अन्त (\"ending in\") = a conjugated verb ending in a person-number suffix.",
        "dev": "तिङ्-प्रत्ययाः अन्ते यस्य तत् तिङन्तम् (९ परस्मैपद + ९ आत्मनेपद = १८ प्रत्ययाः) ।",
        "hi": "तिङ् (१८ क्रिया प्रत्यय — ९ परस्मैपद + ९ आत्मनेपद) + अंत = क्रियापद ।",
        "kn": "ತಿಙ್ (೧೮ ಕ್ರಿಯಾ ಪ್ರತ್ಯಯಗಳು — ೯ ಪರಸ್ಮೈಪದ + ೯ ಆತ್ಮನೇಪದ) + ಅಂತ = ಕ್ರಿಯಾಪದ."
      },
      "plain": {
        "en": "The action engine at the center of a Sanskrit sentence! A single Tiṅanta verb packs 6 pieces of information: Root action (Dhātu), Tense/Mood (Lakāra), Person (3rd/2nd/1st), Number (1/2/3+), Ending family (Pada), and Voice (Active/Passive).",
        "dev": "वाक्यस्य केन्द्रभूता क्रिया । एकमेव तिङन्तपदं धातुं, लकारं, पुरुषं, वचनं, पदं, वाच्यं च बोधयति ।",
        "hi": "संस्कृत वाक्य का मुख्य इंजन! एक अकेली तिङंत क्रिया में धातु (मूल अर्थ), काल/लकार, पुरुष, वचन, पद और वाच्य — सब समाहित होते हैं ।",
        "kn": "ಸಂಸ್ಕೃತ ವಾಕ್ಯದ ಕೇಂದ್ರಬಿಂದು! ಒಂದೇ ತಿಙಂತ ಕ್ರಿಯಾಪದದಲ್ಲಿ ಧಾತು, ಲಕಾರ, ಪುರುಷ, ವಚನ, ಪದ ಮತ್ತು ವಾಚ್ಯ — ಎಲ್ಲವೂ ಅಡಗಿರುತ್ತವೆ."
      },
      "howToSpot": {
        "en": "Color-coded TERRACOTTA / RUST across this app. Look for endings like -ति/-न्ति/-ते (Present), अ-…-त् (Past), -इष्यति (Future), -तु/-स्व (Imperative), -एत् (Should). Tap any verb card to view its 3×3 Dhātu-rūpa conjugation chart!",
        "dev": "अत्र अरुणवर्णेन (ताम्रवर्णेन) चिह्नितम् । -ति, -ते, -त्, -इष्यति, -तु इत्यादयः अन्ताः । पदं स्पृष्ट्वा ३×३ धातुरूपावलीं पश्यतु ।",
        "hi": "गेरुए (लाल-भूरे) रंग से चिह्नित । -ति/-ते (वर्तमान), अ-...-त् (भूत), -इष्यति (भविष्यत्), -तु (आज्ञा) इसके मुख्य चिह्न हैं । क्लिक कर ३×३ धातुरूप देखें!",
        "kn": "ಕೆಂಪು-ಕಂದು ಬಣ್ಣದಲ್ಲಿ ಗುರುತಿಸಲಾಗಿದೆ. -ತಿ/-ತೇ (ವರ್ತಮಾನ), ಅ-...-ತ್ (ಭೂತ), -ಇಷ್ಯತಿ (ಭವಿಷ್ಯತ್), -ತು (ಆಜ್ಞೆ). ಪದ ಒತ್ತಿದರೆ ೩×೩ ಧಾತುರೂಪ ತೆರೆಯುತ್ತದೆ!"
      },
      "examples": [
        {
          "dev": "अकुर्वत",
          "gloss": {
            "en": "did / performed (Past Laṅ · 3rd Pl · Ātmanepada)",
            "dev": "लङ् प्र.पु. बहु. आ.",
            "hi": "किया (भूतकाल लङ्)",
            "kn": "ಮಾಡಿದರು (ಲಙ್ ಭೂತಕಾಲ)"
          },
          "key": "1.1"
        },
        {
          "dev": "सम्भवामि",
          "gloss": {
            "en": "I manifest / incarnate (Present Laṭ · 1st Sg)",
            "dev": "लट् उ.पु. एक.",
            "hi": "प्रकट होता हूँ (वर्तमान)",
            "kn": "ಅವತರಿಸುತ್ತೇನೆ (ಲಟ್)"
          },
          "key": "4.8"
        },
        {
          "dev": "मोक्षयिष्यामि",
          "gloss": {
            "en": "I shall liberate (Future Lṛṭ · 1st Sg)",
            "dev": "लृट् उ.पु. एक.",
            "hi": "मुक्त कर दूँगा (भविष्यत्)",
            "kn": "ಮುಕ್ತಗೊಳಿಸುವೆನು (ಲೃಟ್)"
          },
          "key": "18.66"
        }
      ],
      "related": [
        "dhatu",
        "gana",
        "lakara",
        "purusha",
        "pada",
        "prayoga",
        "nijanta",
        "subanta"
      ],
      "filter": {
        "field": "cat",
        "value": "tinganta"
      }
    },
    {
      "id": "avyaya",
      "cat": "families",
      "dev": "अव्ययम्",
      "iast": "Avyaya",
      "title": {
        "en": "Avyaya (Indeclinable / Unchanging Word)",
        "dev": "अव्ययम् (अविकारी पदम्)",
        "hi": "अव्यय (अविकारी शब्द)",
        "kn": "ಅವ್ಯಯ (ರೂಪ ಬದಲಾಗದ ಪದ)"
      },
      "etymology": {
        "en": "न व्येति इति अव्ययम् — \"that which never spends/changes its form\" in any gender, case, or number.",
        "dev": "सदृशं त्रिषु लिङ्गेषु सर्वासु च विभक्तिषु । वचनेषु च सर्वेषु यन्न व्येति तदव्ययम् ॥",
        "hi": "न व्येति इति अव्ययम् — जो किसी भी लिंग, विभक्ति या वचन में कभी नहीं बदलता ।",
        "kn": "ನ ವ್ಯೇತಿ ಇತಿ ಅವ್ಯಯಮ್ — ಯಾವುದೇ ಲಿಂಗ, ವಿಭಕ್ತಿ, ವಚನಗಳಲ್ಲಿ ಎಂದಿಗೂ ಬದಲಾಗದ ಪದ."
      },
      "plain": {
        "en": "Words frozen in one single shape forever! Includes conjunctions (च and, किन्तु but), adverbs (यदा when, तदा then, अत्र here), prepositions (विना without, सह with), AND verb-derived gerunds (-त्वा/-य \"having done\") & infinitives (-तुम् \"to do\").",
        "dev": "निपाताः (च, अपि, यदा), उपसर्गाः, क्त्वान्ताः (श्रुत्वा), ल्यबन्ताः (प्रबुध्य), तुमुन्नन्ताश्च (कर्तुम्) सर्वे अव्ययवर्गे सन्ति ।",
        "hi": "वे शब्द जिनका रूप कभी नहीं बदलता: संयोजक (च, अपि), क्रियाविशेषण (यदा, तदा, कुत्र), पूर्वक्रियाएँ (-त्वा/-य) और तुमुन् (-तुम्) ।",
        "kn": "ಎಂದಿಗೂ ಬದಲಾಗದ ಪದಗಳು: ಸಂಯೋಜಕಗಳು (ಚ, ಅಪಿ), ಕಾಲ/ಸ್ಥಳ ಅವ್ಯಯಗಳು (ಯದಾ, ತದಾ), ಪೂರ್ವಕ್ರಿಯೆಗಳು (-ತ್ವಾ/-ಯ) ಮತ್ತು ತುಮುನ್ (-ತುಮ್)."
      },
      "howToSpot": {
        "en": "Color-coded FOREST GREEN across this app. Once you memorize an Avyaya, you never have to decline or conjugate it!",
        "dev": "अत्र हरितवर्णेन चिह्नितम् । अस्य रूपावली न भवति — एकवारं ज्ञातं सर्वत्र समानम् ।",
        "hi": "हरे रंग से चिह्नित । इसका कोई शब्दरूप या धातुरूप नहीं होता — एक बार याद करने पर हर जगह तुरंत पहचान आ जाती है!",
        "kn": "ಹಸಿರು ಬಣ್ಣದಲ್ಲಿ ಗುರುತಿಸಲಾಗಿದೆ. ಇದಕ್ಕೆ ರೂಪಾವಳಿ ಇರುವುದಿಲ್ಲ — ಒಮ್ಮೆ ಕಲಿತರೆ ಎಲ್ಲೆಡೆ ಗುರುತಿಸಬಹುದು!"
      },
      "examples": [
        {
          "dev": "दृष्ट्वा",
          "gloss": {
            "en": "having seen (Ktvā gerund)",
            "dev": "क्त्वान्तम् अव्ययम्",
            "hi": "देखकर (क्त्वा)",
            "kn": "ನೋಡಿ (ಕ್ತ್ವಾ)"
          },
          "key": "1.2"
        },
        {
          "dev": "परित्यज्य",
          "gloss": {
            "en": "having surrendered (Lyap gerund)",
            "dev": "ल्यबन्तम् अव्ययम्",
            "hi": "त्यागकर (ल्यप्)",
            "kn": "ತ್ಯಜಿಸಿ (ಲ್ಯಪ್)"
          },
          "key": "18.66"
        },
        {
          "dev": "तस्मात्",
          "gloss": {
            "en": "therefore (unchanging adverbial indeclinable)",
            "dev": "अव्ययम् (तस्मात् — अतः)",
            "hi": "इसलिए (अपरिवर्तनीय अव्यय)",
            "kn": "ಆದ್ದರಿಂದ (ಬದಲಾಗದ ಅವ್ಯಯ)"
          },
          "key": "2.27"
        }
      ],
      "related": [
        "ktva",
        "lyap",
        "tumun",
        "upasarga",
        "subanta",
        "tinganta"
      ],
      "filter": {
        "field": "cat",
        "value": "avyaya"
      }
    },
    {
      "id": "pratipadika",
      "cat": "nominal",
      "dev": "प्रातिपदिकम्",
      "iast": "Prātipadika (Stem)",
      "title": {
        "en": "Prātipadika (Nominal Base Stem)",
        "dev": "प्रातिपदिकम् (मूलशब्दः)",
        "hi": "प्रातिपदिक (मूल शब्द / तना)",
        "kn": "ಪ್ರಾತಿಪದಿಕ (ಮೂಲ ಶಬ್ದ)"
      },
      "etymology": {
        "en": "The meaningful bare dictionary stem of a noun or adjective BEFORE any case ending (सुप्) is attached (Pāṇ. 1.2.45).",
        "dev": "अर्थवदधातुरप्रत्ययः प्रातिपदिकम् — विभक्तिप्रत्ययात् पूर्वं स्थितः मूलशब्दः ।",
        "hi": "विभक्ति प्रत्यय जुड़ने से पहले का मूल शब्द (जैसे धर्म, कर्मन्, आत्मन्, अर्जुन) ।",
        "kn": "ವಿಭಕ್ತಿ ಪ್ರತ್ಯಯ ಸೇರುವ ಮುನ್ನ ಇರುವ ಮೂಲ ಶಬ್ದ (ಉದಾ: ಧರ್ಮ, ಕರ್ಮನ್, ಆತ್ಮನ್)."
      },
      "plain": {
        "en": "The \"dictionary headword\" of any Subanta. You cannot drop a raw Prātipadika into a verse — you must attach a case ending (Vibhakti) to turn e.g. धर्म → धर्मः, धर्मम्, धर्मेण, धर्मस्य.",
        "dev": "कोशे लभ्यमानः मूलशब्दः । अस्मात् विभक्तियोगेन सुबन्तपदानि सिध्यन्ति (यथा — सूर्य → सूर्यः, सूर्यम्, सूर्येण) ।",
        "hi": "शब्दकोश में मिलने वाला मूल शब्द । इसी में विभक्ति लगाकर वाक्य के पद बनते हैं (सूर्य → सूर्यः, सूर्यम्, सूर्येण) ।",
        "kn": "ನಿಘಂಟಿನಲ್ಲಿ ಕಾಣುವ ಮೂಲ ಶಬ್ದ. ಇದಕ್ಕೆ ವಿಭಕ್ತಿ ಪ್ರತ್ಯಯ ಸೇರಿಸಿ ವಾಕ್ಯದ ಪದಗಳಾಗುತ್ತವೆ (ಸೂರ್ಯ → ಸೂರ್ಯಃ, ಸೂರ್ಯಮ್)."
      },
      "howToSpot": {
        "en": "Shown next to \"Stem\" in Full Pāṇini mode. Its final sound (a-stem, ā-stem, i-stem, consonant-stem) determines which declension table it follows.",
        "dev": "पूर्णपाणिनीयदर्शने «प्रातिपदिकम्» इति दृश्यते । अस्य अन्तिमवर्णः रूपावलीं निर्धारयति ।",
        "hi": "इसके अंतिम अक्षर (अकारांत, आकारांत, इकारांत, व्यंजनांत) से तय होता है कि शब्दरूप कैसे चलेंगे ।",
        "kn": "ಇದರ ಕೊನೆಯ ಅಕ್ಷರದಿಂದ (ಅಕಾರಾಂತ, ಇಕಾರಾಂತ, ವ್ಯಂಜನಾಂತ) ಶಬ್ದರೂಪಾವಳಿ ನಿರ್ಧಾರವಾಗುತ್ತದೆ."
      },
      "examples": [
        {
          "dev": "कर्मणि (कर्मन्)",
          "gloss": {
            "en": "stem कर्मन् (action) in 7th case",
            "dev": "कर्मन् → सप्तमी",
            "hi": "कर्मन् → कर्म में",
            "kn": "ಕರ್ಮನ್ → ಕರ್ಮದಲ್ಲಿ"
          },
          "key": "2.47"
        },
        {
          "dev": "आत्मना (आत्मन्)",
          "gloss": {
            "en": "stem आत्मन् (self) in 3rd case (also आत्मा, आत्मानम्)",
            "dev": "आत्मन् → तृतीया",
            "hi": "आत्मन् → अपने द्वारा",
            "kn": "ಆತ್ಮನ್ → ತನ್ನಿಂದ"
          },
          "key": "6.5"
        }
      ],
      "related": [
        "subanta",
        "vibhakti",
        "linga",
        "vacana"
      ]
    },
    {
      "id": "linga",
      "cat": "nominal",
      "dev": "लिङ्गम्",
      "iast": "Liṅga (Gender)",
      "title": {
        "en": "Liṅga (Grammatical Gender)",
        "dev": "लिङ्गम् (पुं / स्त्री / नपुं)",
        "hi": "लिंग (पुल्लिंग / स्त्रीलिंग / नपुंसकलिंग)",
        "kn": "ಲಿಂಗ (ಪುಂ / ಸ್ತ್ರೀ / ನಪುಂಸಕ)"
      },
      "etymology": {
        "en": "Sanskrit has 3 grammatical genders: पुंलिङ्गम् (Masculine), स्त्रीलिङ्गम् (Feminine), and नपुंसकलिङ्गम् (Neuter). Adjectives take all 3 (त्रिलिङ्गम्).",
        "dev": "पुंलिङ्गं, स्त्रीलिङ्गं, नपुंसकलिङ्गम् इति त्रीणि लिङ्गानि । विशेषणानि त्रिलिङ्गानि भवन्ति ।",
        "hi": "संस्कृत में तीन लिंग होते हैं — पुल्लिंग, स्त्रीलिंग और नपुंसकलिंग । विशेषण तीनों लिंगों में चलते हैं ।",
        "kn": "ಸಂಸ್ಕೃತದಲ್ಲಿ ಮೂರು ಲಿಂಗಗಳಿವೆ — ಪುಂಲಿಂಗ, ಸ್ತ್ರೀಲಿಂಗ ಮತ್ತು ನಪುಂಸಕಲಿಂಗ."
      },
      "plain": {
        "en": "Grammatical gender in Sanskrit belongs to the WORD, not just biology! For example, दाराः (wife) is always masculine plural, मित्रम् (friend) is neuter, and प्रकृतिः / बुद्धिः are always feminine.",
        "dev": "संस्कृते लिङ्गं शब्दनिष्ठं भवति (यथा «देवता» स्त्रीलिङ्गम्, «मित्रम्» नपुंसकलिङ्गम्) । विशेषणं सदा विशेष्यस्य लिङ्गम् अनुसरति ।",
        "hi": "संस्कृत में लिंग शब्द का गुण है (जैसे «देवता» स्त्रीलिंग और «मित्रम्» नपुंसकलिंग है) । विशेषण हमेशा संज्ञा के लिंग से मेल खाता है ।",
        "kn": "ಸಂಸ್ಕೃತದಲ್ಲಿ ಲಿಂಗವು ಶಬ್ದನಿಷ್ಠವಾಗಿರುತ್ತದೆ (ಉದಾ: «ದೇವತಾ» ನಿತ್ಯ ಸ್ತ್ರೀಲಿಂಗ). ವಿಶೇಷಣವು ವಿಶೇಷ್ಯದ ಲಿಂಗವನ್ನು ಅನುಸರಿಸುತ್ತದೆ."
      },
      "howToSpot": {
        "en": "Check the Appendix §1 table (Kośa → Appendix tab) to see Masculine (स्थितप्रज्ञः नरः) vs Feminine (दैवी सम्पत्) vs Neuter (परमं पदम्) agreement!",
        "dev": "कोश-विभागे परिशिष्टम् §१ (स्थितप्रज्ञः नरः / दैवी सम्पत् / परमं पदम्) पश्यतु ।",
        "hi": "कोश के परिशिष्ट §१ में पुल्लिंग-स्त्रीलिंग-नपुंसकलिंग विशेषण का मेल देखें ।",
        "kn": "ಕೋಶದ ಅನುಬಂಧ §೧ ರಲ್ಲಿ ವಿಶೇಷಣ-ವಿಶೇಷ್ಯ ಲಿಂಗ ಹೊಂದಾಣಿಕೆ ನೋಡಿ."
      },
      "examples": [
        {
          "dev": "महतीं चमूम्",
          "gloss": {
            "en": "mighty army (both Fem · 2nd Acc · Sg)",
            "dev": "स्त्री. द्वितीया एक.",
            "hi": "विशाल सेना को (स्त्री. द्वितीया)",
            "kn": "ದೊಡ್ಡ ಸೇನೆಯನ್ನು (ಸ್ತ್ರೀ. ದ್ವಿತೀಯಾ)"
          },
          "key": "1.3"
        },
        {
          "dev": "दैवीं सम्पद्",
          "gloss": {
            "en": "divine endowment (Fem agreement)",
            "dev": "स्त्रीलिङ्ग-विशेषण-विशेष्यम्",
            "hi": "दैवी संपदा (स्त्रीलिंग)",
            "kn": "ದೈವೀ ಸಂಪತ್ತು (ಸ್ತ್ರೀಲಿಂಗ)"
          },
          "key": "16.5"
        }
      ],
      "related": [
        "subanta",
        "pratipadika",
        "vibhakti",
        "vacana"
      ]
    },
    {
      "id": "vacana",
      "cat": "nominal",
      "dev": "वचनम्",
      "iast": "Vacana (Number)",
      "title": {
        "en": "Vacana (Grammatical Number: 1 · 2 · 3+)",
        "dev": "वचनम् (एक · द्वि · बहु)",
        "hi": "वचन (एकवचन · द्विवचन · बहुवचन)",
        "kn": "ವಚನ (ಏಕ · ದ್ವಿ · ಬಹು)"
      },
      "etymology": {
        "en": "Unlike English (Singular/Plural), Sanskrit has THREE numbers: एकवचनम् (1), द्विवचनम् (exactly 2!), and बहुवचनम् (3 or more).",
        "dev": "एकवचनम् (१), द्विवचनम् (२), बहुवचनम् (३+) इति त्रीणि वचनानि ।",
        "hi": "संस्कृत में तीन वचन होते हैं: एकवचन (१), द्विवचन (ठीक २ के लिए!) और बहुवचन (३ या अधिक) ।",
        "kn": "ಸಂಸ್ಕೃತದಲ್ಲಿ ಮೂರು ವಚನಗಳಿವೆ: ಏಕವಚನ (೧), ದ್ವಿವಚನ (೨) ಮತ್ತು ಬಹುವಚನ (೩+)."
      },
      "plain": {
        "en": "Every noun, adjective, and verb agrees in number! Whenever two things appear (like two bulls, two hands, two wings), Sanskrit uses the dedicated Dual form.",
        "dev": "द्वयोः वस्तुनोः कृते विशिष्टं द्विवचनं प्रयुज्यते — यथा सेनयोः उभयोः मध्ये (१.२१) ।",
        "hi": "जब भी दो वस्तुएँ या व्यक्ति हों (जैसे दोनों सेनाएँ — सेनयोः उभयोः, या प्राण-अपान — प्राणापानौ), संस्कृत में विशेष «द्विवचन» का प्रयोग होता है ।",
        "kn": "ಎರಡು ವಸ್ತುಗಳು ಅಥವಾ ವ್ಯಕ್ತಿಗಳಿದ್ದಾಗ (ಎರಡು ಎತ್ತುಗಳು, ಎರಡು ರೆಕ್ಕೆಗಳು) ಸಂಸ್ಕೃತದಲ್ಲಿ ದ್ವಿವಚನ ಬಳಸಲಾಗುತ್ತದೆ."
      },
      "howToSpot": {
        "en": "Look for -औ (Masc/Fem dual: माधवपाण्डवौ, प्राणापानौ) or -ए (Neut dual) or -योः (6th/7th dual: सेनयोः) on nouns, and -तः / -ताम् / -आते on verbs.",
        "dev": "नाम्नि -औ/-ए, क्रियायां -तः/-ताम्/-आते इति द्विवचनचिह्नानि ।",
        "hi": "संज्ञा में -औ/-ए और क्रिया में -तः/-ताम् द्विवचन के मुख्य चिह्न हैं ।",
        "kn": "ನಾಮಪದದಲ್ಲಿ -ಔ/-ಏ ಮತ್ತು ಕ್ರಿಯಾಪದದಲ್ಲಿ -ತಃ/-ತಾಮ್ ದ್ವಿವಚನದ ಗುರುತುಗಳು."
      },
      "examples": [
        {
          "dev": "सेनयोः उभयोः (Dual)",
          "gloss": {
            "en": "between the two armies (6th Dual)",
            "dev": "षष्ठी द्विवचनम्",
            "hi": "दोनों सेनाओं के (द्विवचन)",
            "kn": "ಎರಡು ಸೇನೆಗಳ (ದ್ವಿವಚನ)"
          },
          "key": "1.21"
        },
        {
          "dev": "दध्मतुः",
          "gloss": {
            "en": "the two blew [conches] (Dual verb)",
            "dev": "द्विवचनक्रिया",
            "hi": "दोनों ने फूँके (द्विवचन क्रिया)",
            "kn": "ಇಬ್ಬರೂ ಊದಿದರು (ದ್ವಿವಚನ ಕ್ರಿಯೆ)"
          },
          "key": "1.14"
        }
      ],
      "related": [
        "subanta",
        "tinganta",
        "vibhakti",
        "purusha"
      ]
    },
    {
      "id": "vibhakti",
      "cat": "nominal",
      "dev": "विभक्तिः",
      "iast": "Vibhakti (Grammatical Case)",
      "title": {
        "en": "Vibhakti (The 8 Case Endings)",
        "dev": "विभक्तिः (प्रथमा–सप्तमी + सम्बोधनम्)",
        "hi": "विभक्ति (८ कारक-अवस्थाएँ)",
        "kn": "ವಿಭಕ್ತಿ (೮ ವಿಭಕ್ತಿ ಪ್ರತ್ಯಯಗಳು)"
      },
      "etymology": {
        "en": "वि + भज् (\"to divide/distribute\") — case inflections that assign each noun its exact role in a sentence.",
        "dev": "विभजते इति विभक्तिः — प्रथमा, द्वितीया, तृतीया, चतुर्थी, पञ्चमी, षष्ठी, सप्तमी, सम्बोधनं च ।",
        "hi": "शब्द के अंत में जुड़ने वाले वे रूप जो बताते हैं कि शब्द कर्ता है, कर्म है, साधन है या स्थान ।",
        "kn": "ವಾಕ್ಯದಲ್ಲಿ ನಾಮಪದದ ಪಾತ್ರವನ್ನು ಹಂಚಿ ತಿಳಿಸುವ ೮ ಪ್ರತ್ಯಯ ರೂಪಗಳು (ಪ್ರಥಮಾ–ಸಪ್ತಮೀ + ಸಂಬೋಧನೆ)."
      },
      "plain": {
        "en": "In English, word order tells you who did what (\"Dog bites man\" ≠ \"Man bites dog\"). In Sanskrit, Vibhakti endings carry that meaning, so words can move freely in poetry without changing meaning!",
        "dev": "संस्कृते पदानि यत्र कुत्रापि तिष्ठेयुः, विभक्त्यैव कर्तृ-कर्म-अधिकरणादि-अर्थः निश्चीयते ।",
        "hi": "संस्कृत में शब्द-क्रम बदलने पर भी अर्थ नहीं बदलता क्योंकि विभक्ति ही हर शब्द की भूमिका स्पष्ट कर देती है ।",
        "kn": "ಸಂಸ್ಕೃತದಲ್ಲಿ ಪದಗಳ ಕ್ರಮ ಬದಲಾದರೂ ಅರ್ಥ ಬದಲಾಗುವುದಿಲ್ಲ — ವಿಭಕ್ತಿಯೇ ಕರ್ತೃ-ಕರ್ಮ-ಅಧಿಕರಣವನ್ನು ಸ್ಪಷ್ಟಪಡಿಸುತ್ತದೆ!"
      },
      "howToSpot": {
        "en": "Tap any of the 8 specific Vibhaktis below to drill into its question word, endings, and examples from the Bhagavad Gītā!",
        "dev": "अधः दत्तासु अष्टसु विभक्तिषु कामपि स्पृशतु —",
        "hi": "नीचे दी गई ८ विभक्तियों में से किसी पर क्लिक करके गीता के उदाहरणों सहित समझें:",
        "kn": "ಕೆಳಗಿನ ೮ ವಿಭಕ್ತಿಗಳಲ್ಲಿ ಯಾವುದನ್ನಾದರೂ ಒತ್ತಿ ಗೀತೆಯ ಉದಾಹರಣೆಗಳೊಂದಿಗೆ ನೋಡಿ:"
      },
      "examples": [
        {
          "dev": "उद्धरेत् आत्मना (3rd) आत्मानम् (2nd)",
          "gloss": {
            "en": "One should uplift the self (2nd) by the self (3rd)",
            "dev": "करणं तृतीया, कर्म द्वितीया",
            "hi": "अपने द्वारा अपने को ऊपर उठाए",
            "kn": "ತನ್ನಿಂದ ತನ್ನನ್ನು ಉದ್ಧರಿಸಿಕೊಳ್ಳಬೇಕು"
          },
          "key": "6.5"
        }
      ],
      "related": [
        "prathama",
        "dvitiya",
        "trtiya",
        "caturthi",
        "pancami",
        "sasthi",
        "saptami",
        "sambodhana",
        "karaka"
      ]
    },
    {
      "id": "karaka",
      "cat": "nominal",
      "dev": "कारकम्",
      "iast": "Kāraka (Action Role)",
      "title": {
        "en": "Kāraka (Semantic Role around the Verb)",
        "dev": "कारकम् (क्रियान्वयि)",
        "hi": "कारक (क्रिया से संबंध)",
        "kn": "ಕಾರಕ (ಕ್ರಿಯೆಯೊಡನೆ ಸಂಬಂಧ)"
      },
      "etymology": {
        "en": "क्रियाजनकत्वं कारकत्वम् — \"a participant that directly brings about the action of the verb.\"",
        "dev": "क्रियां करोति इति कारकम् — कर्ता, कर्म, करणं, सम्प्रदानम्, अपादानम्, अधिकरणम् इति षट् कारकाणि ।",
        "hi": "जो सीधे क्रिया को संपन्न करने में भूमिका निभाए — कर्ता, कर्म, करण, संप्रदान, अपादान, अधिकरण (कुल ६ कारक; संबंध/षष्ठी क्रिया से सीधा नहीं जुड़ता) ।",
        "kn": "ಕ್ರಿಯೆಗೆ ನೇರವಾಗಿ ಸಂಬಂಧಿಸಿದ ೬ ಪಾತ್ರಗಳು — ಕರ್ತೃ, ಕರ್ಮ, ಕರಣ, ಸಂಪ್ರದಾನ, ಅಪಾದಾನ, ಅಧಿಕರಣ (ಷಷ್ಠೀ ಸಂಬಂಧವು ಕಾರಕವಲ್ಲ)."
      },
      "plain": {
        "en": "Think of the verb as a stage director, and the 6 Kārakas as the cast of roles: Actor (Kartṛ), Target (Karma), Tool (Karaṇa), Recipient (Sampradāna), Source/Departure (Apādāna), and Stage/Place (Adhikaraṇa).",
        "dev": "क्रियायाः परितः स्थितानि षट् पात्राणि — कर्ता (कः), कर्म (कम्), करणम् (केन), सम्प्रदानम् (कस्मै), अपादानम् (कस्मात्), अधिकरणम् (कुत्र) ।",
        "hi": "क्रिया के चारों ओर की ६ भूमिकाएँ: करने वाला (कर्ता), जिस पर फल पड़े (कर्म), साधन (करण), जिसे दिया जाए (संप्रदान), जिससे अलग हो (अपादान), स्थान/समय (अधिकरण) ।",
        "kn": "ಕ್ರಿಯೆಯ ಸುತ್ತಲಿನ ೬ ಪಾತ್ರಗಳು: ಮಾಡುವವನು (ಕರ್ತೃ), ಗುರಿ (ಕರ್ಮ), ಸಾಧನ (ಕರಣ), ಪಡೆಯುವವನು (ಸಂಪ್ರದಾನ), ಮೂಲ (ಅಪಾದಾನ), ಸ್ಥಳ/ಕಾಲ (ಅಧಿಕರಣ)."
      },
      "howToSpot": {
        "en": "Look at the Visual Sentence Map in the Grammar tab — it places the Verb Hub at the top and hangs every Kāraka branch beneath it!",
        "dev": "व्याकरणविभागे «वाक्य-दृश्यमानचित्रम्» पश्यतु — केन्द्रे क्रिया, परितः कारकाणि !",
        "hi": "व्याकरण टैब में «दृश्य वाक्य मानचित्र» देखें — क्रिया केंद्र में और सभी कारक उसकी शाखाओं में दिखते हैं!",
        "kn": "ವ್ಯಾಕರಣ ವಿಭಾಗದಲ್ಲಿ «ದೃಶ್ಯ ವಾಕ್ಯ ನಕ್ಷೆ» ನೋಡಿ — ಕೇಂದ್ರದಲ್ಲಿ ಕ್ರಿಯಾಪದ ಮತ್ತು ಸುತ್ತಲೂ ಕಾರಕಗಳು!"
      },
      "examples": [
        {
          "dev": "अहं (Kartṛ) त्वा (Karma) सर्वपापेभ्यः (Apādāna) मोक्षयिष्यामि",
          "gloss": {
            "en": "3 kārakas anchored directly to one verb!",
            "dev": "कर्तृ-कर्म-अपादानकारकाणि",
            "hi": "कर्ता, कर्म और अपादान — एक ही क्रिया से जुड़े",
            "kn": "ಕರ್ತೃ, ಕರ್ಮ ಮತ್ತು ಅಪಾದಾನ ಒಂದೇ ಕ್ರಿಯೆಗೆ ಸೇರಿವೆ"
          },
          "key": "18.66"
        }
      ],
      "related": [
        "vibhakti",
        "prathama",
        "dvitiya",
        "trtiya",
        "caturthi",
        "pancami",
        "saptami",
        "prayoga"
      ]
    },
    {
      "id": "prathama",
      "cat": "nominal",
      "dev": "प्रथमा विभक्तिः",
      "iast": "Prathamā (1st · Nominative)",
      "title": {
        "en": "1st Case · Prathamā (Nominative / Subject)",
        "dev": "प्रथमा विभक्तिः (कर्ता)",
        "hi": "प्रथमा विभक्ति (कर्ता · कौन?)",
        "kn": "ಪ್ರಥಮಾ ವಿಭಕ್ತಿ (ಕರ್ತೃ · ಯಾರು?)"
      },
      "etymology": {
        "en": "First case — names the bare entity or the Subject (Kartṛ) in Active Voice (or the Object in Passive Voice!).",
        "dev": "प्रातिपदिकार्थे, कर्तरि प्रयोगे कर्तरि, कर्मणि प्रयोगे कर्मणि च प्रथमा विभक्तिः ।",
        "hi": "कर्तृवाच्य में कर्ता (कौन?) और कर्मवाच्य में कर्म प्रथमा विभक्ति में होता है ।",
        "kn": "ಕರ್ತರಿ ಪ್ರಯೋಗದಲ್ಲಿ ಕರ್ತೃ ಮತ್ತು ಕರ್ಮಣಿ ಪ್ರಯೋಗದಲ್ಲಿ ಕರ್ಮ ಪ್ರಥಮಾ ವಿಭಕ್ತಿಯಲ್ಲಿರುತ್ತವೆ."
      },
      "plain": {
        "en": "Answers \"WHO?\" or \"WHAT?\" in Active sentences (सूर्यः उदयते = \"The Sun rises\"). In Passive sentences, the thing acted upon steps into 1st case (नवनीतं गृह्यते = \"Butter is obtained\").",
        "dev": "कर्तरि प्रयोगे «कः करोति?» इति उत्तरं प्रथमायां भवति । कर्मणि प्रयोगे तु कर्म प्रथमायां तिष्ठति ।",
        "hi": "सक्रिय वाक्य में «कौन?» का उत्तर प्रथमा में होता है (सूर्यः उदयते) । कर्मवाच्य में कर्म प्रथमा में आता है (नवनीतं गृह्यते) ।",
        "kn": "ಕರ್ತರಿ ವಾಕ್ಯದಲ್ಲಿ «ಯಾರು?» ಪ್ರಶ್ನೆಗೆ ಉತ್ತರ ಪ್ರಥಮಾ ವಿಭಕ್ತಿ. ಕರ್ಮಣಿಯಲ್ಲಿ ಕರ್ಮವು ಪ್ರಥಮಾದಲ್ಲಿರುತ್ತದೆ."
      },
      "howToSpot": {
        "en": "Typical Sg endings: -अः (Masc: सूर्यः), -आ/-ई (Fem: नदी, सीता), -अम् (Neut: चक्रम्).",
        "dev": "प्रायः एकवचनचिह्नानि — पुं. -अः, स्त्री. -आ/-ई, नपुं. -अम् ।",
        "hi": "एकवचन के सामान्य अंत: पुं. -अः, स्त्री. -आ/-ई, नपुं. -अम् ।",
        "kn": "ಸಾಮಾನ್ಯ ಏಕವಚನ ಅಂತ್ಯಗಳು: ಪುಂ. -ಅಃ, ಸ್ತ್ರೀ. -ಆ/-ಈ, ನಪುಂ. -ಅಮ್."
      },
      "examples": [
        {
          "dev": "पाण्डवाः",
          "gloss": {
            "en": "the Pāṇḍavas (Subject · 1st Pl)",
            "dev": "कर्ता प्रथमा बहु.",
            "hi": "पांडव (कर्ता, प्रथमा बहु.)",
            "kn": "ಪಾಂಡವರು (ಕರ್ತೃ, ಪ್ರಥಮಾ ಬಹು.)"
          },
          "key": "1.1"
        },
        {
          "dev": "अहम्",
          "gloss": {
            "en": "I — Śrī Kṛṣṇa (Subject · 1st Sg)",
            "dev": "कर्ता प्रथमा एक.",
            "hi": "मैं (कर्ता, प्रथमा एक.)",
            "kn": "ನಾನು (ಕರ್ತೃ, ಪ್ರಥಮಾ ಏ.)"
          },
          "key": "18.66"
        }
      ],
      "related": [
        "vibhakti",
        "karaka",
        "dvitiya",
        "prayoga"
      ],
      "filter": {
        "field": "vibhakti",
        "value": "प्रथमा (1st · Nom)"
      }
    },
    {
      "id": "dvitiya",
      "cat": "nominal",
      "dev": "द्वितीया विभक्तिः",
      "iast": "Dvitīyā (2nd · Accusative)",
      "title": {
        "en": "2nd Case · Dvitīyā (Accusative / Direct Object)",
        "dev": "द्वितीया विभक्तिः (कर्म)",
        "hi": "द्वितीया विभक्ति (कर्म · किसे / क्या?)",
        "kn": "ದ್ವಿತೀಯಾ ವಿಭಕ್ತಿ (ಕರ್ಮ · ಯಾರನ್ನು / ಏನನ್ನು?)"
      },
      "etymology": {
        "en": "Second case — marks the Direct Object (Karma) of an active verb, destinations of motion, and words governed by प्रति, विना, परितः.",
        "dev": "कर्मणि द्वितीया (पा. २.३.२) — तथा प्रति, विना, परितः, अभितः इत्येतेषां योगे द्वितीया ।",
        "hi": "क्रिया का कर्म (किसे/क्या?), गंतव्य स्थान, तथा «प्रति, विना, परितः» के साथ द्वितीया लगती है ।",
        "kn": "ಕ್ರಿಯೆಯ ಕರ್ಮಪದ, ಗಮ್ಯಸ್ಥಾನ ಮತ್ತು «ಪ್ರತಿ, ವಿನಾ, ಪರಿತಃ» ಪದಗಳ ಯೋಗದಲ್ಲಿ ದ್ವಿತೀಯಾ."
      },
      "plain": {
        "en": "Answers \"WHOM?\" or \"WHAT?\" receives the action (अन्धकारं नाशयति = \"destroys darkness\"), or \"WHERE TO?\" with verbs of going (वनम् अगच्छत् = \"went to the forest\").",
        "dev": "«कम् / किम्?» अथवा गमनक्रियायां «कुत्र?» इति प्रश्नानाम् उत्तरं द्वितीयायां भवति ।",
        "hi": "«किसे/क्या?» (अन्धकारं नाशयति) या जाने के स्थान (वनम् अगच्छत्) में द्वितीया विभक्ति लगती है ।",
        "kn": "«ಯಾರನ್ನು/ಏನನ್ನು?» ಅಥವಾ ಹೋಗುವ ಸ್ಥಳಕ್ಕೆ (ವನಮ್ ಅಗಚ್ಛತ್) ದ್ವಿತೀಯಾ ವಿಭಕ್ತಿ."
      },
      "howToSpot": {
        "en": "Most singular Accusatives end in -म् (पाठम्, दिशम्, रामम्)! Plurals: -आन् (पाठान्) / -आः / -आनि.",
        "dev": "एकवचने प्रायः -म् अन्तः (रामम्, दिशम्, पाठम्) ।",
        "hi": "एकवचन में अधिकतर «-म्» (रामम्, वनम्, पाठम्) दिखता है!",
        "kn": "ಏಕವಚನದಲ್ಲಿ ಬಹುತೇಕ «-ಮ್» ಅಂತ್ಯವಿರುತ್ತದೆ (ರಾಮಮ್, ವನಮ್)."
      },
      "examples": [
        {
          "dev": "आचार्यम्",
          "gloss": {
            "en": "to the preceptor Droṇa (Object · 2nd Sg)",
            "dev": "कर्म द्वितीया एक.",
            "hi": "आचार्य के पास (कर्म, द्वितीया)",
            "kn": "ಆಚಾರ್ಯರ ಬಳಿಗೆ (ಕರ್ಮ, ದ್ವಿತೀಯಾ)"
          },
          "key": "1.2"
        },
        {
          "dev": "सर्वधर्मान्",
          "gloss": {
            "en": "all dharmas (Object · 2nd Pl)",
            "dev": "कर्म द्वितीया बहु.",
            "hi": "सभी धर्मों को (द्वितीया बहु.)",
            "kn": "ಎಲ್ಲಾ ಧರ್ಮಗಳನ್ನು (ದ್ವಿತೀಯಾ ಬಹು.)"
          },
          "key": "18.66"
        }
      ],
      "related": [
        "vibhakti",
        "karaka",
        "prathama",
        "trtiya"
      ],
      "filter": {
        "field": "vibhakti",
        "value": "द्वितीया (2nd · Acc)"
      }
    },
    {
      "id": "trtiya",
      "cat": "nominal",
      "dev": "तृतीया विभक्तिः",
      "iast": "Tṛtīyā (3rd · Instrumental)",
      "title": {
        "en": "3rd Case · Tṛtīyā (Instrumental · By / With)",
        "dev": "तृतीया विभक्तिः (करणम् / अनुक्तकर्ता)",
        "hi": "तृतीया विभक्ति (करण · द्वारा / से / साथ)",
        "kn": "ತೃತೀಯಾ ವಿಭಕ್ತಿ (ಕರಣ · ಇಂದ / ಜೊತೆ)"
      },
      "etymology": {
        "en": "Third case — expresses the Instrument/Means (Karaṇa), accompaniment (with सह / सहित), and the Agent (\"by X\") in Passive sentences!",
        "dev": "कर्तृकरणयोस्तृतीया (पा. २.३.१८) तथा सहयुक्तेऽप्रधाने — साधने, कर्मणिकर्तरि, सहयोगे च तृतीया ।",
        "hi": "साधन (किससे?), «सह/सहित» के योग में, तथा कर्मवाच्य में कर्ता («द्वारा») के लिए तृतीया लगती है ।",
        "kn": "ಸಾಧನ (ಯಾವುದರಿಂದ), «ಸಹ/ಸಹಿತ» ಯೋಗದಲ್ಲಿ ಮತ್ತು ಕರ್ಮಣಿ ಪ್ರಯೋಗದ ಕರ್ತೃವಿಗೆ ತೃತೀಯಾ."
      },
      "plain": {
        "en": "Answers \"BY WHAT?\" or \"WITH WHOM?\" (दक्षिणहस्तेन = \"with the right hand\", सूर्योपासनया = \"through sun-worship\", सीतया पूजितः = \"honoured by Sītā\").",
        "dev": "«केन साधनेन?» अथवा कर्मणि «केन कृतम्?» इति बोधयति ।",
        "hi": "«किस साधन से?» या कर्मवाच्य में «किसके द्वारा?» बताती है (सूर्यस्य भासा, सीतया पूजितः) ।",
        "kn": "«ಯಾವುದರಿಂದ?» ಅಥವಾ ಕರ್ಮಣಿಯಲ್ಲಿ «ಯಾರಿಂದ?» ಎಂಬುದನ್ನು ತಿಳಿಸುತ್ತದೆ."
      },
      "howToSpot": {
        "en": "Look for -एन/-एण (Masc/Neut Sg: हस्तेन), -अया (Fem Sg: भासा, सीतया), -ऐः/-भिः (Pl: देवैः, मन्त्रिभिः).",
        "dev": "चिह्नानि — -एन/-एण, -अया, -आ, बहुवचने -ऐः/-भिः ।",
        "hi": "चिह्न: -एन/-एण, -अया, बहुवचन में -ऐः/-भिः (देवैः, मन्त्रिभिः) ।",
        "kn": "ಗುರುತುಗಳು: -ಏನ/-ಏಣ, -ಅಯಾ, ಬಹುವಚನದಲ್ಲಿ -ಐಃ/-ಭಿಃ."
      },
      "examples": [
        {
          "dev": "आत्मना",
          "gloss": {
            "en": "by the self (Instrument · 3rd Sg)",
            "dev": "करणं तृतीया एक.",
            "hi": "अपने द्वारा (तृतीया एक.)",
            "kn": "ತನ್ನಿಂದಲೇ (ತೃತೀಯಾ ಏ.)"
          },
          "key": "6.5"
        },
        {
          "dev": "द्रुपदपुत्रेण",
          "gloss": {
            "en": "by Drupada's son (Passive agent · 3rd Sg)",
            "dev": "अनुक्तकर्ता तृतीया",
            "hi": "द्रुपदपुत्र द्वारा (तृतीया)",
            "kn": "ದ್ರುಪದಪುತ್ರನಿಂದ (ತೃತೀಯಾ)"
          },
          "key": "1.3"
        }
      ],
      "related": [
        "vibhakti",
        "karaka",
        "prayoga",
        "karmani"
      ],
      "filter": {
        "field": "vibhakti",
        "value": "तृतीया (3rd · Inst)"
      }
    },
    {
      "id": "caturthi",
      "cat": "nominal",
      "dev": "चतुर्थी विभक्तिः",
      "iast": "Caturthī (4th · Dative)",
      "title": {
        "en": "4th Case · Caturthī (Dative · To / For)",
        "dev": "चतुर्थी विभक्तिः (सम्प्रदानम्)",
        "hi": "चतुर्थी विभक्ति (संप्रदान · के लिए / को)",
        "kn": "ಚತುರ್ಥೀ ವಿಭಕ್ತಿ (ಸಂಪ್ರದಾನ · ಗೆ / ಗಾಗಿ)"
      },
      "etymology": {
        "en": "Fourth case — marks the Recipient of giving (Sampradāna), Purpose (Tādarthya), and salutation with नमः / मङ्गलम्.",
        "dev": "चतुर्थी सम्प्रदाने (पा. २.३.१३) — दाने, प्रयोजने, नमः-स्वस्ति-मङ्गलयोगे च चतुर्थी ।",
        "hi": "देने के पात्र (किसे दिया?), उद्देश्य (किसके लिए?) तथा «नमः / मंगलम्» के साथ चतुर्थी लगती है ।",
        "kn": "ಕೊಡುವಾಗ ಪಡೆಯುವವನಿಗೆ, ಪ್ರಯೋಜನಕ್ಕೆ ಮತ್ತು «ನಮಃ / ಮಂಗಳಮ್» ಯೋಗದಲ್ಲಿ ಚತುರ್ಥಿ."
      },
      "plain": {
        "en": "Answers \"TO WHOM?\" (तस्मै ददुः = \"they gave to him\") or \"FOR WHAT PURPOSE?\" (भोजनाय = \"for food\", कोसलेन्द्राय मङ्गलम् = \"auspiciousness to the Lord of Kosala\").",
        "dev": "«कस्मै / किमर्थम्?» इति प्रश्नानाम् उत्तरं चतुर्थ्यां भवति ।",
        "hi": "«किसे?» (तस्मै ददुः) या «किसके लिए?» (भोजनाय, कोसलेन्द्राय मङ्गलम्) का उत्तर चतुर्थी में होता है ।",
        "kn": "«ಯಾರಿಗೆ?» ಅಥವಾ «ಯಾವುದಕ್ಕಾಗಿ?» ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರ ಚತುರ್ಥೀ ವಿಭಕ್ತಿ."
      },
      "howToSpot": {
        "en": "Look for -आय (a-stem: भरताय, भोजनाय), -अये (i-stem: गुणाब्धये), -अवै (u-stem: गुरवे), -स्मइ (pronouns: तस्मै).",
        "dev": "चिह्नानि — -आय, -अये, -अवै, -स्मै (तस्मै), बहुवचने -भ्यः ।",
        "hi": "चिह्न: -आय (भरताय), -अये (गुणाब्धये), -स्मै (तस्मै), बहुवचन -भ्यः ।",
        "kn": "ಗುರುತುಗಳು: -ಆಯ, -ಅಯೇ, -ಸ್ಮೈ, ಬಹುವಚನ -ಭ್ಯಃ."
      },
      "examples": [
        {
          "dev": "परित्राणाय",
          "gloss": {
            "en": "for the protection (Purpose · 4th Sg)",
            "dev": "प्रयोजनं चतुर्थी एक.",
            "hi": "रक्षा के लिए (चतुर्थी)",
            "kn": "ರಕ್ಷಣೆಗಾಗಿ (ಚತುರ್ಥೀ)"
          },
          "key": "4.8"
        },
        {
          "dev": "विनाशाय",
          "gloss": {
            "en": "for the destruction (Purpose · 4th Sg)",
            "dev": "प्रयोजनं चतुर्थी एक.",
            "hi": "विनाश के लिए (चतुर्थी)",
            "kn": "ವಿನಾಶಕ್ಕಾಗಿ (ಚತುರ್ಥೀ)"
          },
          "key": "4.8"
        }
      ],
      "related": [
        "vibhakti",
        "karaka",
        "pancami"
      ],
      "filter": {
        "field": "vibhakti",
        "value": "चतुर्थी (4th · Dat)"
      }
    },
    {
      "id": "pancami",
      "cat": "nominal",
      "dev": "पञ्चमी विभक्तिः",
      "iast": "Pañcamī (5th · Ablative)",
      "title": {
        "en": "5th Case · Pañcamī (Ablative · From / Because of / Than)",
        "dev": "पञ्चमी विभक्तिः (अपादानम्)",
        "hi": "पंचमी विभक्ति (अपादान · से अलग / कारण / तुलना)",
        "kn": "ಪಂಚಮೀ ವಿಭಕ್ತಿ (ಅಪಾದಾನ · ಇಂದ / ಕಾರಣ / ಕ್ಕಿಂತ)"
      },
      "etymology": {
        "en": "Fifth case — marks Separation/Source (Apādāna), Cause/Reason (Hetu), Comparison (with -तर \"more than\"), and prepositions like पूर्वम् (\"before\") & परम् (\"after\").",
        "dev": "अपादाने पञ्चमी — विश्लेषे, हेतौ, पूर्व-पर-योगे, तरप्-तुलनायां च पञ्चमी ।",
        "hi": "अलग होने (पङ्कात् निरगच्छत्), कारण (भोज्यालाभात्), तुलना (प्राणात् प्रियतरः) तथा «पूर्वम्/परम्» के साथ पंचमी लगती है ।",
        "kn": "ಬೇರ್ಪಡುವಿಕೆ (ಪಂಕಾತ್), ಕಾರಣ (ಭೋಜ್ಯಾಲಾಭಾತ್), ಹೋಲಿಕೆ (ಪ್ರಾಣಾತ್ ಪ್ರಿಯತರಃ) ಮತ್ತು «ಪೂರ್ವಮ್/ಪರಮ್» ಯೋಗದಲ್ಲಿ ಪಂಚಮಿ."
      },
      "plain": {
        "en": "Answers \"FROM WHERE?\" (पङ्कात् निरगच्छत् = \"came out of the mud\"), \"WHY?\" (भोज्यालाभात् = \"due to lack of food\"), or \"THAN WHAT?\" (प्राणात् प्रियतराय = \"dearer than life\").",
        "dev": "«कस्मात् स्थानात् / कारणात्?» इति बोधयति ।",
        "hi": "«कहाँ से?», «किस कारण से?» और «किससे बढ़कर?» बताती है ।",
        "kn": "«ಎಲ್ಲಿಂದ?», «ಯಾವ ಕಾರಣದಿಂದ?» ಮತ್ತು «ಯಾವುದಕ್ಕಿಂತ?» ತಿಳಿಸುತ್ತದೆ."
      },
      "howToSpot": {
        "en": "Look for -आत् (a-stem Sg: भास्करात्, पङ्कात्, प्राणात्), -अः (consonant/i/u-stems), -भ्यः (Pl).",
        "dev": "चिह्नानि — एकवचने प्रायः -आत् (पङ्कात्, प्राणात्, विनयात्) ।",
        "hi": "एकवचन में अक्सर «-आत्» (पङ्कात्, सूर्योदयात्, विनयात्) दिखता है!",
        "kn": "ಏಕವಚನದಲ್ಲಿ ಬಹುತೇಕ «-ಆತ್» (ಪಂಕಾತ್, ಪ್ರಾಣಾತ್, ವಿನಯಾತ್) ಕಾಣುತ್ತದೆ."
      },
      "examples": [
        {
          "dev": "सर्वपापेभ्यः",
          "gloss": {
            "en": "from all sins (Separation · 5th Pl)",
            "dev": "अपादानं पञ्चमी बहु.",
            "hi": "सभी पापों से (पञ्चमी बहु.)",
            "kn": "ಎಲ್ಲಾ ಪಾಪಗಳಿಂದ (ಪಂಚಮೀ ಬಹು.)"
          },
          "key": "18.66"
        },
        {
          "dev": "क्रोधात्",
          "gloss": {
            "en": "from anger (Source · 5th Sg)",
            "dev": "अपादानं पञ्चमी एक.",
            "hi": "क्रोध से (पञ्चमी एक.)",
            "kn": "ಕ್ರೋಧದಿಂದ (ಪಂಚಮೀ ಏ.)"
          },
          "key": "2.63"
        }
      ],
      "related": [
        "vibhakti",
        "karaka",
        "sasthi"
      ],
      "filter": {
        "field": "vibhakti",
        "value": "पञ्चमी (5th · Abl)"
      }
    },
    {
      "id": "sasthi",
      "cat": "nominal",
      "dev": "षष्ठी विभक्तिः",
      "iast": "Ṣaṣṭhī (6th · Genitive)",
      "title": {
        "en": "6th Case · Ṣaṣṭhī (Genitive · Of / Possessive)",
        "dev": "षष्ठी विभक्तिः (सम्बन्धः)",
        "hi": "षष्ठी विभक्ति (संबंध · का / के / की)",
        "kn": "ಷಷ್ಠೀ ವಿಭಕ್ತಿ (ಸಂಬಂಧ · ದ / ನ / ರ)"
      },
      "etymology": {
        "en": "Sixth case — links one noun to another noun (Sambandha: ownership, kinship, part-whole). Not counted among the 6 Kārakas because it connects noun-to-noun rather than directly to the verb.",
        "dev": "षष्ठी शेषे (पा. २.३.५०) — स्वस्वामिभावादि-सम्बन्धे षष्ठी ।",
        "hi": "दो संज्ञाओं के बीच संबंध («का/के/की») दर्शाती है, जैसे «सूर्यस्य प्रकाशः», «शकटस्य चक्रम्» ।",
        "kn": "ಎರಡು ನಾಮಪದಗಳ ನಡುವಿನ ಸಂಬಂಧವನ್ನು («ನ/ದ/ರ») ತಿಳಿಸುತ್ತದೆ — ಉದಾ: ಸೂರ್ಯಸ್ಯ ಪ್ರಕಾಶಃ."
      },
      "plain": {
        "en": "Answers \"WHOSE?\" or \"OF WHAT?\" (सूर्यस्य प्रकाशः = \"the light of the sun\", तस्य = \"his\", मम = \"my\").",
        "dev": "«कस्य / कस्याः / केषाम्?» इति प्रश्नस्य उत्तरं षष्ठ्यां भवति ।",
        "hi": "«किसका / किसकी / किसके?» का उत्तर षष्ठी में होता है ।",
        "kn": "«ಯಾರ / ಯಾವುದರ?» ಪ್ರಶ್ನೆಗೆ ಉತ್ತರ ಷಷ್ಠೀ ವಿಭಕ್ತಿ."
      },
      "howToSpot": {
        "en": "Look for -अस्य (Masc/Neut Sg: सूर्यस्य, रामस्य), -आयाः (Fem Sg: नद्याः), -आनाम्/-आम् (Pl: सर्वभूतानाम्, महताम्).",
        "dev": "चिह्नानि — -स्य (सूर्यस्य), -आयाः (सीतायाः), बहुवचने -आनाम्/-आम् ।",
        "hi": "चिह्न: -स्य (सूर्यस्य), -आयाः (सीतायाः), बहुवचन में -आनाम्/-आम् ।",
        "kn": "ಗುರುತುಗಳು: -ಸ್ಯ, -ಆಯಾಃ, ಬಹುವಚನದಲ್ಲಿ -ಆನಾಮ್/-ಆಮ್."
      },
      "examples": [
        {
          "dev": "पाण्डुपुत्राणाम्",
          "gloss": {
            "en": "of the sons of Pāṇḍu (Possession · 6th Pl)",
            "dev": "सम्बन्धः षष्ठी बहु.",
            "hi": "पांडुपुत्रों की (षष्ठी बहु.)",
            "kn": "ಪಾಂಡುಪುತ್ರರ (ಷಷ್ಠೀ ಬಹು.)"
          },
          "key": "1.3"
        },
        {
          "dev": "धर्मस्य",
          "gloss": {
            "en": "of dharma (6th Sg)",
            "dev": "सम्बन्धः षष्ठी एक.",
            "hi": "धर्म की (षष्ठी एक.)",
            "kn": "ಧರ್ಮದ (ಷಷ್ಠೀ ಏ.)"
          },
          "key": "4.7"
        }
      ],
      "related": [
        "vibhakti",
        "karaka",
        "tatpurusa"
      ],
      "filter": {
        "field": "vibhakti",
        "value": "षष्ठी (6th · Gen)"
      }
    },
    {
      "id": "saptami",
      "cat": "nominal",
      "dev": "सप्तमी विभक्तिः",
      "iast": "Saptamī (7th · Locative)",
      "title": {
        "en": "7th Case · Saptamī (Locative · In / On / At / When)",
        "dev": "सप्तमी विभक्तिः (अधिकरणम्)",
        "hi": "सप्तमी विभक्ति (अधिकरण · में / पर / कब)",
        "kn": "ಸಪ್ತಮೀ ವಿಭಕ್ತಿ (ಅಧಿಕರಣ · ಅಲ್ಲಿ / ಮೇಲೆ / ಯಾವಾಗ)"
      },
      "etymology": {
        "en": "Seventh case — marks Location in space or time (Adhikaraṇa), plus the Locative Absolute (Sati Saptamī).",
        "dev": "सप्तम्यधिकरणे च (पा. २.३.३६) — देशे, काले, विषये, सतिसप्तम्यां च सप्तमी ।",
        "hi": "स्थान («कहाँ?»), समय («कब?») तथा सतिसप्तमी («ऐसा होने पर») में सप्तमी विभक्ति लगती है ।",
        "kn": "ಸ್ಥಳ («ಎಲ್ಲಿ?»), ಕಾಲ («ಯಾವಾಗ?») ಮತ್ತು ಸತಿ ಸಪ್ತಮಿಯಲ್ಲಿ ಸಪ್ತಮೀ ವಿಭಕ್ತಿ."
      },
      "plain": {
        "en": "Answers \"WHERE?\" (पूर्वस्यां दिशि = \"in the east\", वने = \"in the forest\"), \"WHEN?\" (मध्याह्ने = \"at noon\", उषसि = \"at dawn\"), or \"WHEN X HAPPENS...\" (एवं कृते = \"when thus done\").",
        "dev": "«कुत्र / कदा / कस्मिन् सति?» इति बोधयति ।",
        "hi": "«कहाँ?» (वने, दिशि), «कब?» (मध्याह्ने, उषसि) और «किस अवस्था में?» बताती है ।",
        "kn": "«ಎಲ್ಲಿ?» (ವನೇ, ದಿಶಿ), «ಯಾವಾಗ?» (ಮಧ್ಯಾಹ್ನೇ, ಉಷಸಿ) ತಿಳಿಸುತ್ತದೆ."
      },
      "howToSpot": {
        "en": "Look for -ए (a-stem: वने, पङ्के), -आयाम्/-स्याम् (Fem: रथ्यायाम्, पूर्वस्याम्), -इ (consonant-stems: दिशि, उषसि, भुवि), -एषु/-सु (Pl: वर्षासु, विदेशेषु).",
        "dev": "चिह्नानि — -ए (वने), -आयाम् (रथ्यायाम्), -इ (दिशि, उषसि), बहुवचने -सु/-षु ।",
        "hi": "चिह्न: -ए (वने), -आयाम् (रथ्यायाम्), -इ (दिशि), बहुवचन -सु/-षु ।",
        "kn": "ಗುರುತುಗಳು: -ಏ (ವನೇ), -ಆಯಾಮ್, -ಇ (ದಿಶಿ, ಉಷಸಿ), ಬಹುವಚನ -ಸು/-ಷು."
      },
      "examples": [
        {
          "dev": "धर्मक्षेत्रे कुरुक्षेत्रे",
          "gloss": {
            "en": "in the sacred field of Kurukṣetra (Place · 7th Sg)",
            "dev": "अधिकरणं सप्तमी एक.",
            "hi": "धर्मक्षेत्र कुरुक्षेत्र में (सप्तमी)",
            "kn": "ಧರ್ಮಕ್ಷೇತ್ರ ಕುರುಕ್ಷೇತ್ರದಲ್ಲಿ (ಸಪ್ತಮೀ)"
          },
          "key": "1.1"
        },
        {
          "dev": "कर्मणि",
          "gloss": {
            "en": "in action alone (Domain · 7th Sg)",
            "dev": "विषयाधिकरणं सप्तमी",
            "hi": "कर्म में ही (सप्तमी)",
            "kn": "ಕರ್ಮದಲ್ಲಿಯೇ (ಸಪ್ತಮೀ)"
          },
          "key": "2.47"
        }
      ],
      "related": [
        "vibhakti",
        "karaka",
        "sati_saptami"
      ],
      "filter": {
        "field": "vibhakti",
        "value": "सप्तमी (7th · Loc)"
      }
    },
    {
      "id": "sambodhana",
      "cat": "nominal",
      "dev": "सम्बोधनम्",
      "iast": "Sambodhana (Vocative)",
      "title": {
        "en": "Sambodhana (Vocative · Direct Address)",
        "dev": "सम्बोधनम् (आह्वानम्)",
        "hi": "संबोधन (किसी को पुकारना)",
        "kn": "ಸಂಬೋಧನೆ (ಕರೆಯುವ ರೂಪ)"
      },
      "etymology": {
        "en": "Used when directly calling or addressing someone (often with हे / भोः / रे). Pāṇini treats it as a variant of Prathamā (सम्बोधने च).",
        "dev": "आभिमुख्येन सम्बोधने प्रयुज्यमानं रूपम् (हे, भोः, रे इत्येतैः सह) ।",
        "hi": "जब किसी को सीधे पुकारा जाए (हे राम! भो मूढ! भगवन्!) ।",
        "kn": "ಯಾರನ್ನಾದರೂ ನೇರವಾಗಿ ಕರೆಯುವಾಗ ಬಳಸುವ ರೂಪ (ಭೋ ಮೂಢ! ಭಗವನ್!)."
      },
      "plain": {
        "en": "Often drops the final visarga of Masc a-stems (मूढः → भो मूढ!, बालः → हे बाल!) or shortens consonant stems (भगवान् → भगवन्!).",
        "dev": "पुंलिङ्गे अकारान्ते विसर्गः न भवति (भो मूढ! हे बाल!) ।",
        "hi": "अकारांत पुल्लिंग एकवचन में विसर्ग हट जाता है (मूढः → भो मूढ!) ।",
        "kn": "ಅಕಾರಾಂತ ಪುಂಲಿಂಗ ಏಕವಚನದಲ್ಲಿ ವಿಸರ್ಗ ಇರುವುದಿಲ್ಲ (ಭೋ ಮೂಢ!)."
      },
      "howToSpot": {
        "en": "Usually paired with exclamation marks or particles भोः, हे, रे, अरे.",
        "dev": "प्रायः «हे / भोः / रे» इति पदैः सह दृश्यते ।",
        "hi": "अक्सर «भोः, हे, रे» के साथ आता है ।",
        "kn": "ಸಾಮಾನ್ಯವಾಗಿ «ಹೇ / ಭೋಃ / ರೇ» ಪದಗಳೊಡನೆ ಬರುತ್ತದೆ."
      },
      "examples": [
        {
          "dev": "सञ्जय",
          "gloss": {
            "en": "O Sañjaya! (Voc Sg)",
            "dev": "सम्बोधनम्",
            "hi": "हे संजय! (संबोधन)",
            "kn": "ಓ ಸಂಜಯ! (ಸಂಬೋಧನೆ)"
          },
          "key": "1.1"
        },
        {
          "dev": "भारत",
          "gloss": {
            "en": "O descendant of Bharata / Arjuna! (Voc Sg)",
            "dev": "सम्बोधनम्",
            "hi": "हे भारत! (संबोधन)",
            "kn": "ಓ ಭಾರತ! (ಸಂಬೋಧನೆ)"
          },
          "key": "4.7"
        }
      ],
      "related": [
        "vibhakti",
        "prathama"
      ],
      "filter": {
        "field": "vibhakti",
        "value": "सम्बोधनम् (Voc)"
      }
    },
    {
      "id": "sati_saptami",
      "cat": "nominal",
      "dev": "सतिसप्तमी",
      "iast": "Sati Saptamī (Locative Absolute)",
      "title": {
        "en": "Sati Saptamī (Locative Absolute · \"When X happened…\")",
        "dev": "सतिसप्तमी (भावलक्षणसप्तमी)",
        "hi": "सतिसप्तमी («ऐसा होने पर…»)",
        "kn": "ಸತಿ ಸಪ್ತಮಿ («ಹೀಗೆ ನಡೆದಾಗ…»)"
      },
      "etymology": {
        "en": "Named after सति (Loc Sg of सत् \"being\"), which may be stated or implied alongside a noun + participle in 7th case (यस्य च भावेन भावलक्षणम्, Pāṇ. 2.3.37).",
        "dev": "यस्य च भावेन भावलक्षणम् — एकस्यां क्रियायां सत्याम् अन्या क्रिया यदा भवति तदा पूर्वस्यां सप्तमी ।",
        "hi": "जब एक घटना के होने पर दूसरी घटना हो, तो पहली घटना के कर्ता और कृदंत दोनों में सप्तमी विभक्ति लगती है ।",
        "kn": "ಒಂದು ಕ್ರಿಯೆ ನಡೆದಾಗ ಇನ್ನೊಂದು ಕ್ರಿಯೆ ನಡೆದರೆ ಮೊದಲನೆಯ ಘಟನೆಯ ಕರ್ತೃ ಮತ್ತು ಕೃದಂತಕ್ಕೆ ಸಪ್ತಮಿ ಬರುತ್ತದೆ."
      },
      "plain": {
        "en": "Sanskrit's sleek way to say \"When the sun rises…\", \"Once the house is on fire…\", or \"When the driver did so…\" without even needing the word यदा (\"when\")!",
        "dev": "«यदा» इति पदं विनापि «तस्मिन् जाते सति» इति समयभावसूचकः सुगमः प्रयोगः ।",
        "hi": "बिना «जब» कहे समय या परिस्थिति बताने का सुंदर तरीका: «एवं कृते» (ऐसा करने पर), «गृहे प्रदीप्ते सति» (घर जलने पर) ।",
        "kn": "«ಯಾವಾಗ» ಎಂಬ ಪದವಿಲ್ಲದೆಯೇ «ಹೀಗೆ ಮಾಡಿದಾಗ» (ಏವಂ ಕೃತೇ), «ಸೂರ್ಯೋದಯವಾದಾಗ» (ಭಾನಾವುದಿತೇ ಸತಿ) ಎಂದು ಹೇಳುವ ಸುಂದರ ಪ್ರಯೋಗ."
      },
      "howToSpot": {
        "en": "Look for a noun + participle both in 7th case (often followed by सति), e.g., भानावुदिते सति, शाकटिकेन तथा कृते.",
        "dev": "कर्तृपदं कृदन्तं च उभयमपि सप्तम्यां तिष्ठतः (प्रायः «सति» पदेन सह) ।",
        "hi": "संज्ञा और कृदंत दोनों सप्तमी विभक्ति में होते हैं (अक्सर «सति» के साथ) ।",
        "kn": "ನಾಮಪದ ಮತ್ತು ಕೃದಂತ ಎರಡೂ ಸಪ್ತಮಿಯಲ್ಲಿರುತ್ತವೆ (ಅನೇಕ ವೇಳೆ «ಸತಿ» ಜೊತೆ)."
      },
      "examples": [
        {
          "dev": "हन्यमाने शरीरे",
          "gloss": {
            "en": "when the body is slain (Locative Absolute)",
            "dev": "सति सप्तमी (शरीरे हन्यमाने सति)",
            "hi": "शरीर के मारे जाने पर भी (सति सप्तमी)",
            "kn": "ಶರೀರವು ಹತವಾಗುತ್ತಿರುವಾಗಲೂ (ಸತಿ ಸಪ್ತಮೀ)"
          },
          "key": "2.20"
        },
        {
          "dev": "धर्मे नष्टे",
          "gloss": {
            "en": "when dharma is destroyed (Locative Absolute)",
            "dev": "सति सप्तमी",
            "hi": "धर्म के नष्ट होने पर (सति सप्तमी)",
            "kn": "ಧರ್ಮವು ನಷ್ಟವಾದಾಗ (ಸತಿ ಸಪ್ತಮೀ)"
          },
          "key": "1.40"
        }
      ],
      "related": [
        "saptami",
        "kta"
      ]
    },
    {
      "id": "dhatu",
      "cat": "verbal",
      "dev": "धातुः",
      "iast": "Dhātu (Verbal Root)",
      "title": {
        "en": "Dhātu (Verbal Root Seed)",
        "dev": "धातुः (क्रियायाः मूलबीजम्)",
        "hi": "धातु (क्रिया का मूल बीज)",
        "kn": "ಧಾತು (ಕ್ರಿಯೆಯ ಮೂಲ ಬೀಜ)"
      },
      "etymology": {
        "en": "दधाति अर्थम् इति धातुः — the atomic root seed of action (like भू to be, गम् to go, पठ् to read, कृ to do) from which verbs AND nouns grow.",
        "dev": "क्रियावाचकं मूलरूपं धातुः (भूवादयो धातवः, पा. १.३.१) — यथा गम्, पठ्, कृ, दृश् ।",
        "hi": "क्रिया का मूल रूप (जैसे गम्, पठ्, कृ, भू) जिससे सभी काल के क्रियापद और अनेक संज्ञाएँ बनती हैं ।",
        "kn": "ಕ್ರಿಯೆಯ ಮೂಲ ರೂಪ (ಗಮ್, ಪಠ್, ಕೃ, ಭೂ) — ಇದರಿಂದಲೇ ಎಲ್ಲಾ ಕಾಲದ ಕ್ರಿಯಾಪದಗಳೂ ಅನೇಕ ನಾಮಪದಗಳೂ ಹುಟ್ಟುತ್ತವೆ."
      },
      "plain": {
        "en": "Around ~2,000 Sanskrit roots power the entire language! Add prefixes (Upasarga) before a Dhātu and endings (Pratyaya) after it to build verbs, causals, passives, gerunds, and nouns.",
        "dev": "एकस्मादेव धातोः उपसर्ग-प्रत्यययोगेन शतशः पदानि जायन्ते — यथा गम् → गच्छति, आगच्छति, गत्वा, गन्तुम्, गतिः ।",
        "hi": "एक ही धातु से उपसर्ग और प्रत्यय जोड़कर दर्जनों शब्द बनते हैं: गम् → गच्छति, अगच्छत्, गत्वा, गन्तुम्, गतिः ।",
        "kn": "ಒಂದೇ ಧಾತುವಿಗೆ ಉಪಸರ್ಗ-ಪ್ರತ್ಯಯ ಸೇರಿಸಿ ಹಲವು ಪದಗಳು ಹುಟ್ಟುತ್ತವೆ: ಗಮ್ → ಗಚ್ಛತಿ, ಅಗಚ್ಛತ್, ಗತ್ವಾ, ಗಂತುಮ್."
      },
      "howToSpot": {
        "en": "Listed under \"Dhātu\" on every verb card in Full Pāṇini mode, along with its Gaṇa number (1–10) and Pada (P/A/U).",
        "dev": "पूर्णपाणिनीयदर्शने «धातुः» इति कोष्ठके गणेन पदेन च सह दर्शितः ।",
        "hi": "पूर्ण पाणिनीय दृश्य में हर क्रिया कार्ड पर धातु, गण (१–१०) और पद (P/A/U) लिखा होता है ।",
        "kn": "ಪೂರ್ಣ ಪಾಣಿನೀಯ ನೋಟದಲ್ಲಿ ಪ್ರತಿ ಕ್ರಿಯಾ ಕಾರ್ಡ್‌ನಲ್ಲಿ ಧಾತು, ಗಣ ಮತ್ತು ಪದ ತೋರಿಸಲಾಗುತ್ತದೆ."
      },
      "examples": [
        {
          "dev": "अकुर्वत (√कृ)",
          "gloss": {
            "en": "One root √कृ builds dozens of Gītā verbs & nouns!",
            "dev": "√कृ-धातोः रूपाणि",
            "hi": "√कृ धातु से अनेक रूप",
            "kn": "√ಕೃ ಧಾತುವಿನಿಂದ ಹಲವು ರೂಪಗಳು"
          },
          "key": "1.1"
        },
        {
          "dev": "सम्भवामि (√भू)",
          "gloss": {
            "en": "Root √भू (to be/become) across tenses & prefixes",
            "dev": "√भू-धातोः रूपाणि",
            "hi": "√भू धातु के विविध रूप",
            "kn": "√ಭೂ ಧಾತುವಿನ ವಿವಿಧ ರೂಪಗಳು"
          },
          "key": "4.8"
        }
      ],
      "related": [
        "tinganta",
        "gana",
        "upasarga",
        "lakara",
        "nijanta"
      ]
    },
    {
      "id": "gana",
      "cat": "verbal",
      "dev": "गणः",
      "iast": "Gaṇa (Verb Class 1–10)",
      "title": {
        "en": "Gaṇa (The 10 Verb Conjugation Classes)",
        "dev": "गणः (दश धातुरूपगणाः)",
        "hi": "गण (धातुओं के १० वर्ग)",
        "kn": "ಗಣ (೧೦ ಧಾತು ವರ್ಗಗಳು)"
      },
      "etymology": {
        "en": "Pāṇini grouped all Sanskrit roots into 10 classes (Gaṇas), each named after its first verb: 1 Bhvādi (भू), 2 Adādi (अद्), 3 Juhotyādi (हु), 4 Divādi (दिव्), 5 Svādi (सु), 6 Tudādi (तुद्), 7 Rudhādi (रुध्), 8 Tanādi (तन्), 9 Kryādi (क्री), 10 Curādi (चुर्).",
        "dev": "भ्वादि (१), अदादि (२), जुहोत्यादि (३), दिवादि (४), स्वादि (५), तुदादि (६), रुधादि (७), तनादि (८), क्र्यादि (९), चुरादि (१०) ।",
        "hi": "पाणिनि ने सभी धातुओं को १० गणों में बाँटा है — हर गण अपना विशेष चिह्न (विकरण) जोड़कर वर्तमानकाल बनाता है ।",
        "kn": "ಪಾಣಿನಿ ಎಲ್ಲಾ ಧಾತುಗಳನ್ನು ೧೦ ಗಣಗಳಾಗಿ ವಿಂಗಡಿಸಿದ್ದಾನೆ — ಪ್ರತಿ ಗಣವೂ ತನ್ನದೇ ವಿಕರಣ ಪ್ರತ್ಯಯವನ್ನು ಸೇರಿಸುತ್ತದೆ."
      },
      "plain": {
        "en": "A root's Gaṇa tells you what \"connector piece\" (Vikaraṇa) goes between the root and the ending in Present/Past/Imperative/Optative — e.g. 1st class adds -अ- (भवति), 4th adds -य- (नश्यति), 10th adds -अय- (चोदयति).",
        "dev": "गणः धातु-तिङ्-प्रत्यययोः मध्ये योजनीयं विकरणं सूचयति — यथा १ भ्वादि (-अ-), ४ दिवादि (-य-), १० चुरादि (-अय-) ।",
        "hi": "गण बताता है कि धातु और प्रत्यय के बीच कौन-सा विकरण जुड़ेगा: जैसे १ भ्वादि (-अ-), ४ दिवादि (-य-), १० चुरादि (-अय-) ।",
        "kn": "ಧಾತು ಮತ್ತು ಪ್ರತ್ಯಯದ ನಡುವೆ ಯಾವ ವಿಕರಣ ಸೇರಬೇಕು ಎಂಬುದನ್ನು ಗಣ ತಿಳಿಸುತ್ತದೆ (೧: -ಅ-, ೪: -ಯ-, ೧೦: -ಅಯ-)."
      },
      "howToSpot": {
        "en": "Shown right beside the Dhātu (e.g., 1P = 1st Gaṇa Parasmaipada; 2A = 2nd Gaṇa Ātmanepada). Classes 1, 4, 6, 10 are the easiest \"thematic\" (-a) classes!",
        "dev": "धातोः पार्श्वे अङ्केन (१–१०) सूचितः । १, ४, ६, १० गणाः सरलाः अकारान्ताङ्गाः ।",
        "hi": "धातु के पास १–१० संख्या से दिखाया जाता है । गण १, ४, ६, १० सबसे सरल हैं ।",
        "kn": "ಧಾತುವಿನ ಪಕ್ಕದಲ್ಲಿ ೧–೧೦ ಸಂಖ್ಯೆಯಿಂದ ತೋರಿಸಲಾಗುತ್ತದೆ."
      },
      "examples": [
        {
          "dev": "सम्भवामि (1st Bhvādi)",
          "gloss": {
            "en": "√भू takes -अ- marker in 1st Gaṇa",
            "dev": "भ्वादिगणः (√भू + अ)",
            "hi": "भ्वादिगण (√भू)",
            "kn": "ಭ್ವಾದಿಗಣ (√ಭೂ)"
          },
          "key": "4.8"
        },
        {
          "dev": "अकुर्वत (8th Tanādi)",
          "gloss": {
            "en": "√कृ takes -उ- marker in 8th Gaṇa",
            "dev": "तनादिगणः (√कृ + उ)",
            "hi": "तनादिगण (√कृ)",
            "kn": "ತನಾದಿಗಣ (√ಕೃ)"
          },
          "key": "1.1"
        }
      ],
      "related": [
        "dhatu",
        "tinganta",
        "lakara",
        "pada"
      ]
    },
    {
      "id": "lakara",
      "cat": "verbal",
      "dev": "लकारः",
      "iast": "Lakāra (Tense & Mood)",
      "title": {
        "en": "Lakāra (Sanskrit Tenses & Moods)",
        "dev": "लकारः (कालः अर्थश्च)",
        "hi": "लकार (काल और भाव)",
        "kn": "ಲಕಾರ (ಕಾಲ ಮತ್ತು ಅರ್ಥ)"
      },
      "etymology": {
        "en": "Called \"Lakāra\" because all 10 Pāṇinian tense/mood codes start with the letter ल् (लट्, लङ्, लिट्, लुङ्, लृट्, लोट्, विधिलिङ्…).",
        "dev": "लकारादित्वेन «लकारः» इति संज्ञा — लट् (वर्तमानः), लङ्/लिट्/लुङ् (भूतः), लृट् (भविष्यत्), लोट् (आज्ञा), विधिलिङ् (विधिः) ।",
        "hi": "सभी १० काल-संकेत «ल्» से शुरू होते हैं (लट्, लङ्, लिट्, लुङ्, लृट्, लोट्, लिङ्), इसलिए इन्हें «लकार» कहते हैं ।",
        "kn": "ಎಲ್ಲಾ ೧೦ ಕಾಲಸೂಚಕಗಳೂ «ಲ್» ಅಕ್ಷರದಿಂದ ಆರಂಭವಾಗುವುದರಿಂದ ಇವುಗಳಿಗೆ «ಲಕಾರ» ಎಂಬ ಹೆಸರು."
      },
      "plain": {
        "en": "Tells you WHEN the action happens (Present, Past, Future) OR what MOOD it expresses (Command/Prayer, \"Should/Would\"). In Saṁskṛta Bhagavad Gītā, 7 Lakāras cover nearly every verb!",
        "dev": "क्रियायाः कालं (वर्तमान-भूत-भविष्यत्) भावं च (आज्ञा, प्रार्थना, विधिः) दर्शयति ।",
        "hi": "क्रिया का समय (वर्तमान, भूत, भविष्यत्) या भाव (आज्ञा, प्रार्थना, चाहिए) बताता है ।",
        "kn": "ಕ್ರಿಯೆಯ ಕಾಲ (ವರ್ತಮಾನ, ಭೂತ, ಭವಿಷ್ಯತ್) ಮತ್ತು ಭಾವವನ್ನು (ಆಜ್ಞೆ, ಪ್ರಾರ್ಥನೆ, ವಿಧಿ) ತಿಳಿಸುತ್ತದೆ."
      },
      "howToSpot": {
        "en": "Tap any specific Lakāra below to inspect its exact pattern & examples from the book:",
        "dev": "अधः प्रत्येकं लकारं स्पृष्ट्वा तस्य चिह्नम् उदाहरणं च पश्यतु:",
        "hi": "नीचे किसी भी लकार पर क्लिक करके उसकी पहचान और उदाहरण देखें:",
        "kn": "ಕೆಳಗಿನ ಯಾವುದೇ ಲಕಾರ ಒತ್ತಿ ಅದರ ಗುರುತು ಮತ್ತು ಉದಾಹರಣೆ ನೋಡಿ:"
      },
      "examples": [
        {
          "dev": "सम्भवामि (Laṭ)",
          "gloss": {
            "en": "I manifest (Present · Laṭ)",
            "dev": "लट् (वर्तमानः)",
            "hi": "वर्तमान काल (लट्)",
            "kn": "ವರ್ತಮಾನ ಕಾಲ (ಲಟ್)"
          },
          "key": "4.8"
        },
        {
          "dev": "समाचर (Loṭ)",
          "gloss": {
            "en": "perform properly (Imperative · Loṭ)",
            "dev": "लोट् (आज्ञार्थः)",
            "hi": "आज्ञार्थक (लोट्)",
            "kn": "ಆಜ್ಞಾರ್ಥ (ಲೋಟ್)"
          },
          "key": "3.19"
        },
        {
          "dev": "मोक्षयिष्यामि (Lṛṭ)",
          "gloss": {
            "en": "I shall liberate (Future · Lṛṭ)",
            "dev": "लृट् (भविष्यत्)",
            "hi": "भविष्यत् काल (लृट्)",
            "kn": "ಭವಿಷ್ಯತ್ ಕಾಲ (ಲೃಟ್)"
          },
          "key": "18.66"
        }
      ],
      "related": [
        "lat",
        "lang",
        "lit",
        "lung",
        "lrt",
        "lot",
        "vidhiling",
        "asirling",
        "tinganta"
      ]
    },
    {
      "id": "lat",
      "cat": "verbal",
      "dev": "लट् लकारः",
      "iast": "Laṭ (Present Tense)",
      "title": {
        "en": "Laṭ Lakāra (Present Tense)",
        "dev": "लट् लकारः (वर्तमानकालः)",
        "hi": "लट् लकार (वर्तमानकाल)",
        "kn": "ಲಟ್ ಲಕಾರ (ವರ್ತಮಾನಕಾಲ)"
      },
      "etymology": {
        "en": "वर्तमाने लट् (Pāṇ. 3.2.123) — action happening now, habitually, or as a universal truth.",
        "dev": "वर्तमाने लट् — प्रचलन्तीं नित्यां वा क्रियां दर्शयति ।",
        "hi": "वर्तमान में हो रही या नित्य क्रिया को दर्शाता है (पढ़ता है / पढ़ रहा है) ।",
        "kn": "ಈಗ ನಡೆಯುತ್ತಿರುವ ಅಥವಾ ನಿತ್ಯ ನಡೆಯುವ ಕ್ರಿಯೆಯನ್ನು ತಿಳಿಸುತ್ತದೆ."
      },
      "plain": {
        "en": "Translates as \"rises / is rising\", \"studies / is studying\", \"shines\".",
        "dev": "यथा — सूर्यः उदयते, बालाः पठन्ति, सृष्टिः प्रकाशते ।",
        "hi": "जैसे — सूर्य उदित होता है (उदयते), बालक पढ़ते हैं (पठन्ति) ।",
        "kn": "ಉದಾ: ಸೂರ್ಯನು ಉದಯಿಸುತ್ತಾನೆ (ಉದಯತೇ), ಮಕ್ಕಳು ಓದುತ್ತಾರೆ (ಪಠಂತಿ)."
      },
      "howToSpot": {
        "en": "Parasmaipada: -ति, -तः, -अन्ति / -सि, -थः, -थ / -मि, -वः, -मः. Ātmanepada: -ते, -एते, -अन्ते / -से, -एथे, -ध्वे / -ए, -वहे, -महे.",
        "dev": "परस्मैपदे -ति/-तः/-अन्ति; आत्मनेपदे -ते/-एते/-अन्ते ।",
        "hi": "अंत में -ति/-तः/-अन्ति (परस्मैपद) या -ते/-अन्ते (आत्मनेपद) ।",
        "kn": "ಕೊನೆಯಲ್ಲಿ -ತಿ/-ತಃ/-ಅಂತಿ ಅಥವಾ -ತೇ/-ಅಂತೇ."
      },
      "examples": [
        {
          "dev": "सम्भवामि",
          "gloss": {
            "en": "I manifest (Present · 1st Sg)",
            "dev": "लट् उ.पु. एक.",
            "hi": "मैं प्रकट होता हूँ (लट्)",
            "kn": "ನಾನು ಅವತರಿಸುತ್ತೇನೆ (ಲಟ್)"
          },
          "key": "4.8"
        },
        {
          "dev": "अस्मि",
          "gloss": {
            "en": "I am (Present · 1st Sg)",
            "dev": "लट् उ.पु. एक.",
            "hi": "मैं हूँ (लट्)",
            "kn": "ನಾನಾಗಿದ್ದೇನೆ (ಲಟ್)"
          },
          "key": "11.32"
        }
      ],
      "related": [
        "lakara",
        "lang",
        "lrt",
        "lot"
      ],
      "filter": {
        "field": "lakara",
        "value": "लट्"
      }
    },
    {
      "id": "lang",
      "cat": "verbal",
      "dev": "लङ् लकारः",
      "iast": "Laṅ (Past Imperfect)",
      "title": {
        "en": "Laṅ Lakāra (Past Tense · Imperfect)",
        "dev": "लङ् लकारः (अनद्यतन-भूतकालः)",
        "hi": "लङ् लकार (भूतकाल)",
        "kn": "ಲಙ್ ಲಕಾರ (ಭೂತಕಾಲ)"
      },
      "etymology": {
        "en": "अनद्यतने लङ् (Pāṇ. 3.2.111) — the everyday storytelling past tense of Sanskrit prose!",
        "dev": "अनद्यतने भूते लङ् — कथासु सर्वाधिकं प्रयुक्तः भूतकालः ।",
        "hi": "कथाओं में सबसे अधिक प्रयुक्त होने वाला सामान्य भूतकाल ।",
        "kn": "ಕಥೆಗಳಲ್ಲಿ ಅತಿ ಹೆಚ್ಚು ಬಳಕೆಯಾಗುವ ಭೂತಕಾಲ."
      },
      "plain": {
        "en": "Always wears the telltale past-tense prefix अ- (a-) directly in front of the root (and AFTER any Upasarga: निर् + अ + गच्छत् = निरगच्छत्!).",
        "dev": "धातोः पूर्वम् «अ»-आगमः (उपसर्गस्य अनन्तरं यथा — निर् + अ + गच्छत्) अस्य स्पष्टं चिह्नम् ।",
        "hi": "धातु से ठीक पहले «अ-» उपसर्ग जुड़ता है (उपसर्ग होने पर उसके बाद: निर् + अ + गच्छत् = निरगच्छत्) ।",
        "kn": "ಧಾತುವಿನ ಹಿಂದೆ «ಅ-» ಆಗಮ ಬರುತ್ತದೆ (ಉಪಸರ್ಗ ಇದ್ದರೆ ಅದರ ನಂತರ: ನಿರ್ + ಅ + ಗಚ್ಛತ್)."
      },
      "howToSpot": {
        "en": "Prefix अ- + short endings: -त्, -ताम्, -अन् (P.) or -त, -आताम्, -अन्त (A.).",
        "dev": "अ- + -त्/-ताम्/-अन् (प.) वा -त/-अन्त (आ.) ।",
        "hi": "शुरू में «अ-» और अंत में -त्/-ताम्/-अन् या -त/-अन्त ।",
        "kn": "ಮೊದಲಲ್ಲಿ «ಅ-» ಮತ್ತು ಕೊನೆಯಲ್ಲಿ -ತ್/-ತಾಮ್/-ಅನ್ ಅಥವಾ -ತ/-ಅಂತ."
      },
      "examples": [
        {
          "dev": "अकुर्वत",
          "gloss": {
            "en": "they did (Past Laṅ · 3rd Pl)",
            "dev": "लङ् प्र.पु. बहु.",
            "hi": "उन्होंने किया (लङ्)",
            "kn": "ಅವರು ಮಾಡಿದರು (ಲಙ್)"
          },
          "key": "1.1"
        },
        {
          "dev": "अब्रवीत्",
          "gloss": {
            "en": "he spoke (Past Laṅ · 3rd Sg)",
            "dev": "लङ् प्र.पु. एक.",
            "hi": "उन्होंने कहा (लङ्)",
            "kn": "ಅವನು ಹೇಳಿದನು (ಲಙ್)"
          },
          "key": "1.2"
        }
      ],
      "related": [
        "lakara",
        "lit",
        "lung",
        "upasarga"
      ],
      "filter": {
        "field": "lakara",
        "value": "लङ्"
      }
    },
    {
      "id": "lit",
      "cat": "verbal",
      "dev": "लिट् लकारः",
      "iast": "Liṭ (Perfect Past)",
      "title": {
        "en": "Liṭ Lakāra (Remote / Narrative Perfect Past)",
        "dev": "लिट् लकारः (परोक्षभूतकालः)",
        "hi": "लिट् लकार (परोक्ष भूतकाल)",
        "kn": "ಲಿಟ್ ಲಕಾರ (ಪರೋಕ್ಷ ಭೂತಕಾಲ)"
      },
      "etymology": {
        "en": "परोक्षे लिट् (Pāṇ. 3.2.115) — classical epic & fable past tense, featuring reduplication of the first syllable (ददर्श, चुक्रोश, चकार, ररक्ष) or -आम् + आस (पातयामास).",
        "dev": "परोक्षे भूते लिट् — प्रायः अभ्यासद्वित्वेन (ददर्श, चुक्रोश, ररक्ष) वा «आम् + आस» (पातयामास) रूपेण निष्पद्यते ।",
        "hi": "महाकाव्यों और कथाओं का भूतकाल — अक्सर पहले अक्षर की आवृत्ति होती है (ददर्श, चुक्रोश, ररक्ष) या «-आमास» (पातयामास) ।",
        "kn": "ಕಾವ್ಯ-ಕಥೆಗಳಲ್ಲಿ ಬರುವ ಪರೋಕ್ಷ ಭೂತಕಾಲ — ಮೊದಲ ಅಕ್ಷರ ದ್ವಿತ್ವ (ದದರ್ಶ, ಚುಕ್ರೋಶ, ರರಕ್ಷ) ಅಥವಾ «-ಆಮಾಸ»."
      },
      "plain": {
        "en": "Very common in the Mahābhārata and Bhagavad Gītā: उवाच (\"spoke\" — every speaker heading!), प्रोवाच (\"declared\"), दध्मतुः (\"the two blew\"), चक्रुः (\"performed\"), बभूव (\"became\").",
        "dev": "काव्यकथासु अत्यन्तं प्रचुरः — यथा प्रापुः, चक्रुः, लेभे, विरराज, रेजुः, ररक्ष ।",
        "hi": "कविता और कथाओं में खूब मिलता है: प्रापुः, चक्रुः, लेभे, विरराज, ददुः, ददर्श ।",
        "kn": "ಶ್ಲೋಕ ಮತ್ತು ಕಥೆಗಳಲ್ಲಿ ಬಹಳ ಸಾಮಾನ್ಯ: ಪ್ರಾಪುಃ, ಚಕ್ರುಃ, ಲೇಭೇ, ವಿರರಾಜ, ದದುಃ."
      },
      "howToSpot": {
        "en": "NO अ- prefix! Instead look for doubled opening consonant (च-क्रुः, र-रक्ष, द-दर्श, चु-क्रोश), 3rd Pl ending -उः, or -आमास.",
        "dev": "अ-आगमो न भवति; द्वित्वं (च-कार, द-दर्श) अथवा -उः / -आमास अन्तः ।",
        "hi": "«अ-» नहीं लगता; पहले अक्षर का द्वित्व या अंत में «-उः» / «-आमास» दिखता है ।",
        "kn": "«ಅ-» ಇರುವುದಿಲ್ಲ; ದ್ವಿತ್ವ ಅಥವಾ ಕೊನೆಯಲ್ಲಿ «-ಉಃ» / «-ಆಮಾಸ» ಕಾಣುತ್ತದೆ."
      },
      "examples": [
        {
          "dev": "उवाच",
          "gloss": {
            "en": "spoke / said (Perfect Liṭ · 3rd Sg)",
            "dev": "लिट् प्र.पु. एक.",
            "hi": "बोले (परोक्ष भूत लिट्)",
            "kn": "ಹೇಳಿದರು (ಪರೋಕ್ಷ ಭೂತ ಲಿಟ್)"
          },
          "key": "1.25"
        },
        {
          "dev": "दध्मौ",
          "gloss": {
            "en": "blew [his conch] (Perfect Liṭ · √ध्मा)",
            "dev": "लिट् प्र.पु. एक. (√ध्मा)",
            "hi": "शंख बजाया (लिट् · √ध्मा)",
            "kn": "ಶಂಖ ಊದಿದರು (ಲಿಟ್ · √ಧ್ಮಾ)"
          },
          "key": "1.12"
        },
        {
          "dev": "दर्शयामास",
          "gloss": {
            "en": "showed (Periphrastic Perfect Liṭ)",
            "dev": "आम्-लिट् (परोक्षभूतः)",
            "hi": "दिखलाया (परोक्ष भूत)",
            "kn": "ತೋರಿಸಿದರು (ಪರೋಕ್ಷ ಭೂತ)"
          },
          "key": "11.9"
        }
      ],
      "related": [
        "lakara",
        "lang",
        "lung"
      ],
      "filter": {
        "field": "lakara",
        "value": "लिट्"
      }
    },
    {
      "id": "lung",
      "cat": "verbal",
      "dev": "लुङ् लकारः",
      "iast": "Luṅ (Aorist Past)",
      "title": {
        "en": "Luṅ Lakāra (General / Recent Past · Aorist)",
        "dev": "लुङ् लकारः (सामान्यभूतकालः)",
        "hi": "लुङ् लकार (सामान्य भूतकाल)",
        "kn": "ಲುಙ್ ಲಕಾರ (ಸಾಮಾನ್ಯ ಭೂತಕಾಲ)"
      },
      "etymology": {
        "en": "लुङ् (Pāṇ. 3.2.110) — general past tense (often used for crisp events like अभूत् \"became\", अगात् \"went\", प्रादात् \"gave\").",
        "dev": "सामान्यभूतकाले लुङ् — यथा अभूत्, अगात्, प्रत्यगात्, प्रत्यक्षेपि ।",
        "hi": "सामान्य भूतकाल — कथाओं में «अभूत्» (हुआ), «अगात्» (गया) अत्यंत सामान्य हैं ।",
        "kn": "ಸಾಮಾನ್ಯ ಭೂತಕಾಲ — «ಅಭೂತ್» (ಆಯಿತು), «ಅಗಾತ್» (ಹೋದನು) ಮುಂತಾದುವು."
      },
      "plain": {
        "en": "Uses अ- prefix directly on the bare root (without the present-tense stem change): e.g., भू → अभूत् (instead of अभवत्), गा → अगात्.",
        "dev": "विकरणं विना साक्षात् धातोः भूतरूपम् — यथा भू → अभूत्, गा → अगात् ।",
        "hi": "मूल धातु के साथ «अ-» जुड़कर संक्षिप्त भूतकाल बनता है: भू → अभूत् ।",
        "kn": "ಮೂಲ ಧಾತುವಿಗೆ ನೇರವಾಗಿ «ಅ-» ಸೇರಿ ಭೂತಕಾಲವಾಗುತ್ತದೆ: ಭೂ → ಅಭೂತ್."
      },
      "howToSpot": {
        "en": "Most famous Gītā uses are prohibitions with मा (injunctive without अ-): मा … भूः (\"do not become!\", BG 2.47) and मा शुचः (\"do not grieve!\", BG 18.66), plus past अभूत् / अकार्षीत्.",
        "dev": "अस्मिन् पुस्तके मुख्यानि रूपाणि — अभूत्, आविर्भूत्, प्रत्यगात्, प्रत्यक्षेपि ।",
        "hi": "प्रमुख उदाहरण: अभूत्, आविर्भूत्, प्रत्यगात्, प्रत्यक्षेपि ।",
        "kn": "ಮುಖ್ಯ ಉದಾಹರಣೆಗಳು: ಅಭೂತ್, ಆವಿರ್ಭೂತ್, ಪ್ರತ್ಯಗಾತ್, ಪ್ರತ್ಯಕ್ಷೇಪಿ."
      },
      "examples": [
        {
          "dev": "मा … भूः",
          "gloss": {
            "en": "Do not become! (मा + Aorist injunctive भूः)",
            "dev": "माङि लुङ् — निषेधार्थे",
            "hi": "मत बनो! (मा + लुङ्)",
            "kn": "ಆಗಬೇಡ! (ಮಾ + ಲುಙ್)"
          },
          "key": "2.47"
        },
        {
          "dev": "मा शुचः",
          "gloss": {
            "en": "Do not grieve! (मा + Aorist injunctive शुचः)",
            "dev": "माङि लुङ् — शोकं मा कुरु",
            "hi": "शोक मत कर! (मा + लुङ्)",
            "kn": "ಶೋಕಿಸಬೇಡ! (ಮಾ + ಲುಙ್)"
          },
          "key": "18.66"
        }
      ],
      "related": [
        "lakara",
        "lang",
        "lit"
      ],
      "filter": {
        "field": "lakara",
        "value": "लुङ्"
      }
    },
    {
      "id": "lrt",
      "cat": "verbal",
      "dev": "लृट् लकारः",
      "iast": "Lṛṭ (Future Tense)",
      "title": {
        "en": "Lṛṭ Lakāra (Future Tense · \"Will / Shall\")",
        "dev": "लृट् लकारः (भविष्यत्कालः)",
        "hi": "लृट् लकार (भविष्यत्काल)",
        "kn": "ಲೃಟ್ ಲಕಾರ (ಭವಿಷ್ಯತ್ಕಾಲ)"
      },
      "etymology": {
        "en": "लृट् शेषे च (Pāṇ. 3.3.13) — marked unmistakably by -स्य- or -इष्य- before the Present endings!",
        "dev": "भविष्यत्काले लृट् — «स्य / इष्य» प्रत्ययेन सहजतया ज्ञायते ।",
        "hi": "भविष्यत्काल — धातु के बाद «-स्य- / -इष्य-» इसकी अचूक पहचान है ।",
        "kn": "ಭವಿಷ್ಯತ್ಕಾಲ — «-ಸ್ಯ- / -ಇಷ್ಯ-» ಇದರ ಸ್ಪಷ್ಟ ಗುರುತು."
      },
      "plain": {
        "en": "Translates as \"will do / shall help / shall give\": करिष्यामि (\"I shall do\"), भविष्यति (\"will happen\"), दास्यामि (\"I shall give\").",
        "dev": "यथा — करिष्यामि, भविष्यति, ग्रहीष्यामि, दास्यामि ।",
        "hi": "जैसे — करिष्यामि (करूँगा), भविष्यति (होगा), दास्यामि (दूँगा) ।",
        "kn": "ಉದಾ: ಕರಿಷ್ಯಾಮಿ (ಮಾಡುತ್ತೇನೆ), ಭವಿಷ್ಯತಿ (ಆಗುವುದು), ದಾಸ್ಯಾಮಿ (ಕೊಡುತ್ತೇನೆ)."
      },
      "howToSpot": {
        "en": "Always spot -स्य- / -ष्य- / -इष्य- inside the verb!",
        "dev": "मध्ये -स्य- / -ष्य- / -इष्य- इति विकरणं तिष्ठति ।",
        "hi": "क्रिया के बीच में -स्य- या -इष्य- दिखता है ।",
        "kn": "ಕ್ರಿಯಾಪದದ ಮಧ್ಯದಲ್ಲಿ -ಸ್ಯ- / -ಇಷ್ಯ- ಕಾಣುತ್ತದೆ."
      },
      "examples": [
        {
          "dev": "मोक्षयिष्यामि",
          "gloss": {
            "en": "I shall liberate (Future Lṛṭ · 1st Sg)",
            "dev": "लृट् उ.पु. एक.",
            "hi": "मुक्त कर दूँगा (लृट्)",
            "kn": "ಮುಕ್ತಗೊಳಿಸುವೆನು (ಲೃಟ್)"
          },
          "key": "18.66"
        },
        {
          "dev": "प्राप्स्यसि",
          "gloss": {
            "en": "you will attain (Future Lṛṭ · 2nd Sg)",
            "dev": "लृट् म.पु. एक.",
            "hi": "प्राप्त करोगे (लृट्)",
            "kn": "ಪಡೆಯುವೆ (ಲೃಟ್)"
          },
          "key": "2.37"
        }
      ],
      "related": [
        "lakara",
        "lat"
      ],
      "filter": {
        "field": "lakara",
        "value": "लृट्"
      }
    },
    {
      "id": "lot",
      "cat": "verbal",
      "dev": "लोट् लकारः",
      "iast": "Loṭ (Imperative / Command / Prayer)",
      "title": {
        "en": "Loṭ Lakāra (Imperative · Command, Request & Blessing)",
        "dev": "लोट् लकारः (आज्ञा · प्रार्थना · आशीः)",
        "hi": "लोट् लकार (आज्ञार्थक व प्रार्थना)",
        "kn": "ಲೋಟ್ ಲಕಾರ (ಆಜ್ಞಾರ್ಥಕ ಮತ್ತು ಪ್ರಾರ್ಥನೆ)"
      },
      "etymology": {
        "en": "लोट् च (Pāṇ. 3.3.162) — used for commands (\"Get up!\", \"Look!\"), polite requests, and blessings/prayers (\"May He protect me!\").",
        "dev": "आज्ञा-प्रार्थना-आशीर्वादार्थेषु लोट् लकारः प्रयुज्यते ।",
        "hi": "आज्ञा देने (उत्तिष्ठ! पश्य!), अनुरोध करने या आशीर्वाद/प्रार्थना (रक्षतु!) में प्रयुक्त ।",
        "kn": "ಆಜ್ಞೆ (ಉತ್ತಿಷ್ಠ! ಪಶ್ಯ!), ವಿನಂತಿ ಅಥವಾ ಪ್ರಾರ್ಥನೆ (ರಕ್ಷತು!) ಸೂಚಿಸುತ್ತದೆ."
      },
      "plain": {
        "en": "2nd person = direct command (पश्य Look!, उत्तिष्ठ Get up!, पूजयस्व Worship!). 3rd person = blessing or concession (रक्षतु May He protect!, अभिनन्दतु Let the world applaud!).",
        "dev": "मध्यमपुरुषे आज्ञा (पश्य, उत्तिष्ठ); प्रथमपुरुषे प्रार्थना/आशीः (रक्षतु, भवतु) ।",
        "hi": "मध्यम पुरुष में सीधा आदेश (पश्य, उत्तिष्ठ) और प्रथम पुरुष में प्रार्थना (रक्षतु, अभिनन्दतु) ।",
        "kn": "ಮಧ್ಯಮ ಪುರುಷದಲ್ಲಿ ಆಜ್ಞೆ (ಪಶ್ಯ, ಉತ್ತಿಷ್ಠ); ಪ್ರಥಮ ಪುರುಷದಲ್ಲಿ ಪ್ರಾರ್ಥನೆ (ರಕ್ಷತು)."
      },
      "howToSpot": {
        "en": "3rd Sg ends in -तु / -ताम् (रक्षतु); 2nd Sg P. is bare stem (पश्य, उत्तिष्ठ, चोदय), A. ends in -स्व (पूजयस्व); 1st Sg ends in -आनि (पठानि).",
        "dev": "प्र.पु. -तु/-न्तु; म.पु. -अ/-स्व; उ.पु. -आनि ।",
        "hi": "प्र.पु. -तु/-न्तु, म.पु. (पश्य/उत्तिष्ठ/-स्व), उ.पु. -आनि ।",
        "kn": "ಪ್ರ.ಪು. -ತು/-ಂತು, ಮ.ಪು. (ಪಶ್ಯ/-ಸ್ವ), ಉ.ಪು. -ಆನಿ."
      },
      "examples": [
        {
          "dev": "पश्य",
          "gloss": {
            "en": "Behold! (Imperative Loṭ · 2nd Sg)",
            "dev": "लोट् म.पु. एक.",
            "hi": "देखो! (लोट्)",
            "kn": "ನೋಡು! (ಲೋಟ್)"
          },
          "key": "1.3"
        },
        {
          "dev": "समाचर",
          "gloss": {
            "en": "Perform! (Imperative Loṭ · 2nd Sg)",
            "dev": "लोट् म.पु. एक.",
            "hi": "आचरण करो! (लोट्)",
            "kn": "ಆಚರಿಸು! (ಲೋಟ್)"
          },
          "key": "3.19"
        },
        {
          "dev": "व्रज",
          "gloss": {
            "en": "Take refuge! (Imperative Loṭ · 2nd Sg)",
            "dev": "लोट् म.पु. एक.",
            "hi": "शरण में आओ! (लोट्)",
            "kn": "ಶರಣು ಹೊಂದು! (ಲೋಟ್)"
          },
          "key": "18.66"
        }
      ],
      "related": [
        "lakara",
        "vidhiling",
        "purusha"
      ],
      "filter": {
        "field": "lakara",
        "value": "लोट्"
      }
    },
    {
      "id": "vidhiling",
      "cat": "verbal",
      "dev": "विधिलिङ् लकारः",
      "iast": "Vidhiliṅ (Optative · \"Should / Might\")",
      "title": {
        "en": "Vidhiliṅ Lakāra (Optative / Potential · \"Should / Ought\")",
        "dev": "विधिलिङ् लकारः (विधिः · सम्भावना)",
        "hi": "विधिलिङ् लकार (चाहिए / संभावना)",
        "kn": "ವಿಧಿಲಿಙ್ ಲಕಾರ (ಮಾಡಬೇಕು / ಸಂಭಾವನೆ)"
      },
      "etymology": {
        "en": "विधिनिमन्त्रणामन्त्रणाधीष्टसम्प्रश्नप्रार्थनेषु लिङ् (Pāṇ. 3.3.161) — expresses ethical advice (\"one should…\"), potential (\"would/might\"), and gentle wishes.",
        "dev": "उपदेशे, कर्तव्ये, सम्भावनायां च विधिलिङ् लकारः ।",
        "hi": "कर्तव्य, नीति-उपदेश («चाहिए») और संभावना व्यक्त करता है ।",
        "kn": "ಕರ್ತವ್ಯ, ಉಪದೇಶ («ಮಾಡಬೇಕು») ಮತ್ತು ಸಂಭಾವನೆಯನ್ನು ತಿಳಿಸುತ್ತದೆ."
      },
      "plain": {
        "en": "The signature mood of Sanskrit Subhāṣitas & wisdom maxims: इच्छेत् (\"one should seek\"), कुर्यात् (\"one should do\"), न प्रकाशयेत् (\"one should not reveal\").",
        "dev": "सुभाषितेषु अत्यन्तं प्रयुक्तः — इच्छेत्, कुर्यात्, भवेत्, न प्रकाशयेत् ।",
        "hi": "सुभाषितों में खूब प्रयुक्त: इच्छेत् (इच्छा करनी चाहिए), कुर्यात् (करना चाहिए), भवेत् (हो) ।",
        "kn": "ಸುಭಾಷಿತಗಳಲ್ಲಿ ಬಹಳ ಸಾಮಾನ್ಯ: ಇಚ್ಛೇತ್ (ಬಯಸಬೇಕು), ಕುರ್ಯಾತ್ (ಮಾಡಬೇಕು), ಭವೇತ್."
      },
      "howToSpot": {
        "en": "Look for -एत् / -एयुः / -यात् (P.) or -एत (A.): इच्छेत्, भवेत्, कुर्यात्.",
        "dev": "चिह्नानि — -एत्, -एयुः, -यात् (प.) / -एत (आ.) ।",
        "hi": "अंत में -एत् / -यात् (इच्छेत्, भवेत्, कुर्यात्) ।",
        "kn": "ಕೊನೆಯಲ್ಲಿ -ಏತ್ / -ಯಾತ್ (ಇಚ್ಛೇತ್, ಭವೇತ್, ಕುರ್ಯಾತ್)."
      },
      "examples": [
        {
          "dev": "उद्धरेत्",
          "gloss": {
            "en": "one should uplift (Optative · 3rd Sg)",
            "dev": "विधिलिङ् प्र.पु. एक.",
            "hi": "ऊपर उठाना चाहिए (विधिलिङ्)",
            "kn": "ಉದ್ಧರಿಸಬೇಕು (ವಿಧಿಲಿಙ್)"
          },
          "key": "6.5"
        },
        {
          "dev": "न अवसादयेत्",
          "gloss": {
            "en": "one should not degrade (Optative · 3rd Sg)",
            "dev": "विधिलिङ् प्र.पु. एक.",
            "hi": "नहीं गिराना चाहिए (विधिलिङ्)",
            "kn": "ಕುಗ್ಗಿಸಬಾರದು (ವಿಧಿಲಿಙ್)"
          },
          "key": "6.5"
        }
      ],
      "related": [
        "lakara",
        "lot"
      ],
      "filter": {
        "field": "lakara",
        "value": "विधिलिङ्"
      }
    },
    {
      "id": "purusha",
      "cat": "verbal",
      "dev": "पुरुषः",
      "iast": "Puruṣa (Grammatical Person)",
      "title": {
        "en": "Puruṣa (Grammatical Person: 3rd · 2nd · 1st)",
        "dev": "पुरुषः (प्रथम · मध्यम · उत्तम)",
        "hi": "पुरुष (प्रथम · मध्यम · उत्तम)",
        "kn": "ಪುರುಷ (ಪ್ರಥಮ · ಮಧ್ಯಮ · ಉತ್ತಮ)"
      },
      "etymology": {
        "en": "CAREFUL — Sanskrit orders Persons in the REVERSE of English! प्रथमपुरुषः (Prathama = 3rd: he/she/they), मध्यमपुरुषः (Madhyama = 2nd: you), उत्तमपुरुषः (Uttama = 1st: I/we).",
        "dev": "प्रथमपुरुषः (सः/सा/ते), मध्यमपुरुषः (त्वम्/युवाम्/यूयम्), उत्तमपुरुषः (अहम्/आवाम्/वयम्) ।",
        "hi": "ध्यान दें! संस्कृत में क्रम अंग्रेज़ी से उल्टा है: प्रथम पुरुष = वह/वे (३rd), मध्यम = तुम (२nd), उत्तम = मैं/हम (१st) ।",
        "kn": "ಗಮನಿಸಿ! ಸಂಸ್ಕೃತದ ಕ್ರಮ ಇಂಗ್ಲಿಷ್‌ಗಿಂತ ವಿರುದ್ಧ: ಪ್ರಥಮ = ಅವನು/ಅವರು (೩), ಮಧ್ಯಮ = ನೀನು (೨), ಉತ್ತಮ = ನಾನು/ನಾವು (೧)."
      },
      "plain": {
        "en": "Why is \"I\" called Uttama (\"highest/last\")? In polite Indian tradition, you mention others first (Prathama), your listener next (Madhyama), and yourself last (Uttama)! Also check Appendix §2: अहम् always wins over any other subject (अहं रामश्च पठावः)!",
        "dev": "अन्यः प्रथमः, श्रोता मध्यमः, वक्ता (अहम्) उत्तमः । परिशिष्ट §२ — अहम् + अन्यः = उत्तमपुरुषः !",
        "hi": "भारतीय शिष्टाचार में पहले अन्य (प्रथम), फिर श्रोता (मध्यम), और अंत में स्वयं (उत्तम)! परिशिष्ट §२: अहम् के साथ सदैव उत्तम पुरुष ।",
        "kn": "ಮೊದಲು ಇತರರು (ಪ್ರಥಮ), ನಂತರ ಕೇಳುವವರು (ಮಧ್ಯಮ), ಕೊನೆಯಲ್ಲಿ ತಾನು (ಉತ್ತಮ). ಅಹಮ್ ಇದ್ದಾಗ ಸದಾ ಉತ್ತಮ ಪುರುಷ!"
      },
      "howToSpot": {
        "en": "Uttama (I/we) loves -मि/-वः/-मः; Madhyama (you) loves -सि/-थः/-थ; Prathama (he/they) loves -ति/-तः/-अन्ति.",
        "dev": "उत्तमः (-मि/-वः/-मः), मध्यमः (-सि/-थः/-थ), प्रथमः (-ति/-तः/-अन्ति) ।",
        "hi": "उत्तम (-मि/-वः/-मः), मध्यम (-सि/-थः/-थ), प्रथम (-ति/-तः/-अन्ति) ।",
        "kn": "ಉತ್ತಮ (-ಮಿ/-ವಃ/-ಮಃ), ಮಧ್ಯಮ (-ಸಿ/-ಥಃ/-ಥ), ಪ್ರಥಮ (-ತಿ/-ತಃ/-ಅಂತಿ)."
      },
      "examples": [
        {
          "dev": "सम्भवामि (1st · Uttama)",
          "gloss": {
            "en": "I manifest (1st person speaker)",
            "dev": "उत्तमपुरुषः (अहम्)",
            "hi": "उत्तम पुरुष (मैं)",
            "kn": "ಉತ್ತಮ ಪುರುಷ (ನಾನು)"
          },
          "key": "4.8"
        },
        {
          "dev": "समाचर (2nd · Madhyama)",
          "gloss": {
            "en": "perform (2nd person listener)",
            "dev": "मध्यमपुरुषः (त्वम्)",
            "hi": "मध्यम पुरुष (तुम)",
            "kn": "ಮಧ್ಯಮ ಪುರುಷ (ನೀನು)"
          },
          "key": "3.19"
        },
        {
          "dev": "आप्नोति (3rd · Prathama)",
          "gloss": {
            "en": "attains (3rd person subject)",
            "dev": "प्रथमपुरुषः (सः)",
            "hi": "प्रथम पुरुष (वह)",
            "kn": "ಪ್ರಥಮ ಪುರುಷ (ಅವನು)"
          },
          "key": "3.19"
        }
      ],
      "related": [
        "tinganta",
        "vacana",
        "lakara"
      ]
    },
    {
      "id": "pada",
      "cat": "verbal",
      "dev": "पदम् (परस्मैपद / आत्मनेपद)",
      "iast": "Pada (Parasmaipada / Ātmanepada)",
      "title": {
        "en": "Pada (Parasmaipada vs. Ātmanepada Verb Endings)",
        "dev": "पदम् (परस्मैपदम् · आत्मनेपदम् · उभयपदम्)",
        "hi": "पद (परस्मैपद · आत्मनेपद · उभयपद)",
        "kn": "ಪದ (ಪರಸ್ಮೈಪದ · ಆತ್ಮನೇಪದ · ಉಭಯಪದ)"
      },
      "etymology": {
        "en": "परस्मै पदम् = \"word for another\" (-ति endings); आत्मने पदम् = \"word for oneself\" (-ते endings); उभयपदम् = root that can take BOTH!",
        "dev": "परस्मैपदम् (-ति/-तः/-अन्ति), आत्मनेपदम् (-ते/-एते/-अन्ते), उभयपदम् (उभयथापि चलति) ।",
        "hi": "परस्मैपद («दूसरे के लिए» -ति रूप), आत्मनेपद («अपने लिए» -ते रूप), उभयपद (दोनों रूप) ।",
        "kn": "ಪರಸ್ಮೈಪದ (-ತಿ ರೂಪ), ಆತ್ಮನೇಪದ (-ತೇ ರೂಪ), ಉಭಯಪದ (ಎರಡೂ ರೂಪಗಳಲ್ಲಿ ನಡೆಯುವ ಧಾತು)."
      },
      "plain": {
        "en": "Every active Sanskrit verb belongs to Parasmaipada (P.: भवति, गच्छति), Ātmanepada (A.: उदयते, वर्तते, भाषते), or Ubhayapada (U.: करोति / कुरुते). In Passive Voice (Karmaṇi), ALL roots automatically take Ātmanepada endings (-ते)!",
        "dev": "प्रत्येकं धातुः परस्मैपदी (पर.), आत्मनेपदी (आ.), उभयपदी (उ.) वा भवति । कर्मणि प्रयोगे तु सर्वे धातवः आत्मनेपदिनः भवन्ति !",
        "hi": "हर धातु की अपनी श्रेणी होती है (शब्दकोश में पर., आ., उ. से चिह्नित) । कर्मवाच्य में सभी धातुएँ आत्मनेपद (-ते) ही लेती हैं!",
        "kn": "ಪ್ರತಿ ಧಾತುವಿಗೂ ಪರಸ್ಮೈಪದ (ಪ.), ಆತ್ಮನೇಪದ (ಆ.), ಅಥವಾ ಉಭಯಪದ (ಉ.) ಗುರುತು ಇರುತ್ತದೆ. ಕರ್ಮಣಿ ಪ್ರಯೋಗದಲ್ಲಿ ಎಲ್ಲಾ ಧಾತುಗಳೂ ಆತ್ಮನೇಪದ (-ತೇ) ಪಡೆಯುತ್ತವೆ!"
      },
      "howToSpot": {
        "en": "Compare Gītā verbs: भवति / संभवामि (Parasmaipada) vs. अकुर्वत / वर्तते / जायते (Ātmanepada). Tap any verb card to open its full 3×3 Dhātu-rūpa chart!",
        "dev": "गीतायां पश्यतु — भवति / संभवामि (पर.) तथा अकुर्वत / वर्तते / जायते (आ.) ।",
        "hi": "गीता में तुलना करें: भवति/संभवामि (परस्मैपद) तथा अकुर्वत/वर्तते/जायते (आत्मनेपद) ।",
        "kn": "ಗೀತೆಯಲ್ಲಿ ಹೋಲಿಸಿ: ಭವತಿ / ಸಂಭವಾಮಿ (ಪರಸ್ಮೈಪದ) ಹಾಗೂ ಅಕುರ್ವತ / ವರ್ತತೇ / ಜಾಯತೇ (ಆತ್ಮನೇಪದ)."
      },
      "examples": [
        {
          "dev": "सम्भवामि (Parasmai)",
          "gloss": {
            "en": "Parasmaipada ending (-आमि)",
            "dev": "परस्मैपदम् (-आमि)",
            "hi": "परस्मैपद (-आमि)",
            "kn": "ಪರಸ್ಮೈಪದ (-ಆಮಿ)"
          },
          "key": "4.8"
        },
        {
          "dev": "अकुर्वत (Ātmane)",
          "gloss": {
            "en": "Ātmanepada ending (-अत)",
            "dev": "आत्मनेपदम् (-अत)",
            "hi": "आत्मनेपद (-अत)",
            "kn": "ಆತ್ಮನೇಪದ (-ಅತ)"
          },
          "key": "1.1"
        }
      ],
      "related": [
        "tinganta",
        "prayoga",
        "karmani",
        "gana"
      ]
    },
    {
      "id": "prayoga",
      "cat": "verbal",
      "dev": "प्रयोगः (वाच्यम्)",
      "iast": "Prayoga (Voice: Active / Passive)",
      "title": {
        "en": "Prayoga (Voice: Kartari Active vs. Karmaṇi Passive)",
        "dev": "प्रयोगः (कर्तरि · कर्मणि · भावे)",
        "hi": "प्रयोग / वाच्य (कर्तृवाच्य · कर्मवाच्य · भाववाच्य)",
        "kn": "ಪ್ರಯೋಗ (ಕರ್ತರಿ · ಕರ್ಮಣಿ · ಭಾವೇ)"
      },
      "etymology": {
        "en": "Three voices in Sanskrit: कर्तरि (Active — verb agrees with Subject), कर्मणि (Passive — verb agrees with Object), भावे (Impersonal passive of intransitive verbs).",
        "dev": "कर्तरि (कर्ता प्रथमायां, कर्म द्वितीयायाम्), कर्मणि (कर्ता तृतीयायां, कर्म प्रथमायाम्), भावे (अकर्मके कर्मणि) ।",
        "hi": "कर्तरि (कर्ता प्रथमा में), कर्मणि (कर्ता तृतीया में, कर्म प्रथमा में + «य» प्रत्यय), भावे (अकर्मक कर्मवाच्य) ।",
        "kn": "ಕರ್ತರಿ (ಕರ್ತೃ ಪ್ರಥಮಾದಲ್ಲಿ), ಕರ್ಮಣಿ (ಕರ್ತೃ ತೃತೀಯಾದಲ್ಲಿ, ಕರ್ಮ ಪ್ರಥಮಾದಲ್ಲಿ + «ಯ» ಪ್ರತ್ಯಯ)."
      },
      "plain": {
        "en": "Active (Kartari): सः (1st) कर्म (2nd) करोति (\"He does action\"). Passive (Karmaṇi): तेन (3rd) कर्म (1st) क्रियते (\"By him action is done\"). Notice how the subject drops to 3rd case and the object promotes to 1st case!",
        "dev": "कर्तरि — सः कर्म करोति । कर्मणि — तेन कर्म क्रियते । भावे — तेन स्थीयते ।",
        "hi": "कर्तृवाच्य: सः कर्म करोति । कर्मवाच्य: तेन कर्म क्रियते ।",
        "kn": "ಕರ್ತರಿ — ಸಃ ಕರ್ಮ ಕರೋತಿ. ಕರ್ಮಣಿ — ತೇನ ಕರ್ಮ ಕ್ರಿಯತೇ."
      },
      "howToSpot": {
        "en": "Passive adds -य- before Ātmanepada endings (-यते / -यन्ते): गृह्यते, दुह्यते, उपयुज्यन्ते, पूज्यते! See Appendix §3 for 10 full Passive conjugations.",
        "dev": "कर्मणि प्रयोगे धातोः परं «य» + आत्मनेपदम् (गृह्यते, पूज्यते, क्रियते) । परिशिष्ट §३ पश्यतु ।",
        "hi": "कर्मवाच्य की पहचान: धातु + «य» + ते/अन्ते (गृह्यते, पूज्यते, क्रियते) । परिशिष्ट §३ देखें!",
        "kn": "ಕರ್ಮಣಿ ಗುರುತು: ಧಾತು + «ಯ» + ತೇ/ಅಂತೇ (ಗೃಹ್ಯತೇ, ಪೂಜ್ಯತೇ, ಕ್ರಿಯತೇ). ಅನುಬಂಧ §೩ ನೋಡಿ!"
      },
      "examples": [
        {
          "dev": "हन्यते",
          "gloss": {
            "en": "is slain (Passive Karmaṇi · Present)",
            "dev": "कर्मणि लट्",
            "hi": "मारा जाता है (कर्मवाच्य)",
            "kn": "ಕೊಲ್ಲಲ್ಪಡುತ್ತಾನೆ (ಕರ್ಮಣಿ)"
          },
          "key": "2.20"
        },
        {
          "dev": "उच्यते",
          "gloss": {
            "en": "is called / said (Passive Karmaṇi · Present)",
            "dev": "कर्मणि लट्",
            "hi": "कहा जाता है (कर्मवाच्य)",
            "kn": "ಎನ್ನಲ್ಪಡುತ್ತದೆ (ಕರ್ಮಣಿ)"
          },
          "key": "2.55"
        }
      ],
      "related": [
        "tinganta",
        "pada",
        "prathama",
        "trtiya",
        "karmani"
      ]
    },
    {
      "id": "karmani",
      "cat": "verbal",
      "dev": "कर्मणि प्रयोगः",
      "iast": "Karmaṇi (Passive Voice)",
      "title": {
        "en": "Karmaṇi Prayoga (Passive Voice · -य- Marker)",
        "dev": "कर्मणि प्रयोगः (य-प्रत्ययः)",
        "hi": "कर्मवाच्य (कर्मणि प्रयोग)",
        "kn": "ಕರ್ಮಣಿ ಪ್ರಯೋಗ"
      },
      "etymology": {
        "en": "Formula (Pāṇ. 3.1.67 सार्वधातुके यक्): Agent in 3rd Case + Object in 1st Case + Dhātu + -य- + Ātmanepada ending (-ते/-न्ते). See Appendix §3 in Kośa!",
        "dev": "कर्तरि तृतीया + कर्मणि प्रथमा + धातुः + यक् (-य-) + आत्मनेपदम् (सार्वधातुके यक् ३.१.६७) ।",
        "hi": "कर्ता तृतीया में + कर्म प्रथमा में + धातु + यक् (-य-) + आत्मनेपद प्रत्यय (-ते/-न्ते) ।",
        "kn": "ಕರ್ತೃ ತೃತೀಯಾದಲ್ಲಿ + ಕರ್ಮ ಪ್ರಥಮಾದಲ್ಲಿ + ಧಾತು + ಯಕ್ (-ಯ-) + ಆತ್ಮನೇಪದ (-ತೇ/-ಂತೇ)."
      },
      "plain": {
        "en": "Very common in the Bhagavad Gītā for timeless philosophical definitions! Instead of \"People call him a sthita-prajña\", the Gītā says स्थितप्रज्ञस्तदोच्यते (\"Then he is called steady-minded\") — shifting focus onto the subject being defined.",
        "dev": "भगवद्गीतायां लक्षणवाक्येषु कर्मणिप्रयोगः बहुशः दृश्यते — यथा उच्यते, हन्यते, दृश्यते, स्मृतः ।",
        "hi": "भगवद्गीता की परिभाषाओं में कर्मवाच्य बहुत प्रयुक्त होता है — जैसे उच्यते (कहा जाता है), हन्यते (मारा जाता है), दृश्यते (दिखता है) ।",
        "kn": "ಭಗವದ್ಗೀತೆಯ ಲಕ್ಷಣವಾಕ್ಯಗಳಲ್ಲಿ ಕರ್ಮಣಿ ಪ್ರಯೋಗ ಬಹಳಷ್ಟಿದೆ — ಉದಾ: ಉಚ್ಯತೇ, ಹನ್ಯತೇ, ದೃಶ್ಯತೇ."
      },
      "howToSpot": {
        "en": "Look for -यते (Sg) or -यन्ते (Pl) — especially when the agent appears in 3rd case (तैः, सीतया, सुपुत्रेण)!",
        "dev": "-यते / -यन्ते इति अन्ताः, कर्ता च तृतीयायाम् ।",
        "hi": "अंत में -यते / -यन्ते और कर्ता तृतीया विभक्ति में ।",
        "kn": "ಕೊನೆಯಲ್ಲಿ -ಯತೇ / -ಯಂತೇ ಮತ್ತು ಕರ್ತೃ ತೃತೀಯಾ ವಿಭಕ್ತಿಯಲ್ಲಿ."
      },
      "examples": [
        {
          "dev": "हन्यते (हन्यमाने शरीरे)",
          "gloss": {
            "en": "is not slain when the body is slain (Passive)",
            "dev": "कर्मणि लट् (√हन् + यक्)",
            "hi": "नहीं मारा जाता (कर्मवाच्य)",
            "kn": "ಕೊಲ್ಲಲ್ಪಡುವುದಿಲ್ಲ (ಕರ್ಮಣಿ)"
          },
          "key": "2.20"
        },
        {
          "dev": "उच्यते (स्थितप्रज्ञः)",
          "gloss": {
            "en": "then he is called steady-minded (√वच् → उच्यते)",
            "dev": "कर्मणि लट् (√वच् + यक्)",
            "hi": "स्थितप्रज्ञ कहा जाता है",
            "kn": "ಸ್ಥಿತಪ್ರಜ್ಞನೆಂದು ಹೇಳಲ್ಪಡುತ್ತಾನೆ"
          },
          "key": "2.55"
        }
      ],
      "related": [
        "prayoga",
        "pada",
        "trtiya",
        "prathama"
      ],
      "filter": {
        "field": "prayoga",
        "value": "कर्मणि (Passive)"
      }
    },
    {
      "id": "nijanta",
      "cat": "verbal",
      "dev": "णिजन्तः",
      "iast": "Ṇijanta (Causal Verb)",
      "title": {
        "en": "Ṇijanta (Causal Verb · \"Causes someone to…\")",
        "dev": "णिजन्तः (प्रेरणार्थकक्रिया)",
        "hi": "णिजन्त (प्रेरणार्थक क्रिया)",
        "kn": "ಣಿಜಂತ (ಪ್ರೇರಣಾರ್ಥಕ ಕ್ರಿಯಾಪದ)"
      },
      "etymology": {
        "en": "णिच् (causative suffix -अय्- with vowel strengthening, Pāṇ. 3.1.26) + अन्त = \"causing someone else to perform the action\".",
        "dev": "णिच्-प्रत्ययः (-अय-) अन्ते यस्य तत् णिजन्तम् — प्रेरणार्थिका क्रिया (हेतुमति च ३.१.२६) ।",
        "hi": "णिच् प्रत्यय (-अय-) जुड़कर बनी प्रेरणार्थक क्रिया — किसी से काम करवाना ।",
        "kn": "ಣಿಚ್ ಪ್ರತ್ಯಯ (-ಅಯ-) ಸೇರಿ ಆಗುವ ಪ್ರೇರಣಾರ್ಥಕ ಕ್ರಿಯೆ — ಬೇರೆಯವರಿಂದ ಮಾಡಿಸುವುದು."
      },
      "plain": {
        "en": "Turns a simple action into \"cause to do\": √मुच् (be free) → मोक्षयिष्यामि (I shall cause to be free = liberate), √सद् (sink) → अवसादयेत् (cause to sink = degrade), √दृश् (see) → दर्शयामास (caused to see = revealed).",
        "dev": "नश्यति → नाशयति; प्रबुध्यते → प्रबोधयति; विकसति → विकासयति; पठति → पाठयति ।",
        "hi": "नश्यति → नाशयति (नष्ट करता है), प्रबुध्यते → प्रबोधयति (जगाता है), पठति → पाठयति (पढ़ाता है) ।",
        "kn": "ಸರಳ ಕ್ರಿಯೆಯನ್ನು ಪ್ರೇರಣಾರ್ಥಕವಾಗಿಸುತ್ತದೆ: √ಮುಚ್ → ಮೋಕ್ಷಯಿಷ್ಯಾಮಿ (ಮುಕ್ತಗೊಳಿಸುವೆನು), √ಸದ್ → ಅವಸಾದಯೇತ್ (ಕುಗ್ಗಿಸಬಾರದು), √ದೃಶ್ → ದರ್ಶಯಾಮಾಸ (ತೋರಿಸಿದನು)."
      },
      "howToSpot": {
        "en": "Look for a strengthened root vowel + -अयति (-ayati): नाशयति, प्रबोधयति, विकासयति, पाठयति, दर्शयति, कारयित्वा.",
        "dev": "धातुस्वरस्य वृद्धिः/गुणः + -अयति (नाशयति, पाठयति, दर्शयति) ।",
        "hi": "धातु के स्वर में वृद्धि/गुण + «-अयति» (नाशयति, पाठयति, दर्शयति) ।",
        "kn": "ಧಾತು ಸ್ವರದ ಗುಣ/ವೃದ್ಧಿ + «-ಅಯತಿ»."
      },
      "examples": [
        {
          "dev": "अवसादयेत्",
          "gloss": {
            "en": "should cause to sink / degrade (√सद् + णिच्)",
            "dev": "अव + √सद् + णिच् (विधिलिङ्)",
            "hi": "नीचे गिराए (प्रेरणार्थक)",
            "kn": "ಕುಗ್ಗಿಸಬಾರದು (ಣಿಜಂತ)"
          },
          "key": "6.5"
        },
        {
          "dev": "मोक्षयिष्यामि",
          "gloss": {
            "en": "I shall liberate (√मुच्/मोक्ष् + णिच् + लृट्)",
            "dev": "√मोक्ष् + णिच् + लृट्",
            "hi": "मुक्त कर दूँगा (प्रेरणार्थक)",
            "kn": "ಮುಕ್ತಗೊಳಿಸುವೆನು (ಣಿಜಂತ)"
          },
          "key": "18.66"
        }
      ],
      "related": [
        "dhatu",
        "tinganta",
        "pratyaya"
      ],
      "filter": {
        "field": "krdanta",
        "value": "nijanta"
      }
    },
    {
      "id": "upasarga",
      "cat": "verbal",
      "dev": "उपसर्गः",
      "iast": "Upasarga (Verbal Prefix)",
      "title": {
        "en": "Upasarga (The 22 Verbal Prefixes)",
        "dev": "उपसर्गः (प्रादयः २२)",
        "hi": "उपसर्ग (२२ क्रिया-पूर्वसर्ग)",
        "kn": "ಉಪಸರ್ಗ (೨೨ ಕ್ರಿಯಾ ಪೂರ್ವಪ್ರತ್ಯಯಗಳು)"
      },
      "etymology": {
        "en": "उपसृज्यन्ते धातोः समीपे इति उपसर्गाः — 22 prefixes (प्र, परा, अप, सम्, अनु, अव, निस्, निर्, दुस्, दुर्, वि, आ, नि, अधि, अपि, अति, सु, उत्, अभि, प्रति, परि, उप) placed BEFORE a verb root.",
        "dev": "उपसर्गेण धात्वर्थः बलादन्यत्र नीयते । प्रहाराहारसंहारविहारपरिहारवत् ॥",
        "hi": "धातु से पहले जुड़कर अर्थ को बदलने या विशिष्ट बनाने वाले २२ उपसर्ग (प्र, परा, अनु, अव, वि, आ, उत्, प्रति आदि) ।",
        "kn": "ಧಾತುವಿನ ಹಿಂದೆ ಸೇರಿ ಅರ್ಥವನ್ನು ಬದಲಿಸುವ ಅಥವಾ ವಿಶೇಷಗೊಳಿಸುವ ೨೨ ಉಪಸರ್ಗಗಳು (ಪ್ರ, ಪರಾ, ಸಮ್, ಅನು, ಅವ, ವಿ, ಆ, ಉತ್, ಪ್ರತಿ ಇತ್ಯಾದಿ)."
      },
      "plain": {
        "en": "One root + different Upasargas = a whole family of meanings! Two or more Upasargas can stack together (like सम् + अव + इताः = समवेताः in BG 1.1, or उप + सम् + गम्य = उपसङ्गम्य in BG 1.2).",
        "dev": "एकेनैव धातुना भिन्नोपसर्गैः भिन्नार्थाः जायन्ते — यथा नी (नयति) → आ+नी (आनयति), प्रति+आ+नी (प्रत्यानयति); सम् + आ + गतः = समागतः !",
        "hi": "एक ही धातु में अलग-अलग उपसर्ग जुड़कर नए अर्थ बनाते हैं: नी (ले जाना) → आनयति (लाता है), प्रत्यानयति (वापस लाता है); तथा दो उपसर्ग एक साथ भी जुड़ते हैं (सम् + आ + गतः = समागतः)।",
        "kn": "ಒಂದೇ ಧಾತುವಿಗೆ ಬೇರೆ ಬೇರೆ ಉಪಸರ್ಗ ಸೇರಿದಾಗ ಬೇರೆ ಅರ್ಥ ಬರುತ್ತದೆ: ನೀ (ಕೊಂಡೊಯ್ಯು) → ಆನಯತಿ (ತರು), ಪ್ರತ್ಯಾನಯತಿ (ಹಿಂದಿರುಗಿ ತರು); ಎರಡು ಉಪಸರ್ಗಗಳು ಒಟ್ಟಿಗೂ ಸೇರಬಹುದು (ಸಮ್ + ಆ + ಗತಃ = ಸಮಾಗತಃ)."
      },
      "howToSpot": {
        "en": "Watch two big rules: (1) In Past Laṅ, अ- sits BETWEEN prefix & root (निर् + अ + गच्छत् = निरगच्छत्); (2) With a prefix, gerund uses -य (ल्यप्) instead of -त्वा (प्रबुध्य, उपविश्य)!",
        "dev": "द्वौ नियमौ — (१) लङि उपसर्ग-धात्वोः मध्ये अ-आगमः; (२) उपसर्गयुक्ते धातोः क्त्वा स्थाने ल्यप् (-य) ।",
        "hi": "दो बड़े नियम: (१) लङ् में «अ-» उपसर्ग के बाद लगता है; (२) उपसर्ग होने पर «क्त्वा» की जगह «ल्यप्» (-य) आता है!",
        "kn": "ಎರಡು ಮುಖ್ಯ ನಿಯಮಗಳು: (೧) ಲಙ್ ಭೂತಕಾಲದಲ್ಲಿ «ಅ» ಉಪಸರ್ಗದ ನಂತರ ಬರುತ್ತದೆ; (೨) ಉಪಸರ್ಗ ಇದ್ದಾಗ ಕ್ತ್ವಾ ಬದಲು ಲ್ಯಪ್ (-ಯ)!"
      },
      "examples": [
        {
          "dev": "समवेताः (सम् + अव + इताः)",
          "gloss": {
            "en": "Double Upasarga: assembled together",
            "dev": "द्वि-उपसर्गयोगः",
            "hi": "दो उपसर्ग एक साथ: एकत्रित",
            "kn": "ಎರಡು ಉಪಸರ್ಗಗಳು: ಒಟ್ಟಾಗಿ ಸೇರಿದವರು"
          },
          "key": "1.1"
        },
        {
          "dev": "परित्यज्य (परि + त्यज्य)",
          "gloss": {
            "en": "completely renouncing (परि intensifies √त्यज्)",
            "dev": "परि-उपसर्गः + √त्यज्",
            "hi": "पूर्णतः त्यागकर",
            "kn": "ಸಂಪೂರ್ಣವಾಗಿ ತ್ಯಜಿಸಿ"
          },
          "key": "18.66"
        }
      ],
      "related": [
        "dhatu",
        "lyap",
        "lang",
        "avyaya"
      ],
      "learnStep": 5,
      "learnLabel": {
        "en": "Explore All 22 Upasargas Across All 18 Chapters →",
        "dev": "सर्वेषु १८ अध्यायेषु २२ उपसर्गान् पश्यतु →",
        "hi": "सभी १८ अध्यायों में २२ उपसर्ग देखें →",
        "kn": "ಎಲ್ಲಾ ೧೮ ಅಧ್ಯಾಯಗಳಲ್ಲಿ ೨೨ ಉಪಸರ್ಗಗಳನ್ನು ನೋಡಿ →"
      },
      "filter": {
        "field": "krdanta",
        "value": "upasarga"
      }
    },
    {
      "id": "pratyaya",
      "cat": "pratyaya",
      "dev": "प्रत्ययः",
      "iast": "Pratyaya (Suffix)",
      "title": {
        "en": "Pratyaya (Grammatical Suffix)",
        "dev": "प्रत्ययः (कृत् · तद्धित · सुप् · तिङ्)",
        "hi": "प्रत्यय (कृत् · तद्धित · स्त्री · सुप् · तिङ्)",
        "kn": "ಪ್ರತ್ಯಯ (ಕೃತ್ · ತದ್ಧಿತ · ಸುಪ್ · ತಿಙ್)"
      },
      "etymology": {
        "en": "प्रत्ययः परश्च (Pāṇ. 3.1.1–2) — a suffix attached AFTER a root (Kṛt / Tiṅ) or noun stem (Taddhita / Sup / Strī).",
        "dev": "धातोः परं कृत्-तिङ्-प्रत्ययाः; प्रातिपदिकात् परं तद्धित-सुप्-स्त्रीप्रत्ययाः योज्यन्ते ।",
        "hi": "धातु के बाद जुड़ने वाले «कृत्/तिङ्» तथा संज्ञा के बाद जुड़ने वाले «तद्धित/सुप्» प्रत्यय ।",
        "kn": "ಧಾತುವಿನ ನಂತರ ಸೇರುವ ಕೃತ್/ತಿಙ್ ಮತ್ತು ನಾಮಪದದ ನಂತರ ಸೇರುವ ತದ್ಧಿತ/ಸುಪ್ ಪ್ರತ್ಯಯಗಳು."
      },
      "plain": {
        "en": "Pratyayas are Sanskrit's word-building toolkit! Kṛt suffixes turn verbs into participles/gerunds/nouns (श्रुत्वा, कर्तुम्, दत्तवान्, विक्रेतृ); Taddhita suffixes turn nouns into new nouns/adjectives (रश्मि → रश्मिमत् \"having rays\", लोष्ट → लोष्टवत् \"like earth\").",
        "dev": "प्रत्ययैः नवशब्दाः निर्मीयन्ते — कृत् (श्रुत्वा, कर्तुम्, दत्तवान्), तद्धितः (रश्मिमत्, लोष्टवत्, आरोग्यम्) ।",
        "hi": "प्रत्यय नए शब्द बनाते हैं: कृत् (श्रुत्वा, कर्तुम्, दत्तवान्) और तद्धित (रश्मिमत्, लोष्टवत्, आरोग्यम्) ।",
        "kn": "ಪ್ರತ್ಯಯಗಳಿಂದ ಹೊಸ ಪದಗಳು ನಿರ್ಮಾಣವಾಗುತ್ತವೆ: ಕೃತ್ (ಶ್ರುತ್ವಾ, ಕರ್ತುಮ್, ದತ್ತವಾನ್), ತದ್ಧಿತ (ರಶ್ಮಿಮತ್, ಲೋಷ್ಟವತ್)."
      },
      "howToSpot": {
        "en": "Tap any key suffix below to see how it works:",
        "dev": "अधः प्रमुखप्रत्ययान् स्पृशतु —",
        "hi": "नीचे दिए गए प्रमुख प्रत्ययों पर क्लिक करें:",
        "kn": "ಕೆಳಗಿನ ಪ್ರಮುಖ ಪ್ರತ್ಯಯಗಳನ್ನು ಒತ್ತಿ ನೋಡಿ:"
      },
      "examples": [
        {
          "dev": "युयुत्सवः",
          "gloss": {
            "en": "desirous of fighting (√युध् + सन् desiderative + उ)",
            "dev": "सन्-प्रत्ययः (इच्छार्थः)",
            "hi": "युद्ध के इच्छुक (सन् प्रत्यय)",
            "kn": "ಯುದ್ಧಕ್ಕೆ ಇಚ್ಛಿಸುವವರು (ಸನ್ ಪ್ರತ್ಯಯ)"
          },
          "key": "1.1"
        },
        {
          "dev": "कर्तव्यानि",
          "gloss": {
            "en": "ought to be performed (√कृ + तव्यत् · Pl)",
            "dev": "कृत्य-प्रत्ययः (तव्यत् · बहु.)",
            "hi": "करने योग्य (तव्यत् · बहु.)",
            "kn": "ಮಾಡತಕ್ಕವುಗಳು (ತವ್ಯತ್ · ಬಹು.)"
          },
          "key": "18.6"
        }
      ],
      "related": [
        "ktva",
        "lyap",
        "tumun",
        "satr_sanac",
        "kta",
        "ktavatu",
        "krtya",
        "nijanta"
      ]
    },
    {
      "id": "ktva",
      "cat": "pratyaya",
      "dev": "क्त्वा प्रत्ययः",
      "iast": "Ktvā (\"Having done…\")",
      "title": {
        "en": "Ktvā Pratyaya (Prior-Action Gerund · No Prefix)",
        "dev": "क्त्वा प्रत्ययः (पूर्वकालिकक्रिया)",
        "hi": "क्त्वा प्रत्यय («...करके» · बिना उपसर्ग)",
        "kn": "ಕ್ತ್ವಾ ಪ್ರತ್ಯಯ («ಮಾಡಿ» · ಉಪಸರ್ಗ ಇಲ್ಲದೆ)"
      },
      "etymology": {
        "en": "समानकर्तृकयोः पूर्वकाले (Pāṇ. 3.4.21) — when the same subject does action A and then action B, action A takes -त्वा (if it has NO Upasarga).",
        "dev": "उपसर्गरहितात् धातोः पूर्वकालिकक्रियायां «क्त्वा» (-त्वा) प्रत्ययः — यथा श्रुत्वा, दृष्ट्वा, गृहीत्वा ।",
        "hi": "जब एक ही कर्ता दो काम करे, तो पहले काम में «-त्वा» जुड़ता है (यदि उपसर्ग न हो): श्रुत्वा (सुनकर), दृष्ट्वा (देखकर) ।",
        "kn": "ಒಂದೇ ಕರ್ತೃ ಎರಡು ಕ್ರಿಯೆ ಮಾಡಿದಾಗ ಮೊದಲ ಕ್ರಿಯೆಗೆ (ಉಪಸರ್ಗ ಇಲ್ಲದಿದ್ದರೆ) «-ತ್ವಾ» ಸೇರುತ್ತದೆ: ಶ್ರುತ್ವಾ, ದೃಷ್ಟ್ವಾ."
      },
      "plain": {
        "en": "Creates an unchanging Avyaya meaning \"having heard\" (श्रुत्वा), \"having seen\" (दृष्ट्वा), \"having spoken\" (उक्त्वा), \"having churned\" (मथित्वा).",
        "dev": "क्त्वान्तम् अव्ययं भवति — श्रुत्वा, उक्त्वा, गृहीत्वा, मथित्वा, हत्वा ।",
        "hi": "यह एक अव्यय है: श्रुत्वा (सुनकर), उक्त्वा (कहकर), गृहीत्वा (पकड़कर), हत्वा (मारकर) ।",
        "kn": "ಇದೊಂದು ಅವ್ಯಯ: ಶ್ರುತ್ವಾ (ಕೇಳಿ), ಉಕ್ತ್ವಾ (ಹೇಳಿ), ಗೃಹೀತ್ವಾ (ಹಿಡಿದು), ಹತ್ವಾ (ಕೊಂದು)."
      },
      "howToSpot": {
        "en": "Ends in -त्वा / -इत्वा / -ट्वा / -ध्वा. If there IS a prefix before the root, Sanskrit switches to Lyap (-य)!",
        "dev": "-त्वा/-इत्वा अन्तः । उपसर्गः अस्ति चेत् «ल्यप्» (-य) भवति !",
        "hi": "अंत में -त्वा/-इत्वा । यदि धातु से पहले उपसर्ग हो, तो «ल्यप्» (-य) लगता है!",
        "kn": "ಕೊನೆಯಲ್ಲಿ -ತ್ವಾ/-ಇತ್ವಾ. ಉಪಸರ್ಗ ಇದ್ದರೆ «ಲ್ಯಪ್» (-ಯ) ಬರುತ್ತದೆ!"
      },
      "examples": [
        {
          "dev": "दृष्ट्वा",
          "gloss": {
            "en": "having seen (√दृश् + क्त्वा)",
            "dev": "√दृश् + क्त्वा",
            "hi": "देखकर (क्त्वा)",
            "kn": "ನೋಡಿ (ಕ್ತ್ವಾ)"
          },
          "key": "1.2"
        },
        {
          "dev": "त्यक्त्वा",
          "gloss": {
            "en": "having abandoned (√त्यज् + क्त्वा)",
            "dev": "√त्यज् + क्त्वा",
            "hi": "त्यागकर (क्त्वा)",
            "kn": "ತ್ಯಜಿಸಿ (ಕ್ತ್ವಾ)"
          },
          "key": "2.48"
        }
      ],
      "related": [
        "lyap",
        "avyaya",
        "pratyaya"
      ],
      "filter": {
        "field": "krdanta",
        "value": "ktva"
      }
    },
    {
      "id": "lyap",
      "cat": "pratyaya",
      "dev": "ल्यप् प्रत्ययः",
      "iast": "Lyap (\"Having done…\" with Prefix)",
      "title": {
        "en": "Lyap Pratyaya (Prior-Action Gerund · With Upasarga)",
        "dev": "ल्यप् प्रत्ययः (उपसर्गयुक्ता पूर्वक्रिया)",
        "hi": "ल्यप् प्रत्यय («...करके» · उपसर्ग सहित)",
        "kn": "ಲ್ಯಪ್ ಪ್ರತ್ಯಯ («ಮಾಡಿ» · ಉಪಸರ್ಗ ಸಹಿತ)"
      },
      "etymology": {
        "en": "समासेऽनञ्पूर्वे क्त्वो ल्यप् (Pāṇ. 7.1.37) — replaces -त्वा with -य whenever the root has an Upasarga prefix!",
        "dev": "उपसर्गयुक्तात् धातोः क्त्वा-स्थाने «ल्यप्» (-य) आदेशः भवति — यथा प्रबुध्य, आरोप्य, उपविश्य, समेत्य ।",
        "hi": "जब धातु के पहले उपसर्ग हो, तो «क्त्वा» (-त्वा) के स्थान पर «ल्यप्» (-य) लगता है: प्रबुध्य (जागकर), उपविश्य (बैठकर) ।",
        "kn": "ಧಾತುವಿನ ಹಿಂದೆ ಉಪಸರ್ಗ ಇದ್ದಾಗ «ಕ್ತ್ವಾ» ಬದಲು «ಲ್ಯಪ್» (-ಯ) ಬರುತ್ತದೆ: ಪ್ರಬುಧ್ಯ, ಉಪವಿಶ್ಯ, ಆರೋಪ್ಯ."
      },
      "plain": {
        "en": "Same meaning as Ktvā (\"having done\"), and also an unchanging Avyaya — just triggered by a prefix: बुध् → प्रबुध्य, विश् → उपविश्य, गम् → अभिगम्य, स्था → प्राप्य.",
        "dev": "अर्थः क्त्वा-समानः एव — प्रबुध्य, आरोप्य, उपविश्य, विलोक्य, प्राप्य ।",
        "hi": "अर्थ क्त्वा जैसा ही («करके»), पर उपसर्ग के कारण अंत में «-य» आता है ।",
        "kn": "ಅರ್ಥ ಕ್ತ್ವಾ ತರಹವೇ («ಮಾಡಿ»), ಆದರೆ ಉಪಸರ್ಗ ಇರುವುದರಿಂದ ಕೊನೆಯಲ್ಲಿ «-ಯ» ಬರುತ್ತದೆ."
      },
      "howToSpot": {
        "en": "Starts with an Upasarga (प्र-, आ-, उप-, वि-, सम्-, अभि-) and ends in -य (or -त्य after short vowels: समेत्य, विस्तृत्य).",
        "dev": "आदौ उपसर्गः, अन्ते -य / -त्य ।",
        "hi": "शुरू में उपसर्ग और अंत में -य या -त्य ।",
        "kn": "ಮೊದಲಲ್ಲಿ ಉಪಸರ್ಗ ಮತ್ತು ಕೊನೆಯಲ್ಲಿ -ಯ / -ತ್ಯ."
      },
      "examples": [
        {
          "dev": "उपसङ्गम्य",
          "gloss": {
            "en": "having approached (उप + सम् + √गम् + ल्यप्)",
            "dev": "उप + सम् + √गम् + ल्यप्",
            "hi": "पास जाकर (ल्यप्)",
            "kn": "ಸಮೀಪಿಸಿ (ಲ್ಯಪ್)"
          },
          "key": "1.2"
        },
        {
          "dev": "परित्यज्य",
          "gloss": {
            "en": "having completely given up (परि + √त्यज् + ल्यप्)",
            "dev": "परि + √त्यज् + ल्यप्",
            "hi": "पूर्णतः त्यागकर (ल्यप्)",
            "kn": "ಸಂಪೂರ್ಣ ತ್ಯಜಿಸಿ (ಲ್ಯಪ್)"
          },
          "key": "18.66"
        }
      ],
      "related": [
        "ktva",
        "upasarga",
        "avyaya"
      ],
      "filter": {
        "field": "krdanta",
        "value": "lyap"
      }
    },
    {
      "id": "tumun",
      "cat": "pratyaya",
      "dev": "तुमुन् प्रत्ययः",
      "iast": "Tumun (Infinitive · \"To do\")",
      "title": {
        "en": "Tumun Pratyaya (Infinitive · \"To / In order to\")",
        "dev": "तुमुन् प्रत्ययः (हेत्वर्थकम् अव्ययम्)",
        "hi": "तुमुन् प्रत्यय («...के लिए / ...करने»)",
        "kn": "ತುಮುನ್ ಪ್ರತ್ಯಯ («ಮಾಡಲು»)"
      },
      "etymology": {
        "en": "तुमुन्ण्वुलौ क्रियायां क्रियार्थायाम् (Pāṇ. 3.3.10) — forms the Sanskrit infinitive ending in -तुम् (\"to do\", \"in order to\").",
        "dev": "«किमर्थम्?» इति क्रियार्थकक्रियायां «तुमुन्» (-तुम्) प्रत्ययः — यथा कर्तुम्, विलपितुम्, रोदितुम् ।",
        "hi": "उद्देश्य («करने के लिए») या «इच्छा/समर्थ/आरंभ» के साथ «-तुम्» जुड़ता है: कर्तुम् (करने में), विलपितुम् (रोने) ।",
        "kn": "ಉದ್ದೇಶ («ಮಾಡಲು») ಅಥವಾ «ಇಚ್ಛಿಸು/ಶಕ್ತ/ಪ್ರಾರಂಭಿಸು» ಕ್ರಿಯೆಗಳೊಡನೆ «-ತುಮ್» ಸೇರುತ್ತದೆ."
      },
      "plain": {
        "en": "Always an unchanging Avyaya! Commonly paired with verbs of wanting (इच्छति), being able (शक्नोति / क्षमः), or beginning (आरभत): विलपितुम् आरभत (\"began to weep\"), कर्म कर्तुम् अशक्तः (\"unable to work\").",
        "dev": "इच्छति, शक्नोति, आरभते इत्येतैः सह बहुलं प्रयुज्यते — कर्तुम्, चलयितुम्, दीपयितुम् ।",
        "hi": "इच्छा, सामर्थ्य या आरंभ सूचक शब्दों के साथ आता है: विलपितुम् आरभत (रोने लगा), कर्तुम् अशक्तः (करने में असमर्थ) ।",
        "kn": "ಇಚ್ಛಿಸು, ಶಕ್ತ, ಪ್ರಾರಂಭಿಸು ಪದಗಳೊಡನೆ ಬರುತ್ತದೆ: ವಿಲಪಿತುಮ್ ಆರಭತ (ಅಳಲು ಪ್ರಾರಂಭಿಸಿದನು)."
      },
      "howToSpot": {
        "en": "Ends cleanly in -तुम् / -इतुम् / -टुम् / -धुम्.",
        "dev": "अन्ते -तुम् / -इतुम् ।",
        "hi": "अंत में -तुम् या -इतुम् ।",
        "kn": "ಕೊನೆಯಲ್ಲಿ -ತುಮ್ / -ಇತುಮ್."
      },
      "examples": [
        {
          "dev": "ज्ञातुम्",
          "gloss": {
            "en": "to know (√ज्ञा + तुमुन्)",
            "dev": "√ज्ञा + तुमुन्",
            "hi": "जानने के लिए (तुमुन्)",
            "kn": "ತಿಳಿಯಲು (ತುಮುನ್)"
          },
          "key": "11.54"
        },
        {
          "dev": "कर्तुम्",
          "gloss": {
            "en": "to do (√कृ + तुमुन्)",
            "dev": "√कृ + तुमुन्",
            "hi": "करने के लिए (तुमुन्)",
            "kn": "ಮಾಡಲು (ತುಮುನ್)"
          },
          "key": "18.60"
        }
      ],
      "related": [
        "avyaya",
        "pratyaya",
        "ktva"
      ],
      "filter": {
        "field": "krdanta",
        "value": "tumun"
      }
    },
    {
      "id": "satr_sanac",
      "cat": "pratyaya",
      "dev": "शतृ · शानच्",
      "iast": "Śatṛ & Śānac (Present Participles · \"-ing\")",
      "title": {
        "en": "Śatṛ & Śānac (Present Participles · \"Rising / Going / Looking\")",
        "dev": "शतृ-शानच्-प्रत्ययौ (वर्तमानकृदन्तौ)",
        "hi": "शतृ और शानच् (वर्तमान कृदंत · «...हुआ»)",
        "kn": "ಶತೃ ಮತ್ತು ಶಾನಚ್ (ವರ್ತಮಾನ ಕೃದಂತ · «...ತ್ತಿರುವ»)"
      },
      "etymology": {
        "en": "लटः शतृशानचावप्रथमासमानाधिकरणे — Parasmaipada roots take शतृ (-अन्/-अन्ती/-अत्); Ātmanepada & Passive roots take शानच् (-मानः/-माना/-मानम्).",
        "dev": "परस्मैपदिभ्यः शतृ (गच्छन्, पश्यन्); आत्मनेपदिभ्यः कर्मणि च शानच् (उदयमानः, दीयमानाम्) ।",
        "hi": "परस्मैपद में «शतृ» (उद्गच्छन्, पश्यन्) और आत्मनेपद/कर्मवाच्य में «शानच्» (उदयमानः, दीयमानाम्) ।",
        "kn": "ಪರಸ್ಮೈಪದಕ್ಕೆ ಶತೃ (ಉದ್ಗಚ್ಛನ್, ಪಶ್ಯನ್) ಮತ್ತು ಆತ್ಮನೇಪದ/ಕರ್ಮಣಿಗೆ ಶಾನಚ್ (ಉದಯಮಾನಃ, ದೀಯಮಾನಾಮ್)."
      },
      "plain": {
        "en": "Turns a verb into a \"-ing\" adjective (a Subanta!) that agrees in gender, case, and number with the person doing the action — e.g. चिन्तयन्तः (meditating, BG 9.22) or पश्यन् (seeing, BG 5.8).",
        "dev": "क्रियायाः विशेषणरूपम् — विशेष्यस्य लिङ्ग-विभक्ति-वचनानि अनुसरति ।",
        "hi": "क्रिया को «...करता हुआ» विशेषण (सुबंत) बना देता है जो संज्ञा के लिंग-विभक्ति-वचन से मेल खाता है ।",
        "kn": "ಕ್ರಿಯೆಯನ್ನು «...ತ್ತಿರುವ» ವಿಶೇಷಣವನ್ನಾಗಿ (ಸುಬಂತ) ಮಾಡುತ್ತದೆ."
      },
      "howToSpot": {
        "en": "Śatṛ: -अन् (Masc Nom: उद्गच्छन्, किरन्, पश्यन्), -अन्तम् (Acc: विलपन्तम्). Śānac: -मानः / -माणः (उदयमानः, पठ्यमानः).",
        "dev": "शतृ — -अन्/-अन्तम्; शानच् — -मानः/-माणः ।",
        "hi": "शतृ: -अन्/-अन्तम्; शानच्: -मानः/-माणः ।",
        "kn": "ಶತೃ: -ಅನ್/-ಅಂತಮ್; ಶಾನಚ್: -ಮಾನಃ/-ಮಾಣಃ."
      },
      "examples": [
        {
          "dev": "चिन्तयन्तः",
          "gloss": {
            "en": "contemplating / meditating (√चिन्त् + शतृ)",
            "dev": "शतृ-प्रत्ययः (वर्तमानकृदन्तः)",
            "hi": "चिंतन करते हुए (शतृ)",
            "kn": "ಚಿಂತಿಸುತ್ತಾ (ಶತೃ)"
          },
          "key": "9.22"
        },
        {
          "dev": "हन्यमाने",
          "gloss": {
            "en": "while being slain (√हन् + यक् + शानच्)",
            "dev": "कर्मणि शानच्",
            "hi": "मारे जाते हुए (शानच्)",
            "kn": "ಕೊಲ್ಲಲ್ಪಡುತ್ತಿರುವಾಗ (ಶಾನಚ್)"
          },
          "key": "2.20"
        }
      ],
      "related": [
        "subanta",
        "pratyaya",
        "kta"
      ],
      "filter": {
        "field": "krdanta",
        "value": "satr_sanac"
      }
    },
    {
      "id": "kta",
      "cat": "pratyaya",
      "dev": "क्त प्रत्ययः",
      "iast": "Kta (Past Passive Participle · \"-ed\")",
      "title": {
        "en": "Kta Pratyaya (Past Passive Participle · \"Done / Seen / Honoured\")",
        "dev": "क्त प्रत्ययः (कर्मणि भूतकृदन्तः)",
        "hi": "क्त प्रत्यय (भूतकालिक कृदंत · «किया गया»)",
        "kn": "ಕ್ತ ಪ್ರತ್ಯಯ (ಕರ್ಮಣಿ ಭೂತಕೃದಂತ)"
      },
      "etymology": {
        "en": "क्तक्तवतू निष्ठा (Pāṇ. 1.1.26) — adds -त / -इत / -न to a root to form a past participle (Subanta adjective in all 3 genders!).",
        "dev": "धातोः परं «क्त» (-तः/-ता/-तम्) प्रत्ययेन भूतकृदन्तः सिध्यति — नमस्कृतः, रुद्धम्, पूजिताः, उक्तम् ।",
        "hi": "धातु में «-त/-इत/-न» जुड़कर भूतकालिक विशेषण (या कर्मवाच्य भूतक्रिया) बनता है: नमस्कृतः, रुद्धम्, पूजिताः ।",
        "kn": "ಧಾತುವಿಗೆ «-ತ/-ಇತ/-ನ» ಸೇರಿ ಭೂತಕೃದಂತವಾಗುತ್ತದೆ: ನಮಸ್ಕೃತಃ, ರುದ್ಧಮ್, ಪೂಜಿತಾಃ."
      },
      "plain": {
        "en": "Functions both as an adjective (\"stuck wheel\" = रुद्धं चक्रम्, \"delighted citizens\" = तोषिताः जनाः) AND as a simple passive past verb (\"He was honoured by Sītā\" = सः सीतया पूजितः)!",
        "dev": "विशेषणरूपेण तथा कर्मणि भूतक्रियारूपेण अपि बहुलं प्रयुज्यते ।",
        "hi": "विशेषण (रुका हुआ पहिया) और कर्मवाच्य भूतकाल («पूजा गया») — दोनों रूपों में खूब चलता है ।",
        "kn": "ವಿಶೇಷಣವಾಗಿಯೂ ಕರ್ಮಣಿ ಭೂತಕ್ರಿಯೆಯಾಗಿಯೂ ಬಳಸಲಾಗುತ್ತದೆ."
      },
      "howToSpot": {
        "en": "Ends in -तः/-ता/-तम् (कृतः, पूजितः, पतितम्), -द्धः (रुद्धम्), or -न्नः (प्रसन्ना, भिन्नः).",
        "dev": "अन्ते -तः/-इतः/-द्धः/-न्नः ।",
        "hi": "अंत में -तः, -इतः, -द्धः, -न्नः (तीनों लिंगों में) ।",
        "kn": "ಕೊನೆಯಲ್ಲಿ -ತಃ, -ಇತಃ, -ದ್ಧಃ, -ನ್ನಃ."
      },
      "examples": [
        {
          "dev": "समवेताः",
          "gloss": {
            "en": "assembled together (सम् + अव + √इ + क्त)",
            "dev": "क्त-प्रत्ययः (भूतकृदन्तः)",
            "hi": "एकत्रित हुए (क्त)",
            "kn": "ಸೇರಿದವರು (ಕ್ತ)"
          },
          "key": "1.1"
        },
        {
          "dev": "व्यूढम्",
          "gloss": {
            "en": "arrayed in formation (वि + √वह् + क्त)",
            "dev": "क्त-प्रत्ययः",
            "hi": "व्यूहबद्ध (क्त)",
            "kn": "ವ್ಯೂಹರಚಿಸಿದ (ಕ್ತ)"
          },
          "key": "1.2"
        }
      ],
      "related": [
        "ktavatu",
        "pratyaya",
        "karmani"
      ],
      "filter": {
        "field": "krdanta",
        "value": "kta"
      }
    },
    {
      "id": "ktavatu",
      "cat": "pratyaya",
      "dev": "क्तवतु प्रत्ययः",
      "iast": "Ktavatu (Active Past Participle)",
      "title": {
        "en": "Ktavatu Pratyaya (Active Past Participle · \"Did / Gave / Went\")",
        "dev": "क्तवतु प्रत्ययः (कर्तरि भूतकृदन्तः)",
        "hi": "क्तवतु प्रत्यय (कर्तृवाच्य भूतकृदंत)",
        "kn": "ಕ್ತವತು ಪ್ರತ್ಯಯ (ಕರ್ತರಿ ಭೂತಕೃದಂತ)"
      },
      "etymology": {
        "en": "Adds -वत् to the Kta stem: कृत → कृतवान् (\"did\"), दत्त → दत्तवान् (\"gave\"), गत → गतवान् (\"went\").",
        "dev": "कर्तरि भूतकाले «क्तवतु» (-वान्/-वती/-वत्) प्रत्ययः — यथा दत्तवान्, गतवान्, कृतवान् ।",
        "hi": "क्त रूप में «-वत्» जोड़कर सरल कर्तृवाच्य भूतकाल बनता है: गतवान् (गया), दत्तवान् (दिया) ।",
        "kn": "ಕ್ತ ರೂಪಕ್ಕೆ «-ವತ್» ಸೇರಿಸಿ ಸರಳ ಕರ್ತರಿ ಭೂತಕಾಲವಾಗುತ್ತದೆ: ಗತವಾನ್, ದತ್ತವಾನ್."
      },
      "plain": {
        "en": "A beginner's best friend for Sanskrit past tense! Instead of memorizing tricky Laṅ/Liṭ forms, you can use गतवान् (Masc) / गतवती (Fem) agreeing with the subject!",
        "dev": "सरलभूतकालप्रयोगः — पुं. गतवान्/गतवन्तः, स्त्री. गतवती/गतवत्यः ।",
        "hi": "संस्कृत बोलने में सबसे आसान भूतकाल: पुं. गतवान्, स्त्री. गतवती, बहु. गतवन्तः ।",
        "kn": "ಸಂಸ್ಕೃತ ಭೂತಕಾಲದ ಅತ್ಯಂತ ಸುಲಭ ರೂಪ: ಪುಂ. ಗತವಾನ್, ಸ್ತ್ರೀ. ಗತವತೀ."
      },
      "howToSpot": {
        "en": "Ends in -वान् (Masc Sg), -वन्तः (Masc Pl), -वती (Fem Sg): दत्तवान्, गतवान्, कृतवान्.",
        "dev": "अन्ते -वान् / -वती / -वन्तः ।",
        "hi": "अंत में -वान्, -वती, -वन्तः ।",
        "kn": "ಕೊನೆಯಲ್ಲಿ -ವಾನ್, -ವತೀ, -ವಂತಃ."
      },
      "examples": [
        {
          "dev": "प्रोक्तवान्",
          "gloss": {
            "en": "taught / spoke (प्र + √वच् + क्तवतु)",
            "dev": "कर्तरि भूतकृदन्तः (क्तवतु)",
            "hi": "कहा / उपदेश दिया (क्तवतु)",
            "kn": "ಬೋಧಿಸಿದನು (ಕ್ತವತು)"
          },
          "key": "4.1"
        },
        {
          "dev": "दृष्टवान्",
          "gloss": {
            "en": "have seen (√दृश् + क्तवतु)",
            "dev": "कर्तरि भूतकृदन्तः (क्तवतु)",
            "hi": "देखा है (क्तवतु)",
            "kn": "ನೋಡಿರುವೆ (ಕ್ತವತು)"
          },
          "key": "11.52"
        }
      ],
      "related": [
        "kta",
        "lang",
        "pratyaya"
      ],
      "filter": {
        "field": "krdanta",
        "value": "ktavatu"
      }
    },
    {
      "id": "krtya",
      "cat": "pratyaya",
      "dev": "तव्यत् · अनीयर् (कृत्याः)",
      "iast": "Tavya / Anīyar (Gerundives · \"Should be done\")",
      "title": {
        "en": "Kṛtya Pratyayas: Tavya & Anīyar (\"Ought to be…\")",
        "dev": "कृत्यप्रत्ययाः — तव्यत् · अनीयर्",
        "hi": "कृत्य प्रत्यय — तव्यत् और अनीयर् («करने योग्य / चाहिए»)",
        "kn": "ಕೃತ್ಯ ಪ್ರತ್ಯಯಗಳು — ತವ್ಯತ್ ಮತ್ತು ಅನೀಯರ್"
      },
      "etymology": {
        "en": "तव्यत्तव्यानीयरः (Pāṇ. 3.1.96) — passive potential participles meaning \"ought to be / fit to be done\".",
        "dev": "कर्मणि विध्यर्थे तव्यत् (वक्तव्यम्, कर्तव्यः) अनीयर् (करणीयानि, चिन्तनीया) प्रत्ययौ ।",
        "hi": "«किया जाना चाहिए / योग्य» अर्थ में -तव्य और -अनीय जुड़ते हैं: वक्तव्यम्, करणीयानि, चिन्तनीया ।",
        "kn": "«ಮಾಡಬೇಕು / ಯೋಗ್ಯ» ಅರ್ಥದಲ್ಲಿ -ತವ್ಯ ಮತ್ತು -ಅನೀಯ ಸೇರುತ್ತವೆ: ವಕ್ತವ್ಯಮ್, ಕರಣೀಯಾನಿ."
      },
      "plain": {
        "en": "Declines in all 3 genders to match the object (which stands in 1st case, while the doer is in 3rd case): तदेव वक्तव्यम् (\"only that should be spoken\"), चिन्तनीया प्रतिक्रिया (\"remedy must be thought of\").",
        "dev": "विशेष्यलिङ्गानुसारं तव्यः/तव्या/तव्यम् तथा अनीयः/अनीया/अनीयम् इति रूपाणि ।",
        "hi": "कर्म के लिंग-वचन के अनुसार चलते हैं: वक्तव्यम् (नपुं.), चिन्तनीया (स्त्री.), कर्तव्यः (पुं.) ।",
        "kn": "ಕರ್ಮದ ಲಿಂಗ-ವಚನದಂತೆ ನಡೆಯುತ್ತವೆ: ವಕ್ತವ್ಯಮ್, ಚಿಂತನೀಯಾ, ಕರ್ತವ್ಯಃ."
      },
      "howToSpot": {
        "en": "Ends in -तव्य- (वक्तव्यम्, कर्तव्यः) or -अनीय- (करणीयानि, चिन्तनीया).",
        "dev": "अन्ते -तव्य- / -अनीय- ।",
        "hi": "अंत में -तव्य या -अनीय ।",
        "kn": "ಕೊನೆಯಲ್ಲಿ -ತವ್ಯ ಅಥವಾ -ಅನೀಯ."
      },
      "examples": [
        {
          "dev": "कर्तव्यम्",
          "gloss": {
            "en": "ought to be done / duty (√कृ + तव्यत्)",
            "dev": "कृत्य-प्रत्ययः (तव्यत्)",
            "hi": "करने योग्य कर्तव्य (तव्यत्)",
            "kn": "ಮಾಡತಕ್ಕ ಕರ್ತವ್ಯ (ತವ್ಯತ್)"
          },
          "key": "3.22"
        },
        {
          "dev": "ज्ञेयम्",
          "gloss": {
            "en": "that which ought to be known (√ज्ञा + यत्)",
            "dev": "कृत्य-प्रत्ययः (यत्)",
            "hi": "जानने योग्य (यत्)",
            "kn": "ತಿಳಿಯತಕ್ಕದ್ದು (ಯತ್)"
          },
          "key": "13.12"
        }
      ],
      "related": [
        "pratyaya",
        "vidhiling",
        "karmani"
      ],
      "filter": {
        "field": "krdanta",
        "value": "krtya"
      }
    },
    {
      "id": "sandhi",
      "cat": "sandhi",
      "dev": "सन्धिः",
      "iast": "Sandhi (Euphonic Sound Combination)",
      "title": {
        "en": "Sandhi (Sound Junction Rules)",
        "dev": "सन्धिः (वर्णसंयोगविकारः)",
        "hi": "संधि (वर्णों का मेल व परिवर्तन)",
        "kn": "ಸಂಧಿ (ಅಕ್ಷರಗಳ ಸೇರ್ಪಡೆ)"
      },
      "etymology": {
        "en": "सम् + धा = \"putting together / junction\". In Pāṇinian grammar (परः सन्निकर्षः संहिता 1.4.109), Sandhi is the natural phonetic adjustment where two sounds touch smoothly in speech and verse.",
        "dev": "परः सन्निकर्षः संहिता (पा. १.४.१०९) — स्वरसन्धिः, व्यञ्जनसन्धिः, विसर्गसन्धिः इति त्रिविधः ।",
        "hi": "दो निकटवर्ती ध्वनियों के मिलने से होने वाला स्वाभाविक परिवर्तन — स्वर संधि, व्यंजन संधि और विसर्ग संधि ।",
        "kn": "ಎರಡು ಅಕ್ಷರಗಳು ಹತ್ತಿರ ಬಂದಾಗ ಆಗುವ ಸ್ವಾಭಾವಿಕ ಬದಲಾವಣೆ — ಸ್ವರಸಂಧಿ, ವ್ಯಂಜನಸಂಧಿ ಮತ್ತು ವಿಸರ್ಗಸಂಧಿ."
      },
      "plain": {
        "en": "Sanskrit writes speech the way it naturally flows aloud (just like English \"an apple\" vs \"a pear\", or \"cannot\" → \"can't\"). Once you know ~10 core rules, splitting long Sanskrit words becomes second nature!",
        "dev": "उच्चारणसौकर्याय जायमानः ध्वनिपरिवर्तनक्रमः । मुख्यदशसूत्रैः दीर्घपदानां पदच्छेदः सुगमः भवति ।",
        "hi": "बोलने के सहज प्रवाह को लिखने के नियम — लगभग १० मुख्य नियम सीखते ही बड़े-बड़े संस्कृत शब्द आसानी से टूटने लगते हैं!",
        "kn": "ಉಚ್ಚಾರಣೆಯ ಸಹಜ ಹರಿವಿನ ನಿಯಮಗಳು — ಸುಮಾರು ೧೦ ಮುಖ್ಯ ಸೂತ್ರಗಳನ್ನು ಕಲಿತರೆ ದೊಡ್ಡ ಪದಗಳನ್ನೂ ಸುಲಭವಾಗಿ ಬಿಡಿಸಬಹುದು!"
      },
      "howToSpot": {
        "en": "Tap any specific Sandhi rule below — or use the \"Split Words\" toggle in the Grammar tab to see Sandhi undone live!",
        "dev": "व्याकरणविभागे «पदच्छेदः» बटनं स्पृष्ट्वा सन्धिविच्छेदं प्रत्यक्षं पश्यतु !",
        "hi": "व्याकरण टैब में «पदच्छेद» बटन दबाकर संधि को टूटते हुए देखें!",
        "kn": "ವ್ಯಾಕರಣ ವಿಭಾಗದಲ್ಲಿ «ಬಿಡಿಸಿದ ಪದಗಳು» ಒತ್ತಿ ಸಂಧಿ ಬಿಡಿಸುವುದನ್ನು ನೇರವಾಗಿ ನೋಡಿ!"
      },
      "examples": [
        {
          "dev": "चैव = च + एव",
          "gloss": {
            "en": "Vṛddhi Vowel Sandhi (अ + ए → ऐ)",
            "dev": "वृद्धिसन्धिः",
            "hi": "वृद्धि संधि (अ + ए → ऐ)",
            "kn": "ವೃದ್ಧಿ ಸಂಧಿ (ಅ + ಏ → ಐ)"
          },
          "key": "1.1"
        },
        {
          "dev": "सङ्गोऽस्तु = सङ्गः + अस्तु",
          "gloss": {
            "en": "Utva + Guṇa + Pūrvarūpa (अः + अ → ओऽ)",
            "dev": "उत्व-गुण-पूर्वरूपसन्धिः",
            "hi": "उत्व + पूर्वरूप संधि",
            "kn": "ಉತ್ವ + ಪೂರ್ವರೂಪ ಸಂಧಿ"
          },
          "key": "2.47"
        }
      ],
      "related": [
        "svara_sandhi",
        "vyanjana_sandhi",
        "visarga_sandhi",
        "guna_sandhi",
        "vrddhi_sandhi",
        "yan_sandhi",
        "purvarupa",
        "visarga_lopa",
        "visarga_utva",
        "visarga_repha",
        "padaccheda"
      ]
    },
    {
      "id": "svara_sandhi",
      "cat": "sandhi",
      "dev": "स्वरसन्धिः",
      "iast": "Svara Sandhi (Vowel Sandhi)",
      "title": {
        "en": "Svara Sandhi (Vowel + Vowel Combination)",
        "dev": "स्वरसन्धिः (अच्सन्धिः)",
        "hi": "स्वर संधि (स्वर + स्वर मेल)",
        "kn": "ಸ್ವರಸಂಧಿ (ಸ್ವರ + ಸ್ವರ)"
      },
      "etymology": {
        "en": "Occurs when a word ending in a vowel meets a word beginning with a vowel. Key types: Savarṇa-dīrgha, Guṇa, Vṛddhi, Yaṇ, Ayādi, Pūrvarūpa.",
        "dev": "स्वरस्य स्वरेण योगे जायमानः विकारः — सवर्णदीर्घः, गुणः, वृद्धिः, यण्, अयादिः, पूर्वरूपम् ।",
        "hi": "जब एक स्वर दूसरे स्वर से मिलता है: सवर्णदीर्घ, गुण, वृद्धि, यण्, अयादि और पूर्वरूप ।",
        "kn": "ಒಂದು ಸ್ವರ ಇನ್ನೊಂದು ಸ್ವರದೊಡನೆ ಸೇರಿದಾಗ ಆಗುವ ಸಂಧಿ: ಸವರ್ಣದೀರ್ಘ, ಗುಣ, ವೃದ್ಧಿ, ಯಣ್, ಅಯಾದಿ, ಪೂರ್ವರೂಪ."
      },
      "plain": {
        "en": "Similar vowels merge long (अ+अ=आ: न+अन्यः=नान्यः); अ+इ=ए / अ+उ=ओ (Guṇa); अ+ए=ऐ (Vṛddhi); इ/उ before other vowels glide into य्/व् (Yaṇ).",
        "dev": "सवर्णयोः दीर्घः, अ+इ=ए (गुणः), अ+ए=ऐ (वृद्धिः), इ/उ → य्/व् (यण्) ।",
        "hi": "समान स्वर मिलकर दीर्घ (आ, ई, ऊ), अ+इ=ए (गुण), अ+ए=ऐ (वृद्धि), इ+अ=य (यण्) बनते हैं ।",
        "kn": "ಸಮಾನ ಸ್ವರ ಸೇರಿ ದೀರ್ಘ, ಅ+ಇ=ಏ (ಗುಣ), ಅ+ಏ=ಐ (ವೃದ್ಧಿ), ಇ+ಅ=ಯ (ಯಣ್)."
      },
      "howToSpot": {
        "en": "Whenever you see long आ/ई/ऊ, ए/ओ, ऐ/औ, or a य्/व् cluster at a word boundary, check for Svara Sandhi!",
        "dev": "पदसन्धौ दीर्घस्वराः, ए/ओ, ऐ/औ, य्/व् संयोगाश्च स्वरसन्धिं सूचयन्ति ।",
        "hi": "जोड़ पर दीर्घ मात्रा, ए/ओ, ऐ/औ या य्/व् दिखने पर स्वर संधि पहचानें ।",
        "kn": "ಜೋಡಣೆಯಲ್ಲಿ ದೀರ್ಘಸ್ವರ, ಏ/ಓ, ಐ/ಔ ಅಥವಾ ಯ್/ವ್ ಕಂಡಾಗ ಸ್ವರಸಂಧಿ ಗುರುತಿಸಿ."
      },
      "examples": [
        {
          "dev": "चैव = च + एव",
          "gloss": {
            "en": "Vṛddhi Sandhi (अ + ए → ऐ)",
            "dev": "वृद्धिसन्धिः",
            "hi": "वृद्धि संधि",
            "kn": "ವೃದ್ಧಿ ಸಂಧಿ"
          },
          "key": "1.1"
        },
        {
          "dev": "कर्मण्येव = कर्मणि + एव",
          "gloss": {
            "en": "Yaṇ Sandhi (इ + ए → ये)",
            "dev": "यण्-सन्धिः",
            "hi": "यण् संधि",
            "kn": "ಯಣ್ ಸಂಧಿ"
          },
          "key": "2.47"
        }
      ],
      "related": [
        "sandhi",
        "guna_sandhi",
        "vrddhi_sandhi",
        "yan_sandhi",
        "purvarupa"
      ],
      "filter": {
        "field": "sandhi",
        "value": "स्वरसन्धिः (Svara)"
      }
    },
    {
      "id": "guna_sandhi",
      "cat": "sandhi",
      "dev": "गुणसन्धिः",
      "iast": "Guṇa Sandhi (आद्गुणः)",
      "title": {
        "en": "Guṇa Sandhi (अ/आ + इ/उ/ऋ → ए / ओ / अर्)",
        "dev": "गुणसन्धिः (आद्गुणः ६.१.८७)",
        "hi": "गुण स्वर संधि (ए · ओ · अर्)",
        "kn": "ಗುಣ ಸ್ವರಸಂಧಿ (ಏ · ಓ · ಅರ್)"
      },
      "etymology": {
        "en": "Pāṇini 6.1.87 आद्गुणः — a/ā blends with i/ī → e; u/ū → o; ṛ → ar.",
        "dev": "अ/आ + इ/ई = ए; अ/आ + उ/ऊ = ओ; अ/आ + ऋ = अर् ।",
        "hi": "अ/आ + इ/ई = ए; अ/आ + उ/ऊ = ओ; अ/आ + ऋ = अर् (महा + ऋषिः = महर्षिः) ।",
        "kn": "ಅ/ಆ + ಇ/ಈ = ಏ; ಅ/ಆ + ಉ/ಊ = ಓ; ಅ/ಆ + ಋ = ಅರ್ (ಮಹಾ + ಋಷಿಃ = ಮಹರ್ಷಿಃ)."
      },
      "plain": {
        "en": "One of the most frequent Sandhis in the Gītā: महा + ईश्वर = महेश्वर, ज्ञान + इन्द्रिय = ज्ञानेन्द्रिय, योग + ईश्वर = योगेश्वर, महा + ऋषि = महर्षि.",
        "dev": "महा + ईश्वरः = महेश्वरः; योग + ईश्वरः = योगेश्वरः; महा + ऋषिः = महर्षिः ।",
        "hi": "महा+ईश्वर = महेश्वर, योग+ईश्वर = योगेश्वर, महा+ऋषि = महर्षि ।",
        "kn": "ಮಹಾ + ಈಶ್ವರ = ಮಹೇಶ್ವರ; ಯೋಗ + ಈಶ್ವರ = ಯೋಗೇಶ್ವರ; ಮಹಾ + ಋಷಿ = ಮಹರ್ಷಿ."
      },
      "howToSpot": {
        "en": "Look for ए, ओ, or अर् right where two stems meet.",
        "dev": "मध्यस्थौ ए, ओ, अर् वा गुणसन्धिं सूचयतः ।",
        "hi": "दो शब्दों के बीच ए, ओ या अर् दिखता है ।",
        "kn": "ಎರಡು ಪದಗಳ ನಡುವೆ ಏ, ಓ ಅಥವಾ ಅರ್ ಕಾಣುತ್ತದೆ."
      },
      "examples": [
        {
          "dev": "योगेश्वरः = योग + ईश्वरः",
          "gloss": {
            "en": "अ + ई → ए (Guṇa)",
            "dev": "अ + ई → ए (आद्गुणः)",
            "hi": "अ + ई → ए (गुण)",
            "kn": "ಅ + ಈ → ಏ (ಗುಣ)"
          },
          "key": "18.78"
        },
        {
          "dev": "महर्षयः = महा + ऋषयः",
          "gloss": {
            "en": "आ + ऋ → अर् (Guṇa)",
            "dev": "आ + ऋ → अर् (गुणः)",
            "hi": "आ + ऋ → अर् (गुण)",
            "kn": "ಆ + ಋ → ಅರ್ (ಗುಣ)"
          },
          "key": "10.6"
        }
      ],
      "related": [
        "svara_sandhi",
        "vrddhi_sandhi",
        "sandhi"
      ],
      "filter": {
        "field": "sandhi",
        "value": "SUB:guna_sandhi"
      }
    },
    {
      "id": "vrddhi_sandhi",
      "cat": "sandhi",
      "dev": "वृद्धिसन्धिः",
      "iast": "Vṛddhi Sandhi (वृद्धिरेचि)",
      "title": {
        "en": "Vṛddhi Sandhi (अ/आ + ए/ऐ → ऐ · + ओ/औ → औ)",
        "dev": "वृद्धिसन्धिः (वृद्धिरेचि ६.१.८८)",
        "hi": "वृद्धि स्वर संधि (ऐ · औ)",
        "kn": "ವೃದ್ಧಿ ಸ್ವರಸಂಧಿ (ಐ · ಔ)"
      },
      "etymology": {
        "en": "Pāṇini 6.1.88 वृद्धिरेचि — a/ā combines with e/ai → ai; with o/au → au.",
        "dev": "अ/आ + ए/ऐ = ऐ; अ/आ + ओ/औ = औ ।",
        "hi": "अ/आ के बाद ए/ऐ आने पर «ऐ» और ओ/औ आने पर «औ» हो जाता है ।",
        "kn": "ಅ/ಆ + ಏ/ಐ = ಐ; ಅ/ಆ + ಓ/ಔ = ಔ."
      },
      "plain": {
        "en": "Super common with एव (\"indeed/only\") and एक (\"one\"): न + एव = नैव, तत्र + एव = तत्रैव, कृपया + एकम् = कृपयैकम्!",
        "dev": "न + एव = नैव; तत्र + एव = तत्रैव; कृपया + एकम् = कृपयैकम् ।",
        "hi": "न + एव = नैव, तत्र + एव = तत्रैव, कृपया + एकम् = कृपयैकम् ।",
        "kn": "ನ + ಏವ = ನೈವ, ತತ್ರ + ಏವ = ತತ್ರೈವ, ಕೃಪಯಾ + ಏಕಮ್ = ಕೃಪಯೈಕಮ್."
      },
      "howToSpot": {
        "en": "Double-stroke vowel mark ऐ (ै) or औ (ौ) right at the join.",
        "dev": "द्विमात्रा ऐ (ै) अथवा औ (ौ) ।",
        "hi": "जोड़ पर ऐ (ै) या औ (ौ) की मात्रा ।",
        "kn": "ಜೋಡಣೆಯಲ್ಲಿ ಐ ಅಥವಾ ಔ ಮಾತ್ರೆ."
      },
      "examples": [
        {
          "dev": "चैव = च + एव",
          "gloss": {
            "en": "अ + ए → ऐ (Vṛddhi)",
            "dev": "अ + ए → ऐ (वृद्धिरेचि)",
            "hi": "अ + ए → ऐ (वृद्धि)",
            "kn": "ಅ + ಏ → ಐ (ವೃದ್ಧಿ)"
          },
          "key": "1.1"
        },
        {
          "dev": "आत्मैव = आत्मा + एव",
          "gloss": {
            "en": "आ + ए → ऐ (Vṛddhi)",
            "dev": "आ + ए → ऐ (वृद्धिः)",
            "hi": "आ + ए → ऐ (वृद्धि)",
            "kn": "ಆ + ಏ → ಐ (ವೃದ್ಧಿ)"
          },
          "key": "6.5"
        }
      ],
      "related": [
        "svara_sandhi",
        "guna_sandhi",
        "sandhi"
      ],
      "filter": {
        "field": "sandhi",
        "value": "SUB:vrddhi_sandhi"
      }
    },
    {
      "id": "yan_sandhi",
      "cat": "sandhi",
      "dev": "यण्सन्धिः",
      "iast": "Yaṇ Sandhi (इको यणचि)",
      "title": {
        "en": "Yaṇ Sandhi (इ→य् · उ→व् · ऋ→र् before another vowel)",
        "dev": "यण्सन्धिः (इको यणचि ६.१.७७)",
        "hi": "यण् स्वर संधि (इ→य् · उ→व्)",
        "kn": "ಯಣ್ ಸ್ವರಸಂಧಿ (ಇ→ಯ್ · ಉ→ವ್)"
      },
      "etymology": {
        "en": "Pāṇini 6.1.77 इको यणचि — before a dissimilar vowel, इ/ई glides to य्, उ/ऊ glides to व्, ऋ glides to र्.",
        "dev": "असवर्णे स्वरे परे इ/ई → य्, उ/ऊ → व्, ऋ/ॠ → र् ।",
        "hi": "असमान स्वर आने पर इ/ई → य्, उ/ऊ → व् और ऋ → र् हो जाता है ।",
        "kn": "ಅಸವರ್ಣ ಸ್ವರ ಬಂದಾಗ ಇ/ಈ → ಯ್, ಉ/ಊ → ವ್, ಋ → ರ್ ಆಗುತ್ತದೆ."
      },
      "plain": {
        "en": "Explains super common forms like इति + उक्त्वा = इत्युक्त्वा, भाण्डानि + आरोप्य = भाण्डान्यारोप्य, रत्नानि + अपि = रत्नान्यपि!",
        "dev": "यथा — इति + उक्त्वा = इत्युक्त्वा; भाण्डानि + आरोप्य = भाण्डान्यारोप्य ।",
        "hi": "जैसे — इति + उक्त्वा = इत्युक्त्वा, भाण्डानि + आरोप्य = भाण्डान्यारोप्य ।",
        "kn": "ಉದಾ: ಇತಿ + ಉಕ್ತ್ವಾ = ಇತ್ಯುಕ್ತ್ವಾ, ಭಾಂಡಾನಿ + ಆರೋಪ್ಯ = ಭಾಂಡಾನ್ಯಾರೋಪ್ಯ."
      },
      "howToSpot": {
        "en": "A half-consonant fused to य् or व् (त्य, न्य, द्व, त्वा) right at a word boundary.",
        "dev": "अर्धव्यञ्जनेन युक्तः य्/व् (त्य, न्य, प्य) ।",
        "hi": "आधे अक्षर के साथ य् या व् जुड़ा दिखता है (त्य, न्य, प्य) ।",
        "kn": "ಅರ್ಧ ವ್ಯಂಜನದೊಡನೆ ಯ್ ಅಥವಾ ವ್ ಒತ್ತಕ್ಷರ (ತ್ಯ, ನ್ಯ, ಪ್ಯ)."
      },
      "examples": [
        {
          "dev": "कर्मण्येव = कर्मणि + एव",
          "gloss": {
            "en": "इ + ए → ये (Yaṇ)",
            "dev": "इ + ए → ये (इको यणचि)",
            "hi": "इ + ए → ये (यण्)",
            "kn": "ಇ + ಏ → ಯೇ (ಯಣ್)"
          },
          "key": "2.47"
        },
        {
          "dev": "व्यूढम् = वि + ऊढम्",
          "gloss": {
            "en": "इ + ऊ → यू (Yaṇ)",
            "dev": "इ + ऊ → यू (यण्)",
            "hi": "इ + ऊ → यू (यण्)",
            "kn": "ಇ + ಊ → ಯೂ (ಯಣ್)"
          },
          "key": "1.2"
        }
      ],
      "related": [
        "svara_sandhi",
        "sandhi"
      ],
      "filter": {
        "field": "sandhi",
        "value": "SUB:yan_sandhi"
      }
    },
    {
      "id": "purvarupa",
      "cat": "sandhi",
      "dev": "पूर्वरूपसन्धिः (अवग्रहः ऽ)",
      "iast": "Pūrvarūpa / Avagraha (ऽ)",
      "title": {
        "en": "Pūrvarūpa Sandhi — एङः पदान्तादति (6.1.109)",
        "dev": "पूर्वरूपसन्धिः — एङः पदान्तादति (६.१.१०९)",
        "hi": "पूर्वरूप संधि — एङः पदान्तादति (६.१.१०९)",
        "kn": "ಪೂರ್ವರೂಪ ಸಂಧಿ — ಏಙಃ ಪದಾಂತಾದತಿ (೬.೧.೧೦೯)"
      },
      "etymology": {
        "en": "पूर्वस्य रूपं यस्य तत् पूर्वरूपम् (\"taking the form of the preceding vowel\"). Pāṇini 6.1.109 (एङः पदान्तादति): when a completed word ending in ए or ओ is followed by short अ, the अ merges into the preceding vowel and is marked by the silent avagraha sign (ऽ).",
        "dev": "पूर्वस्य रूपं यस्य तत् पूर्वरूपम् । एङः पदान्तादति (६.१.१०९) — पदान्तात् ए-ओकारात् परस्य ह्रस्वाकारस्य पूर्वरूपम् एकादेशः भवति; लुप्तस्य अकारस्य स्मरणाय «ऽ» (अवग्रहः) लिख्यते ।",
        "hi": "पूर्वस्य रूपम् = पहले स्वर का रूप ले लेना। पाणिनि सूत्र एङः पदान्तादति (६.१.१०९): जब किसी पूर्ण शब्द (पद) के अंत में ए या ओ हो और आगे ह्रस्व अ आए, तो अ पहले वाले ए/ओ में मिल जाता है और «ऽ» (अवग्रह) चिह्न लग जाता है।",
        "kn": "ಪೂರ್ವಸ್ಯ ರೂಪಂ = ಹಿಂದಿನ ಸ್ವರದ ರೂಪವನ್ನು ಪಡೆಯುವುದು. ಪಾಣಿನಿ ಸೂತ್ರ ಏಙಃ ಪದಾಂತಾದತಿ (೬.೧.೧೦೯): ಪೂರ್ಣ ಪದದ ಕೊನೆಯಲ್ಲಿ ಏ ಅಥವಾ ಓ ಇದ್ದು ಮುಂದಿನ ಪದ ಹ್ರಸ್ವ ಅಕಾರದಿಂದ ಆರಂಭವಾದರೆ, ಆ ಅಕಾರ ಹಿಂದಿನ ಸ್ವರದಲ್ಲಿ ಲೀನವಾಗಿ ಮೌನ ಅವಗ್ರಹ ಚಿಹ್ನೆ (ಽ) ಬರುತ್ತದೆ."
      },
      "plain": {
        "en": "Happens in two ways across the book (43 times total): (1) Direct ए/ओ + अ → एऽ/ओऽ (16 times, e.g. ते + अतीव = तेऽतीव, कृते + अहम् = कृतेऽहम्); (2) Visarga Chain अः + अ → ओ + अ → ओऽ (27 times, e.g. कः + अपि = कोऽपि, सः + अपृच्छत् = सोऽपृच्छत्). Note: If the first word ends in ऐ/औ or the next vowel is not short अ, Ayādi Sandhi (6.1.78) fires instead!",
        "dev": "अस्मिन् पुस्तके द्विधा दृश्यते (४३ प्रयोगाः) — (१) साक्षात् ए/ओ + अ → एऽ/ओऽ (तेऽतीव १६.८, कृतेऽहम् २.४); (२) विसर्ग-उत्व + पूर्वरूपम् अः + अ → ओऽ (कोऽपि १६.३, सोऽपृच्छत् १६.५) । ऐ/औ-अन्ते तु अयादिसन्धिः (६.१.७८) भवति ।",
        "hi": "यह संधि पुस्तक में दो तरह से आती है (कुल ४३ प्रयोग): (१) प्रत्यक्ष ए/ओ + अ → एऽ/ओऽ (तेऽतीव १६.८, कृतेऽहम् २.४); (२) विसर्ग उत्व श्रृंखला अः + अ → ओ + अ → ओऽ (कोऽपि १६.३, सोऽपृच्छत् १६.५)। यदि पहले शब्द के अंत में ऐ/औ हो या आगे अ से भिन्न स्वर हो, तो अयादि संधि (६.१.७८) होती है।",
        "kn": "ಪುಸ್ತಕದಲ್ಲಿ ಇದು ಎರಡು ಬಗೆಯಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ (ಒಟ್ಟು ೪೩ ಪ್ರಯೋಗಗಳು): (೧) ನೇರ ಏ/ಓ + ಅ → ಏಽ/ಓಽ (ತೇಽತೀವ ೧೬.೮, ಕೃತೇಽಹಮ್ ೨.೪); (೨) ವಿಸರ್ಗ ಉತ್ವ ಸರಪಳಿ ಅಃ + ಅ → ಓ + ಅ → ಓಽ (ಕೋಽಪಿ ೧೬.೩, ಸೋಽಪೃಚ್ಛತ್ ೧೬.೫). ಮೊದಲ ಪದ ಐ/ಔ ಅಂತವಾಗಿದ್ದರೆ ಅಥವಾ ಮುಂದೆ ಅ ಬದಲು ಬೇರೆ ಸ್ವರವಿದ್ದರೆ ಅಯಾದಿ ಸಂಧಿ (೬.೧.೭೮) ಆಗುತ್ತದೆ."
      },
      "howToSpot": {
        "en": "Unmistakable avagraha symbol ऽ (Devanāgarī) / ಽ (Kannada) right after ए or ओ — always split it back into + अ (or + ः + अ if after ओ from a masculine singular noun).",
        "dev": "ए/ओ अनन्तरं «ऽ» चिह्नम् — पदच्छेदे «ऽ» स्थाने «अ» योजनीयम् (ओऽ चेत् प्रायः अः + अ) ।",
        "hi": "ए या ओ के तुरंत बाद «ऽ» चिह्न दिखे तो पदच्छेद में वहाँ «+ अ» रखें (यदि ओऽ हो तो अक्सर अः + अ होता है)।",
        "kn": "ಏ ಅಥವಾ ಓ ನಂತರ «ಽ» ಕಂಡರೆ ಪದಚ್ಛೇದದಲ್ಲಿ ಅದನ್ನು «+ ಅ» ಎಂದು ಬಿಡಿಸಿ (ಓಽ ಇದ್ದರೆ ಅನೇಕ ವೇಳೆ ಅಃ + ಅ ಆಗಿರುತ್ತದೆ)."
      },
      "examples": [
        {
          "dev": "सङ्गोऽस्तु = सङ्गः + अस्तु",
          "gloss": {
            "en": "Utva + Guṇa + Pūrvarūpa (अः + अ → ओऽ)",
            "dev": "उत्व-गुण-पूर्वरूपसन्धिः",
            "hi": "उत्व + पूर्वरूप (ओऽ)",
            "kn": "ಉತ್ವ + ಪೂರ್ವರೂಪ (ಓಽ)"
          },
          "key": "2.47"
        },
        {
          "dev": "कालोऽस्मि = कालः + अस्मि",
          "gloss": {
            "en": "I am Time (अः + अ → ओऽ)",
            "dev": "उत्व-गुण-पूर्वरूपसन्धिः",
            "hi": "मैं काल हूँ (पूर्वरूप)",
            "kn": "ನಾನು ಕಾಲನಾಗಿದ್ದೇನೆ (ಪೂರ್ವರೂಪ)"
          },
          "key": "11.32"
        }
      ],
      "related": [
        "visarga_utva",
        "svara_sandhi",
        "sandhi"
      ],
      "learnStep": 6,
      "learnLabel": {
        "en": "Open Full Pūrvarūpa (ऽ) Deep Dive (Learn Step 6) →",
        "dev": "पूर्वरूपसन्धि-विस्तारं पश्यतु (सोपानम् ६) →",
        "hi": "पूर्वरूप संधि का संपूर्ण विवरण देखें (चरण ६) →",
        "kn": "ಪೂರ್ವರೂಪ ಸಂಧಿಯ ಸಂಪೂರ್ಣ ವಿವರ ನೋಡಿ (ಹಂತ ೬) →"
      },
      "filter": {
        "field": "sandhi",
        "value": "SUB:purvarupa"
      }
    },
    {
      "id": "visarga_sandhi",
      "cat": "sandhi",
      "dev": "विसर्गसन्धिः",
      "iast": "Visarga Sandhi (ः Rules)",
      "title": {
        "en": "Visarga Sandhi (Transformations of Final ः)",
        "dev": "विसर्गसन्धिः (विसर्गविकाराः)",
        "hi": "विसर्ग संधि (ः के नियम)",
        "kn": "ವಿಸರ್ಗಸಂಧಿ (ಃ ನಿಯಮಗಳು)"
      },
      "etymology": {
        "en": "Final ः (Visarga) is a chameleon that adapts to the next letter — transforming into Lopa (drop), ओ (Utva), र् (Repha), or स्/श्/ष् (Sibilant) across 1,184 Gītā junctions.",
        "dev": "पदान्तविसर्गस्य अग्रिमवर्णानुसारं पञ्च मुख्याः विकाराः — लोपः (पा. १, ३), ओकारः (पा. २, ४), रेफः (पा. ५), स/श/षत्वम् ।",
        "hi": "विसर्ग (ः) अगले अक्षर के अनुसार ५ रूप बदलता है — लोप, ओ (उत्व), र् (रेफ) या स्/श्/ष् (सत्व) ।",
        "kn": "ವಿಸರ್ಗವು ಮುಂದಿನ ಅಕ್ಷರಕ್ಕೆ ತಕ್ಕಂತೆ ೫ ರೂಪ ತಾಳುತ್ತದೆ — ಲೋಪ, ಓ, ರ್ ಮತ್ತು ಸ್/ಶ್/ಷ್."
      },
      "plain": {
        "en": "Master just 4 rules and you've mastered 95% of Gītā Visarga Sandhi: (1) Drops after आ before voiced sounds (समवेता युयुत्सवः), (2) अः → ओ before voiced consonants/अ (कालोऽस्मि), (3) इः/उः → र् (हेतुर्भूः), (4) ः → श्/ष्/स् before च/ट/त (पाण्डवाश्च).",
        "dev": "चत्वारि सूत्राणि — (१) लोपः, (२) उत्वम् (ओ), (३) रेफः (र्), (४) सत्व-श्चुत्वम् ।",
        "hi": "चार सूत्र काफी हैं: (१) लोप, (२) अः → ओ, (३) इ/उः → र्, (४) च/त से पहले श्/स् ।",
        "kn": "ನಾಲ್ಕು ಸೂತ್ರಗಳು ಸಾಕು: (೧) ಲೋಪ, (೨) ಅಃ → ಓ, (೩) ಇ/ಉಃ → ರ್, (೪) ಚ/ತ ಮುಂದೆ ಶ್/ಸ್."
      },
      "howToSpot": {
        "en": "Tap each Visarga subtype below to drill down with exact book examples:",
        "dev": "अधः प्रत्येकं विसर्गसन्धिप्रकारं स्पृशतु —",
        "hi": "नीचे हर विसर्ग संधि प्रकार पर क्लिक करें:",
        "kn": "ಕೆಳಗಿನ ಪ್ರತಿ ವಿಸರ್ಗಸಂಧಿ ಪ್ರಕಾರ ಒತ್ತಿ ನೋಡಿ:"
      },
      "examples": [
        {
          "dev": "पाण्डवाश्च = पाण्डवाः + च",
          "gloss": {
            "en": "Visarga → श् before च (Satva + Ścutva)",
            "dev": "विसर्गस्य शकारः",
            "hi": "विसर्ग → श् (च से पहले)",
            "kn": "ವಿಸರ್ಗ → ಶ್ (ಚ ಮುಂದೆ)"
          },
          "key": "1.1"
        },
        {
          "dev": "आत्मनो बन्धुः = आत्मनः + बन्धुः",
          "gloss": {
            "en": "Visarga Utva (अः → ओ before voiced ब)",
            "dev": "उत्वसन्धिः",
            "hi": "उत्व संधि (अः → ओ)",
            "kn": "ಉತ್ವ ಸಂಧಿ (ಅಃ → ಓ)"
          },
          "key": "6.5"
        }
      ],
      "related": [
        "visarga_lopa",
        "visarga_utva",
        "visarga_repha",
        "sandhi"
      ],
      "filter": {
        "field": "sandhi",
        "value": "विसर्गसन्धिः (Visarga)"
      }
    },
    {
      "id": "visarga_lopa",
      "cat": "sandhi",
      "dev": "विसर्गलोपसन्धिः",
      "iast": "Visarga-lopa (Elision of ः)",
      "title": {
        "en": "Visarga-Lopa (Visarga Elision)",
        "dev": "विसर्गलोपसन्धिः",
        "hi": "विसर्ग लोप संधि",
        "kn": "ವಿಸರ್ಗಲೋಪ ಸಂಧಿ"
      },
      "etymology": {
        "en": "Pāṇ. 8.3.17–19 (भोभगोअघोअपूर्वस्य योऽशि / लोपः शाकल्यस्य): Visarga drops after आ before any voiced sound (समवेताः + युयुत्सवः → समवेता युयुत्सवः) and after अ before any vowel other than अ (अर्जुनः + उवाच → अर्जुन उवाच).",
        "dev": "(१) अः + अ-भिन्नस्वरः → अ; (२) आः + स्वरः/मृदुव्यञ्जनम् → आ ।",
        "hi": "(१) अः के बाद अ-भिन्न स्वर आने पर, या (२) आः के बाद स्वर/मृदु व्यंजन आने पर विसर्ग लुप्त हो जाता है ।",
        "kn": "(೧) ಅಃ + ಅ-ಭಿನ್ನ ಸ್ವರ ಅಥವಾ (೨) ಆಃ + ಸ್ವರ/ಮೃದು ವ್ಯಂಜನ ಬಂದಾಗ ವಿಸರ್ಗ ಲೋಪವಾಗುತ್ತದೆ."
      },
      "plain": {
        "en": "Once Visarga drops, the two adjacent vowels DO NOT merge again (Pāṇ. 8.2.1 पूर्वत्रासिद्धम्) — so अर्जुन उवाच stays separated rather than becoming अर्जुनोवाच!",
        "dev": "विभक्तिविसर्गलोपे सति पुनः स्वरसन्धिः न भवति (अर्जुन उवाच एव, न तु अर्जुनोवाच) !",
        "hi": "विसर्ग हटने के बाद दोबारा स्वर संधि नहीं होती: अर्जुन उवाच ही रहता है!",
        "kn": "ವಿಸರ್ಗ ಲೋಪವಾದ ಬಳಿಕ ಮತ್ತೆ ಸ್ವರಸಂಧಿ ಆಗುವುದಿಲ್ಲ — ಅರ್ಜುನ ಉವಾಚ ಹಾಗೆಯೇ ಉಳಿಯುತ್ತದೆ!"
      },
      "howToSpot": {
        "en": "A masculine singular noun missing its -ः before a vowel (अर्जुन उवाच), or a plural -आः missing -ः before a voiced consonant (समवेता युयुत्सवः, देवा इमे).",
        "dev": "स्वरात् पूर्वं विसर्गहीनः अकारान्तः (अर्जुन उवाच) अथवा आकारान्तबहुवचनम् (समवेता युयुत्सवः) ।",
        "hi": "अर्जुन उवाच, समवेता युयुत्सवः, शूरा महेष्वासाः — विसर्ग हट जाना ।",
        "kn": "ಸ್ವರದ ಮುಂದೆ ವಿಸರ್ಗವಿಲ್ಲದ ಅಕಾರಾಂತ (ಅರ್ಜುನ ಉವಾಚ) ಅಥವಾ ಬಹುವಚನ (ಸಮವೇತಾ ಯುಯುತ್ಸವಃ)."
      },
      "examples": [
        {
          "dev": "समवेता युयुत्सवः = समवेताः + युयुत्सवः",
          "gloss": {
            "en": "आः + य् → आ य् (Visarga drops)",
            "dev": "आः + य् → आ य्",
            "hi": "आः + य् → आ य् (विसर्ग लोप)",
            "kn": "ಆಃ + ಯ್ → ಆ ಯ್ (ವಿಸರ್ಗ ಲೋಪ)"
          },
          "key": "1.1"
        },
        {
          "dev": "श्रेय एतयोः = श्रेयः + एतयोः",
          "gloss": {
            "en": "अः + ए → अ ए (no Guṇa afterward!)",
            "dev": "अः + ए → अ ए",
            "hi": "अः + ए → अ ए (विसर्ग लोप)",
            "kn": "ಅಃ + ಏ → ಅ ಏ (ವಿಸರ್ಗ ಲೋಪ)"
          },
          "key": "5.1"
        }
      ],
      "related": [
        "visarga_sandhi",
        "visarga_utva",
        "visarga_repha"
      ],
      "filter": {
        "field": "sandhi",
        "value": "SUB:visarga_lopa"
      }
    },
    {
      "id": "visarga_utva",
      "cat": "sandhi",
      "dev": "विसर्ग-उत्वसन्धिः (अः → ओ)",
      "iast": "Visarga Utva (अः → ओ)",
      "title": {
        "en": "Visarga Utva Sandhi (अः → ओ)",
        "dev": "विसर्ग-उत्वसन्धिः (अः → ओ)",
        "hi": "विसर्ग उत्व संधि (अः → ओ)",
        "kn": "ವಿಸರ್ಗ ಉತ್ವ ಸಂಧಿ (ಅಃ → ಓ)"
      },
      "etymology": {
        "en": "Pāṇ. 6.1.113–114 (अतो रोरप्लुतादप्लुते / हशि च): Final अः becomes ओ before short अ (yielding ओऽ, e.g. कालः + अस्मि = कालोऽस्मि) or before any voiced consonant (आत्मनः + बन्धुः = आत्मनो बन्धुः).",
        "dev": "अतो रोरप्लुतादप्लुते (६.१.११३) तथा हशि च (६.१.११४) — अः → अ + उ = ओ ।",
        "hi": "अः के बाद अ या मृदु व्यंजन (ग, ज, द, न, ब, म, य, र, ल, व, ह) आने पर अः → ओ बन जाता है ।",
        "kn": "ಅಃ ನಂತರ ಅ ಅಥವಾ ಮೃದು ವ್ಯಂಜನ ಬಂದಾಗ ಅಃ → ಓ ಆಗುತ್ತದೆ."
      },
      "plain": {
        "en": "That's why you constantly see masculine nouns ending in -ओ instead of -अः in flowing Sanskrit sentences: सन्तो बालाः (सन्तः + बालाः), कठोरो भवति (कठोरः + भवति)!",
        "dev": "तेनैव गद्ये पद्ये च «सन्तो बालाः», «कठोरो भवति», «सोऽवदत्» इति ओकारान्तानि रूपाणि दृश्यन्ते ।",
        "hi": "इसीलिए वाक्यों में सन्तो बालाः, कठोरो भवति, इतो गच्छति जैसे ओकार रूप खूब दिखते हैं ।",
        "kn": "ಇದರಿಂದಲೇ ವಾಕ್ಯಗಳಲ್ಲಿ ಸಂತೋ ಬಾಲಾಃ, ಕಠೋರೋ ಭವತಿ, ಇತೋ ಗಚ್ಛತಿ ಎಂಬ ರೂಪಗಳು ಕಾಣುತ್ತವೆ."
      },
      "howToSpot": {
        "en": "Any Masc Nom Sg word unexpectedly ending in -ओ before a voiced consonant or ऽ!",
        "dev": "मृदुव्यञ्जनात् ऽ-चिह्नात् वा पूर्वं -ओ अन्तः ।",
        "hi": "मृदु व्यंजन या ऽ से ठीक पहले -ओ की मात्रा ।",
        "kn": "ಮೃದು ವ್ಯಂಜನ ಅಥವಾ ಽ ಹಿಂದೆ -ಓ ಮಾತ್ರೆ."
      },
      "examples": [
        {
          "dev": "कालोऽस्मि = कालः + अस्मि",
          "gloss": {
            "en": "अः + अ → ओऽ (Utva + Guṇa + Pūrvarūpa)",
            "dev": "अः + अ → ओऽ",
            "hi": "अः + अ → ओऽ",
            "kn": "ಅಃ + ಅ → ಓಽ"
          },
          "key": "11.32"
        },
        {
          "dev": "आत्मनो बन्धुः = आत्मनः + बन्धुः",
          "gloss": {
            "en": "अः + ब् → ओ ब् (Utva before voiced ब)",
            "dev": "अः + ब् → ओ ब्",
            "hi": "अः + ब् → ओ ब्",
            "kn": "ಅಃ + ಬ್ → ಓ ಬ್"
          },
          "key": "6.5"
        }
      ],
      "related": [
        "visarga_sandhi",
        "purvarupa",
        "visarga_repha"
      ],
      "filter": {
        "field": "sandhi",
        "value": "SUB:visarga_utva"
      }
    },
    {
      "id": "visarga_repha",
      "cat": "sandhi",
      "dev": "विसर्गरेफसन्धिः (ः → र्)",
      "iast": "Visarga-repha (ः → र्)",
      "title": {
        "en": "Visarga-Repha Sandhi (ः → र्)",
        "dev": "विसर्गरेफसन्धिः (ः → र्)",
        "hi": "विसर्ग-रेफ संधि (ः → र्)",
        "kn": "ವಿಸರ್ಗರೇಫ ಸಂಧಿ (ಃ → ರ್)"
      },
      "etymology": {
        "en": "Pāṇ. 8.2.66 (ससजुषो रुः): When Visarga follows any vowel EXCEPT अ/आ (i.e. इ, ई, उ, ऊ, ए, ऐ, ओ, औ) and meets a vowel or voiced consonant, it turns into र्!",
        "dev": "अ/आ-भिन्नस्वरात् परस्य विसर्गस्य स्वरे मृदुव्यञ्जने वा परे «र्» भवति — यथा हरिः + अर्च्यते = हरिरर्च्यते ।",
        "hi": "अ/आ को छोड़कर किसी भी स्वर के बाद का विसर्ग स्वर या मृदु व्यंजन आने पर «र्» बन जाता है ।",
        "kn": "ಅ/ಆ ಬಿಟ್ಟು ಬೇರೆ ಸ್ವರದ ನಂತರದ ವಿಸರ್ಗವು ಸ್ವರ/ಮೃದು ವ್ಯಂಜನದ ಮುಂದೆ «ರ್» ಆಗುತ್ತದೆ."
      },
      "plain": {
        "en": "Shows up everywhere: प्रापुः + जनाः = प्रापुर्जनाः, दाशरथिः + भूत्वा = दाशरथिर्भूत्वा, लक्ष्मीः + वसति = लक्ष्मीर्वसति, बाहुः + अस्ति = बाहुरस्ति, गुरुः + आगच्छति = गुरुरागच्छति!",
        "dev": "प्रापुर्जनाः, दाशरथिर्भूत्वा, लक्ष्मीर्वसति, धेनुर्गच्छति, गुरुरागच्छति ।",
        "hi": "प्रापुर्जनाः, दाशरथिर्भूत्वा, लक्ष्मीर्वसति, गुरुरागच्छति — सब इसी नियम से बनते हैं!",
        "kn": "ಪ್ರಾಪುರ್ಜನಾಃ, ದಾಶರಥಿರ್ಭೂತ್ವಾ, ಲಕ್ಷ್ಮೀರ್ವಸತಿ, ಗುರುರಾಗಚ್ಛತಿ!"
      },
      "howToSpot": {
        "en": "Look for a repha (र् stroke on top, e.g. र्ज, र्भू, र्व) or a medial -र- after इ/उ (बाहुरस्ति, गुरुरागच्छति).",
        "dev": "इ/उ/ई/औ अनन्तरं रेफः (र्) ।",
        "hi": "इ, उ, ई, औ के बाद «र्» (रेफ) दिखता है ।",
        "kn": "ಇ, ಉ, ಈ, ಔ ನಂತರ «ರ್» (ಅರ್ಕಾವತ್ತು) ಕಾಣುತ್ತದೆ."
      },
      "examples": [
        {
          "dev": "कर्मफलहेतुर्भूः = कर्मफलहेतुः + भूः",
          "gloss": {
            "en": "उः + भ् → उर् भ्",
            "dev": "उः + भ् → उर् भ्",
            "hi": "उः + भ् → उर् भ्",
            "kn": "ಉಃ + ಭ್ → ಉರ್ ಭ್"
          },
          "key": "2.47"
        },
        {
          "dev": "ग्लानिर्भवति = ग्लानिः + भवति",
          "gloss": {
            "en": "इः + भ् → इर् भ्",
            "dev": "इः + भ् → इर् भ्",
            "hi": "इः + भ् → इर् भ्",
            "kn": "ಇಃ + ಭ್ → ಇರ್ ಭ್"
          },
          "key": "4.7"
        }
      ],
      "related": [
        "visarga_sandhi",
        "visarga_lopa",
        "visarga_utva"
      ],
      "filter": {
        "field": "sandhi",
        "value": "SUB:visarga_repha"
      }
    },
    {
      "id": "vyanjana_sandhi",
      "cat": "sandhi",
      "dev": "व्यञ्जनसन्धिः",
      "iast": "Vyañjana Sandhi (Consonant Sandhi)",
      "title": {
        "en": "Vyañjana Sandhi (Consonant Assimilation)",
        "dev": "व्यञ्जनसन्धिः (हल्सन्धिः)",
        "hi": "व्यंजन संधि (व्यंजनों का मेल)",
        "kn": "ವ್ಯಂಜನಸಂಧಿ"
      },
      "etymology": {
        "en": "Changes occurring when a final consonant meets the next sound: Jaśtva (voicing: त्→द्), Ścutva (palatal: त्→च्), Ṣṭutva (retroflex: त्→ट्, Lesson 25!), Anunāsika (nasal: त्→न्), Ṅamuḍāgama (न्→न्न्).",
        "dev": "व्यञ्जनस्य स्वरेण व्यञ्जनेन वा संयोगे विकारः — जश्त्वम्, श्चुत्वम्, ष्टुत्वम्, अनुनासिकः, ङमुडागमः ।",
        "hi": "व्यंजन के बाद स्वर या व्यंजन आने पर होने वाले परिवर्तन: जश्त्व (त्→द्), श्चुत्व (त्→च्), ष्टुत्व (त्→ट्), अनुनासिक (त्→न्) ।",
        "kn": "ವ್ಯಂಜನದ ಮುಂದೆ ಸ್ವರ/ವ್ಯಂಜನ ಬಂದಾಗ ಆಗುವ ಬದಲಾವಣೆ: ಜಶ್ತ್ವ (ತ್→ದ್), ಶ್ಚುತ್ವ (ತ್→ಚ್), ಷ್ಟುತ್ವ (ತ್→ಟ್), ಅನುನಾಸಿಕ (ತ್→ನ್)."
      },
      "plain": {
        "en": "Your mouth naturally harmonizes adjacent consonants: तत् + वनम् → तद्वनम् (voiced), पङ्कात् + निरगच्छत् → पङ्कान्निरगच्छत् (nasal), तत् + टीका → तट्टीका (retroflex).",
        "dev": "मुखसुखाय सवर्णीकरणम् — तद्वनम्, पङ्कान्निरगच्छत्, तट्टीका, प्रहरन्नपि ।",
        "hi": "उच्चारण की सहजता से व्यंजन अपने पड़ोसी के समान हो जाता है: तद्वनम्, पङ्कान्निरगच्छत्, तट्टीका ।",
        "kn": "ಉಚ್ಚಾರಣೆಯ ಸುಲಭತೆಗಾಗಿ ಪಕ್ಕದ ವ್ಯಂಜನಕ್ಕೆ ಹೊಂದಿಕೊಳ್ಳುತ್ತದೆ: ತದ್ವನಮ್, ಪಂಕಾನ್ನಿರಗಚ್ಛತ್, ತಟ್ಟೀಕಾ."
      },
      "howToSpot": {
        "en": "Check double consonants (न्न्, च्छ्, ट्ट्, द्ध्) or voiced stops (द् before vowels/voiced consonants: किञ्चिद्रत्नम्, यदशक्यम्).",
        "dev": "द्वित्वव्यञ्जनानि (न्न्, च्छ्, ट्ट्) अथवा पदान्ते जश्-वर्णाः (ग्, ज्, ड्, द्, ब्) ।",
        "hi": "जोड़ पर द्वित्व (न्न्, च्छ्, ट्ट्) या तृतीय वर्ण (ग्, द्, ब्) दिखते हैं ।",
        "kn": "ಜೋಡಣೆಯಲ್ಲಿ ದ್ವಿತ್ವ (ನ್ನ್, ಚ್ಛ್, ಟ್ಟ್) ಅಥವಾ ಮೃದು ವ್ಯಂಜನ (ಗ್, ದ್, ಬ್) ಕಾಣುತ್ತವೆ."
      },
      "examples": [
        {
          "dev": "तस्मादसक्तः = तस्मात् + असक्तः",
          "gloss": {
            "en": "Jaśtva voicing (त् + अ → द् + अ)",
            "dev": "जश्त्वसन्धिः (त् → द्)",
            "hi": "जश्त्व संधि (त् → द्)",
            "kn": "ಜಶ್ತ್ವ ಸಂಧಿ (ತ್ → ದ್)"
          },
          "key": "3.19"
        },
        {
          "dev": "सञ्जय = सम् + जय",
          "gloss": {
            "en": "Anusvāra + Parasavarṇa (म् + ज् → ञ्ज्)",
            "dev": "अनुस्वार-परसवर्णसन्धिः",
            "hi": "अनुस्वार-परसवर्ण संधि",
            "kn": "ಅನುಸ್ವಾರ-ಪರಸವರ್ಣ ಸಂಧಿ"
          },
          "key": "1.1"
        }
      ],
      "related": [
        "sandhi",
        "svara_sandhi",
        "visarga_sandhi"
      ],
      "filter": {
        "field": "sandhi",
        "value": "व्यञ्जनसन्धिः (Vyañjana)"
      }
    },
    {
      "id": "samasa",
      "cat": "samasa",
      "dev": "समासः",
      "iast": "Samāsa (Compound Word)",
      "title": {
        "en": "Samāsa (Compounding Words Together)",
        "dev": "समासः (संक्षिप्तपदम्)",
        "hi": "समास (शब्दों का संक्षिप्त मेल)",
        "kn": "ಸಮಾಸ (ಪದಗಳ ಸಂಕ್ಷಿಪ್ತ ಜೋಡಣೆ)"
      },
      "etymology": {
        "en": "समसनं समासः — \"compressing\" multiple words by dropping inner case endings and fusing them into ONE crisp word (समस्तपदम्), unpacked via its Vigraha-vākya (विग्रहवाक्यम्).",
        "dev": "अनेकपदानाम् एकपदीभवनं समासः । विग्रहवाक्येन अस्य अर्थः स्पष्टीक्रियते ।",
        "hi": "अनेक शब्दों के बीच की विभक्ति हटाकर एक नया संक्षिप्त शब्द बनाना «समास» कहलाता है । इसे तोड़कर समझाना «विग्रह» है ।",
        "kn": "ಅನೇಕ ಪದಗಳ ನಡುವಿನ ವಿಭಕ್ತಿ ಬಿಟ್ಟು ಒಂದೇ ಪದವಾಗಿ ಜೋಡಿಸುವುದೇ ಸಮಾಸ. ಅದನ್ನು ಬಿಡಿಸಿ ಹೇಳುವುದು ವಿಗ್ರಹವಾಕ್ಯ."
      },
      "plain": {
        "en": "Just like English \"battlefield\" (= field of battle), the Bhagavad Gītā weaves compact compounds everywhere: धर्मक्षेत्रम् (field of dharma), स्थितप्रज्ञः (one of steady wisdom), सर्वधर्मान् (all dharmas). Ask \"Which word is the boss?\" to classify any Samāsa!",
        "dev": "प्रमुखाः चत्वारः भेदाः — तत्पुरुषः (कर्मधारयः उपभेदः), बहुव्रीहिः, द्वन्द्वः, अव्ययीभावश्च ।",
        "hi": "चार मुख्य प्रकार हर जगह मिलते हैं: तत्पुरुष (व कर्मधारय), बहुव्रीहि, द्वंद्व और अव्ययीभाव ।",
        "kn": "ನಾಲ್ಕು ಮುಖ್ಯ ಪ್ರಕಾರಗಳು: ತತ್ಪುರುಷ (ಮತ್ತು ಕರ್ಮಧಾರಯ), ಬಹುವ್ರೀಹಿ, ದ್ವಂದ್ವ ಮತ್ತು ಅವ್ಯಯೀಭಾವ."
      },
      "howToSpot": {
        "en": "Tap each Samāsa family below to learn \"which word is the boss\" in that compound!",
        "dev": "अधः प्रत्येकं समासप्रकारं स्पृशतु —",
        "hi": "नीचे हर समास प्रकार पर क्लिक करके पहचान सीखें:",
        "kn": "ಕೆಳಗಿನ ಪ್ರತಿ ಸಮಾಸ ಪ್ರಕಾರ ಒತ್ತಿ ತಿಳಿಯಿರಿ:"
      },
      "examples": [
        {
          "dev": "धर्मक्षेत्रे",
          "gloss": {
            "en": "धर्मस्य क्षेत्रम् → Ṣaṣṭhī-tatpuruṣa",
            "dev": "षष्ठी-तत्पुरुषः",
            "hi": "षष्ठी तत्पुरुष (धर्म का क्षेत्र)",
            "kn": "ಷಷ್ಠೀ ತತ್ಪುರುಷ (ಧರ್ಮದ ಕ್ಷೇತ್ರ)"
          },
          "key": "1.1"
        },
        {
          "dev": "स्थितप्रज्ञः",
          "gloss": {
            "en": "स्थिता प्रज्ञा यस्य सः → Bahuvrīhi",
            "dev": "बहुव्रीहिः",
            "hi": "बहुव्रीहि (स्थिर प्रज्ञा वाला)",
            "kn": "ಬಹುವ್ರೀಹಿ (ಸ್ಥಿರ ಪ್ರಜ್ಞೆಯುಳ್ಳವನು)"
          },
          "key": "2.55"
        }
      ],
      "related": [
        "tatpurusa",
        "karmadharaya",
        "bahuvrihi",
        "dvandva",
        "avyayibhava",
        "nan_tatpurusa",
        "upapada_tatpurusa"
      ]
    },
    {
      "id": "tatpurusa",
      "cat": "samasa",
      "dev": "तत्पुरुषसमासः",
      "iast": "Tatpuruṣa (2nd Word is Boss)",
      "title": {
        "en": "Tatpuruṣa Samāsa (Determinative Compound)",
        "dev": "तत्पुरुषसमासः (उत्तरपदप्रधानः)",
        "hi": "तत्पुरुष समास (दूसरा शब्द प्रधान)",
        "kn": "ತತ್ಪುರುಷ ಸಮಾಸ (ಉತ್ತರಪದ ಪ್ರಧಾನ)"
      },
      "etymology": {
        "en": "तस्य पुरुषः = तत्पुरुषः (\"his servant\") — the SECOND word is the head/boss, while the first word supplies a hidden case (2nd–7th), negation (Nañ), or verb object (Upapada).",
        "dev": "उत्तरपदार्थप्रधानः तत्पुरुषः — द्वितीयादि-सप्तम्यन्तैः, नञ्-उपपदैर्वा युज्यते ।",
        "hi": "इसमें दूसरा शब्द मुख्य होता है और पहले शब्द की विभक्ति (को, से, के लिए, का, में) छिपी रहती है ।",
        "kn": "ಇದರಲ್ಲಿ ಎರಡನೆಯ ಪದವೇ ಪ್ರಧಾನ — ಮೊದಲ ಪದದ ವಿಭಕ್ತಿ (ದ್ವಿತೀಯಾ–ಸಪ್ತಮೀ) ಅಡಗಿರುತ್ತದೆ."
      },
      "plain": {
        "en": "Most common compound of all! The second word is the grammatical boss; the first word modifies it through an implicit case (2nd–7th): धर्मस्य क्षेत्रम् → धर्मक्षेत्रम् (6th), पाण्डोः पुत्राः → पाण्डुपुत्राः (6th), युद्धे शूरः → युद्धशूरः (7th).",
        "dev": "उत्तरपदार्थप्रधानः समासः — धर्मक्षेत्रम् (षष्ठी), पाण्डुपुत्राः (षष्ठी), लोकक्षयकृत् (उपपद), अकर्म (नञ्) ।",
        "hi": "उत्तरपद प्रधान समास: धर्मक्षेत्र (धर्म का क्षेत्र), पांडुपुत्र (पांडु के पुत्र), कर्मफल (कर्म का फल) ।",
        "kn": "ಉತ್ತರಪದ ಪ್ರಧಾನ ಸಮಾಸ: ಧರ್ಮಕ್ಷೇತ್ರ (ಧರ್ಮದ ಕ್ಷೇತ್ರ), ಪಾಂಡುಪುತ್ರ (ಪಾಂಡುವಿನ ಮಕ್ಕಳು), ಕರ್ಮಫಲ (ಕರ್ಮದ ಫಲ)."
      },
      "howToSpot": {
        "en": "Read it right-to-left with \"of / by / for / in\": भुवनेश्वर = \"Lord OF the worlds\", कूपखननम् = \"digging OF a well\".",
        "dev": "अर्थे उत्तरपदं मुख्यम् — «भुवनानाम् ईश्वरः», «कूपस्य खननम्» ।",
        "hi": "दाएँ से बाएँ «का/के लिए/से/में» लगाकर पढ़ें: भुवनेश्वर = भुवनों का ईश्वर ।",
        "kn": "ಬಲದಿಂದ ಎಡಕ್ಕೆ «ದ/ಗಾಗಿ/ಇಂದ» ಸೇರಿಸಿ ಓದಿ: ಭುವನೇಶ್ವರ = ಲೋಕಗಳ ಒಡೆಯ."
      },
      "examples": [
        {
          "dev": "धर्मक्षेत्रे = धर्मस्य क्षेत्रम् (तस्मिन्)",
          "gloss": {
            "en": "field of dharma (6th Tatpuruṣa)",
            "dev": "षष्ठी-तत्पुरुषः",
            "hi": "षष्ठी तत्पुरुष",
            "kn": "ಷಷ್ಠೀ ತತ್ಪುರುಷ"
          },
          "key": "1.1"
        },
        {
          "dev": "कर्मफलहेतुः",
          "gloss": {
            "en": "cause of the fruit of action (nested 6th Tatpuruṣa)",
            "dev": "गर्भित-षष्ठीतत्पुरुषः",
            "hi": "कर्म के फल का हेतु",
            "kn": "ಕರ್ಮಫಲದ ಕಾರಣ"
          },
          "key": "2.47"
        }
      ],
      "related": [
        "samasa",
        "karmadharaya",
        "nan_tatpurusa",
        "upapada_tatpurusa",
        "bahuvrihi"
      ],
      "filter": {
        "field": "samasa",
        "value": "ALL:तत्पुरुषः"
      }
    },
    {
      "id": "karmadharaya",
      "cat": "samasa",
      "dev": "कर्मधारयसमासः",
      "iast": "Karmadhāraya (Adjective + Noun)",
      "title": {
        "en": "Karmadhāraya Samāsa (Descriptive / Metaphor Compound)",
        "dev": "कर्मधारयसमासः (विशेषण-विशेष्यम्)",
        "hi": "कर्मधारय समास (विशेषण + संज्ञा / रूपक)",
        "kn": "ಕರ್ಮಧಾರಯ ಸಮಾಸ (ವಿಶೇಷಣ + ವಿಶೇಷ್ಯ)"
      },
      "etymology": {
        "en": "A special kind of Tatpuruṣa where both members refer to the SAME entity (Sāmānādhikaraṇya): Adjective + Noun (महर्षिः = महान् ऋषिः) or Metaphor (व्योमकासारः = sky-lake).",
        "dev": "विशेषण-विशेष्ययोः उपमान-उपमेययोर्वा समासः कर्मधारयः — यथा महर्षिः, प्रत्यक्षदेवता, क्षमाशस्त्रम् ।",
        "hi": "जहाँ पहला शब्द दूसरे की विशेषता बताए (महर्षिः = महान ऋषि) या रूपक हो (क्षमाशस्त्रम् = क्षमा रूपी शस्त्र) ।",
        "kn": "ಮೊದಲ ಪದ ಎರಡನೆಯದರ ವಿಶೇಷಣ (ಮಹರ್ಷಿಃ = ಮಹಾನ್ ಋಷಿ) ಅಥವಾ ರೂಪಕ (ಕ್ಷಮಾಶಸ್ತ್ರಮ್ = ಕ್ಷಮೆಯೆಂಬ ಆಯುಧ)."
      },
      "plain": {
        "en": "Translates cleanly as \"adjective + noun\" (वामहस्तः = left hand, घनध्वान्तम् = thick darkness) or \"X which is Y\" (व्योमकासारः = the lake of the sky).",
        "dev": "प्रत्यक्षदेवता, वामहस्तः, महर्षिः, घनध्वान्तम्, क्षमाशस्त्रम् ।",
        "hi": "प्रत्यक्षदेवता, वामहस्त (बायाँ हाथ), महर्षि, क्षमाशस्त्र ।",
        "kn": "ಪ್ರತ್ಯಕ್ಷದೇವತಾ, ವಾಮಹಸ್ತಃ, ಮಹರ್ಷಿಃ, ಕ್ಷಮಾಶಸ್ತ್ರಮ್."
      },
      "howToSpot": {
        "en": "Both words describe the same thing (no \"of / for\" needed between them!).",
        "dev": "उभयोरपि समानविभक्तिः (च असौ / एव) विग्रहे भवति ।",
        "hi": "दोनों पद एक ही वस्तु के बारे में बताते हैं (विग्रह में «च असौ» या «एव») ।",
        "kn": "ಎರಡೂ ಪದಗಳು ಒಂದೇ ವಸ್ತುವನ್ನು ವರ್ಣಿಸುತ್ತವೆ."
      },
      "examples": [
        {
          "dev": "सर्वधर्मान् = सर्वान् धर्मान्",
          "gloss": {
            "en": "all dharmas (Adj + Noun)",
            "dev": "विशेषणपूर्वपद-कर्मधारयः",
            "hi": "सभी धर्म (कर्मधारय)",
            "kn": "ಎಲ್ಲಾ ಧರ್ಮಗಳು (ಕರ್ಮಧಾರಯ)"
          },
          "key": "18.66"
        },
        {
          "dev": "सर्वपापेभ्यः = सर्वेभ्यः पापेभ्यः",
          "gloss": {
            "en": "from all sins (Adj + Noun)",
            "dev": "कर्मधारयः",
            "hi": "सभी पापों से (कर्मधारय)",
            "kn": "ಎಲ್ಲಾ ಪಾಪಗಳಿಂದ (ಕರ್ಮಧಾರಯ)"
          },
          "key": "18.66"
        }
      ],
      "related": [
        "samasa",
        "tatpurusa",
        "bahuvrihi"
      ],
      "filter": {
        "field": "samasa",
        "value": "ALL:कर्मधारयः"
      }
    },
    {
      "id": "bahuvrihi",
      "cat": "samasa",
      "dev": "बहुव्रीहिसमासः",
      "iast": "Bahuvrīhi (Possessive · Outside Boss)",
      "title": {
        "en": "Bahuvrīhi Samāsa (Possessive Compound · \"One whose…\")",
        "dev": "बहुव्रीहिसमासः (अन्यपदप्रधानः)",
        "hi": "बहुव्रीहि समास (अन्य पद प्रधान · «जिसका...»)",
        "kn": "ಬಹುವ್ರೀಹಿ ಸಮಾಸ (ಅನ್ಯಪದ ಪ್ರಧಾನ · «ಯಾರ...»)"
      },
      "etymology": {
        "en": "बहुः व्रीहिः यस्य सः (\"he who has much rice\" = a wealthy farmer!) — neither word inside is the boss; together they act as an ADJECTIVE pointing to an outside owner!",
        "dev": "अन्यपदार्थप्रधानः बहुव्रीहिः — विग्रहे यस्य/यस्याः/येन/येषां सः इति भवति ।",
        "hi": "दोनों पद मिलकर किसी तीसरे व्यक्ति/वस्तु का विशेषण बनते हैं: «जिसके पास...» (चारुमण्डलः, निर्विघ्ना, मन्दधीः) ।",
        "kn": "ಎರಡೂ ಪದಗಳು ಸೇರಿ ಬೇರೊಬ್ಬ ವ್ಯಕ್ತಿ/ವಸ್ತುವಿನ ವಿಶೇಷಣವಾಗುತ್ತವೆ: «ಯಾರ...» (ನಿರ್ವಿಘ್ನಾ, ಮಂದಧೀಃ)."
      },
      "plain": {
        "en": "Think of English \"redhead\" (a person whose hair is red) or \"barefoot\"! In Sanskrit: मन्दधीः (\"one whose wit is dull\"), निर्विघ्ना (\"journey whose obstacles are gone\"), चारुमण्डलः (\"moon whose orb is lovely\").",
        "dev": "निर्विघ्ना (निर्गतानि विघ्नानि यस्याः सा), प्राञ्जलिः, मन्दधीः, वसिष्ठाद्याः ।",
        "hi": "जैसे निर्विघ्ना (जिसके विघ्न दूर हो गए), मन्दधीः (जिसकी बुद्धि मंद है), अपदः (जिसके पैर नहीं) ।",
        "kn": "ಉದಾ: ನಿರ್ವಿಘ್ನಾ (ವಿಘ್ನಗಳಿಲ್ಲದ), ಮಂದಧೀಃ (ಮಂದಬುದ್ಧಿಯುಳ್ಳವನು), ಅಪದಃ (ಕಾಲಿಲ್ಲದ)."
      },
      "howToSpot": {
        "en": "Look at the gender! A neuter/feminine word ending up Masculine (like धीः f. → मन्दधीः m.) or a noun acting as an adjective describing someone else is a huge Bahuvrīhi clue!",
        "dev": "विशेष्यलिङ्गग्रहणं बहुव्रीहेः प्रमुखं चिह्नम् (यथा — मन्दधीः पुंलिङ्गम्) ।",
        "hi": "जब पूरा समास किसी दूसरे शब्द के विशेषण के रूप में उसका लिंग ग्रहण कर ले! (विग्रह में «यस्य/यस्याः/येन»)",
        "kn": "ಸಮಾಸವು ಬೇರೊಂದು ಪದದ ವಿಶೇಷಣವಾಗಿ ಅದರ ಲಿಂಗ ಪಡೆದಾಗ ಬಹುವ್ರೀಹಿ!"
      },
      "examples": [
        {
          "dev": "स्थितप्रज्ञः = स्थिता प्रज्ञा यस्य सः",
          "gloss": {
            "en": "one whose wisdom is steady (377 Bahuvrīhis in Gītā!)",
            "dev": "अन्यपदार्थप्रधानः बहुव्रीहिः",
            "hi": "जिसकी प्रज्ञा स्थिर है वह",
            "kn": "ಸ್ಥಿರ ಪ್ರಜ್ಞೆಯುಳ್ಳವನು (ಬಹುವ್ರೀಹಿ)"
          },
          "key": "2.55"
        },
        {
          "dev": "ऊर्ध्वमूलम् = ऊर्ध्वानि मूलानि यस्य सः",
          "gloss": {
            "en": "having roots above (the Aśvattha tree)",
            "dev": "बहुव्रीहिः",
            "hi": "जिसकी जड़ें ऊपर हैं (अश्वत्थ)",
            "kn": "ಮೇಲ್ಮುಖ ಬೇರುಗಳುಳ್ಳ (ಅಶ್ವತ್ಥ)"
          },
          "key": "15.1"
        }
      ],
      "related": [
        "samasa",
        "karmadharaya",
        "tatpurusa"
      ],
      "filter": {
        "field": "samasa",
        "value": "ALL:बहुव्रीहिः"
      }
    },
    {
      "id": "dvandva",
      "cat": "samasa",
      "dev": "द्वन्द्वसमासः",
      "iast": "Dvandva (\"A and B\" Compound)",
      "title": {
        "en": "Dvandva Samāsa (Co-ordinative \"And\" Compound)",
        "dev": "द्वन्द्वसमासः (उभयपदप्रधानः)",
        "hi": "द्वंद्व समास («और» वाला समास)",
        "kn": "ದ್ವಂದ್ವ ಸಮಾಸ («ಮತ್ತು» ಸಮಾಸ)"
      },
      "etymology": {
        "en": "चार्थे द्वन्द्वः (Pāṇ. 2.2.29) — BOTH (or all!) members are equal bosses joined by a hidden \"च\" (\"and\")!",
        "dev": "उभयपदार्थप्रधानः द्वन्द्वः — विग्रहे «च» इति भवति (देवाश्च असुराश्च = देवासुराः) ।",
        "hi": "जहाँ सभी पद बराबर प्रधान हों और बीच में «और» (च) छिपा हो — जैसे देवासुराः, व्याघ्रचित्रकौ, मातापुत्रयोः ।",
        "kn": "ಎಲ್ಲಾ ಪದಗಳೂ ಸಮಾನ ಪ್ರಧಾನವಾಗಿದ್ದು ನಡುವೆ «ಮತ್ತು» (ಚ) ಅಡಗಿರುತ್ತದೆ — ಉದಾ: ದೇವಾಸುರಾಃ, ವ್ಯಾಘ್ರಚಿತ್ರಕೌ."
      },
      "plain": {
        "en": "Two items take Dual ending (व्याघ्रचित्रकौ = tiger and leopard; मातापुत्रयोः = of mother and son); three or more take Plural (स्रग्गन्धाम्बरभूषणैः = garlands, scent, robes & ornaments)!",
        "dev": "द्वयोः द्विवचनं (व्याघ्रचित्रकौ), बहूनां बहुवचनं (स्रग्गन्धाम्बरभूषणैः) भवति ।",
        "hi": "दो होने पर द्विवचन (व्याघ्रचित्रकौ) और अधिक होने पर बहुवचन (स्रग्गन्धाम्बरभूषणैः) ।",
        "kn": "ಎರಡು ಇದ್ದರೆ ದ್ವಿವಚನ (ವ್ಯಾಘ್ರಚಿತ್ರಕೌ), ಹೆಚ್ಚು ಇದ್ದರೆ ಬಹುವಚನ (ಸ್ರಗ್ಗಂಧಾಂಬರಭೂಷಣೈಃ)."
      },
      "howToSpot": {
        "en": "Two or more nouns glued together with a Dual (-औ/-योः) or Plural ending.",
        "dev": "द्विवचनं (-औ) बहुवचनं वा समस्ते पदे ।",
        "hi": "दो या अधिक संज्ञाएँ एक साथ द्विवचन/बहुवचन में ।",
        "kn": "ಎರಡು ಅಥವಾ ಹೆಚ್ಚು ನಾಮಪದಗಳು ದ್ವಿವಚನ/ಬಹುವಚನದಲ್ಲಿ."
      },
      "examples": [
        {
          "dev": "सुखदुःखे = सुखं च दुःखं च",
          "gloss": {
            "en": "pleasure and pain (Dual Dvandva)",
            "dev": "इतरेतरद्वन्द्वः",
            "hi": "सुख और दुःख (द्वंद्व)",
            "kn": "ಸುಖ ಮತ್ತು ದುಃಖ (ದ್ವಂದ್ವ)"
          },
          "key": "2.38"
        },
        {
          "dev": "प्राणापानौ = प्राणश्च अपानश्च",
          "gloss": {
            "en": "prāṇa and apāna breaths (Dual Dvandva)",
            "dev": "इतरेतरद्वन्द्वः",
            "hi": "प्राण और अपान (द्वंद्व)",
            "kn": "ಪ್ರಾಣ ಮತ್ತು ಅಪಾನ (ದ್ವಂದ್ವ)"
          },
          "key": "5.27"
        }
      ],
      "related": [
        "samasa",
        "vacana"
      ],
      "filter": {
        "field": "samasa",
        "value": "ALL:द्वन्द्वः"
      }
    },
    {
      "id": "avyayibhava",
      "cat": "samasa",
      "dev": "अव्ययीभावसमासः",
      "iast": "Avyayībhāva (Indeclinable Compound)",
      "title": {
        "en": "Avyayībhāva Samāsa (Adverbial Compound · 1st Word Boss)",
        "dev": "अव्ययीभावसमासः (पूर्वपदप्रधानः)",
        "hi": "अव्ययीभाव समास (पहला पद प्रधान · अव्यय)",
        "kn": "ಅವ್ಯಯೀಭಾವ ಸಮಾಸ (ಪೂರ್ವಪದ ಪ್ರಧಾನ · ಅವ್ಯಯ)"
      },
      "etymology": {
        "en": "अनव्ययम् अव्ययं भवति इति अव्ययीभावः — starts with a prefix/indeclinable (प्रति, यथा, उप, आ) and turns the ENTIRE compound into an unchanging Neuter-like Avyaya!",
        "dev": "पूर्वपदार्थप्रधानः नित्यम् अव्ययभूतः समासः — यथा प्रत्यहम् (अहनि अहनि), यथार्हम् (अर्हम् अनतिक्रम्य) ।",
        "hi": "पहला पद अव्यय/उपसर्ग होता है और पूरा समास अव्यय (अविकारी) बन जाता है: प्रत्यहम्, यथार्हम् ।",
        "kn": "ಮೊದಲ ಪದ ಅವ್ಯಯ/ಉಪಸರ್ಗವಾಗಿದ್ದು ಇಡೀ ಸಮಾಸವೇ ಅವ್ಯಯವಾಗುತ್ತದೆ: ಪ್ರತ್ಯಹಮ್, ಯಥಾರ್ಹಮ್."
      },
      "plain": {
        "en": "Super easy to recognize: प्रत्यहम् (\"every day\"), यथार्हम् (\"according to merit\"), यथाशक्ति (\"according to ability\"), उपकीचकम् (\"near the bamboo\").",
        "dev": "प्रत्यहम्, यथार्हम्, उपकीचकम् — एतानि सर्वदा अव्ययानि ।",
        "hi": "प्रत्यहम् (प्रतिदिन), यथार्हम् (यथायोग्य), उपकीचकम् (बाँस के पास) ।",
        "kn": "ಪ್ರತ್ಯಹಮ್ (ಪ್ರತಿದಿನ), ಯಥಾರ್ಹಮ್ (ಯೋಗ್ಯತೆಗೆ ತಕ್ಕಂತೆ)."
      },
      "howToSpot": {
        "en": "Begins with प्रति-, यथा-, उप-, स-, निर्- and ends in frozen -अम् (never declines!).",
        "dev": "आदौ प्रति-/यथा-/उप-, अन्ते -अम् (अव्ययम्) ।",
        "hi": "शुरू में प्रति-/यथा-/उप- और अंत में अचल «-अम्» ।",
        "kn": "ಮೊದಲಲ್ಲಿ ಪ್ರತಿ-/ಯಥಾ-/ಉಪ- ಮತ್ತು ಕೊನೆಯಲ್ಲಿ ಬದಲಾಗದ «-ಅಮ್»."
      },
      "examples": [
        {
          "dev": "यथाभागम् = भागम् अनतिक्रम्य",
          "gloss": {
            "en": "according to respective divisions (Indeclinable)",
            "dev": "अव्ययीभावः",
            "hi": "अपनी-अपनी टुकड़ी के अनुसार",
            "kn": "ತಮ್ಮ ತಮ್ಮ ವಿಭಾಗಾನುಸಾರ"
          },
          "key": "1.11"
        },
        {
          "dev": "प्रत्यनीकेषु",
          "gloss": {
            "en": "in the opposing armies",
            "dev": "अव्ययीभावः",
            "hi": "विरोधी सेनाओं में",
            "kn": "ಪ್ರತಿಸೇನೆಗಳಲ್ಲಿ"
          },
          "key": "11.32"
        }
      ],
      "related": [
        "samasa",
        "avyaya"
      ],
      "filter": {
        "field": "samasa",
        "value": "अव्ययीभावः"
      }
    },
    {
      "id": "padaccheda",
      "cat": "reading",
      "dev": "पदच्छेदः",
      "iast": "Padaccheda (Word-Splitting)",
      "title": {
        "en": "Padaccheda (Splitting Sandhi into Individual Words)",
        "dev": "पदच्छेदः (पदानां विभागः)",
        "hi": "पदच्छेद (संधि तोड़कर शब्द अलग करना)",
        "kn": "ಪದಚ್ಛೇದ (ಸಂಧಿ ಬಿಡಿಸಿ ಪದ ಬೇರ್ಪಡಿಸುವುದು)"
      },
      "etymology": {
        "en": "पदानां छेदः — undoing all external Sandhis so each standalone word (Pada) stands clearly separated.",
        "dev": "संहितपाठात् सन्धिं विच्छिद्य प्रत्येकं पदं पृथक्करणम् ।",
        "hi": "संधि से जुड़े शब्दों को अलग-अलग स्वतंत्र शब्दों के रूप में तोड़ना ।",
        "kn": "ಸಂಧಿಯಿಂದ ಸೇರಿದ ಪದಗಳನ್ನು ಪ್ರತ್ಯೇಕ ಸ್ವತಂತ್ರ ಪದಗಳಾಗಿ ಬಿಡಿಸುವುದು."
      },
      "plain": {
        "en": "Always Step 1 of reading Sanskrit! Before translating, split e.g. अथायोध्यानिवसास्ते → अथ + अयोध्यानिवसाः + ते. Toggle \"Split Words\" in the Grammar tab to practice!",
        "dev": "संस्कृतपठनस्य प्रथमं सोपानम् — सन्धिविच्छेदेन पदानि स्पष्टानि भवन्ति ।",
        "hi": "संस्कृत पढ़ने का पहला चरण! व्याकरण टैब में «पदच्छेद» बटन से किसी भी वाक्य को तुरंत तोड़कर देखें ।",
        "kn": "ಸಂಸ್ಕೃತ ಓದುವ ಮೊದಲ ಹಂತ! ವ್ಯಾಕರಣ ವಿಭಾಗದಲ್ಲಿ «ಬಿಡಿಸಿದ ಪದಗಳು» ಒತ್ತಿ ಅಭ್ಯಾಸ ಮಾಡಿ."
      },
      "howToSpot": {
        "en": "Shown as color-coded clickable chips at the top of every Grammar Explorer view.",
        "dev": "व्याकरणविभागे उपरि वर्णचिह्नितपदपङ्क्त्यां दृश्यते ।",
        "hi": "हर व्याकरण दृश्य में ऊपर रंगीन शब्द-चिप्स के रूप में दिखता है ।",
        "kn": "ಪ್ರತಿ ವ್ಯಾಕರಣ ನೋಟದ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಬಣ್ಣದ ಪದ-ಚಿಪ್ಸ್ ರೂಪದಲ್ಲಿ ಕಾಣುತ್ತದೆ."
      },
      "examples": [
        {
          "dev": "पाण्डवाः + च + एव",
          "gloss": {
            "en": "1 fused phrase splits into 3 clean padas",
            "dev": "पदच्छेद-उदाहरणम्",
            "hi": "३ स्वतंत्र पद",
            "kn": "೩ ಬಿಡಿ ಪದಗಳು"
          },
          "key": "1.1"
        }
      ],
      "related": [
        "sandhi",
        "anvaya",
        "subanta",
        "tinganta",
        "avyaya"
      ]
    },
    {
      "id": "anvaya",
      "cat": "reading",
      "dev": "अन्वयः",
      "iast": "Anvaya (Prose Syntactic Order)",
      "title": {
        "en": "Anvaya (Rearranging Words into Natural Prose Order)",
        "dev": "अन्वयः (अर्थानुसारी गद्यक्रमः)",
        "hi": "अन्वय (गद्य का स्वाभाविक क्रम)",
        "kn": "ಅನ್ವಯ (ಸಹಜ ಗದ್ಯ ಕ್ರಮ)"
      },
      "etymology": {
        "en": "अनु + इ (\"to follow in logical sequence\") — rearranging poetic or inverted word order into straightforward Subject → Modifiers → Object → Verb order.",
        "dev": "श्लोकस्थपदानां कर्तृ-कर्म-क्रियादियोग्यक्रमेण व्यवस्थापनम् ।",
        "hi": "कविता या श्लोक के शब्दों को कर्ता → कर्म → क्रिया के सरल गद्य क्रम में सजाना ।",
        "kn": "ಶ್ಲೋಕದ ಪದಗಳನ್ನು ಕರ್ತೃ → ಕರ್ಮ → ಕ್ರಿಯೆ ಎಂಬ ಸಹಜ ಗದ್ಯ ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸುವುದು."
      },
      "plain": {
        "en": "Sanskrit verses juggle word order to fit poetic rhythm (Chandas). Anvaya untangles the verse into a crystal-clear sentence — and brackets any implied verb like [अस्ति] (\"is\")!",
        "dev": "छन्दोऽनुरोधेन परिवर्तितं श्लोकक्रमम् अन्वयः सरलं करोति, अध्याहृतक्रियाञ्च [अस्ति] कोष्ठके दर्शयति ।",
        "hi": "छंद के लिए बदले गए श्लोक के क्रम को अन्वय सीधा बना देता है और छिपी हुई क्रिया [अस्ति] को भी स्पष्ट कर देता है ।",
        "kn": "ಛಂದಸ್ಸಿಗಾಗಿ ಬದಲಾದ ಪದಕ್ರಮವನ್ನು ಅನ್ವಯವು ನೇರ ಗದ್ಯವಾಗಿಸುತ್ತದೆ ಮತ್ತು ಅಧ್ಯಾಹೃತ [ಅಸ್ತಿ] ಕ್ರಿಯೆಯನ್ನು ತೋರಿಸುತ್ತದೆ."
      },
      "howToSpot": {
        "en": "Displayed right next to Grammatical Meaning in every sentence and śloka!",
        "dev": "प्रत्येकं वाक्ये अर्थस्य पार्श्वे अन्वयः दत्तः ।",
        "hi": "हर वाक्य और श्लोक के विश्लेषण में अर्थ के साथ दिया गया है ।",
        "kn": "ಪ್ರತಿ ವಾಕ್ಯ ಮತ್ತು ಶ್ಲೋಕದಲ್ಲಿ ಅರ್ಥದ ಪಕ್ಕದಲ್ಲಿ ನೀಡಲಾಗಿದೆ."
      },
      "examples": [
        {
          "dev": "सञ्जय! धर्मक्षेत्रे कुरुक्षेत्रे समवेताः युयुत्सवः मामकाः पाण्डवाः च एव किम् अकुर्वत?",
          "gloss": {
            "en": "Prose order turns verse BG 1.1 into a clear question!",
            "dev": "अन्वयः (गद्यक्रमः)",
            "hi": "गद्य क्रम से सीधा अर्थ",
            "kn": "ಅನ್ವಯದಿಂದ ನೇರ ವಾಕ್ಯಾರ್ಥ"
          },
          "key": "1.1"
        }
      ],
      "related": [
        "padaccheda",
        "chandas",
        "karaka"
      ]
    },
    {
      "id": "chandas",
      "cat": "reading",
      "dev": "छन्दः (अनुष्टुप्)",
      "iast": "Chandas (Poetic Metre)",
      "title": {
        "en": "Chandas (Poetic Metre · Anuṣṭup / Śloka)",
        "dev": "छन्दः (पद्यमापनम् · अनुष्टुप्)",
        "hi": "छंद (काव्य-माप · अनुष्टुप् श्लोक)",
        "kn": "ಛಂದಸ್ಸು (ಪದ್ಯದ ಲಯ · ಅನುಷ್ಟುಪ್)"
      },
      "etymology": {
        "en": "The rhythmic syllable pattern of Sanskrit verse. Over 90% of the Bhagavad Gītā uses Anuṣṭup (8×4 = 32 syllables), shifting to majestic Triṣṭup / Upajāti (11×4 = 44 syllables) during climactic moments like Arjuna's awe in Ch 11.",
        "dev": "पद्यस्य अक्षरगणनियमः छन्दः । गीतायां प्रायशः अनुष्टुप् (८×४), विशिष्टस्थलेषु त्रिष्टुप् / उपजातिः (११×४) प्रयुज्यते ।",
        "hi": "श्लोक की लय और अक्षर-गणना का नियम छंद कहलाता है । गीता में मुख्यतः अनुष्टुप् (८×४) और विशेष अवसरों पर त्रिष्टुप्/उपजाति (११×४) छंद हैं ।",
        "kn": "ಶ್ಲೋಕದ ಲಯ ಮತ್ತು ಅಕ್ಷರಗಣನೆಯ ನಿಯಮವೇ ಛಂದಸ್ಸು. ಗೀತೆಯಲ್ಲಿ ಮುಖ್ಯವಾಗಿ ಅನುಷ್ಟುಪ್ (೮×೪) ಹಾಗೂ ಮಹತ್ತರ ಸನ್ನಿವೇಶಗಳಲ್ಲಿ ತ್ರಿಷ್ಟುಪ್ / ಉಪಜಾತಿ (೧೧×೪) ಬಳಕೆಯಾಗಿದೆ."
      },
      "plain": {
        "en": "Count 8 syllables per quarter in BG 1.1 or 2.47 (Anuṣṭup), then compare with 11 syllables per quarter in Arjuna's cosmic-form hymn in BG 11.15–50 (Triṣṭup/Upajāti) — the rhythm itself mirrors the emotion!",
        "dev": "गीता १.१ (अनुष्टुप् — प्रतिपादं ८ अक्षराणि) तथा ११.१५ (त्रिष्टुप्/उपजातिः — प्रतिपादं ११ अक्षराणि) इति छन्दोभेदं पश्यतु ।",
        "hi": "गीता १.१ या २.४७ में प्रति चरण ८ अक्षर (अनुष्टुप्) और अध्याय ११ के विश्वरूप स्तुति में प्रति चरण ११ अक्षर (त्रिष्टुप्/उपजाति) गिनें!",
        "kn": "ಗೀತೆ ೧.೧ ರಲ್ಲಿ ಪ್ರತಿ ಪಾದಕ್ಕೆ ೮ ಅಕ್ಷರ (ಅನುಷ್ಟುಪ್) ಮತ್ತು ಅಧ್ಯಾಯ ೧೧ ರ ವಿಶ್ವರೂಪ ಸ್ತುತಿಯಲ್ಲಿ ೧೧ ಅಕ್ಷರ (ತ್ರಿಷ್ಟುಪ್/ಉಪಜಾತಿ) ಎಣಿಸಿ ನೋಡಿ!"
      },
      "howToSpot": {
        "en": "Shown as a Chandas badge on every verse header in the Grammar Explorer and inline chapter drawers.",
        "dev": "प्रत्येकश्लोकस्य शीर्षके «छन्दः» इति चिह्ने दृश्यते ।",
        "hi": "व्याकरण एक्सप्लोरर में हर श्लोक के शीर्ष पर «छंद» बैज में दिखता है ।",
        "kn": "ವ್ಯಾಕರಣ ಅನ್ವೇಷಕದಲ್ಲಿ ಪ್ರತಿ ಶ್ಲೋಕದ ಮೇಲ್ಭಾಗದಲ್ಲಿ «ಛಂದಸ್ಸು» ಬ್ಯಾಡ್ಜ್‌ನಲ್ಲಿ ಕಾಣುತ್ತದೆ."
      },
      "examples": [
        {
          "dev": "धर्मक्षेत्रे कुरुक्षेत्रे (8 + 8 syllables)",
          "gloss": {
            "en": "Anuṣṭup Śloka metre (8×4 = 32)",
            "dev": "अनुष्टुप् छन्दः",
            "hi": "अनुष्टुप् छंद (८×४)",
            "kn": "ಅನುಷ್ಟುಪ್ ಛಂದಸ್ಸು (೮×೪)"
          },
          "key": "1.1"
        },
        {
          "dev": "पश्यामि देवांस्तव देव देहे (11 syllables)",
          "gloss": {
            "en": "Triṣṭup / Upajāti metre (11×4 = 44)",
            "dev": "उपजातिः (त्रिष्टुप् छन्दः)",
            "hi": "उपजाति / त्रिष्टुप् छंद (११×४)",
            "kn": "ಉಪಜಾತಿ / ತ್ರಿಷ್ಟುಪ್ ಛಂದಸ್ಸು (೧೧×೪)"
          },
          "key": "11.15"
        }
      ],
      "related": [
        "anustup",
        "tristup",
        "padaccheda",
        "anvaya"
      ]
    },
    {
      "id": "sutra",
      "cat": "reading",
      "dev": "पाणिनिसूत्रम्",
      "iast": "Pāṇini Sūtra (Aṣṭādhyāyī)",
      "title": {
        "en": "Pāṇini Sūtra (Aṣṭādhyāyī Grammar Formula)",
        "dev": "पाणिनिसूत्रम् (अष्टाध्यायी)",
        "hi": "पाणिनि सूत्र (अष्टाध्यायी)",
        "kn": "ಪಾಣಿನಿ ಸೂತ್ರ (ಅಷ್ಟಾಧ್ಯಾಯೀ)"
      },
      "etymology": {
        "en": "A compressed, aphoristic rule from Maharṣi Pāṇini's 8-chapter treatise Aṣṭādhyāyī (~4,000 sūtras, numbered Chapter.Quarter.Sūtra like 6.1.87).",
        "dev": "महर्षिपाणिनेः अष्टाध्याय्याः संक्षिप्तव्याकरणनियमः — अध्याय.पाद.सूत्र (यथा ६.१.८७ आद्गुणः) ।",
        "hi": "महर्षि पाणिनि की अष्टाध्यायी का संक्षिप्त व्याकरण सूत्र — संख्या (जैसे ६.१.८७) का अर्थ है अध्याय ६, पाद १, सूत्र ८७ ।",
        "kn": "ಮಹರ್ಷಿ ಪಾಣಿನಿಯ ಅಷ್ಟಾಧ್ಯಾಯೀ ಗ್ರಂಥದ ಸಂಕ್ಷಿಪ್ತ ವ್ಯಾಕರಣ ಸೂತ್ರ (ಉದಾ: ೬.೧.೮೭ = ಅಧ್ಯಾಯ ೬, ಪಾದ ೧, ಸೂತ್ರ ೮೭)."
      },
      "plain": {
        "en": "Like source-code documentation for Sanskrit! Toggle \"Full Pāṇini\" in the Grammar tab to see the exact Aṣṭādhyāyī sūtra behind each Sandhi and derivation.",
        "dev": "पूर्णपाणिनीयदर्शने प्रत्येकसन्धेः मूलपाणिनिसूत्रं दृश्यते ।",
        "hi": "व्याकरण टैब में «पूर्ण पाणिनीय» चुनकर हर संधि का मूल अष्टाध्यायी सूत्र देखें ।",
        "kn": "ವ್ಯಾಕರಣ ವಿಭಾಗದಲ್ಲಿ «ಪೂರ್ಣ ಪಾಣಿನೀಯ» ಆರಿಸಿ ಪ್ರತಿ ಸಂಧಿಯ ಮೂಲ ಸೂತ್ರ ನೋಡಿ."
      },
      "howToSpot": {
        "en": "Appears in golden-brown under Sandhi cards in Full Pāṇini mode (e.g., आद्गुणः 6.1.87).",
        "dev": "पूर्णपाणिनीयदर्शने सन्धिकार्डमध्ये «सूत्रम्» इति दर्शितम् ।",
        "hi": "पूर्ण पाणिनीय दृश्य में संधि कार्ड के नीचे «सूत्र» शीर्षक से ।",
        "kn": "ಪೂರ್ಣ ಪಾಣಿನೀಯ ನೋಟದಲ್ಲಿ ಸಂಧಿ ಕಾರ್ಡ್ ಒಳಗೆ «ಸೂತ್ರ» ಎಂದು ಕಾಣುತ್ತದೆ."
      },
      "examples": [
        {
          "dev": "सङ्गोऽस्तु (Pāṇ. 6.1.109)",
          "gloss": {
            "en": "Pūrvarūpa Sandhi: एङः पदान्तादति",
            "dev": "एङः पदान्तादति (६.१.१०९)",
            "hi": "पूर्वरूप संधि का पाणिनीय सूत्र",
            "kn": "ಪೂರ್ವರೂಪ ಸಂಧಿಯ ಪಾಣಿನೀಯ ಸೂತ್ರ"
          },
          "key": "2.47"
        },
        {
          "dev": "कर्मण्येव (Pāṇ. 6.1.77)",
          "gloss": {
            "en": "Yaṇ Sandhi: इको यणचि",
            "dev": "इको यणचि (६.१.७७)",
            "hi": "यण् संधि का सूत्र",
            "kn": "ಯಣ್ ಸಂಧಿಯ ಸೂತ್ರ"
          },
          "key": "2.47"
        }
      ],
      "related": [
        "sandhi",
        "guna_sandhi",
        "vrddhi_sandhi",
        "yan_sandhi"
      ]
    },
    {
      "id": "amarakosa",
      "cat": "reading",
      "dev": "अमरकोशः (पर्यायाः)",
      "iast": "Amarakośa (Paryāya Synonyms)",
      "title": {
        "en": "Paryāyāḥ & Amarakośa (Traditional Sanskrit Thesaurus)",
        "dev": "पर्यायाः · अमरकोशः",
        "hi": "पर्यायवाची और अमरकोश",
        "kn": "ಪರ್ಯಾಯಪದಗಳು ಮತ್ತು ಅಮರಕೋಶ"
      },
      "etymology": {
        "en": "Composed by Amarasiṁha (~4th–6th c. CE), Amarakośa (Nāmaliṅgānuśāsana) encodes Sanskrit synonyms and genders in easily memorized verses.",
        "dev": "अमरसिंहविरचितः नामलिङ्गानुशासनाख्यः पद्यबद्धः संस्कृतपर्यायकोशः ।",
        "hi": "अमरसिंह रचित पद्यबद्ध संस्कृत पर्यायवाची कोश (नामलिङ्गानुशासन) ।",
        "kn": "ಅಮರಸಿಂಹ ವಿರಚಿತ ಪದ್ಯರೂಪದ ಸಂಸ್ಕೃತ ಪರ್ಯಾಯಪದ ನಿಘಂಟು (ನಾಮಲಿಂಗಾನುಶಾಸನ)."
      },
      "plain": {
        "en": "Memorizing a single 2-line Amarakośa verse unlocks dozens of Gītā verses at once — e.g., one Viṣṇu verse covers कृष्ण, हृषीकेश, केशव, जनार्दन, अच्युत, माधव, गोविन्द, and वासुदेव (62 hits in the Gītā!).",
        "dev": "अमरकोशस्य एकैकश्लोकेन बहूनां गीताश्लोकानां पर्यायपदानि झटिति अवगम्यन्ते (यथा विष्णुपर्यायाः ६२ स्थलेषु) ।",
        "hi": "अमरकोश के एक श्लोक से गीता के दर्जनों श्लोकों के पर्यायवाची (जैसे विष्णु/कृष्ण के ६२ प्रयोग, आत्मा/पुरुष के १६९ प्रयोग) तुरंत समझ आते हैं!",
        "kn": "ಅಮರಕೋಶದ ಒಂದೊಂದು ಶ್ಲೋಕದಿಂದ ಗೀತೆಯ ಹತ್ತಾರು ಶ್ಲೋಕಗಳ ಪರ್ಯಾಯಪದಗಳು (ಉದಾ: ವಿಷ್ಣು/ಕೃಷ್ಣ ೬೨ ಬಾರಿ, ಆತ್ಮ ೧೬೯ ಬಾರಿ) ತಕ್ಷಣ ಅರ್ಥವಾಗುತ್ತವೆ!"
      },
      "howToSpot": {
        "en": "Open the Kośa tab for all 31 classical Amarakośa synonym groups mapped to 1,153 Gītā verse hits — and watch for Amarakośa chips right on matching word cards in the Grammar Explorer!",
        "dev": "«अमरकोशः» विभागे ३१ वर्गाः १,१५३ गीताप्रयोगाश्च सन्ति, व्याकरणपदेषु च साक्षात् सम्बद्धाः ।",
        "hi": "«अमरकोश» टैब में ३१ वर्ग और १,१५३ गीता प्रयोग देखें — और व्याकरण के शब्द कार्ड पर भी सीधे अमरकोश लिंक पाएँ!",
        "kn": "«ಅಮರಕೋಶ» ವಿಭಾಗದಲ್ಲಿ ೩೧ ವರ್ಗಗಳು ಮತ್ತು ೧,೧೫೩ ಗೀತಾ ಬಳಕೆಗಳಿವೆ — ವ್ಯಾಕರಣದ ಪದ ಕಾರ್ಡ್‌ಗಳಲ್ಲೂ ನೇರ ಲಿಂಕ್ ಲಭ್ಯ!"
      },
      "examples": [
        {
          "dev": "हृषीकेशम् · अच्युत",
          "gloss": {
            "en": "Amarakośa Viṣṇu synonyms attested 62× in Gītā",
            "dev": "विष्णुपर्यायाः (६२ प्रयोगाः)",
            "hi": "विष्णु पर्यायवाची (६२ प्रयोग)",
            "kn": "ವಿಷ್ಣು ಪರ್ಯಾಯಪದಗಳು (೬೨ ಬಳಕೆ)"
          },
          "key": "1.21"
        },
        {
          "dev": "शरीराणि · देही",
          "gloss": {
            "en": "Amarakośa Body synonyms attested 46× in Gītā",
            "dev": "शरीरपर्यायाः (४६ प्रयोगाः)",
            "hi": "शरीर पर्यायवाची (४६ प्रयोग)",
            "kn": "ಶರೀರ ಪರ್ಯಾಯಪದಗಳು (೪೬ ಬಳಕೆ)"
          },
          "key": "2.22"
        }
      ],
      "related": [
        "chandas",
        "pratipadika"
      ],
      "viewTarget": "kosha",
      "viewLabel": {
        "en": "Open Dedicated Amarakośa Page (31 Verses · 1,153 Gītā Hits) →",
        "dev": "अमरकोशपृष्ठं पश्यतु (३१ वर्गाः · १,१५३ प्रयोगाः) →",
        "hi": "अमरकोश पृष्ठ खोलें (३१ वर्ग · १,१५३ गीता प्रयोग) →",
        "kn": "ಅಮರಕೋಶ ಪುಟ ತೆರೆಯಿರಿ (೩೧ ವರ್ಗ · ೧,೧೫೩ ಗೀತಾ ಬಳಕೆ) →"
      }
    },
    {
      "id": "nan_tatpurusa",
      "cat": "samasa",
      "dev": "नञ्-तत्पुरुषः",
      "iast": "Nañ-Tatpuruṣa (Negative Compound)",
      "title": {
        "en": "Nañ-Tatpuruṣa (Negation Compound: अ-/अन्-)",
        "dev": "नञ्-तत्पुरुषसमासः (न → अ / अन्)",
        "hi": "नञ्-तत्पुरुष समास (नकारात्मक समास)",
        "kn": "ನಞ್-ತತ್ಪುರುಷ ಸಮಾಸ (ನಿಷೇಧ ಸಮಾಸ)"
      },
      "etymology": {
        "en": "नञ् (negative particle न, Pāṇ. 2.2.6) + Tatpuruṣa: न becomes अ- before a consonant (न धर्मः → अधर्मः) and अन्- before a vowel (न अन्तम् → अनन्तम्).",
        "dev": "नञ् (२.२.६) — व्यञ्जने परे नकारस्य अकारः (न धर्मः = अधर्मः), स्वरे परे अन् (न अन्तः = अनन्तः) ।",
        "hi": "न (नञ्) + संज्ञा/विशेषण: व्यंजन से पहले अ- (अधर्म) और स्वर से पहले अन्- (अनंत) बन जाता है ।",
        "kn": "ನಞ್ (ನ) + ಪದ: ವ್ಯಂಜನದ ಮುಂದೆ ಅ- (ಅಧರ್ಮ) ಮತ್ತು ಸ್ವರದ ಮುಂದೆ ಅನ್- (ಅನಂತ) ಆಗುತ್ತದೆ."
      },
      "plain": {
        "en": "One of the Gītā's signature philosophical tools (191 occurrences!): defines transcendent realities by negation — अधर्म (non-dharma), अकर्म (inaction), अक्षर (imperishable), अविनाशिन् (indestructible), असङ्ग (non-attachment).",
        "dev": "भगवद्गीतायां १९१ स्थलेषु प्रयुक्तः — अधर्मः, अकर्म, अक्षरम्, अविनाशि, असङ्गः इत्यादीनि तत्त्वपदानि ।",
        "hi": "गीता में १९१ बार प्रयुक्त! तत्त्वज्ञान के प्रमुख शब्द इसी से बनते हैं — अधर्म, अकर्म, अक्षर, अविनाशी, असंग ।",
        "kn": "ಭಗವದ್ಗೀತೆಯಲ್ಲಿ ೧೯೧ ಬಾರಿ ಬಳಕೆಯಾಗಿದೆ! ಅಧರ್ಮ, ಅಕರ್ಮ, ಅಕ್ಷರ, ಅವಿನಾಶಿ, ಅಸಂಗ ಮುಂತಾದ ತತ್ತ್ವಪದಗಳು ಇದರಿಂದಲೇ ರಚಿತವಾಗಿವೆ."
      },
      "howToSpot": {
        "en": "Starts with अ- (before consonant) or अन्- (before vowel) meaning \"not / non-\". Distinguish from Nañ-Bahuvrīhi (अजः = \"one who has no birth\" = unborn).",
        "dev": "आरम्भे अ- (अधर्मः) अथवा अन्- (अनन्तः) इति निषेधचिह्नं दृश्यते ।",
        "hi": "शुरू में अ- (अकर्म) या अन्- (अनादि) लगा होता है ।",
        "kn": "ಆರಂಭದಲ್ಲಿ ಅ- (ಅಕರ್ಮ) ಅಥವಾ ಅನ್- (ಅನಂತ) ನಿಷೇಧ ಚಿಹ್ನೆ ಕಾಣುತ್ತದೆ."
      },
      "examples": [
        {
          "dev": "अकर्मणि = न कर्म (अकर्म, तस्मिन्)",
          "gloss": {
            "en": "in inaction (Nañ-Tatpuruṣa)",
            "dev": "नञ्-तत्पुरुषः (सप्तमी)",
            "hi": "अकर्म में (नञ्-तत्पुरुष)",
            "kn": "ಅಕರ್ಮದಲ್ಲಿ (ನಞ್-ತತ್ಪುರುಷ)"
          },
          "key": "2.47"
        },
        {
          "dev": "अधर्मस्य = न धर्मः (तस्य)",
          "gloss": {
            "en": "of adharma / unrighteousness",
            "dev": "नञ्-तत्पुरुषः (षष्ठी)",
            "hi": "अधर्म का (नञ्-तत्पुरुष)",
            "kn": "ಅಧರ್ಮದ (ನಞ್-ತತ್ಪುರುಷ)"
          },
          "key": "4.7"
        }
      ],
      "related": [
        "tatpurusa",
        "samasa",
        "bahuvrihi",
        "avyaya"
      ],
      "filter": {
        "field": "samasa",
        "value": "नञ्-तत्पुरुषः"
      }
    },
    {
      "id": "upapada_tatpurusa",
      "cat": "samasa",
      "dev": "उपपद-तत्पुरुषः",
      "iast": "Upapada-Tatpuruṣa (Verbal-Agent Compound)",
      "title": {
        "en": "Upapada-Tatpuruṣa (Noun + Verb-Root Agent)",
        "dev": "उपपद-तत्पुरुषसमासः (क्रियाज-उत्तरपदम्)",
        "hi": "उपपद-तत्पुरुष समास",
        "kn": "ಉಪಪದ-ತತ್ಪುರುಷ ಸಮಾಸ"
      },
      "etymology": {
        "en": "उपपद (a supporting noun like वेद, लोक, धर्म) + a Kṛdanta verb-root suffix (-कृत् doer, -वित् knower, -ज born of, -स्थ abiding in, -द giver; Pāṇ. 2.2.19 उपपदमतिङ्).",
        "dev": "उपपदमतिङ् (२.२.१९) — पूर्वपदम् उपपदं, उत्तरपदं कृदन्तं (यथा -कृत्, -वित्, -ज, -स्थ, -ग) ।",
        "hi": "संज्ञा + छोटा क्रिया-मूल (-कृत् करने वाला, -वित् जानने वाला, -ज जन्मा, -स्थ स्थित) से बना समास ।",
        "kn": "ನಾಮಪದ + ಕ್ರಿಯಾಮೂಲ (-ಕೃತ್ ಮಾಡುವವ, -ವಿತ್ ಬಲ್ಲವ, -ಜ ಹುಟ್ಟಿದ, -ಸ್ಥ ನೆಲೆಸಿದ) ಸೇರಿ ಆಗುವ ಸಮಾಸ."
      },
      "plain": {
        "en": "Appears 181 times in the Bhagavad Gītā! The second member is a compact verbal root that cannot stand alone easily: वेदवित् (knower of the Vedas), क्षेत्रज्ञः (knower of the field), लोकक्षयकृत् (maker of world-destruction), कर्मजः (born of action).",
        "dev": "गीतायां १८१ स्थलेषु प्रयुक्तः — वेदवित् (वेदं वेत्ति), क्षेत्रज्ञः (क्षेत्रं जानाति), लोकक्षयकृत्, कर्मजः ।",
        "hi": "गीता में १८१ बार आया है! वेदवित् (वेद जानने वाला), क्षेत्रज्ञ (क्षेत्र का ज्ञाता), कर्मज (कर्म से उत्पन्न), योगस्थ (योग में स्थित) ।",
        "kn": "ಗೀತೆಯಲ್ಲಿ ೧೮೧ ಬಾರಿ ಬಂದಿದೆ! ವೇದವಿತ್ (ವೇದ ಬಲ್ಲವ), ಕ್ಷೇತ್ರಜ್ಞ (ಕ್ಷೇತ್ರ ಅರಿತವ), ಕರ್ಮಜ (ಕರ್ಮದಿಂದ ಹುಟ್ಟಿದ), ಯೋಗಸ್ಥ (ಯೋಗದಲ್ಲಿ ನೆಲೆಸಿದ)."
      },
      "howToSpot": {
        "en": "Spot the compact verbal endings at the tail of a compound: -ज्ञ (knower), -वित् (knower), -कृत् (maker), -ज (born of), -स्थ (situated in), -द (giver), -ग (going in), -भृत् (bearer).",
        "dev": "अन्ते -ज्ञ, -वित्, -कृत्, -ज, -स्थ, -द, -ग, -भृत् इत्यादीनि कृदन्तपदानि दृश्यन्ते ।",
        "hi": "शब्द के अंत में -ज्ञ, -वित्, -कृत्, -ज, -स्थ, -द, -ग जैसे लघु क्रिया-अंश दिखते हैं ।",
        "kn": "ಪದದ ಕೊನೆಯಲ್ಲಿ -ಜ್ಞ, -ವಿತ್, -ಕೃತ್, -ಜ, -ಸ್ಥ, -ದ, -ಗ ಮುಂತಾದ ಕ್ರಿಯಾಂಶಗಳು ಕಾಣುತ್ತವೆ."
      },
      "examples": [
        {
          "dev": "वेदवित् = वेदं वेत्ति इति",
          "gloss": {
            "en": "knower of the Vedas (√विद्)",
            "dev": "उपपद-तत्पुरुषः",
            "hi": "वेद को जानने वाला",
            "kn": "ವೇದವನ್ನು ಬಲ್ಲವನು"
          },
          "key": "15.1"
        },
        {
          "dev": "लोकक्षयकृत् = लोकानां क्षयं करोति इति",
          "gloss": {
            "en": "destroyer of the worlds (√कृ)",
            "dev": "उपपद-तत्पुरुषः",
            "hi": "लोकों का क्षय करने वाला",
            "kn": "ಲೋಕಕ್ಷಯ ಮಾಡುವವನು"
          },
          "key": "11.32"
        }
      ],
      "related": [
        "tatpurusa",
        "samasa",
        "dhatu",
        "pratyaya"
      ],
      "filter": {
        "field": "samasa",
        "value": "उपपद-तत्पुरुषः"
      }
    },
    {
      "id": "asirling",
      "cat": "verbal",
      "dev": "आशीर्लिङ्",
      "iast": "Āśīrliṅ (Benedictive Mood)",
      "title": {
        "en": "Āśīrliṅ (Benedictive / Blessing Mood)",
        "dev": "आशीर्लिङ् (आशीर्वचनलकारः)",
        "hi": "आशीर्लिङ् (आशीर्वादार्थक लकार)",
        "kn": "ಆಶೀರ್ಲಿಙ್ (ಆಶೀರ್ವಾದಾರ್ಥ ಲಕಾರ)"
      },
      "etymology": {
        "en": "आशीः (blessing/prayer) + लिङ् (Pāṇ. 3.3.173 आशिषि लिङ्लोटौ) — expresses a solemn blessing, prayer, or wish (\"May it be!\").",
        "dev": "आशिषि लिङ्लोटौ (३.३.१७३) — आशीर्वचनं प्रार्थनां वा बोधयति (यथा भूयात् = भवतु) ।",
        "hi": "आशीः (आशीर्वाद) + लिङ् — मंगलकामना या प्रार्थना व्यक्त करने वाला लकार («ऐसा हो!») ।",
        "kn": "ಆಶೀಃ (ಆಶೀರ್ವಾದ) + ಲಿಙ್ — ಮಂಗಳಹಾರೈಕೆ ಅಥವಾ ಪ್ರಾರ್ಥನೆ ಸೂಚಿಸುವ ಲಕಾರ («ಹಾಗಾಗಲಿ!»)."
      },
      "plain": {
        "en": "Closely related to Vidhiliṅ (Optative), but omits the present stem marker (vikaraṇa) and attaches -यात् / -सीष्ट directly to the root — e.g., भूयात् (may it be). Not attested in the Bhagavad Gītā (which uses Loṭ or Vidhiliṅ such as उद्धरेत् in 6.5 for wishes); included here to complete the classical 10-Lakāra system.",
        "dev": "विधिलिङ्-सदृशः, किन्तु विकरणरहितः साक्षात् धातोः -यात् इति प्रत्ययं गृह्णाति (यथा भूयात्) । भगवद्गीतायां नास्ति (तत्र लोट्-विधिलिङौ प्रयुक्तौ, यथा ६.५ उद्धरेत्); दशलकारपूर्णतायै अत्र दत्तः ।",
        "hi": "विधिलिङ् जैसा ही है, पर इसमें सीधे धातु में -यात् जुड़ता है (जैसे भूयात्)। भगवद्गीता में इसका प्रयोग नहीं है (वहाँ लोट्/विधिलिङ् जैसे ६.५ उद्धरेत् आते हैं); दशलकार पूर्ण करने हेतु यहाँ दिया गया है।",
        "kn": "ವಿಧಿಲಿಙ್ ಹೋಲುತ್ತದೆ, ಆದರೆ ವಿಕರಣವಿಲ್ಲದೆ ನೇರವಾಗಿ ಧಾತುವಿಗೆ -ಯಾತ್ ಸೇರುತ್ತದೆ (ಉದಾ: ಭೂಯಾತ್). ಭಗವದ್ಗೀತೆಯಲ್ಲಿ ಇದರ ಪ್ರಯೋಗವಿಲ್ಲ (ಅಲ್ಲಿ ಲೋಟ್/ವಿಧಿಲಿಙ್ ಬಳಸಲಾಗಿದೆ, ಉದಾ: ೬.೫ ಉದ್ಧರೇತ್); ಹತ್ತು ಲಕಾರಗಳ ಪೂರ್ಣತೆಗಾಗಿ ಇಲ್ಲಿ ನೀಡಲಾಗಿದೆ."
      },
      "howToSpot": {
        "en": "In classical Sanskrit, look for -यात् / -यास्ताम् / -यासुः attached straight to a bare root (no middle -अ- or -अय-): भूयात्, क्रियात्, देयात्. In the Gītā, look instead for Loṭ (भवतु, पश्य) or Vidhiliṅ (उद्धरेत्).",
        "dev": "लौकिकसंस्कृते धातोः साक्षात् -यात् (भूयात्, क्रियात्, देयात्) दृश्यते । गीतायां तु आशीर्लिङः प्रयोगः नास्ति (तत्र लोट्-विधिलिङौ दृश्येते) ।",
        "hi": "लौकिक संस्कृत में सीधे धातु के साथ -यात् (भूयात्, देयात्) दिखता है। गीता में इसका उदाहरण नहीं है (वहाँ लोट् व विधिलिङ् मिलते हैं)।",
        "kn": "ಲೌಕಿಕ ಸಂಸ್ಕೃತದಲ್ಲಿ ನೇರವಾಗಿ ಧಾತುವಿಗೆ -ಯಾತ್ (ಭೂಯಾತ್, ದೇಯಾತ್) ಸೇರಿರುತ್ತದೆ. ಗೀತೆಯಲ್ಲಿ ಇದರ ಉದಾಹರಣೆಯಿಲ್ಲ (ಅಲ್ಲಿ ಲೋಟ್ ಮತ್ತು ವಿಧಿಲಿಙ್ ಇವೆ)."
      },
      "examples": [],
      "related": [
        "vidhiling",
        "lot",
        "lakara",
        "tinganta"
      ]
    },
    {
      "id": "anustup",
      "cat": "reading",
      "dev": "अनुष्टुप्",
      "iast": "Anuṣṭup (The Classical Śloka Metre)",
      "title": {
        "en": "Anuṣṭup (8 × 4 = 32-Syllable Śloka Metre)",
        "dev": "अनुष्टुप् छन्दः (अष्टाक्षरपादः श्लोकः)",
        "hi": "अनुष्टुप् छंद (८×४ = ३२ अक्षर का श्लोक)",
        "kn": "ಅನುಷ್ಟುಪ್ ಛಂದಸ್ಸು (೮×೪ = ೩೨ ಅಕ್ಷರಗಳ ಶ್ಲೋಕ)"
      },
      "etymology": {
        "en": "अनु + स्तुभ् — the iconic four-quarter epic metre of the Mahābhārata, Rāmāyaṇa, and ~645 of the 700 verses of the Bhagavad Gītā.",
        "dev": "श्लोके षष्ठं गुरु ज्ञेयं सर्वत्र लघु पञ्चमम् । द्विचतुष्पादयोर्ह्रस्वं सप्तमं दीर्घमन्ययोः ॥",
        "hi": "महाभारत, रामायण और गीता के लगभग ९२% श्लोकों का प्रसिद्ध ३२-अक्षर (८×४) वाला छंद ।",
        "kn": "ಮಹಾಭಾರತ, ರಾಮಾಯಣ ಹಾಗೂ ಗೀತೆಯ ಸುಮಾರು ೯೨% ಶ್ಲೋಕಗಳ ಪ್ರಸಿದ್ಧ ೩೨-ಅಕ್ಷರದ (೮×೪) ಛಂದಸ್ಸು."
      },
      "plain": {
        "en": "Each verse has 4 quarters (pādas) of exactly 8 syllables. In every quarter, the 5th syllable is light (short) and the 6th is heavy (long); the 7th is heavy in odd quarters (1, 3) and light in even quarters (2, 4).",
        "dev": "चतुर्षु पादेषु प्रत्येकम् अष्टौ अक्षराणि भवन्ति । पञ्चमं लघु, षष्ठं गुरु, सप्तमं विषमपादयोः गुरु समपादयोश्च लघु भवति ।",
        "hi": "प्रत्येक चरण में ठीक ८ अक्षर होते हैं: ५वाँ अक्षर लघु, ६ठा गुरु; और ७वाँ अक्षर १ व ३ चरण में गुरु तथा २ व ४ चरण में लघु होता है ।",
        "kn": "ಪ್ರತಿ ಪಾದದಲ್ಲೂ ಸರಿಯಾಗಿ ೮ ಅಕ್ಷರಗಳಿರುತ್ತವೆ: ೫ನೇ ಅಕ್ಷರ ಲಘು, ೬ನೇ ಅಕ್ಷರ ಗುರು; ೭ನೇ ಅಕ್ಷರ ಬೆಸ ಪಾದಗಳಲ್ಲಿ ಗುರು ಮತ್ತು ಸಮ ಪಾದಗಳಲ್ಲಿ ಲಘು."
      },
      "howToSpot": {
        "en": "Clap 8 beats per quarter: धर्-म-क्षे-त्रे कु-रु-क्षे-त्रे (8) | स-म-वे-ता यु-यु-त्स-वः (8)!",
        "dev": "अष्टाक्षरगणनया झटिति ज्ञायते — धर्-म-क्षे-त्रे कु-रु-क्षे-त्रे (८) ।",
        "hi": "प्रत्येक चरण में ८ अक्षर गिनें: धर्-म-क्षे-त्रे कु-रु-क्षे-त्रे (८) ।",
        "kn": "ಪ್ರತಿ ಪಾದಕ್ಕೆ ೮ ಅಕ್ಷರ ಎಣಿಸಿ: ಧರ್-ಮ-ಕ್ಷೇ-ತ್ರೇ ಕು-ರು-ಕ್ಷೇ-ತ್ರೇ (೮)!"
      },
      "examples": [
        {
          "dev": "धर्मक्षेत्रे कुरुक्षेत्रे समवेताः युयुत्सवः",
          "gloss": {
            "en": "8 + 8 = 16 syllables in the first half",
            "dev": "पूर्वार्धे १६ अक्षराणि (८ + ८)",
            "hi": "प्रथम अर्धाली में ८ + ८ = १६ अक्षर",
            "kn": "ಮೊದಲ ಅರ್ಧದಲ್ಲಿ ೮ + ೮ = ೧೬ ಅಕ್ಷರಗಳು"
          },
          "key": "1.1"
        },
        {
          "dev": "कर्मणि एव अधिकारः ते मा फलेषु कदाचन",
          "gloss": {
            "en": "Classic Anuṣṭup cadence (कर्मण्येवाधिकारस्ते…)",
            "dev": "प्रसिद्धः अनुष्टुप्-श्लोकः",
            "hi": "प्रसिद्ध अनुष्टुप् श्लोक",
            "kn": "ಪ್ರಸಿದ್ಧ ಅನುಷ್ಟುಪ್ ಶ್ಲೋಕ"
          },
          "key": "2.47"
        }
      ],
      "related": [
        "chandas",
        "tristup",
        "padaccheda"
      ],
      "filter": {
        "field": "chandas",
        "value": "अनुष्टुप्"
      }
    },
    {
      "id": "tristup",
      "cat": "reading",
      "dev": "त्रिष्टुप् · उपजातिः",
      "iast": "Triṣṭup / Upajāti (11-Syllable Majestic Metre)",
      "title": {
        "en": "Triṣṭup & Upajāti (11 × 4 = 44-Syllable Metre)",
        "dev": "त्रिष्टुप् / उपजाति-छन्दः (एकादशाक्षरपादः)",
        "hi": "त्रिष्टुप् / उपजाति छंद (११×४ = ४४ अक्षर)",
        "kn": "ತ್ರಿಷ್ಟುಪ್ / ಉಪಜಾತಿ ಛಂದಸ್ಸು (೧೧×೪ = ೪೪ ಅಕ್ಷರ)"
      },
      "etymology": {
        "en": "An elevated 11-syllable-per-quarter Vedic & classical metre (Indravajrā + Upendravajrā mixed = Upajāti), reserved in the Gītā for moments of high awe, grief, or cosmic vision.",
        "dev": "इन्द्रवज्रा-उपेन्द्रवज्रयोः मिश्रणम् उपजातिः (प्रतिपादं ११ अक्षराणि) — गीतायाः गम्भीरभावावसरेषु प्रयुक्तम् ।",
        "hi": "इन्द्रवज्रा और उपेन्द्रवज्रा का मिश्रण «उपजाति» (प्रति चरण ११ अक्षर) — गीता के गंभीर और भव्य प्रसंगों में प्रयुक्त ।",
        "kn": "ಇಂದ್ರವಜ್ರಾ ಮತ್ತು ಉಪೇಂದ್ರವಜ್ರಾಗಳ ಮಿಶ್ರಣವೇ «ಉಪಜಾತಿ» (ಪ್ರತಿ ಪಾದಕ್ಕೆ ೧೧ ಅಕ್ಷರ) — ಗೀತೆಯ ಗಂಭೀರ ಹಾಗೂ ಭವ್ಯ ಸನ್ನಿವೇಶಗಳಲ್ಲಿ ಬಳಕೆಯಾಗಿದೆ."
      },
      "plain": {
        "en": "Whenever the Bhagavad Gītā shifts out of Anuṣṭup into 11-syllable Triṣṭup/Upajāti (e.g., BG 2.5–8, 2.20, 2.29, 8.9–11, and almost all of Chapter 11's Viśvarūpa vision!), the poet Vyāsa is signaling awe, intensity, or sublime realization.",
        "dev": "यदा गीतायां अनुष्टुप् त्यक्त्वा एकादशाक्षर-त्रिष्टुप् दृश्यते (२.२०, २.२९, ११.१५–५०), तदा अद्भुतरसः गम्भीरोपदेशो वा सूच्यते ।",
        "hi": "जब गीता अनुष्टुप् से हटकर ११-अक्षर के त्रिष्टुप्/उपजाति में जाती है (जैसे २.२०, २.२९ और अध्याय ११ का विश्वरूप दर्शन!), तो वह विशेष विस्मय और भव्यता का संकेत है ।",
        "kn": "ಗೀತೆಯು ಅನುಷ್ಟುಪ್ ಬಿಟ್ಟು ೧೧-ಅಕ್ಷರದ ತ್ರಿಷ್ಟುಪ್/ಉಪಜಾತಿಗೆ ಬದಲಾದಾಗ (ಉದಾ: ೨.೨೦, ೨.೨೯ ಮತ್ತು ಅಧ್ಯಾಯ ೧೧ ರ ವಿಶ್ವರೂಪ ದರ್ಶನ!), ಅದು ಗಂಭೀರ ಅದ್ಭುತ ಭಾವದ ಸಂಕೇತ."
      },
      "howToSpot": {
        "en": "Longer, sweeping 11-syllable lines — noticeably grander when chanted aloud than 8-syllable Anuṣṭup!",
        "dev": "दीर्घः एकादशाक्षरपादः — पठने गाम्भीर्यं झटिति अनुभूयते ।",
        "hi": "११ अक्षरों की लंबी, गंभीर और लयबद्ध पंक्तियाँ ।",
        "kn": "೧೧ ಅಕ್ಷರಗಳ ದೀರ್ಘ ಹಾಗೂ ಗಂಭೀರ ಲಯಬದ್ಧ ಪಾದಗಳು."
      },
      "examples": [
        {
          "dev": "न जायते म्रियते वा कदाचित् (11 syllables)",
          "gloss": {
            "en": "Iconic Triṣṭup verse on the eternal Ātman",
            "dev": "उपजाति-त्रिष्टुप् श्लोकः",
            "hi": "आत्मा की अमरता का त्रिष्टुप् श्लोक",
            "kn": "ಆತ್ಮದ ಅಮರತ್ವದ ತ್ರಿಷ್ಟುಪ್ ಶ್ಲೋಕ"
          },
          "key": "2.20"
        },
        {
          "dev": "कालोऽस्मि लोकक्षयकृत् प्रवृद्धः (11 syllables)",
          "gloss": {
            "en": "Viśvarūpa climax in Triṣṭup",
            "dev": "विश्वरूपदर्शने त्रिष्टुप्",
            "hi": "विश्वरूप दर्शन में त्रिष्टुप्",
            "kn": "ವಿಶ್ವರೂಪ ದರ್ಶನದಲ್ಲಿ ತ್ರಿಷ್ಟುಪ್"
          },
          "key": "11.32"
        }
      ],
      "related": [
        "chandas",
        "anustup",
        "padaccheda"
      ],
      "filter": {
        "field": "chandas",
        "value": "त्रिष्टुप्"
      }
    },
    {
      "id": "taddhita",
      "cat": "pratyaya",
      "dev": "तद्धित प्रत्ययः",
      "iast": "Taddhita (Secondary Nominal Suffixes)",
      "title": {
        "en": "Taddhita Pratyaya (Secondary Nominal Suffixes)",
        "dev": "तद्धित-प्रत्ययः (नामभ्यः निष्पन्नाः प्रत्ययाः)",
        "hi": "तद्धित प्रत्यय (संज्ञा/विशेषण से नए शब्द)",
        "kn": "ತದ್ಧಿತ ಪ್ರತ್ಯಯ (ನಾಮಪದದಿಂದ ಹೊಸ ಶಬ್ದಗಳು)"
      },
      "etymology": {
        "en": "तस्य हितः / तेभ्यो हिताः — suffixes attached to an existing noun, adjective, or pronoun (prātipadika) rather than a verbal root (dhātu), deriving new nominal words.",
        "dev": "धातुं विहाय प्रातिपदिकात् (नाम्नः) विहिताः प्रत्ययाः तद्धिताः — यथा ज्ञान + वतुप् → ज्ञानवत्, सम + त्व → समत्वम् ।",
        "hi": "धातु के बजाय किसी संज्ञा, सर्वनाम या विशेषण के अंत में जुड़कर नए शब्द बनाने वाले प्रत्यय — जैसे ज्ञान + वत् = ज्ञानवान्, सम + त्व = समत्वम् ।",
        "kn": "ಧಾತುವಿನ ಬದಲಾಗಿ ನಾಮಪದ, ಸರ್ವನಾಮ ಅಥವಾ ವಿಶೇಷಣಗಳಿಗೆ ಸೇರಿ ಹೊಸ ಶಬ್ದಗಳನ್ನು ನಿರ್ಮಿಸುವ ಪ್ರತ್ಯಯಗಳು — ಉದಾ: ಜ್ಞಾನ + ವತ್ = ಜ್ಞಾನವಾನ್, ಸಮ + ತ್ವ = ಸಮತ್ವಮ್."
      },
      "plain": {
        "en": "Where Kṛdanta builds words from verbs (√कृ → कृत / कर्म), Taddhita builds words from nouns — expressing possession (-मत्/-वत्), abstract quality (-त्व/-ता), comparison (-तर/-तम), composition (-मय), or adverbial sense (-तः/-त्र/-दा/-था).",
        "dev": "कृदन्ताः धातुभ्यः जायन्ते; तद्धितास्तु नामभ्यः — स्वामित्वम् (-मत्/-वत्), भावः (-त्व/-ता), तुलना (-तर/-तम), अव्ययार्थश्च (-तः/-त्र/-दा/-था) ।",
        "hi": "कृदंत धातुओं से बनते हैं और तद्धित नामपदों से — स्वामित्व (-मत्/-वत्), भाववाचक (-त्व/-ता), तुलना (-तर/-तम), और अव्यय (-तः/-त्र/-दा/-था) ।",
        "kn": "ಕೃದಂತಗಳು ಧಾತುವಿನಿಂದ ಹುಟ್ಟಿದರೆ, ತದ್ಧಿತಗಳು ನಾಮಪದದಿಂದ ಹುಟ್ಟುತ್ತವೆ — ಒಡೆತನ (-ಮತ್/-ವತ್), ಭಾವ (-ತ್ವ/-ತಾ), ಹೋಲಿಕೆ (-ತರ/-ತಮ), ಮತ್ತು ಅವ್ಯಯ (-ತಃ/-ತ್ರ/-ದಾ/-ಥಾ)."
      },
      "howToSpot": {
        "en": "Recognize familiar noun stems followed by -वान्/-मान्, -त्वम्/-ता, -तरः/-तमः, -मयः, or -तः/-त्र/-दा/-था.",
        "dev": "नामपदात् परं -वान्/-मान्, -त्वम्/-ता, -तरः/-तमः, -मयः, -तः/-त्र/-दा/-था इति अन्ताः दृश्यन्ते ।",
        "hi": "पहचाने हुए मूल शब्द के बाद -वान्/-मान्, -त्वम्/-ता, -तरः/-तमः, -मयः या -तः/-त्र/-दा/-था देखें ।",
        "kn": "ಮೂಲ ನಾಮಪದದ ನಂತರ -ವಾನ್/-ಮಾನ್, -ತ್ವಮ್/-ತಾ, -ತರಃ/-ತಮಃ, -ಮಯಃ ಅಥವಾ -ತಃ/-ತ್ರ/-ದಾ/-ಥಾ ಅಂತ್ಯಗಳನ್ನು ಗಮನಿಸಿ."
      },
      "examples": [
        {
          "dev": "ज्ञानवान्",
          "gloss": {
            "en": "possessing knowledge (ज्ञान + वतुप्)",
            "dev": "ज्ञान + वतुप् (तद्धितः)",
            "hi": "ज्ञानवान (ज्ञान + वतुप्)",
            "kn": "ಜ್ಞಾನವುಳ್ಳವನು (ಜ್ಞಾನ + ವತುಪ್)"
          },
          "key": "7.19"
        },
        {
          "dev": "समत्वम्",
          "gloss": {
            "en": "equanimity / sameness (सम + त्व)",
            "dev": "सम + त्व (भावतद्धितः)",
            "hi": "समत्व / समभाव (सम + त्व)",
            "kn": "ಸಮತ್ವ / ಸಮಭಾವ (ಸಮ + ತ್ವ)"
          },
          "key": "2.48"
        },
        {
          "dev": "गुह्यतमम्",
          "gloss": {
            "en": "most secret (गुह्य + तमप्)",
            "dev": "गुह्य + तमप् (अतिशायने)",
            "hi": "अत्यंत गोपनीय (गुह्य + तमप्)",
            "kn": "ಅತ್ಯಂತ ರಹಸ್ಯವಾದುದು (ಗುಹ್ಯ + ತಮಪ್)"
          },
          "key": "9.1"
        }
      ],
      "related": [
        "pratyaya",
        "subanta",
        "matup",
        "tva_tal",
        "tarap_tamap"
      ]
    },
    {
      "id": "matup",
      "cat": "pratyaya",
      "dev": "मतुप् · वतुप्",
      "iast": "Matup & Vatup (Possessive -mat / -vat)",
      "title": {
        "en": "Matup & Vatup (Possessive Suffixes · \"Having / Endowed with\")",
        "dev": "मतुप्-वतुप्-प्रत्ययौ (मत्वर्थीयौ)",
        "hi": "मतुप् और वतुप् प्रत्यय («वाला / युक्त»)",
        "kn": "ಮತುಪ್ ಮತ್ತು ವತುಪ್ ಪ್ರತ್ಯಯಗಳು («ಉಳ್ಳ / ಯುಕ್ತ»)"
      },
      "etymology": {
        "en": "तदस्यास्त्यस्मिन्निति मतुप् (Pāṇ. 5.2.94) — attaches -मत् (changing to -वत् after अ/आ/स्/ट् stems) to mean \"one who possesses X\".",
        "dev": "«तत् अस्य अस्ति / अस्मिन् अस्ति» इति अर्थे मतुप्-प्रत्ययः — अकारान्त-आकारान्तशब्देभ्यः वतुप् (-वत्) आदेशः ।",
        "hi": "«वह जिसमें/जिसके पास है» के अर्थ में मतुप् (-मान्/-मती/-मत्) लगता है; अ/आ से अंत होने पर यह वतुप् (-वान्/-वती/-वत्) हो जाता है ।",
        "kn": "«ಅದು ಯಾರಲ್ಲಿದೆಯೋ / ಯಾರಿಗಿದೆಯೋ» ಎಂಬ ಅರ್ಥದಲ್ಲಿ ಮತುಪ್ (-ಮಾನ್/-ಮತೀ/-ಮತ್) ಸೇರುತ್ತದೆ; ಅ/ಆ ಅಂತ್ಯದಲ್ಲಿ ಅದು ವತುಪ್ (-ವಾನ್/-ವತೀ/-ವತ್) ಆಗುತ್ತದೆ."
      },
      "plain": {
        "en": "Declines like भगवत् in all three genders (Nom. Sg. M: -मान्/-वान्, F: -मती/-वती, N: -मत्/-वत्). Very common in Gītā descriptions of sages and devotees.",
        "dev": "त्रिषु लिङ्गेषु भगवत्-वत् रूपं भवति — पुं. -मान्/-वान्, स्त्री. -मती/-वती, नपुं. -मत्/-वत् ।",
        "hi": "तीनों लिंगों में भगवत् की भाँति चलता है — पुं. -मान्/-वान्, स्त्री. -मती/-वती, नपुं. -मत्/-वत् ।",
        "kn": "ಮೂರು ಲಿಂಗಗಳಲ್ಲಿಯೂ ಭಗವತ್ ಪದದಂತೆ ನಡೆಯುತ್ತದೆ — ಪುಂ. -ಮಾನ್/-ವಾನ್, ಸ್ತ್ರೀ. -ಮತೀ/-ವತೀ, ನಪುಂ. -ಮತ್/-ವತ್."
      },
      "howToSpot": {
        "en": "Look for -मान् / -वान् (Nom. Sg.), -मन्तः / -वन्तः (Nom. Pl.), or -मतः / -वतः (Gen./Acc. Pl.).",
        "dev": "अन्ते -मान्/-वान्, -मन्तः/-वन्तः, -मतः/-वतः इति पदानि चिह्नम् ।",
        "hi": "अंत में -मान्/-वान्, -मन्तः/-वन्तः या -मतः/-वतः पहचानें ।",
        "kn": "ಕೊನೆಯಲ್ಲಿ -ಮಾನ್/-ವಾನ್, -ಮಂತಃ/-ವಂತಃ ಅಥವಾ -ಮತಃ/-ವತಃ ರೂಪಗಳನ್ನು ಗುರುತಿಸಿ."
      },
      "examples": [
        {
          "dev": "बुद्धिमान्",
          "gloss": {
            "en": "endowed with wisdom (बुद्धि + मतुप्)",
            "dev": "बुद्धि + मतुप्",
            "hi": "बुद्धिमान (बुद्धि + मतुप्)",
            "kn": "ಬುದ್ಧಿವಂತ (ಬುದ್ಧಿ + ಮತುಪ್)"
          },
          "key": "4.18"
        },
        {
          "dev": "आत्मवान्",
          "gloss": {
            "en": "established in the Self (आत्मन् + वतुप्)",
            "dev": "आत्मन् + वतुप्",
            "hi": "आत्मनिष्ठ (आत्मन् + वतुप्)",
            "kn": "ಆತ್ಮನಿಷ್ಠ (ಆತ್ಮನ್ + ವತುಪ್)"
          },
          "key": "2.45"
        },
        {
          "dev": "भक्तिमान्",
          "gloss": {
            "en": "endowed with devotion (भक्ति + मतुप्)",
            "dev": "भक्ति + मतुप्",
            "hi": "भक्तियुक्त (भक्ति + मतुप्)",
            "kn": "ಭಕ್ತಿಯುಳ್ಳವನು (ಭಕ್ತಿ + ಮತುಪ್)"
          },
          "key": "12.17"
        }
      ],
      "related": [
        "taddhita",
        "subanta",
        "pratyaya"
      ]
    },
    {
      "id": "tva_tal",
      "cat": "pratyaya",
      "dev": "त्व · तल्",
      "iast": "Tva & Tal (Abstract Noun -tva / -tā)",
      "title": {
        "en": "Tva & Tal (Abstract Noun Suffixes · \"-ness / -hood\")",
        "dev": "त्व-तल्-प्रत्ययौ (भावतद्धितौ)",
        "hi": "त्व और तल् प्रत्यय (भाववाचक · «-त्व / -ता»)",
        "kn": "ತ್ವ ಮತ್ತು ತಲ್ ಪ್ರತ್ಯಯಗಳು (ಭಾವವಾಚಕ · «-ತ್ವ / -ತಾ»)"
      },
      "etymology": {
        "en": "तस्य भावस्त्वतलौ (Pāṇ. 5.1.119) — adds -त्व (always Neuter: -त्वम्) or -तल् (-ता, always Feminine) to turn an adjective or noun into an abstract quality.",
        "dev": "«तस्य भावः» इति अर्थे त्व-तल्-प्रत्ययौ — त्वान्तं सदा नपुंसकलिङ्गम् (-त्वम्), तलन्तं सदा स्त्रीलिङ्गम् (-ता) ।",
        "hi": "«उसका भाव/गुण» बताने के लिए -त्व (हमेशा नपुंसकलिंग: -त्वम्) और -तल् (-ता, हमेशा स्त्रीलिंग) लगते हैं ।",
        "kn": "«ಅದರ ಭಾವ/ಗುಣ» ಸೂಚಿಸಲು -ತ್ವ (ಯಾವಾಗಲೂ ನಪುಂಸಕಲಿಂಗ: -ತ್ವಮ್) ಮತ್ತು -ತಲ್ (-ತಾ, ಯಾವಾಗಲೂ ಸ್ತ್ರೀಲಿಂಗ) ಸೇರುತ್ತವೆ."
      },
      "plain": {
        "en": "Two clean rules lock in the gender automatically: any word ending in -त्व is neuter (समत्वम् = equanimity), and any word ending in -ता (from तल्) is feminine (समता = evenness).",
        "dev": "नियमः अतिसरलः — -त्व-अन्तं नपुंसकलिङ्गं (समत्वम्), -ता-अन्तं स्त्रीलिङ्गं (समता) ।",
        "hi": "सरल नियम: -त्व अंत वाले शब्द नपुंसकलिंग (समत्वम्) और -ता अंत वाले शब्द स्त्रीलिंग (समता) होते हैं ।",
        "kn": "ಸರಳ ನಿಯಮ: -ತ್ವ ಅಂತ್ಯದ ಶಬ್ದಗಳು ನಪುಂಸಕಲಿಂಗ (ಸಮತ್ವಮ್) ಮತ್ತು -ತಾ ಅಂತ್ಯದ ಶಬ್ದಗಳು ಸ್ತ್ರೀಲಿಂಗ (ಸಮತಾ)."
      },
      "howToSpot": {
        "en": "Look for -त्वम् / -त्वात् / -त्वे (neuter noun) or -ता / -ताम् / -तायाः (feminine noun).",
        "dev": "-त्वम् / -त्वात् / -त्वे (नपुं.) अथवा -ता / -ताम् / -तायाः (स्त्री.) इति अन्ताः ।",
        "hi": "-त्वम् / -त्वात् / -त्वे (नपुं.) या -ता / -ताम् / -तायाः (स्त्री.) अंत देखें ।",
        "kn": "-ತ್ವಮ್ / -ತ್ವಾತ್ / -ತ್ವೇ (ನಪುಂ.) ಅಥವಾ -ತಾ / -ತಾಮ್ / -ತಾಯಾಃ (ಸ್ತ್ರೀ.) ಅಂತ್ಯಗಳನ್ನು ಗಮನಿಸಿ."
      },
      "examples": [
        {
          "dev": "समत्वम्",
          "gloss": {
            "en": "equanimity (सम + त्व, neuter)",
            "dev": "सम + त्व (नपुं.)",
            "hi": "समत्व (सम + त्व, नपुं.)",
            "kn": "ಸಮತ್ವ (ಸಮ + ತ್ವ, ನಪುಂ.)"
          },
          "key": "2.48"
        },
        {
          "dev": "समता",
          "gloss": {
            "en": "evenness (सम + तल्, feminine)",
            "dev": "सम + तल् (स्त्री.)",
            "hi": "समता (सम + तल्, स्त्री.)",
            "kn": "ಸಮತೆ (ಸಮ + ತಲ್, ಸ್ತ್ರೀ.)"
          },
          "key": "10.5"
        }
      ],
      "related": [
        "taddhita",
        "subanta",
        "linga"
      ]
    },
    {
      "id": "tarap_tamap",
      "cat": "pratyaya",
      "dev": "तरप् · तमप्",
      "iast": "Tarap & Tamap (Comparative -tara & Superlative -tama)",
      "title": {
        "en": "Tarap & Tamap (Comparative \"-er\" & Superlative \"-est\")",
        "dev": "तरप्-तमप्-प्रत्ययौ (तुलनातद्धितौ)",
        "hi": "तरप् और तमप् प्रत्यय (तुलना · «-तर / -तम»)",
        "kn": "ತರಪ್ ಮತ್ತು ತಮಪ್ ಪ್ರತ್ಯಯಗಳು (ಹೋಲಿಕೆ · «-ತರ / -ತಮ»)"
      },
      "etymology": {
        "en": "द्विवचनविभज्योपपदे तरबीयसुनौ (Pāṇ. 5.3.57) and अतिशायने तमबिष्ठनौ (5.3.55) — -तर compares two items (\"more / -er\"); -तम picks the highest among many (\"most / -est\").",
        "dev": "द्वयोः तुलनायां तरप् (-तरः), बहुषु उत्कर्षे तमप् (-तमः) इति प्रत्ययौ प्रयुज्येते ।",
        "hi": "दो के बीच तुलना में तरप् (-तर: अधिक) और अनेक में सर्वश्रेष्ठ बताने के लिए तमप् (-तम: सर्वाधिक) लगता है ।",
        "kn": "ಎರಡರ ನಡುವೆ ಹೋಲಿಸಲು ತರಪ್ (-ತರ: ಹೆಚ್ಚು) ಮತ್ತು ಅನೇಕರಲ್ಲಿ ಶ್ರೇಷ್ಠವನ್ನು ಸೂಚಿಸಲು ತಮಪ್ (-ತಮ: ಅತ್ಯಂತ) ಬಳಸಲಾಗುತ್ತದೆ."
      },
      "plain": {
        "en": "Think of English -er / -est: प्रिय (dear) → प्रियतरः (dearer, BG 18.69) → प्रियतमः (dearest); गुह्य (secret) → गुह्यतरम् (more secret) → गुह्यतमम् (most secret, BG 9.1).",
        "dev": "यथा — प्रियः → प्रियतरः (अधिकप्रियः, १८.६९); गुह्यम् → गुह्यतमम् (अतिशयेन गुह्यम्, ९.१) ।",
        "hi": "जैसे — प्रिय → प्रियतरः (अधिक प्रिय, १८.६९); गुह्य → गुह्यतमम् (सबसे गोपनीय, ९.१) ।",
        "kn": "ಉದಾಹರಣೆ: ಪ್ರಿಯ → ಪ್ರಿಯತರಃ (ಹೆಚ್ಚು ಪ್ರಿಯ, ೧೮.೬೯); ಗುಹ್ಯ → ಗುಹ್ಯತಮಮ್ (ಅತ್ಯಂತ ರಹಸ್ಯ, ೯.೧)."
      },
      "howToSpot": {
        "en": "Adjectives ending in -तरः/-तरा/-तरम् (comparative) or -तमः/-तमा/-तमम् (superlative).",
        "dev": "विशेषणस्य अन्ते -तरः/-तरा/-तरम् अथवा -तमः/-तमा/-तमम् इति अन्तः ।",
        "hi": "विशेषण के अंत में -तरः/-तरम् या -तमः/-तमम् पहचानें ।",
        "kn": "ವಿಶೇಷಣದ ಕೊನೆಯಲ್ಲಿ -ತರಃ/-ತರಮ್ ಅಥವಾ -ತಮಃ/-ತಮಮ್ ಅಂತ್ಯವನ್ನು ಗುರುತಿಸಿ."
      },
      "examples": [
        {
          "dev": "प्रियतरः",
          "gloss": {
            "en": "dearer / more beloved (प्रिय + तरप्)",
            "dev": "प्रिय + तरप् (द्वयोः तुलना)",
            "hi": "अधिक प्रिय (प्रिय + तरप्)",
            "kn": "ಹೆಚ್ಚು ಪ್ರಿಯನಾದವನು (ಪ್ರಿಯ + ತರಪ್)"
          },
          "key": "18.69"
        },
        {
          "dev": "गुह्यतमम्",
          "gloss": {
            "en": "most confidential / secret (गुह्य + तमप्)",
            "dev": "गुह्य + तमप् (अतिशायने)",
            "hi": "सर्वाधिक गोपनीय (गुह्य + तमप्)",
            "kn": "ಅತ್ಯಂತ ರಹಸ್ಯವಾದುದು (ಗುಹ್ಯ + ತಮಪ್)"
          },
          "key": "9.1"
        }
      ],
      "related": [
        "taddhita",
        "subanta",
        "pratyaya"
      ]
    }
  ];

  const BY_ID = {};
  TERMS.forEach(t => { BY_ID[t.id] = t; });

  window.GRAMMAR_TERMS = TERMS;
  window.GRAMMAR_TERMS_BY_ID = BY_ID;

  /* Smart resolver: maps any enum, tag label, Sandhi/Samāsa/Pratyaya/Lakāra string to a term ID */
  window.resolveGrammarTermId = function (raw) {
    if (!raw) return null;
    const s = String(raw).toLowerCase();
    if (BY_ID[s]) return s;
    if (s.includes('subanta') || s.includes('सुबन्त') || s.includes('सुबंत') || s.includes('ಸುಬಂತ')) return 'subanta';
    if (s.includes('tinganta') || s.includes('tiṅanta') || s.includes('तिङन्त') || s.includes('तिङंत') || s.includes('ತಿಙಂತ')) return 'tinganta';
    if (s.includes('avyaya') || s.includes('अव्यय') || s.includes('ಅವ್ಯಯ')) return 'avyaya';
    if (s.includes('प्रथमा') || s.includes('1st · nom') || s.includes('ಪ್ರಥಮಾ')) return 'prathama';
    if (s.includes('द्वितीया') || s.includes('2nd · acc') || s.includes('ದ್ವಿತೀಯಾ')) return 'dvitiya';
    if (s.includes('तृतीया') || s.includes('3rd · inst') || s.includes('ತೃತೀಯಾ')) return 'trtiya';
    if (s.includes('चतुर्थी') || s.includes('4th · dat') || s.includes('ಚತುರ್ಥೀ')) return 'caturthi';
    if (s.includes('पञ्चमी') || s.includes('पंचमी') || s.includes('5th · abl') || s.includes('ಪಂಚಮೀ')) return 'pancami';
    if (s.includes('षष्ठी') || s.includes('6th · gen') || s.includes('ಷಷ್ಠೀ')) return 'sasthi';
    if (s.includes('सतिसप्तमी') || s.includes('sati saptam') || s.includes('locative absolute') || s.includes('ಸತಿ ಸಪ್ತಮೀ')) return 'sati_saptami';
    if (s.includes('सप्तमी') || s.includes('7th · loc') || s.includes('ಸಪ್ತಮೀ')) return 'saptami';
    if (s.includes('सम्बोधन') || s.includes('संबोधन') || s.includes('voc') || s.includes('ಸಂಬೋಧನ')) return 'sambodhana';
    if (s.includes('आशीर्लिङ्') || s.includes('āśīrliṅ') || s.includes('asirling') || s.includes('ಆಶೀರ್ಲಿಙ್')) return 'asirling';
    if (s.includes('विधिलिङ्') || s.includes('optative') || s.includes('ವಿಧಿಲಿಙ್')) return 'vidhiling';
    if (s.includes('लट्') || s.includes('present') || s.includes('ಲಟ್')) return 'lat';
    if (s.includes('लङ्') || s.includes('imperfect') || s.includes('ಲಙ್')) return 'lang';
    if (s.includes('लिट्') || s.includes('perfect') || s.includes('ಲಿಟ್')) return 'lit';
    if (s.includes('लुङ्') || s.includes('aorist') || s.includes('ಲುಙ್')) return 'lung';
    if (s.includes('लृट्') || s.includes('future') || s.includes('ಲೃಟ್')) return 'lrt';
    if (s.includes('लोट्') || s.includes('imperative') || s.includes('ಲೋಟ್')) return 'lot';
    if (s.includes('लृङ्') || s.includes('लुट्') || s.includes('conditional') || s.includes('लकार') || s.includes('lakāra') || s.includes('lakara') || s.includes('ಲಕಾರ')) return 'lakara';
    if (s.includes('कर्मणि') || s.includes('passive') || s.includes('यक्') || s.includes('ಕರ್ಮಣಿ')) return 'karmani';
    if (s.includes('णिच्') || s.includes('णिजन्त') || s.includes('causal') || s.includes('causative') || s.includes('ಣಿಚ್') || s.includes('ಣಿಜಂತ')) return 'nijanta';
    if (s.includes('ल्यप्') || s.includes('lyap') || s.includes('lyabanta') || s.includes('ಲ್ಯಪ್')) return 'lyap';
    if (s.includes('क्त्वा') || s.includes('ktvā') || s.includes('ktva') || s.includes('ಕ್ತ್ವಾ')) return 'ktva';
    if (s.includes('तुमुन्') || s.includes('tumun') || s.includes('infinitive') || s.includes('ತುಮುನ್')) return 'tumun';
    if (s.includes('शतृ') || s.includes('शानच्') || s.includes('śatṛ') || s.includes('śānac') || s.includes('ಶತೃ') || s.includes('ಶಾನಚ್')) return 'satr_sanac';
    if (s.includes('क्तवतु') || s.includes('ktavatu') || s.includes('ಕ್ತವತು')) return 'ktavatu';
    if (s.includes('क्त') || s.includes('kta') || s.includes('ಕ್ತ')) return 'kta';
    if (s.includes('तव्य') || s.includes('अनीय') || s.includes('कृत्य') || s.includes('gerundive') || s.includes('ಕೃತ್ಯ')) return 'krtya';
    if (s.includes('pūrvarūpa') || s.includes('purvarupa') || s.includes('avagraha') || s.includes('पूर्वरूप') || s.includes('अवग्रह') || s.includes('akāra-lopa') || s.includes('ಪೂರ್ವರೂಪ') || s.includes('ಅವಗ್ರಹ')) return 'purvarupa';
    if (s.includes('visarga-lopa') || s.includes('विसर्गलोप') || s.includes('ವಿಸರ್ಗಲೋಪ') || s.includes('elision')) return 'visarga_lopa';
    if (s.includes('utva') || s.includes('उत्व') || s.includes('ಉತ್ವ')) return 'visarga_utva';
    if (s.includes('repha') || s.includes('रेफ') || s.includes('ರೇಫ')) return 'visarga_repha';
    if (s.includes('guṇa') || s.includes('guna') || s.includes('गुण') || s.includes('ಗುಣ')) return 'guna_sandhi';
    if (s.includes('vṛddhi') || s.includes('vrddhi') || s.includes('वृद्धि') || s.includes('ವೃದ್ಧಿ')) return 'vrddhi_sandhi';
    if (s.includes('yaṇ') || s.includes('यण्') || s.includes('ಯಣ್')) return 'yan_sandhi';
    if (s.includes('विसर्ग') || s.includes('visarga') || s.includes('ವಿಸರ್ಗ')) return 'visarga_sandhi';
    if (s.includes('व्यञ्जन') || s.includes('vyañjana') || s.includes('consonant') || s.includes('jaśtva') || s.includes('ścutva') || s.includes('ṣṭutva') || s.includes('anunāsika') || s.includes('anusvāra') || s.includes('parasavarṇa') || s.includes('chatva') || s.includes('cartva') || s.includes('ವ್ಯಂಜನ')) return 'vyanjana_sandhi';
    if (s.includes('स्वर') || s.includes('svara') || s.includes('vowel') || s.includes('savarṇa') || s.includes('ayādi') || s.includes('dīrgha') || s.includes('ಸ್ವರ')) return 'svara_sandhi';
    if (s.includes('नञ्-तत्पुरुष') || s.includes('nañ-tatpuru') || s.includes('ನಞ್-ತತ್ಪುರುಷ')) return 'nan_tatpurusa';
    if (s.includes('उपपद') || s.includes('upapada') || s.includes('ಉಪಪದ')) return 'upapada_tatpurusa';
    if (s.includes('karmadhāraya') || s.includes('कर्मधारय') || s.includes('ಕರ್ಮಧಾರಯ')) return 'karmadharaya';
    if (s.includes('bahuvrīhi') || s.includes('बहुव्रीहि') || s.includes('ಬಹುವ್ರೀಹಿ')) return 'bahuvrihi';
    if (s.includes('dvandva') || s.includes('द्वन्द्व') || s.includes('ದ್ವಂದ್ವ')) return 'dvandva';
    if (s.includes('avyayībhāva') || s.includes('अव्ययीभाव') || s.includes('ಅವ್ಯಯೀಭಾವ')) return 'avyayibhava';
    if (s.includes('tatpuruṣa') || s.includes('तत्पुरुष') || s.includes('dvigu') || s.includes('द्विगु') || s.includes('ತತ್ಪುರುಷ')) return 'tatpurusa';
    if (s.includes('मतुप्') || s.includes('वतुप्') || s.includes('matup') || s.includes('vatup') || s.includes('ಮತುಪ್') || s.includes('ವತುಪ್')) return 'matup';
    if (s.includes('तरप्') || s.includes('तमप्') || s.includes('tarap') || s.includes('tamap') || s.includes('ತರಪ್') || s.includes('ತಮಪ್')) return 'tarap_tamap';
    if (s.includes('तल्') || s.includes('त्व-प्रत्यय') || s.includes('tva_tal')) return 'tva_tal';
    if (s.includes('taddhita') || s.includes('तद्धित') || s.includes('ತದ್ಧಿತ')) return 'taddhita';
    if (s.includes('प्रत्यय') || s.includes('pratyaya') || s.includes('ಪ್ರತ್ಯಯ')) return 'pratyaya';
    if (s.includes('समास') || s.includes('samāsa') || s.includes('samasa') || s.includes('ಸಮಾಸ')) return 'samasa';
    if (s.includes('सन्धि') || s.includes('sandhi') || s.includes('ಸಂಧಿ')) return 'sandhi';
    if (s.includes('उपसर्ग') || s.includes('upasarga') || s.includes('ಉಪಸರ್ಗ')) return 'upasarga';
    if (s.includes('धातु') || s.includes('dhātu') || s.includes('dhatu') || s.includes('ಧಾತು')) return 'dhatu';
    if (s.includes('गण') || s.includes('gaṇa') || s.includes('gana') || s.includes('ಗಣ')) return 'gana';
    if (s.includes('लिङ्ग') || s.includes('liṅga') || s.includes('linga') || s.includes('ಲಿಂಗ')) return 'linga';
    if (s.includes('वचन') || s.includes('vacana') || s.includes('ವಚನ')) return 'vacana';
    if (s.includes('विभक्ति') || s.includes('vibhakti') || s.includes('ವಿಭಕ್ತಿ')) return 'vibhakti';
    if (s.includes('कारक') || s.includes('kāraka') || s.includes('karaka') || s.includes('ಕಾರಕ')) return 'karaka';
    if (s.includes('पुरुष') || s.includes('puruṣa') || s.includes('purusha') || s.includes('ಪುರುಷ')) return 'purusha';
    if (s.includes('पद') || s.includes('pada') || s.includes('ಪದ')) return 'pada';
    if (s.includes('प्रयोग') || s.includes('prayoga') || s.includes('वाच्य') || s.includes('ಪ್ರಯೋಗ')) return 'prayoga';
    if (s.includes('प्रातिपदिक') || s.includes('pratipadika') || s.includes('stem') || s.includes('ಪ್ರಾತಿಪದಿಕ')) return 'pratipadika';
    if (s.includes('पदच्छेद') || s.includes('padaccheda') || s.includes('ಪದಚ್ಛೇದ')) return 'padaccheda';
    if (s.includes('अन्वय') || s.includes('anvaya') || s.includes('ಅನ್ವಯ')) return 'anvaya';
    if (s.includes('अनुष्टुप्') || s.includes('anuṣṭup') || s.includes('anustup') || s.includes('ಅನುಷ್ಟುಪ್')) return 'anustup';
    if (s.includes('त्रिष्टुप्') || s.includes('उपजाति') || s.includes('triṣṭup') || s.includes('upajāti') || s.includes('ತ್ರಿಷ್ಟುಪ್') || s.includes('ಉಪಜಾತಿ')) return 'tristup';
    if (s.includes('छन्द') || s.includes('chandas') || s.includes('ಛಂದ')) return 'chandas';
    if (s.includes('सूत्र') || s.includes('sūtra') || s.includes('sutra') || s.includes('ಸೂತ್ರ')) return 'sutra';
    if (s.includes('अमरकोश') || s.includes('amarakosa') || s.includes('amarakośa') || s.includes('ಅಮರಕೋಶ')) return 'amarakosa';
    return null;
  };
})();
