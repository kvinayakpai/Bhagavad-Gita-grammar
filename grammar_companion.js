/* grammar_companion.js — Supplementary Study Companion (BSLS "Sanskrit — Bhagavad-gītā Grammar", Vols. 1–3)
 * Deliberately kept SEPARATE from Bannanje Govindacharya's core Madhva commentary.
 * In-app touchpoints are collapsed by default behind distinct indigo expandable buttons/cards.
 * Dedicated page: grammar-companion.html -> viewer.html?view=kosha&tab=companion
 * Uses standard Pāṇinian terminology (no Harināmāmṛta renamings; no Śrīdhara Svāmī commentary).
 * 100% quad-script (EN · DEV · HI · KN) with strict Kannada-lipi purity in kn mode.
 */
(function () {
  'use strict';

  /* ===================== HELPERS ===================== */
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

  function nNum(v) {
    const s = String(v);
    return (typeof fmtNum === 'function') ? fmtNum(s) : s;
  }

  function vRef(vk) {
    return (typeof fmtVerseRef === 'function') ? fmtVerseRef(vk) : ('BG ' + vk);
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

  function srcBadgeText() {
    return Q({
      en: 'Supplementary · Sanskrit — Bhagavad-gītā Grammar (BSLS)',
      dev: 'पूरक-अभ्यासः · संस्कृत-भगवद्गीता-व्याकरणम् (भक्तिवेदान्त-स्वामी-भाषाशाला)',
      hi: 'पूरक अभ्यास · संस्कृत-भगवद्गीता-व्याकरण (भक्तिवेदांत स्वामी भाषाशाला)',
      kn: 'ಪೂರಕ ಅಭ್ಯಾಸ · ಸಂಸ್ಕೃತ ಭಗವದ್ಗೀತಾ ವ್ಯಾಕರಣ (ಭಕ್ತಿವೇದಾಂತ ಸ್ವಾಮೀ ಭಾಷಾಶಾಲೆ)',
    });
  }

  function srcShortText() {
    return Q({
      en: 'Supplementary · BSLS',
      dev: 'पूरकम् · भाषाशाला',
      hi: 'पूरक · भाषाशाला',
      kn: 'ಪೂರಕ · ಭಾಷಾಶಾಲೆ',
    });
  }

  function catShortLabel(c) {
    if (c === 't') return Q({ en: 'Verb', dev: 'तिङ.', hi: 'तिङ.', kn: 'ತಿಙ.' });
    if (c === 'a') return Q({ en: 'Avy.', dev: 'अव्य.', hi: 'अव्य.', kn: 'ಅವ್ಯ.' });
    return Q({ en: 'Nom.', dev: 'सुब.', hi: 'सुब.', kn: 'ಸುಬ.' });
  }

  function getJoinedVerseDev(vk) {
    if (typeof window.getVerseJoinedDev === 'function') {
      const t = window.getVerseJoinedDev(vk);
      if (t) return t;
    }
    const gStore = (typeof window !== 'undefined' && window.GITA_GRAMMAR) ? window.GITA_GRAMMAR : {};
    const v = gStore[vk];
    return (v && v.padaccheda && v.padaccheda.dev) ? v.padaccheda.dev : '';
  }

  function getVerseChandasObj(vk) {
    const gStore = (typeof window !== 'undefined' && window.GITA_GRAMMAR) ? window.GITA_GRAMMAR : {};
    const v = gStore[vk];
    return (v && v.chandas) ? v.chandas : null;
  }

  /* ===================== STATE ===================== */
  const openScansion = Object.create(null);
  const openRootFam = Object.create(null);
  const openInlineCard = Object.create(null);

  const compState = {
    section: 'all', // 'all' | 'chandas' | 'suffixes' | 'sandhi' | 'correlatives' | 'pronunciation' | 'lineage'
    scanVerse: '1.1',
    scanQuizRevealed: Object.create(null),
    sandhiCh: 1,
    sandhiMode: 'split', // 'split' | 'join'
    sandhiIdx: 0,
    sandhiRevealed: false,
    sandhiDone: 0,
    sandhiRight: 0,
    sandhiLoading: false,
    agreePair: 'tad_kala',
    showNyasa: false,
  };

  function rerenderCompanion() {
    if (typeof window.renderKoshaHub === 'function') {
      window.renderKoshaHub();
    }
  }

  /* ===================== 1. CHANDAS (LAGHU–GURU) SCANSION ENGINE ===================== */
  const SPK_LINE_RE = /^(?:श्रीभगवानुवाच|अर्जुन\s+उवाच|संजय\s+उवाच|सञ्जय\s+उवाच|धृतराष्ट्र\s+उवाच)\s*/;
  const VOWELS_IND = new Set('अआइईउऊऋॠऌॡएऐओऔ'.split(''));
  const LONG_IND = new Set('आ ई ऊ ॠ ॡ ए ऐ ओ औ'.split(' '));
  const MATRAS = new Set(['ा', 'ि', 'ी', 'ु', 'ू', 'ृ', 'ॄ', 'ॢ', 'ॣ', 'े', 'ै', 'ो', 'ौ']);
  const LONG_MATRAS = new Set(['ा', 'ी', 'ू', 'ॄ', 'ॣ', 'े', 'ै', 'ो', 'ौ']);
  const HALANT = '\u094D';
  const ANUSVARA = '\u0902';
  const VISARGA = '\u0903';
  const CHANDRA = '\u0901';
  const AVAGRAHA = '\u093D';
  const OM_CHAR = '\u0950';

  function isDevanagariCons(ch) {
    return ch >= '\u0915' && ch <= '\u0939';
  }

  function tokenizeVerseLine(line) {
    const clean = String(line || '')
      .replace(SPK_LINE_RE, '')
      .replace(/[।॥०-९0-9.,!?;:\-–—*"'()\[\]{}]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!clean) return [];
    const chars = Array.from(clean);
    const syls = [];
    let i = 0;
    let pendingCons = '';
    let wordBreakBefore = false;
    while (i < chars.length) {
      const ch = chars[i];
      if (ch === ' ') {
        wordBreakBefore = true;
        i++;
        continue;
      }
      if (ch === AVAGRAHA) {
        if (syls.length) syls[syls.length - 1].text += ch;
        i++;
        continue;
      }
      if (ch === OM_CHAR) {
        syls.push({ text: pendingCons + ch, isLong: true, hasAV: false, startsWithConj: pendingCons.includes(HALANT), wb: wordBreakBefore, hasCoda: false });
        pendingCons = '';
        wordBreakBefore = false;
        i++;
        continue;
      }
      if (VOWELS_IND.has(ch)) {
        let text = pendingCons + ch;
        const isLong = LONG_IND.has(ch);
        let hasAV = false;
        const startsWithConj = pendingCons.includes(HALANT);
        pendingCons = '';
        i++;
        while (i < chars.length && (chars[i] === ANUSVARA || chars[i] === VISARGA || chars[i] === CHANDRA)) {
          text += chars[i];
          if (chars[i] === ANUSVARA || chars[i] === VISARGA) hasAV = true;
          i++;
        }
        syls.push({ text, isLong, hasAV, startsWithConj, wb: wordBreakBefore, hasCoda: false });
        wordBreakBefore = false;
        continue;
      }
      if (isDevanagariCons(ch)) {
        if (i + 1 < chars.length && chars[i + 1] === HALANT) {
          if (i + 2 >= chars.length || chars[i + 2] === ' ') {
            if (syls.length) {
              syls[syls.length - 1].text += ch + HALANT;
              syls[syls.length - 1].hasCoda = true;
            } else {
              pendingCons += ch + HALANT;
            }
            i += 2;
            continue;
          }
          pendingCons += ch + HALANT;
          i += 2;
          continue;
        }
        let text = pendingCons + ch;
        const startsWithConj = pendingCons.includes(HALANT);
        pendingCons = '';
        let isLong = false;
        let hasAV = false;
        i++;
        if (i < chars.length && MATRAS.has(chars[i])) {
          text += chars[i];
          if (LONG_MATRAS.has(chars[i])) isLong = true;
          i++;
        }
        while (i < chars.length && (chars[i] === ANUSVARA || chars[i] === VISARGA || chars[i] === CHANDRA)) {
          text += chars[i];
          if (chars[i] === ANUSVARA || chars[i] === VISARGA) hasAV = true;
          i++;
        }
        syls.push({ text, isLong, hasAV, startsWithConj, wb: wordBreakBefore, hasCoda: false });
        wordBreakBefore = false;
        continue;
      }
      i++;
    }
    return syls;
  }

  function splitLineIntoPadas(syls) {
    const n = syls.length;
    if (n <= 12) return [syls];
    let splitAt = Math.ceil(n / 2);
    if (n === 16) splitAt = 8;
    else if (n === 22) splitAt = 11;
    else if (n === 24) splitAt = 12;
    else if (n === 17) splitAt = 9;
    else if (n === 23) splitAt = (syls[11] && syls[11].wb) ? 11 : 12;
    return [syls.slice(0, splitAt), syls.slice(splitAt)];
  }

  window.scanSanskritMeter = function (devText, chandasObj) {
    let rawLines = String(devText || '').split('\n').map(s => s.trim()).filter(Boolean);
    if (rawLines.length === 1 && /[।|]/.test(rawLines[0])) {
      rawLines = rawLines[0].split(/[।|]+/).map(s => s.trim()).filter(Boolean);
    }
    const lines = rawLines;
    const padas = [];
    let totalSyllables = 0;
    let padaNum = 0;
    for (let li = 0; li < lines.length; li++) {
      const syls = tokenizeVerseLine(lines[li]);
      if (!syls.length) continue;
      const split = splitLineIntoPadas(syls);
      for (let pi = 0; pi < split.length; pi++) {
        padaNum++;
        const p = split[pi];
        const isAnustup8 = (p.length === 8);
        const out = p.map((s, k) => {
          const nxt = p[k + 1];
          let w = (s.isLong || s.hasAV || s.hasCoda) ? 'G' : 'L';
          if (w === 'L' && nxt && nxt.startsWithConj) w = 'G';
          const isPadanta = (k === p.length - 1);
          const isCadence = isAnustup8 && (k === 4 || k === 5 || k === 6);
          const reason = s.isLong ? 'long' : s.hasAV ? 'av' : s.hasCoda ? 'coda' : (nxt && nxt.startsWithConj) ? 'conj' : 'short';
          return {
            text: s.text,
            w,
            isPadanta,
            isCadence,
            reason,
            wb: k > 0 && s.wb,
          };
        });
        totalSyllables += out.length;
        padas.push({
          num: padaNum,
          count: out.length,
          isOdd: (padaNum % 2 === 1),
          syls: out,
        });
      }
    }
    const chDev = (chandasObj && chandasObj.dev) ? chandasObj.dev : '';
    const isTristup = chDev.includes('त्रिष्टुप्') || chDev.includes('उपजाति') || (padas.length >= 2 && padas[0].count >= 11);
    const meterKey = isTristup ? 'tristup' : 'anustup';
    return { padas, totalSyllables, meterKey, sig: padas.map(p => p.count).join('+') };
  };

  function buildScansionInnerHtml(vk, rawJoined, chandasObj, includeFullLink) {
    const scan = window.scanSanskritMeter(rawJoined, chandasObj);
    if (!scan.padas.length) {
      return `<div class="gr-sup-note">${esc(Q({
        en: 'No verse text available to scan for this entry.',
        dev: 'अत्र गणनार्थं मूलश्लोकः न उपलब्धः।',
        hi: 'यहाँ गणन हेतु मूल श्लोक उपलब्ध नहीं है।',
        kn: 'ಇಲ್ಲಿ ಗಣನೆಗೆ ಮೂಲ ಶ್ಲೋಕ ಲಭ್ಯವಿಲ್ಲ.',
      }))}</div>`;
    }
    const padasHtml = scan.padas.map(pd => {
      const sylsHtml = pd.syls.map((s, idx) => {
        const mark = s.w === 'G' ? '—' : '⏑';
        const cls = ['gr-scan-syl', s.w === 'G' ? 'guru' : 'laghu'];
        if (s.isCadence) cls.push('cadence');
        if (s.wb) cls.push('wb');
        const tip = s.w === 'G'
          ? Q({
              en: s.reason === 'long' ? 'Guru (long vowel)' : s.reason === 'av' ? 'Guru (anusvāra / visarga)' : s.reason === 'coda' ? 'Guru (halant coda)' : 'Guru (before conjunct)',
              dev: 'गुरुः (द्विमात्रिकः)',
              hi: 'गुरु (२ मात्रा)',
              kn: 'ಗುರು (೨ ಮಾತ್ರೆ)',
            })
          : Q({
              en: s.isPadanta ? 'Laghu (may count Guru at pāda-end)' : 'Laghu (1 mātrā)',
              dev: 'लघुः (एकमात्रिकः)',
              hi: 'लघु (१ मात्रा)',
              kn: 'ಲಘು (೧ ಮಾತ್ರೆ)',
            });
        return `<span class="${cls.join(' ')}" title="${esc(tip)}"><span class="gr-scan-w">${mark}</span><span class="gr-scan-t">${esc(skt(s.text))}</span><span class="gr-scan-i">${esc(nNum(idx + 1))}</span></span>`;
      }).join('');
      return `<div class="gr-scan-pada">
        <div class="gr-scan-pd-lbl">${esc(Q({
          en: `Pāda ${pd.num} (${pd.count})`,
          dev: `पादः ${nNum(pd.num)} (${nNum(pd.count)})`,
          hi: `पाद ${nNum(pd.num)} (${nNum(pd.count)})`,
          kn: `ಪಾದ ${nNum(pd.num)} (${nNum(pd.count)})`,
        }))}</div>
        <div class="gr-scan-syls">${sylsHtml}</div>
      </div>`;
    }).join('');

    const meterRule = scan.meterKey === 'anustup'
      ? Q({
          en: 'Anuṣṭup rule: syllables 5–6–7 highlight ⏑ — — (odd pādas 1 & 3) and ⏑ — ⏑ (even pādas 2 & 4).',
          dev: 'अनुष्टुप्-नियमः — विषमपादेषु (१, ३) ५-६-७ अक्षराणि «⏑ — —», समपादेषु (२, ४) «⏑ — ⏑» ।',
          hi: 'अनुष्टुप् नियम: विषम चरणों (१, ३) में ५–६–७ अक्षर «⏑ — —» और सम चरणों (२, ४) में «⏑ — ⏑» होते हैं।',
          kn: 'ಅನುಷ್ಟುಪ್ ನಿಯಮ: ವಿಷಮ ಪಾದಗಳಲ್ಲಿ (೧, ೩) ೫–೬–೭ ಅಕ್ಷರಗಳು «⏑ — —», ಸಮ ಪಾದಗಳಲ್ಲಿ (೨, ೪) «⏑ — ⏑».',
        })
      : Q({
          en: 'Triṣṭup / Upajāti: 11 syllables per pāda (rare 12-syllable Jagatī pādas appear in 2.6, 2.29, 8.10, 15.3).',
          dev: 'त्रिष्टुप् / उपजातिः — प्रतिपादं ११ अक्षराणि (२.६, २.२९, ८.१०, १५.३ इत्यादिषु क्वचित् १२ अक्षराणि अपि)।',
          hi: 'त्रिष्टुप् / उपजाति: प्रति चरण ११ अक्षर (२.६, २.२९, ८.१०, १५.३ में १२-अक्षर पाद भी मिलते हैं)।',
          kn: 'ತ್ರಿಷ್ಟುಪ್ / ಉಪಜಾತಿ: ಪ್ರತಿ ಪಾದಕ್ಕೆ ೧೧ ಅಕ್ಷರಗಳು (೨.೬, ೨.೨೯, ೮.೧೦, ೧೫.೩ ರಲ್ಲಿ ೧೨ ಅಕ್ಷರದ ಪಾದಗಳೂ ಇವೆ).',
        });

    return `
      <div class="gr-sup-hd">
        <span class="gr-sup-kicker">${esc(srcShortText())} · ${esc(Q({ en: 'Chandas Scansion', dev: 'छन्दः-गणना', hi: 'छंद गणन', kn: 'ಛಂದೋ-ಗಣನೆ' }))}</span>
        <span class="gr-sup-meta">${esc(Q({
          en: `${scan.totalSyllables} syllables (${scan.sig})`,
          dev: `${nNum(scan.totalSyllables)} अक्षराणि (${nNum(scan.sig)})`,
          hi: `${nNum(scan.totalSyllables)} अक्षर (${nNum(scan.sig)})`,
          kn: `${nNum(scan.totalSyllables)} ಅಕ್ಷರಗಳು (${nNum(scan.sig)})`,
        }))}</span>
      </div>
      <div class="gr-scan-padas">${padasHtml}</div>
      <div class="gr-scan-legend">
        <span><strong>⏑</strong> = ${esc(Q({ en: 'Laghu (1 mātrā)', dev: 'लघुः (१ मात्रा)', hi: 'लघु (१ मात्रा)', kn: 'ಲಘು (೧ ಮಾತ್ರೆ)' }))}</span>
        <span><strong>—</strong> = ${esc(Q({ en: 'Guru (2 mātrās)', dev: 'गुरुः (२ मात्रे)', hi: 'गुरु (२ मात्रा)', kn: 'ಗುರು (೨ ಮಾತ್ರೆ)' }))}</span>
        <span class="gr-scan-rule">${esc(meterRule)}</span>
      </div>
      ${includeFullLink ? `<div class="gr-sup-links">
        <button type="button" class="gr-sup-link primary" onclick="openGrammarCompanion('chandas', event)">${esc(Q({
          en: 'Open Meter Studio →',
          dev: 'छन्दः-अभ्यासशाला →',
          hi: 'छंद अभ्यासशाला खोलें →',
          kn: 'ಛಂದೋ ಅಭ್ಯಾಸಶಾಲೆ ತೆರೆಯಿರಿ →',
        }))}</button>
      </div>` : ''}
    `;
  }

  window.isVerseScansionOpen = function (vk) {
    return Boolean(openScansion[vk]);
  };

  window.verseScansionBtnLabel = function (isOpen) {
    const chev = isOpen ? ' ▴' : ' ▾';
    return Q({
      en: 'Meter Scansion (⏑—)' + chev,
      dev: 'छन्दः-गणना (⏑—)' + chev,
      hi: 'छंद गणन (⏑—)' + chev,
      kn: 'ಛಂದೋ ಗಣನೆ (⏑—)' + chev,
    });
  };

  window.buildVerseScansionPanelHtml = function (vk, rawJoined, chandasObj) {
    const inner = buildScansionInnerHtml(vk, rawJoined || getJoinedVerseDev(vk), chandasObj || getVerseChandasObj(vk), true);
    return `<div class="gr-sup-panel" onclick="event.stopPropagation()">${inner}</div>`;
  };

  window.toggleVerseScansion = function (vk, prefix, ev) {
    if (ev && typeof ev.stopPropagation === 'function') ev.stopPropagation();
    openScansion[vk] = !openScansion[vk];
    const safeVk = vk.replace('.', '_');
    const rawJoined = getJoinedVerseDev(vk);
    const chObj = getVerseChandasObj(vk);
    ['grfull', 'grinline'].forEach(pref => {
      const p = pref + '-' + safeVk;
      const btn = document.getElementById(p + '-scanbtn');
      const slot = document.getElementById(p + '-scan');
      if (btn) {
        btn.textContent = window.verseScansionBtnLabel(openScansion[vk]);
        if (btn.classList) btn.classList.toggle('open', openScansion[vk]);
      }
      if (slot) {
        slot.innerHTML = openScansion[vk] ? window.buildVerseScansionPanelHtml(vk, rawJoined, chObj) : '';
      }
    });
  };

  /* ===================== 2. SAME-DHĀTU WORD FAMILY (EXPANDABLE ON WORD CARDS) ===================== */
  function extractExplicitRoot(w) {
    if (!w || !w.stem_or_dhatu) return '';
    const sd = (typeof w.stem_or_dhatu === 'object') ? (w.stem_or_dhatu.en || '') : String(w.stem_or_dhatu);
    const m = sd.match(/√([\u0900-\u0963\u0966-\u097F]+)/);
    return m ? m[1] : '';
  }

  window.getRootFamilyForWord = function (w) {
    const rt = extractExplicitRoot(w);
    if (!rt) return null;
    const fams = window.GITA_ROOT_FAMILIES || {};
    const members = fams[rt];
    if (!Array.isArray(members) || members.length < 2) return null;
    return { root: rt, members };
  };

  window.isWordRootFamilyOpen = function (vk, idx) {
    return Boolean(openRootFam[vk + '|' + idx]);
  };

  window.rootFamilyBtnLabel = function (fam, isOpen) {
    if (!fam) return '';
    const rTxt = '√' + skt(fam.root);
    const cnt = nNum(fam.members.length);
    const chev = isOpen ? ' ▴' : ' ▾';
    return Q({
      en: `Root ${rTxt} (${cnt})${chev}`,
      dev: `धातुः ${rTxt} (${cnt})${chev}`,
      hi: `धातु ${rTxt} (${cnt})${chev}`,
      kn: `ಧಾತು ${rTxt} (${cnt})${chev}`,
    });
  };

  window.buildWordRootFamilyPanelHtml = function (vk, idx, w) {
    const fam = window.getRootFamilyForWord(w);
    if (!fam) return '';
    const chipsHtml = fam.members.map(m => {
      const mem = m[0], c = m[1], cnt = m[2], mVk = m[3], mWi = m[4];
      const disp = mem.startsWith('√') ? ('√' + skt(mem.slice(1)))
        : mem.includes('+√') ? (skt(mem.split('+√')[0]) + '+√' + skt(mem.split('+√')[1]))
        : skt(mem);
      return `<button type="button" class="ak-vpill" onclick="event.stopPropagation();openLearnVerse('${esc(mVk)}', ${mWi})">
        <strong>${esc(disp)}</strong>
        <span>${esc(catShortLabel(c))} · ${esc(nNum(cnt))}× · ${esc(vRef(mVk))}</span>
      </button>`;
    }).join('');
    return `<div class="gr-sup-panel" onclick="event.stopPropagation()">
      <div class="gr-sup-hd">
        <span class="gr-sup-kicker">${esc(srcShortText())} · ${esc(Q({ en: 'Root Family', dev: 'धातु-परिवारः', hi: 'धातु परिवार', kn: 'ಧಾತು ಪರಿವಾರ' }))}</span>
        <strong class="gr-sup-head">√${esc(skt(fam.root))}</strong>
      </div>
      <div class="gr-sup-note">${esc(Q({
        en: 'Related Bhagavad Gītā verbs and derived words sharing this verbal root (tap any chip to jump):',
        dev: 'अस्मात् धातोः निष्पन्नानि गीतापदानि (श्लोकं द्रष्टुं स्पृशतु):',
        hi: 'इसी धातु से बने गीता के अन्य क्रिया व व्युत्पन्न शब्द (श्लोक देखने के लिए चुनें):',
        kn: 'ಇದೇ ಧಾತುವಿನಿಂದ ಹುಟ್ಟಿದ ಗೀತೆಯ ಇತರ ಪದಗಳು (ಶ್ಲೋಕ ನೋಡಲು ಒತ್ತಿ):',
      }))}</div>
      <div class="ak-verse-pills">${chipsHtml}</div>
      <div class="gr-sup-links">
        <button type="button" class="gr-sup-link primary" onclick="openGrammarCompanion('suffixes', event)">${esc(Q({
          en: 'Taddhita & Kṛdanta Guide →',
          dev: 'तद्धित-कृदन्त-कोशः →',
          hi: 'तद्धित व कृदंत मार्गदर्शिका →',
          kn: 'ತದ್ಧಿತ ಮತ್ತು ಕೃದಂತ ಮಾರ್ಗದರ್ಶಿ →',
        }))}</button>
      </div>
    </div>`;
  };

  window.toggleWordRootFamily = function (vk, idx, ev) {
    if (ev && typeof ev.stopPropagation === 'function') ev.stopPropagation();
    const k = vk + '|' + idx;
    openRootFam[k] = !openRootFam[k];
    const gStore = (typeof window !== 'undefined' && window.GITA_GRAMMAR) ? window.GITA_GRAMMAR : {};
    const v = gStore[vk];
    if (!v || !v.words || !v.words[idx]) return;
    const w = v.words[idx];
    const fam = window.getRootFamilyForWord(w);
    const safeVk = vk.replace('.', '_');
    ['grfull', 'grinline'].forEach(pref => {
      const btn = document.getElementById(pref + '-' + safeVk + '-rfbtn-' + idx);
      const slot = document.getElementById(pref + '-' + safeVk + '-rf-' + idx);
      if (btn) {
        btn.textContent = window.rootFamilyBtnLabel(fam, openRootFam[k]);
        if (btn.classList) btn.classList.toggle('open', openRootFam[k]);
      }
      if (slot) slot.innerHTML = openRootFam[k] ? window.buildWordRootFamilyPanelHtml(vk, idx, w) : '';
    });
  };

  /* ===================== 3. STATIC SUPPLEMENTARY DATA ===================== */
  const TADDHITA_ROWS = [
    {
      suf: 'मतुप् / वतुप् (-मान् / -वान्)', termId: 'matup',
      sense: { en: 'Possessing / endowed with', dev: 'मत्वर्थः (तदस्यास्ति)', hi: 'वाला / युक्त होना', kn: 'ಉಳ್ಳ / ಯುಕ್ತವಾಗಿರುವ' },
      ex: [['ज्ञानवान्', '7.19', 3], ['बुद्धिमान्', '4.18', 9], ['आत्मवान्', '2.45', 8], ['भक्तिमान्', '12.17', 10]],
    },
    {
      suf: 'त्व / तल् (-त्वम् / -ता)', termId: 'tva_tal',
      sense: { en: 'Abstract quality (“-ness” / “-hood”)', dev: 'भावार्थः (त्व = नपुं., ता = स्त्री.)', hi: 'भाववाचक संज्ञा (-त्व / -ता)', kn: 'ಭಾವವಾಚಕ (-ತ್ವ ನಪುಂ., -ತಾ ಸ್ತ್ರೀ.)' },
      ex: [['समत्वम्', '2.48', 9], ['समता', '10.5', 1]],
    },
    {
      suf: 'तरप् / तमप् (-तर / -तम)', termId: 'tarap_tamap',
      sense: { en: 'Comparative (“-er”) & Superlative (“-est”)', dev: 'तुलना (तरप् = द्वयोः, तमप् = बहुषु)', hi: 'तुलना (अधिक / सर्वाधिक)', kn: 'ಹೋಲಿಕೆ (-ತರ ಹೆಚ್ಚು, -ತಮ ಅತ್ಯಂತ)' },
      ex: [['प्रियतरः', '18.69', 13], ['गुह्यतमम्', '9.1', 3]],
    },
    {
      suf: 'मयट् (-मयः / -मयी / -मयम्)', termId: 'taddhita',
      sense: { en: 'Composed of / full of', dev: 'तन्मयः / तद्विकारः', hi: 'से बना हुआ / से परिपूर्ण', kn: 'ಅದರಿಂದಾದ / ಪರಿಪೂರ್ಣವಾದ' },
      ex: [['श्रद्धामयः', '17.3', 5], ['वाङ्मयम्', '17.15', 9]],
    },
  ];

  const PRONOUN_ADV_ROWS = [
    { stem: 'सर्व', tas: ['सर्वतः', '2.46', 3], tra: ['सर्वत्र', '2.57', 1], da: ['सर्वदा', null, null], tha: ['सर्वथा', null, null] },
    { stem: 'यद्', tas: ['यतः', null, null], tra: ['यत्र', '6.20', 0], da: ['यदा', '2.52', 0], tha: ['यथा', '2.13', 2] },
    { stem: 'तद्', tas: ['ततः', null, null], tra: ['तत्र', null, null], da: ['तदा', '1.2', 5], tha: ['तथा', '1.8', 12] },
    { stem: 'किम्', tas: ['कुतः', '2.2', 0], tra: ['कुत्र', null, null], da: ['कदा', null, null], tha: ['कथम्', null, null] },
    { stem: 'अन्य', tas: ['अन्यतः', null, null], tra: ['अन्यत्र', null, null], da: ['अन्यदा', null, null], tha: ['अन्यथा', '13.11', 9] },
  ];

  const KRDANTA_QUICK = [
    { id: 'kta', suf: 'क्त (-तः / -ता / -तम्)', ex: 'समवेताः (1.1)', note: { en: 'Past passive participle (“done / assembled”)', dev: 'कर्मणि भूतकृदन्तः', hi: 'भूतकालिक कृदंत («किया गया»)', kn: 'ಕರ್ಮಣಿ ಭೂತಕೃದಂತ' } },
    { id: 'ktavatu', suf: 'क्तवतु (-वान् / -वती / -वत्)', ex: 'दृष्टवान् (11.52)', note: { en: 'Active past participle (“having seen / done”)', dev: 'कर्तरि भूतकृदन्तः', hi: 'कर्तृवाच्य भूतकृदंत', kn: 'ಕರ್ತರಿ ಭೂತಕೃದಂತ' } },
    { id: 'satr_sanac', suf: 'शतृ (-अन्) / शानच् (-मानः)', ex: 'चिन्तयन्तः (9.22)', note: { en: 'Present participle (“-ing”)', dev: 'वर्तमानकृदन्तः', hi: 'वर्तमान कृदंत («...करता हुआ»)', kn: 'ವರ್ತಮಾನ ಕೃದಂತ' } },
    { id: 'ktva', suf: 'क्त्वा (-त्वा)', ex: 'दृष्ट्वा (1.2)', note: { en: 'Unprefixed absolutive (“having done”)', dev: 'असमस्त-पूर्वकालिकम्', hi: 'बिना उपसर्ग पूर्वकालिक', kn: 'ಉಪಸರ್ಗರಹಿತ ಪೂರ್ವಕಾಲಿಕ' } },
    { id: 'lyap', suf: 'ल्यप् (-य)', ex: 'उपसङ्गम्य (1.2)', note: { en: 'Prefixed absolutive (with upasarga)', dev: 'उपसर्गयुक्त-पूर्वकालिकम्', hi: 'उपसर्ग सहित पूर्वकालिक', kn: 'ಉಪಸರ್ಗಸಹಿತ ಪೂರ್ವಕಾಲಿಕ' } },
    { id: 'tumun', suf: 'तुमुन् (-तुम्)', ex: 'ज्ञातुम् (11.54)', note: { en: 'Infinitive (“to / in order to”)', dev: 'हेत्वर्थकम् अव्ययम्', hi: 'तुमुन् («...करने के लिए»)', kn: 'ಹೇತ್ವರ್ಥಕ ಅವ್ಯಯ («ಮಾಡಲು»)' } },
    { id: 'krtya', suf: 'कृत्य (-तव्य / -अनीय / -य)', ex: 'कर्तव्यम् (3.22)', note: { en: 'Gerundive (“ought to be done”)', dev: 'विध्यर्थक-कृदन्तः', hi: 'चाहिए के अर्थ में', kn: 'ಮಾಡಬೇಕಾದ ಅರ್ಥದಲ್ಲಿ' } },
  ];

  const SCAN_QUIZ = [
    {
      q: { en: 'In धर्मक्षेत्रे (BG 1.1), why is धर् heavy (Guru)?', dev: 'धर्मक्षेत्रे (१.१) — «ध» अक्षरं कथं गुरु?', hi: 'धर्मक्षेत्रे (१.१) में «ध» गुरु क्यों है?', kn: 'ಧರ್ಮಕ್ಷೇತ್ರೇ (೧.೧) ಯಲ್ಲಿ «ಧ» ಗುರು ಏಕೆ?' },
      a: { en: 'Short अ followed by conjunct र्म (saṁyoge guru → —).', dev: 'अग्रिम-संयुक्ताक्षरात् («र्म») संयोगे गुरुः (—)।', hi: 'बाद में संयुक्ताक्षर «र्म» आने से संयोगे गुरु (—)।', kn: 'ಮುಂದೆ «ರ್ಮ» ಸಂಯುಕ್ತಾಕ್ಷರ ಇರುವುದರಿಂದ ಸಂಯೋಗೇ ಗುರು (—).' },
      vk: '1.1',
    },
    {
      q: { en: 'What is the weight of each syllable in हरे राम?', dev: '«हरे राम» इत्यस्य लघु-गुरु-क्रमः कः?', hi: '«हरे राम» का लघु-गुरु क्रम क्या है?', kn: '«ಹರೇ ರಾಮ» ಪದದ ಲಘು-ಗುರು ಕ್ರಮ ಯಾವುದು?' },
      a: { en: 'ह (⏑) · रे (—) · रा (—) · म (⏑) — long ए and आ make रे and रा Guru.', dev: 'ह (⏑) · रे (—) · रा (—) · म (⏑) — दीर्घस्वरात्।', hi: 'ह (⏑) · रे (—) · रा (—) · म (⏑) — दीर्घ स्वर के कारण।', kn: 'ಹ (⏑) · ರೇ (—) · ರಾ (—) · ಮ (⏑) — ದೀರ್ಘ ಸ್ವರದಿಂದ.' },
      vk: '1.1',
    },
    {
      q: { en: 'What is the fixed Anuṣṭup cadence at syllables 5–6–7?', dev: 'अनुष्टुप्-छन्दसि ५-६-७ अक्षराणां नियमः कः?', hi: 'अनुष्टुप् में ५–६–७ अक्षरों का नियम क्या है?', kn: 'ಅನುಷ್ಟುಪ್ ಛಂದಸ್ಸಿನಲ್ಲಿ ೫–೬–೭ ಅಕ್ಷರಗಳ ನಿಯಮವೇನು?' },
      a: { en: 'Odd pādas (1 & 3): ⏑ — — · Even pādas (2 & 4): ⏑ — ⏑.', dev: 'विषमपादे (१, ३) — ⏑ — — · समपादे (२, ४) — ⏑ — ⏑।', hi: 'विषम चरण (१, ३): ⏑ — — · सम चरण (२, ४): ⏑ — ⏑।', kn: 'ವಿಷಮ ಪಾದ (೧, ೩): ⏑ — — · ಸಮ ಪಾದ (೨, ೪): ⏑ — ⏑.' },
      vk: '2.47',
    },
    {
      q: { en: 'Why is कः in कः / तं / किं heavy (Guru) even with a short vowel?', dev: 'ह्रस्वस्वरयुक्तमपि «कः» / «तम्» कथं गुरु?', hi: 'ह्रस्व स्वर होने पर भी «कः / तम्» गुरु क्यों हैं?', kn: 'ಹ್ರಸ್ವ ಸ್ವರವಿದ್ದರೂ «ಕಃ / ತಮ್» ಗುರು ಏಕೆ?' },
      a: { en: 'Visarga (ः), anusvāra (ं), or a word-final halant coda makes the syllable Guru (—).', dev: 'विसर्ग-अनुस्वार-हलन्त-योगात् गुरुः (—)।', hi: 'विसर्ग (ः), अनुस्वार (ं) या हलंत के कारण गुरु (—)।', kn: 'ವಿಸರ್ಗ (ಃ), ಅನುಸ್ವಾರ (ಂ) ಅಥವಾ ಹಲಂತದಿಂದ ಗುರು (—).' },
      vk: '1.1',
    },
    {
      q: { en: 'How many syllables per pāda define Upajāti / Triṣṭup (e.g., BG 2.20)?', dev: 'उपजाति-त्रिष्टुप्-छन्दसि (२.२०) प्रतिपादं कति अक्षराणि?', hi: 'उपजाति/त्रिष्टुप् (२.२०) में प्रति चरण कितने अक्षर होते हैं?', kn: 'ಉಪಜಾತಿ / ತ್ರಿಷ್ಟುಪ್ (೨.೨೦) ಪಾದಕ್ಕೆ ಎಷ್ಟು ಅಕ್ಷರಗಳು?' },
      a: { en: '11 syllables per pāda (44 total), vs 8 per pāda (32 total) in Anuṣṭup.', dev: 'प्रतिपादं ११ अक्षराणि (कुलम् ४४)।', hi: 'प्रति चरण ११ अक्षर (कुल ४४)।', kn: 'ಪ್ರತಿ ಪಾದಕ್ಕೆ ೧೧ ಅಕ್ಷರಗಳು (ಒಟ್ಟು ೪೪).' },
      vk: '2.20',
    },
  ];

  const CORRELATIVE_ROWS = [
    {
      pair: 'यः … तस्य', caseTag: { en: 'Masc. 1.1 … 6.1', dev: 'पुं. १.१ … ६.१', hi: 'पुं. १.१ … ६.१', kn: 'ಪುಂ. ೧.೧ … ೬.೧' },
      skt: 'यः सर्वत्र अनभिस्नेहः … तस्य प्रज्ञा प्रतिष्ठिता',
      gloss: { en: 'He who is unattached everywhere … his wisdom is steady.', dev: 'यः सर्वत्र अनभिस्नेहः … तस्य प्रज्ञा स्थिरा।', hi: 'जो सर्वत्र आसक्तिरहित है … उसकी बुद्धि स्थिर है।', kn: 'ಎಲ್ಲೆಡೆ ಆಸಕ್ತಿರಹಿತನಾಗಿರುವವನ … ಬುದ್ಧಿಯು ಸ್ಥಿರವಾಗಿದೆ.' },
      vk: '2.57',
    },
    {
      pair: 'यत् यत् … तत् तत्', caseTag: { en: 'Distributive Neut.', dev: 'वीप्सा नपुं.', hi: 'पुनरुक्ति नपुं.', kn: 'ಪುನರುಕ್ತಿ ನಪುಂ.' },
      skt: 'यत् यत् आचरति श्रेष्ठः … तत् तत् एव इतरः जनः',
      gloss: { en: 'Whatever a noble leader does … that very thing others follow.', dev: 'श्रेष्ठः यद्यदाचरति तत्तदेवेतरो जनः।', hi: 'श्रेष्ठ पुरुष जो-जो आचरण करते हैं … अन्य लोग वही करते हैं।', kn: 'ಶ್ರೇಷ್ಠನು ಏನೇನು ಆಚರಿಸುತ್ತಾನೋ … ಇತರರೂ ಅದನ್ನೇ ಅನುಸರಿಸುತ್ತಾರೆ.' },
      vk: '3.21',
    },
    {
      pair: 'यः … सः', caseTag: { en: 'Masc. 1.1 … 1.1', dev: 'पुं. १.१ … १.१', hi: 'पुं. १.१ … १.१', kn: 'ಪುಂ. ೧.೧ … ೧.೧' },
      skt: 'एवं यः वेत्ति तत्त्वतः … माम् एति सः',
      gloss: { en: 'He who truly knows this … he attains Me.', dev: 'यः एवं तत्त्वतः वेत्ति सः माम् एति।', hi: 'जो इसे तत्त्वतः जानता है … वह मुझे प्राप्त होता है।', kn: 'ಯಾರು ಇದನ್ನು ತತ್ತ್ವತಃ ಅರಿಯುತ್ತಾನೋ … ಅವನು ನನ್ನನ್ನು ಸೇರುತ್ತಾನೆ.' },
      vk: '4.9',
    },
    {
      pair: 'ये … ते', caseTag: { en: 'Masc. Pl. 1.3 … 1.3', dev: 'पुं. बहु. १.३ … १.३', hi: 'पुं. बहु. १.३ … १.३', kn: 'ಪುಂ. ಬಹು. ೧.೩ … ೧.೩' },
      skt: 'ये प्रपद्यन्ते … मायाम् एतां तरन्ति ते',
      gloss: { en: 'Those who surrender to Me … they cross over Māyā.', dev: 'ये माम् एव प्रपद्यन्ते ते मायां तरन्ति।', hi: 'जो मेरी शरण लेते हैं … वे माया को पार कर जाते हैं।', kn: 'ಯಾರು ನನ್ನನ್ನೇ ಆಶ್ರಯಿಸುತ್ತಾರೋ … ಅವರು ಮಾಯೆಯನ್ನು ದಾಟುತ್ತಾರೆ.' },
      vk: '7.14',
    },
    {
      pair: 'यः यः याम् याम् … तस्य तस्य ताम्', caseTag: { en: 'Double Distributive', dev: 'द्विगुण-वीप्सा', hi: 'दोहरी पुनरुक्ति', kn: 'ದ್ವಿಗುಣ ಪುನರುಕ್ತಿ' },
      skt: 'यः यः यां यां तनुं भक्तः … तस्य तस्य अचलां श्रद्धां ताम् एव',
      gloss: { en: 'Whichever devotee worships whichever form … to that very one I steady that faith.', dev: 'प्रत्येकं भक्तस्य तस्यामेव तनौ श्रद्धां स्थिरीकरोमि।', hi: 'जो-जो भक्त जिस-जिस रूप को पूजता है … उसकी उसी श्रद्धा को मैं स्थिर करता हूँ।', kn: 'ಯಾವ ಯಾವ ಭಕ್ತನು ಯಾವ ಯಾವ ರೂಪವನ್ನು ಪೂಜಿಸುತ್ತಾನೋ … ಅವನಿಗೆ ಅದೇ ಶ್ರದ್ಧೆಯನ್ನು ಸ್ಥಿರಗೊಳಿಸುತ್ತೇನೆ.' },
      vk: '7.21',
    },
    {
      pair: 'या … सा', caseTag: { en: 'Fem. 1.1 … 1.1', dev: 'स्त्री. १.१ … १.१', hi: 'स्त्री. १.१ … १.१', kn: 'ಸ್ತ್ರೀ. ೧.೧ … ೧.೧' },
      skt: 'या वेत्ति बुद्धिः … सा पार्थ सात्त्विकी',
      gloss: { en: 'That intellect which knows bondage and release … that is sāttvic.', dev: 'या बुद्धिः बन्धं मोक्षं च वेत्ति सा सात्त्विकी।', hi: 'जो बुद्धि बंधन और मोक्ष जानती है … वह सात्त्विकी है।', kn: 'ಯಾವ ಬುದ್ಧಿಯು ಬಂಧ-ಮೋಕ್ಷಗಳನ್ನು ತಿಳಿಯುತ್ತದೋ … ಅದು ಸಾತ್ತ್ವಿಕ.' },
      vk: '18.30',
    },
  ];

  const AGREE_TABLES = {
    tad_kala: {
      label: { en: 'तद् + काल (that time)', dev: 'तद् + कालः', hi: 'तद् + काल (वह समय)', kn: 'ತದ್ + ಕಾಲ (ಆ ಕಾಲ)' },
      rows: [
        ['प्रथमा', 'सः कालः', 'तौ कालौ', 'ते कालाः'],
        ['द्वितीया', 'तं कालम्', 'तौ कालौ', 'तान् कालान्'],
        ['तृतीया', 'तेन कालेन', 'ताभ्यां कालाभ्याम्', 'तैः कालैः'],
        ['चतुर्थी', 'तस्मै कालाय', 'ताभ्यां कालाभ्याम्', 'तेभ्यः कालेभ्यः'],
        ['पञ्चमी', 'तस्मात् कालात्', 'ताभ्यां कालाभ्याम्', 'तेभ्यः कालेभ्यः'],
        ['षष्ठी', 'तस्य कालस्य', 'तयोः कालयोः', 'तेषां कालानाम्'],
        ['सप्तमी', 'तस्मिन् काले', 'तयोः कालयोः', 'तेषु कालेषु'],
      ],
    },
    yad_jaya: {
      label: { en: 'यद् + जय (which victory)', dev: 'यद् + जयः', hi: 'यद् + जय (जो विजय)', kn: 'ಯದ್ + ಜಯ (ಯಾವ ಜಯ)' },
      rows: [
        ['प्रथमा', 'यः जयः', 'यौ जयौ', 'ये जयाः'],
        ['द्वितीया', 'यं जयम्', 'यौ जयौ', 'यान् जयान्'],
        ['तृतीया', 'येन जयेन', 'याभ्यां जयाभ्याम्', 'यैः जयैः'],
        ['चतुर्थी', 'यस्मै जयाय', 'याभ्यां जयाभ्याम्', 'येभ्यः जयेभ्यः'],
        ['पञ्चमी', 'यस्मात् जयात्', 'याभ्यां जयाभ्याम्', 'येभ्यः जयेभ्यः'],
        ['षष्ठी', 'यस्य जयस्य', 'ययोः जययोः', 'येषां जयानाम्'],
        ['सप्तमी', 'यस्मिन् जये', 'ययोः जययोः', 'येषु जयेषु'],
      ],
    },
    sarva_loka: {
      label: { en: 'सर्व + लोक (all worlds)', dev: 'सर्व + लोकः', hi: 'सर्व + लोक (सभी लोक)', kn: 'ಸರ್ವ + ಲೋಕ (ಎಲ್ಲಾ ಲೋಕ)' },
      rows: [
        ['प्रथमा', 'सर्वः लोकः', 'सर्वौ लोकौ', 'सर्वे लोकाः'],
        ['द्वितीया', 'सर्वं लोकम्', 'सर्वौ लोकौ', 'सर्वान् लोकान्'],
        ['तृतीया', 'सर्वेण लोकेन', 'सर्वाभ्यां लोकाभ्याम्', 'सर्वैः लोकैः'],
        ['चतुर्थी', 'सर्वस्मै लोकाय', 'सर्वाभ्यां लोकाभ्याम्', 'सर्वेभ्यः लोकेभ्यः'],
        ['पञ्चमी', 'सर्वस्मात् लोकात्', 'सर्वाभ्यां लोकाभ्याम्', 'सर्वेभ्यः लोकेभ्यः'],
        ['षष्ठी', 'सर्वस्य लोकस्य', 'सर्वयोः लोकयोः', 'सर्वेषां लोकानाम्'],
        ['सप्तमी', 'सर्वस्मिन् लोके', 'सर्वयोः लोकयोः', 'सर्वेषु लोकेषु'],
      ],
    },
    tad_bhava: {
      label: { en: 'तद् + भाव (that state)', dev: 'तद् + भावः', hi: 'तद् + भाव (वह भाव)', kn: 'ತದ್ + ಭಾವ (ಆ ಭಾವ)' },
      rows: [
        ['प्रथमा', 'सः भावः', 'तौ भावौ', 'ते भावाः'],
        ['द्वितीया', 'तं भावम्', 'तौ भावौ', 'तान् भावान्'],
        ['तृतीया', 'तेन भावेन', 'ताभ्यां भावाभ्याम्', 'तैः भावैः'],
        ['चतुर्थी', 'तस्मै भावाय', 'ताभ्यां भावाभ्याम्', 'तेभ्यः भावेभ्यः'],
        ['पञ्चमी', 'तस्मात् भावात्', 'ताभ्यां भावाभ्याम्', 'तेभ्यः भावेभ्यः'],
        ['षष्ठी', 'तस्य भावस्य', 'तयोः भावयोः', 'तेषां भावानाम्'],
        ['सप्तमी', 'तस्मिन् भावे', 'तयोः भावयोः', 'तेषु भावेषु'],
      ],
    },
  };

  const ARTICULATION_ROWS = [
    { place: { en: 'Throat (Kaṇṭhya)', dev: 'कण्ठ्याः', hi: 'कंठ्य (गला)', kn: 'ಕಂಠ್ಯ (ಗಂಟಲು)' }, vowels: 'अ, आ', stops: 'क, ख, ग, घ, ङ', semi: 'ह', other: 'ः (विसर्गः)' },
    { place: { en: 'Palate (Tālavya)', dev: 'तालव्याः', hi: 'तालव्य (तालु)', kn: 'ತಾಲವ್ಯ (ತಾಲು)' }, vowels: 'इ, ई', stops: 'च, छ, ज, झ, ञ', semi: 'य', other: 'श' },
    { place: { en: 'Roof (Mūrdhanya)', dev: 'मूर्धन्याः', hi: 'मूर्धन्य (मूर्धा)', kn: 'ಮೂರ್ಧನ್ಯ (ಮೇಲಂಗುಳು)' }, vowels: 'ऋ, ॠ', stops: 'ट, ठ, ड, ढ, ण', semi: 'र', other: 'ष' },
    { place: { en: 'Teeth (Dantya)', dev: 'दन्त्याः', hi: 'दंत्य (दाँत)', kn: 'ದಂತ್ಯ (ಹಲ್ಲು)' }, vowels: 'ऌ', stops: 'त, थ, द, ध, न', semi: 'ल', other: 'स' },
    { place: { en: 'Lips (Oṣṭhya)', dev: 'ओष्ठ्याः', hi: 'ओष्ठ्य (होंठ)', kn: 'ಓಷ್ಠ್ಯ (ತುಟಿ)' }, vowels: 'उ, ऊ', stops: 'प, फ, ब, भ, म', semi: '—', other: '—' },
    { place: { en: 'Combined & Nasal', dev: 'मिश्रित-नासिक्याः', hi: 'संयुक्त व नासिक्य', kn: 'ಮಿಶ್ರಿತ ಮತ್ತು ನಾಸಿಕ್ಯ' }, vowels: 'ए, ऐ (कण्ठतालु) · ओ, औ (कण्ठोष्ठ)', stops: 'व (दन्तोष्ठ)', semi: '—', other: 'ं (नासिका)' },
  ];

  const NUMBER_ROWS = [
    { n: '1', card: 'एकः / एका / एकम्', ord: 'प्रथमः', ex: ['एकम्', '3.2', 8] },
    { n: '2', card: 'द्वौ / द्वे / द्वे', ord: 'द्वितीयः', ex: ['द्वौ', '15.16', 0] },
    { n: '3', card: 'त्रयः / तिस्रः / त्रीणि', ord: 'तृतीयः', ex: ['त्रिविधम्', '16.21', 0] },
    { n: '4', card: 'चत्वारः / चतस्रः / चत्वारि', ord: 'चतुर्थः', ex: ['चत्वारः', '10.6', 3] },
    { n: '5', card: 'पञ्च', ord: 'पञ्चमः', ex: ['पञ्च', '13.5', 10] },
    { n: '6', card: 'षट्', ord: 'षष्ठः', ex: ['मनःषष्ठानि', '15.7', 6] },
    { n: '7', card: 'सप्त', ord: 'सप्तमः', ex: ['सप्त', '10.6', 1] },
    { n: '8', card: 'अष्ट', ord: 'अष्टमः', ex: ['अष्टधा', '7.4', 15] },
    { n: '9', card: 'नव', ord: 'नवमः', ex: ['नवद्वारे', '5.13', 6] },
    { n: '10', card: 'दश', ord: 'दशमः', ex: ['दश', '13.5', 7] },
    { n: '100', card: 'शतम्', ord: 'शततमः', ex: ['शतशः', '11.5', 4] },
    { n: '1000', card: 'सहस्रम्', ord: 'सहस्रतमः', ex: ['सहस्रशः', '11.5', 6] },
    { n: '100000', card: 'लक्षम्', ord: '—', ex: null },
  ];

  const NUMBER_COMPOUNDS = [
    ['एकाग्रम्', '6.12', 1],
    ['द्वन्द्वः', '10.33', 3],
    ['त्रैगुण्यविषयाः', '2.45', 0],
    ['चातुर्वर्ण्यम्', '4.13', 0],
    ['सहस्रबाहो', '11.46', 13],
  ];

  const MAHATMYAM_VERSES = [
    { num: '1', skt: 'गीताशास्त्रमिदं पुण्यं यः पठेत्प्रयतः पुमान् ।\nविष्णोः पदमवाप्नोति भयशोकादिवर्जितः ॥' },
    { num: '2', skt: 'गीताध्ययनशीलस्य प्राणायामपरस्य च ।\nनैव सन्ति हि पापानि पूर्वजन्मकृतानि च ॥' },
    { num: '3', skt: 'मलनिर्मोचनं पुंसां जलस्नानं दिने दिने ।\nसकृद्गीताम्भसि स्नानं संसारमलनाशनम् ॥' },
    { num: '4', skt: 'गीता सुगीता कर्तव्या किमन्यैः शास्त्रविस्तरैः ।\nया स्वयं पद्मनाभस्य मुखपद्माद्विनिःसृता ॥' },
    { num: '5', skt: 'भारतामृतसर्वस्वं विष्णोर्वक्त्राद्विनिःसृतम् ।\nगीतागङ्गोदकं पीत्वा पुनर्जन्म न विद्यते ॥' },
    { num: '6', skt: 'सर्वोपनिषदो गावो दोग्धा गोपालनन्दनः ।\nपार्थो वत्सः सुधीर्भोक्ता दुग्धं गीतामृतं महत् ॥' },
    { num: '7', skt: 'एकं शास्त्रं देवकीपुत्रगीतमेको देवो देवकीपुत्र एव ।\nएको मन्त्रस्तस्य नामानि यानि कर्माप्येकं तस्य देवस्य सेवा ॥' },
  ];

  /* ===================== 4. INLINE SUPPLEMENTARY CARDS (AKṢARAMĀLĀ & APPENDIX) ===================== */
  function buildArticulationTableHtml() {
    return `<div class="gr-chart-scroll"><table class="gr-chart-tbl">
      <thead><tr>
        <th>${esc(Q({ en: 'Place of Articulation', dev: 'उच्चारणस्थानम्', hi: 'उच्चारण स्थान', kn: 'ಉಚ್ಚಾರಣ ಸ್ಥಾನ' }))}</th>
        <th>${esc(Q({ en: 'Vowels', dev: 'स्वराः', hi: 'स्वर', kn: 'ಸ್ವರಗಳು' }))}</th>
        <th>${esc(Q({ en: 'Stops / Consonants', dev: 'स्पर्शाः', hi: 'व्यंजन वर्ग', kn: 'ವರ್ಗೀಯ ವ್ಯಂಜನಗಳು' }))}</th>
        <th>${esc(Q({ en: 'Semivowel / h', dev: 'अन्तःस्था / ह', hi: 'अंतःस्थ / ह', kn: 'ಅಂತಃಸ್ಥ / ಹ' }))}</th>
        <th>${esc(Q({ en: 'Sibilant / Mark', dev: 'ऊष्मा / चिह्नम्', hi: 'ऊष्म / चिह्न', kn: 'ಊಷ್ಮ / ಚಿಹ್ನೆ' }))}</th>
      </tr></thead>
      <tbody>
        ${ARTICULATION_ROWS.map(r => `<tr>
          <th class="gr-row-hd">${esc(Q(r.place))}</th>
          <td>${esc(skt(r.vowels))}</td>
          <td>${esc(skt(r.stops))}</td>
          <td>${esc(skt(r.semi))}</td>
          <td>${esc(skt(r.other))}</td>
        </tr>`).join('')}
      </tbody>
    </table></div>
    <p class="ref-note" style="margin-top:8px;margin-bottom:0">${esc(Q({
      en: 'Key contrasts: short vs long vowels double duration (अ/आ, इ/ई, उ/ऊ); aspirated stops add a crisp breath puff (क/ख, त/थ, प/फ); retroflexes curl the tongue tip up to the palate roof (ट/ठ/ड/ढ/ण/ष) vs dentals touching the upper teeth (त/थ/द/ध/न/स).',
      dev: 'प्रमुखभेदाः — ह्रस्वदीर्घयोः कालभेदः (अ/आ, इ/ई, उ/ऊ); महाप्राणेषु अधिकवायुः (क/ख, त/थ, प/फ); मूर्धन्येषु (ट-वर्गः, ष) जिह्वा मूर्ध्नि, दन्त्येषु (त-वर्गः, स) दन्तेषु स्पृशति।',
      hi: 'मुख्य भेद: ह्रस्व व दीर्घ स्वर में समय का दोगुना अंतर; महाप्राण (ख, थ, फ) में अधिक श्वास; मूर्धन्य (ट-वर्ग, ष) में जीभ ऊपर तालु की छत और दंत्य (त-वर्ग, स) में दाँतों को छूती है।',
      kn: 'ಮುಖ್ಯ ವ್ಯತ್ಯಾಸಗಳು: ಹ್ರಸ್ವ-ದೀರ್ಘ ಸ್ವರಗಳ ಕಾಲಮಾನ (ಅ/ಆ, ಇ/ಈ, ಉ/ಊ); ಮಹಾಪ್ರಾಣಗಳಲ್ಲಿ ಅಧಿಕ ಉಸಿರು (ಕ/ಖ, ತ/ಥ, ಪ/ಫ); ಮೂರ್ಧನ್ಯದಲ್ಲಿ (ಟ-ವರ್ಗ, ಷ) ನಾಲಿಗೆ ಮೇಲಂಗುಳಿಗೆ, ದಂತ್ಯದಲ್ಲಿ (ತ-ವರ್ಗ, ಸ) ಹಲ್ಲುಗಳಿಗೆ ತಾಗುತ್ತದೆ.',
    }))}</p>`;
  }

  window.toggleCompanionInlineCard = function (key) {
    openInlineCard[key] = !openInlineCard[key];
    rerenderCompanion();
  };

  window.buildAksharamalaSupCardHtml = function () {
    const isOpen = Boolean(openInlineCard.akshara);
    return `<div class="comp-inline-card">
      <button type="button" class="comp-collapse-btn${isOpen ? ' open' : ''}" onclick="toggleCompanionInlineCard('akshara')">
        <span>
          <span class="comp-src-pill">${esc(srcShortText())}</span>
          <strong>${esc(Q({
            en: 'Unified Articulation Matrix (Uccāraṇa-Sthāna) & Pronunciation Tips',
            dev: 'उच्चारणस्थान-सारणी तथा उच्चारणनियमाः',
            hi: 'उच्चारण स्थान तालिका व उच्चारण नियम',
            kn: 'ಉಚ್ಚಾರಣ ಸ್ಥಾನ ಪಟ್ಟಿ ಮತ್ತು ಉಚ್ಚಾರಣ ನಿಯಮಗಳು',
          }))}</strong>
        </span>
        <span class="qa-chev">${isOpen ? '▴' : '▾'}</span>
      </button>
      ${isOpen ? `<div class="comp-collapse-body">
        ${buildArticulationTableHtml()}
        <div class="gr-sup-links" style="margin-top:10px">
          <button type="button" class="gr-sup-link primary" onclick="openGrammarCompanion('pronunciation', event)">${esc(Q({
            en: 'Open Study Companion →',
            dev: 'सम्पूर्ण-अभ्यासकोशः →',
            hi: 'संपूर्ण अभ्यास कोश खोलें →',
            kn: 'ಸಂಪೂರ್ಣ ಅಭ್ಯಾಸ ಕೋಶ ತೆರೆಯಿರಿ →',
          }))}</button>
        </div>
      </div>` : ''}
    </div>`;
  };

  window.buildAppendixSupCardHtml = function () {
    const isOpen = Boolean(openInlineCard.appendix);
    return `<div class="comp-inline-card">
      <button type="button" class="comp-collapse-btn${isOpen ? ' open' : ''}" onclick="toggleCompanionInlineCard('appendix')">
        <span>
          <span class="comp-src-pill">${esc(srcShortText())}</span>
          <strong>${esc(Q({
            en: 'Extra Practice Modules: Scansion, Taddhita, Sandhi Lab, Correlatives, Numbers & Lineage',
            dev: 'अतिरिक्त-अभ्यासवर्गाः — छन्दः, तद्धिताः, सन्धिः, सर्वनाम-योजना, सङ्ख्याः, वंशवृक्षश्च',
            hi: 'अतिरिक्त अभ्यास — छंद, तद्धित, संधि प्रयोगशाला, सहसंबंध, संख्या व वंशवृक्ष',
            kn: 'ಹೆಚ್ಚುವರಿ ಅಭ್ಯಾಸಗಳು — ಛಂದಸ್ಸು, ತದ್ಧಿತ, ಸಂಧಿ ಪ್ರಯೋಗಶಾಲೆ, ಸಹಸಂಬಂಧ, ಸಂಖ್ಯೆ ಮತ್ತು ವಂಶವೃಕ್ಷ',
          }))}</strong>
        </span>
        <span class="qa-chev">${isOpen ? '▴' : '▾'}</span>
      </button>
      ${isOpen ? `<div class="comp-collapse-body">
        <p class="ref-note">${esc(Q({
          en: 'All 6 supplementary study modules adapted from Sanskrit — Bhagavad-gītā Grammar (BSLS Vols. 1–3) live on their own dedicated page, clearly separated from core Bannanje commentary.',
          dev: 'एते सर्वे षट् पूरक-अभ्यासवर्गाः पृथक् पृष्ठे व्यवस्थिताः सन्ति।',
          hi: 'ये सभी ६ पूरक अभ्यास एक अलग पृष्ठ पर उपलब्ध हैं ताकि मूल बन्नंजे व्याख्या से स्पष्ट अंतर रहे।',
          kn: 'ಈ ಎಲ್ಲಾ ೬ ಪೂರಕ ಅಭ್ಯಾಸಗಳು ಪ್ರತ್ಯೇಕ ಪುಟದಲ್ಲಿ ಲಭ್ಯವಿವೆ — ಮೂಲ ಬನ್ನಂಜೆ ವ್ಯಾಖ್ಯಾನದಿಂದ ಸ್ಪಷ್ಟವಾಗಿ ಬೇರ್ಪಡಿಸಲಾಗಿದೆ.',
        }))}</p>
        <div class="gr-sup-links">
          <button type="button" class="gr-sup-link primary" onclick="openGrammarCompanion('all', event)">${esc(Q({ en: 'Open Study Companion →', dev: 'अभ्यासकोशः →', hi: 'अभ्यास कोश खोलें →', kn: 'ಅಭ್ಯಾಸ ಕೋಶ ತೆರೆಯಿರಿ →' }))}</button>
          <button type="button" class="gr-sup-link" onclick="openGrammarCompanion('chandas', event)">${esc(Q({ en: 'Chandas Scansion', dev: 'छन्दः', hi: 'छंद गणन', kn: 'ಛಂದೋ ಗಣನೆ' }))}</button>
          <button type="button" class="gr-sup-link" onclick="openGrammarCompanion('suffixes', event)">${esc(Q({ en: 'Taddhita & Kṛdanta', dev: 'तद्धिताः', hi: 'तद्धित-कृदंत', kn: 'ತದ್ಧಿತ-ಕೃದಂತ' }))}</button>
          <button type="button" class="gr-sup-link" onclick="openGrammarCompanion('sandhi', event)">${esc(Q({ en: 'Sandhi Lab', dev: 'सन्धिः', hi: 'संधि अभ्यास', kn: 'ಸಂಧಿ ಪ್ರಯೋಗಶಾಲೆ' }))}</button>
          <button type="button" class="gr-sup-link" onclick="openGrammarCompanion('correlatives', event)">${esc(Q({ en: 'Correlatives', dev: 'यद्…तद्', hi: 'यद्…तद्', kn: 'ಯದ್…ತದ್' }))}</button>
          <button type="button" class="gr-sup-link" onclick="openGrammarCompanion('lineage', event)">${esc(Q({ en: 'Lineage Tree', dev: 'वंशवृक्षः', hi: 'वंशवृक्ष', kn: 'ವಂಶವೃಕ್ಷ' }))}</button>
        </div>
      </div>` : ''}
    </div>`;
  };

  /* ===================== 5. DEDICATED COMPANION PAGE STATE SETTERS ===================== */
  window.setCompanionSection = function (sec) {
    compState.section = sec || 'all';
    rerenderCompanion();
  };

  window.setCompanionScanVerse = function (vk) {
    compState.scanVerse = vk || '1.1';
    const ch = parseInt(compState.scanVerse.split('.')[0], 10) || 1;
    if (typeof ensureGrammarChapter === 'function' && !(window.GITA_GRAMMAR_LOADED && window.GITA_GRAMMAR_LOADED[ch])) {
      ensureGrammarChapter(ch).then(() => rerenderCompanion());
    }
    rerenderCompanion();
  };

  window.setCompanionScanCh = function (ch) {
    const meta = window.GITA_GRAMMAR_META || {};
    const keys = (meta.chapter_keys && meta.chapter_keys[String(ch)]) || [];
    compState.scanVerse = keys.length ? keys[0] : (ch + '.1');
    if (typeof ensureGrammarChapter === 'function' && !(window.GITA_GRAMMAR_LOADED && window.GITA_GRAMMAR_LOADED[ch])) {
      ensureGrammarChapter(ch).then(() => rerenderCompanion());
    }
    rerenderCompanion();
  };

  window.toggleCompScanQuiz = function (idx) {
    compState.scanQuizRevealed[idx] = !compState.scanQuizRevealed[idx];
    rerenderCompanion();
  };

  window.setCompSandhiCh = function (ch) {
    const c = parseInt(ch, 10) || 1;
    compState.sandhiCh = c;
    compState.sandhiIdx = 0;
    compState.sandhiRevealed = false;
    if (typeof ensureGrammarChapter === 'function' && !(window.GITA_GRAMMAR_LOADED && window.GITA_GRAMMAR_LOADED[c])) {
      compState.sandhiLoading = true;
      rerenderCompanion();
      ensureGrammarChapter(c).then(() => {
        compState.sandhiLoading = false;
        rerenderCompanion();
      }).catch(() => {
        compState.sandhiLoading = false;
        rerenderCompanion();
      });
      return;
    }
    rerenderCompanion();
  };

  window.setCompSandhiMode = function (mode) {
    compState.sandhiMode = (mode === 'join') ? 'join' : 'split';
    compState.sandhiRevealed = false;
    rerenderCompanion();
  };

  window.revealCompSandhi = function () {
    compState.sandhiRevealed = !compState.sandhiRevealed;
    rerenderCompanion();
  };

  function getChapterSandhiPool(ch) {
    const gStore = window.GITA_GRAMMAR || {};
    const meta = window.GITA_GRAMMAR_META || {};
    const keys = (meta.chapter_keys && meta.chapter_keys[String(ch)]) || Object.keys(gStore).filter(k => parseInt(k.split('.')[0], 10) === ch);
    const out = [];
    for (let i = 0; i < keys.length; i++) {
      const vk = keys[i];
      const v = gStore[vk];
      if (!v || !v.sandhis) continue;
      for (let j = 0; j < v.sandhis.length; j++) {
        out.push({ vk, s: v.sandhis[j] });
      }
    }
    return out;
  }

  window.stepCompSandhi = function (delta) {
    const pool = getChapterSandhiPool(compState.sandhiCh);
    if (!pool.length) return;
    if (delta === 'rand') {
      compState.sandhiIdx = Math.floor(Math.random() * pool.length);
    } else {
      compState.sandhiIdx = (compState.sandhiIdx + delta + pool.length) % pool.length;
    }
    compState.sandhiRevealed = false;
    rerenderCompanion();
  };

  window.gradeCompSandhi = function (correct) {
    compState.sandhiDone += 1;
    if (correct) compState.sandhiRight += 1;
    window.stepCompSandhi(1);
  };

  window.setCompAgreePair = function (pairKey) {
    if (AGREE_TABLES[pairKey]) compState.agreePair = pairKey;
    rerenderCompanion();
  };

  window.toggleCompNyasa = function () {
    compState.showNyasa = !compState.showNyasa;
    rerenderCompanion();
  };

  window.openGrammarCompanion = function (section, ev) {
    if (ev && typeof ev.stopPropagation === 'function') ev.stopPropagation();
    compState.section = section || 'all';
    if (typeof state !== 'undefined') state.koshaSubTab = 'companion';
    if (typeof setView === 'function') setView('kosha');
  };

  /* ===================== 6. DEDICATED COMPANION PAGE RENDERER ===================== */
  function renderChandasSection() {
    const presets = ['1.1', '2.6', '2.20', '2.29', '2.47', '6.33', '8.10', '11.15', '15.3', '17.23', '18.66'];
    const curVk = compState.scanVerse || '1.1';
    const curCh = parseInt(curVk.split('.')[0], 10) || 1;
    const meta = window.GITA_GRAMMAR_META || {};
    const chKeys = (meta.chapter_keys && meta.chapter_keys[String(curCh)]) || ['1.1'];
    const rawJoined = getJoinedVerseDev(curVk);
    const chObj = getVerseChandasObj(curVk);
    const isKn = getLang() === 'kn';

    const presetBtns = presets.map(vk =>
      `<button type="button" class="nk-chap-pill${curVk === vk ? ' active' : ''}" onclick="setCompanionScanVerse('${vk}')">${esc(vRef(vk))}</button>`
    ).join('');

    const chOpts = [];
    for (let c = 1; c <= 18; c++) {
      chOpts.push(`<option value="${c}"${c === curCh ? ' selected' : ''}>${esc(Q({ en: `Ch. ${c}`, dev: `अ. ${nNum(c)}`, hi: `अ. ${nNum(c)}`, kn: `ಅ. ${nNum(c)}` }))}</option>`);
    }
    const vOpts = chKeys.map(vk =>
      `<option value="${vk}"${vk === curVk ? ' selected' : ''}>${esc(vRef(vk))}</option>`
    ).join('');

    const quizHtml = SCAN_QUIZ.map((q, idx) => {
      const open = Boolean(compState.scanQuizRevealed[idx]);
      return `<div class="qa-item">
        <button type="button" class="qa-q" onclick="toggleCompScanQuiz(${idx})">
          <span>${esc(Q(q.q))}</span>
          <span class="qa-chev">${open ? '▴' : '▾'}</span>
        </button>
        ${open ? `<div class="qa-a">
          <div class="qa-a-top">
            <strong>${esc(Q(q.a))}</strong>
            <button type="button" class="lr-jump-btn" onclick="openLearnVerse('${q.vk}')">${esc(vRef(q.vk))} →</button>
          </div>
        </div>` : ''}
      </div>`;
    }).join('');

    return `<section class="ref-sec-box comp-sec-card" id="comp-sec-chandas">
      <div class="ref-sec-title comp-sec-title">
        <span>${esc(Q({
          en: '1. Chandas (Laghu–Guru) Scansion Studio',
          dev: '१. छन्दः (लघु-गुरु) गणना-अभ्यासशाला',
          hi: '१. छंद (लघु-गुरु) गणन अभ्यासशाला',
          kn: '೧. ಛಂದಸ್ಸು (ಲಘು–ಗುರು) ಗಣನೆ ಅಭ್ಯಾಸಶಾಲೆ',
        }))}</span>
        <span class="comp-src-pill">${esc(Q({ en: 'Vol. 1 Ch. 3 · Vol. 2 Ex. 5', dev: 'भागः १ · अभ्यासः ५', hi: 'भाग १ · अभ्यास ५', kn: 'ಭಾಗ ೧ · ಅಭ್ಯಾಸ ೫' }))}</span>
      </div>
      <p class="ref-note">${esc(Q({
        en: 'A syllable is Guru (—, 2 mātrās) if it has a long vowel (आ, ई, ऊ, ए, ऐ, ओ, औ), anusvāra (ं), visarga (ः), halant coda, or is followed by a consonant cluster. Otherwise it is Laghu (⏑, 1 mātrā).',
        dev: 'दीर्घस्वरः (आ, ई, ऊ, ए, ऐ, ओ, औ), अनुस्वारः (ं), विसर्गः (ः), हलन्तः, अग्रिमसंयुक्ताक्षरं च गुरु (—); अन्यथा लघु (⏑)।',
        hi: 'दीर्घ स्वर, अनुस्वार (ं), विसर्ग (ः), हलंत, या अगले संयुक्ताक्षर से पहले का अक्षर गुरु (—, २ मात्रा) होता है; अन्य अक्षर लघु (⏑, १ मात्रा) होते हैं।',
        kn: 'ದೀರ್ಘ ಸ್ವರ, ಅನುಸ್ವಾರ (ಂ), ವಿಸರ್ಗ (ಃ), ಹಲಂತ ಅಥವಾ ಮುಂದಿನ ಸಂಯುಕ್ತಾಕ್ಷರಕ್ಕೆ ಮುಂಚಿನ ಅಕ್ಷರ ಗುರು (—, ೨ ಮಾತ್ರೆ); ಉಳಿದವು ಲಘು (⏑, ೧ ಮಾತ್ರೆ).',
      }))}</p>
      <div class="comp-toolbar">
        <div class="nk-chap-pills">${presetBtns}</div>
        <div class="comp-selects">
          <select class="comp-sel" onchange="setCompanionScanCh(Number(this.value))">${chOpts.join('')}</select>
          <select class="comp-sel" onchange="setCompanionScanVerse(this.value)">${vOpts}</select>
          <button type="button" class="lr-jump-btn" onclick="openLearnVerse('${esc(curVk)}')">${esc(Q({ en: 'Open Verse →', dev: 'श्लोकः →', hi: 'श्लोक खोलें →', kn: 'ಶ್ಲೋಕ ತೆರೆಯಿರಿ →' }))}</button>
        </div>
      </div>
      <div class="gr-sup-panel" style="margin-top:8px">
        ${buildScansionInnerHtml(curVk, rawJoined, chObj, false)}
      </div>
      <div style="margin-top:12px">
        <div class="gr-info-label" style="margin-bottom:6px">${esc(Q({ en: 'Quick Laghu–Guru Self-Check (tap to reveal)', dev: 'लघु-गुरु-स्वपरीक्षा (उत्तरं द्रष्टुं स्पृशतु)', hi: 'लघु-गुरु स्व-परीक्षा (उत्तर देखने हेतु चुनें)', kn: 'ಲಘು–ಗುರು ಸ್ವ-ಪರೀಕ್ಷೆ (ಉತ್ತರಕ್ಕೆ ಒತ್ತಿ)' }))}</div>
        ${quizHtml}
      </div>
    </section>`;
  }

  function renderSuffixesSection() {
    const tadRows = TADDHITA_ROWS.map(r => `<tr>
      <th class="gr-row-hd"><button type="button" class="gt-inline-btn" onclick="openGrammarTerm('${r.termId}', event)">${esc(skt(r.suf))}</button></th>
      <td>${esc(Q(r.sense))}</td>
      <td><div class="ak-verse-pills">
        ${r.ex.map(x => `<button type="button" class="ak-vpill" onclick="openLearnVerse('${x[1]}', ${x[2]})"><strong>${esc(skt(x[0]))}</strong><span>${esc(vRef(x[1]))}</span></button>`).join('')}
      </div></td>
    </tr>`).join('');

    const advCell = pair => {
      const [word, vk, wi] = pair;
      if (!vk) return `<span class="comp-dim">${esc(skt(word))}</span>`;
      return `<button type="button" class="ak-vpill" onclick="openLearnVerse('${vk}', ${wi})"><strong>${esc(skt(word))}</strong><span>${esc(vRef(vk))}</span></button>`;
    };

    const advRows = PRONOUN_ADV_ROWS.map(r => `<tr>
      <th class="gr-row-hd">${esc(skt(r.stem))}</th>
      <td>${advCell(r.tas)}</td>
      <td>${advCell(r.tra)}</td>
      <td>${advCell(r.da)}</td>
      <td>${advCell(r.tha)}</td>
    </tr>`).join('');

    const krdHtml = KRDANTA_QUICK.map(k => `<button type="button" class="comp-mini-card" onclick="openGrammarTerm('${k.id}', event)">
      <div class="comp-mini-top"><strong>${esc(skt(k.suf))}</strong><span class="comp-mini-ex">${esc(nNum(skt(k.ex)))}</span></div>
      <div class="comp-mini-sub">${esc(Q(k.note))}</div>
    </button>`).join('');

    return `<section class="ref-sec-box comp-sec-card" id="comp-sec-suffixes">
      <div class="ref-sec-title comp-sec-title">
        <span>${esc(Q({
          en: '2. Taddhita & Kṛdanta Word-Building Suffixes',
          dev: '२. तद्धित-कृदन्त-प्रत्यय-निर्माणकोशः',
          hi: '२. तद्धित व कृदंत शब्द-निर्माण मार्गदर्शिका',
          kn: '೨. ತದ್ಧಿತ ಮತ್ತು ಕೃದಂತ ಶಬ್ದ-ನಿರ್ಮಾಣ ಮಾರ್ಗದರ್ಶಿ',
        }))}</span>
        <span class="comp-src-pill">${esc(Q({ en: 'Vol. 1 Ch. 15 & 17', dev: 'भागः १ · अ. १५, १७', hi: 'भाग १ · अ. १५, १७', kn: 'ಭಾಗ ೧ · ಅ. ೧೫, ೧೭' }))}</span>
      </div>
      <p class="ref-note">${esc(Q({
        en: 'Taddhita suffixes attach to nouns/adjectives (not verbal roots) to build new words — tap any suffix heading to open its full Pāṇinian dictionary card.',
        dev: 'तद्धितप्रत्ययाः नामभ्यः विशेषणेभ्यश्च निष्पद्यन्ते — परिभाषाकोशं द्रष्टुं प्रत्ययनाम स्पृशतु।',
        hi: 'तद्धित प्रत्यय धातु के बजाय संज्ञा/विशेषण से जुड़कर नए शब्द बनाते हैं — विस्तार के लिए किसी भी प्रत्यय पर क्लिक करें।',
        kn: 'ತದ್ಧಿತ ಪ್ರತ್ಯಯಗಳು ಧಾತುವಿನ ಬದಲಾಗಿ ನಾಮಪದ/ವಿಶೇಷಣಗಳಿಂದ ಹೊಸ ಶಬ್ದಗಳನ್ನು ನಿರ್ಮಿಸುತ್ತವೆ — ವಿವರಕ್ಕೆ ಯಾವುದೇ ಪ್ರತ್ಯಯವನ್ನು ಒತ್ತಿ.',
      }))}</p>
      <div class="gr-chart-scroll"><table class="gr-chart-tbl">
        <thead><tr>
          <th>${esc(Q({ en: 'Taddhita Suffix', dev: 'तद्धितप्रत्ययः', hi: 'तद्धित प्रत्यय', kn: 'ತದ್ಧಿತ ಪ್ರತ್ಯಯ' }))}</th>
          <th>${esc(Q({ en: 'Meaning', dev: 'अर्थः', hi: 'अर्थ', kn: 'ಅರ್ಥ' }))}</th>
          <th>${esc(Q({ en: 'Gītā Examples', dev: 'गीता-उदाहरणानि', hi: 'गीता उदाहरण', kn: 'ಗೀತಾ ಉದಾಹರಣೆಗಳು' }))}</th>
        </tr></thead>
        <tbody>${tadRows}</tbody>
      </table></div>

      <div class="gr-info-label" style="margin:14px 0 6px">${esc(Q({
        en: '5×4 Pronoun-Adverb Matrix (-तः / -त्र / -दा / -था)',
        dev: 'सर्वनाम-अव्यय-सारणी (-तः / -त्र / -दा / -था)',
        hi: 'सर्वनाम-अव्यय तालिका (-तः / -त्र / -दा / -था)',
        kn: 'ಸರ್ವನಾಮ–ಅವ್ಯಯ ಪಟ್ಟಿ (-ತಃ / -ತ್ರ / -ದಾ / -ಥಾ)',
      }))}</div>
      <div class="gr-chart-scroll"><table class="gr-chart-tbl">
        <thead><tr>
          <th>${esc(Q({ en: 'Stem', dev: 'प्रातिपदिकम्', hi: 'मूल शब्द', kn: 'ಮೂಲ ಶಬ್ದ' }))}</th>
          <th>${esc(skt('-तः'))} (${esc(Q({ en: 'from', dev: 'पञ्चमी', hi: 'से', kn: 'ಇಂದ' }))})</th>
          <th>${esc(skt('-त्र'))} (${esc(Q({ en: 'where', dev: 'सप्तमी', hi: 'जहाँ/कहाँ', kn: 'ಎಲ್ಲಿ' }))})</th>
          <th>${esc(skt('-दा'))} (${esc(Q({ en: 'when', dev: 'कालः', hi: 'जब/कब', kn: 'ಯಾವಾಗ' }))})</th>
          <th>${esc(skt('-था'))} (${esc(Q({ en: 'manner', dev: 'प्रकारः', hi: 'जैसे/कैसे', kn: 'ಹೇಗೆ' }))})</th>
        </tr></thead>
        <tbody>${advRows}</tbody>
      </table></div>

      <div class="gr-info-label" style="margin:14px 0 6px">${esc(Q({
        en: 'Kṛdanta Quick Decoder (verbal derivatives — tap any card)',
        dev: 'कृदन्त-परिचयः (धातुभ्यः निष्पन्नाः)',
        hi: 'कृदंत संक्षिप्त तालिका (धातु से बने शब्द)',
        kn: 'ಕೃದಂತ ಸಂಕ್ಷಿಪ್ತ ಪಟ್ಟಿ (ಧಾತುವಿನಿಂದಾದ ಶಬ್ದಗಳು)',
      }))}</div>
      <div class="comp-mini-grid">${krdHtml}</div>
    </section>`;
  }

  let sandhiAutoRequestedCh = 0;
  function renderSandhiLabSection() {
    const ch = compState.sandhiCh || 1;
    const loaded = !(window.GITA_GRAMMAR_LOADED && typeof window.GITA_GRAMMAR_LOADED === 'object') || Boolean(window.GITA_GRAMMAR_LOADED[ch]);
    if (!loaded && !compState.sandhiLoading && sandhiAutoRequestedCh !== ch && typeof ensureGrammarChapter === 'function') {
      sandhiAutoRequestedCh = ch;
      compState.sandhiLoading = true;
      ensureGrammarChapter(ch).then(() => {
        compState.sandhiLoading = false;
        rerenderCompanion();
      }).catch(() => {
        compState.sandhiLoading = false;
        rerenderCompanion();
      });
    }
    const pool = loaded ? getChapterSandhiPool(ch) : [];
    const safeIdx = pool.length ? (compState.sandhiIdx % pool.length) : 0;
    const item = pool.length ? pool[safeIdx] : null;
    const isSplit = compState.sandhiMode === 'split';

    const chOpts = [];
    for (let c = 1; c <= 18; c++) {
      chOpts.push(`<option value="${c}"${c === ch ? ' selected' : ''}>${esc(Q({ en: `Chapter ${c}`, dev: `अध्यायः ${nNum(c)}`, hi: `अध्याय ${nNum(c)}`, kn: `ಅಧ್ಯಾಯ ${nNum(c)}` }))}</option>`);
    }

    let cardHtml = '';
    if (!loaded || compState.sandhiLoading) {
      cardHtml = `<div class="gr-sup-panel"><div class="gr-sup-note">${esc(Q({
        en: `Loading Chapter ${ch} sandhis…`,
        dev: `अध्याय ${nNum(ch)} सन्धयः अवतरन्ति…`,
        hi: `अध्याय ${nNum(ch)} की संधियाँ लोड हो रही हैं…`,
        kn: `ಅಧ್ಯಾಯ ${nNum(ch)} ರ ಸಂಧಿಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ…`,
      }))}</div></div>`;
    } else if (!item) {
      cardHtml = `<div class="gr-sup-panel"><div class="gr-sup-note">${esc(Q({
        en: 'No sandhis found for this chapter.',
        dev: 'अस्मिन् अध्याये सन्धयः न लब्धाः।',
        hi: 'इस अध्याय में संधि नहीं मिली।',
        kn: 'ಈ ಅಧ್ಯಾಯದಲ್ಲಿ ಸಂಧಿಗಳು ಸಿಗಲಿಲ್ಲ.',
      }))}</div></div>`;
    } else {
      const s = item.s;
      const promptSkt = isSplit ? s.joined_dev : s.split_dev;
      const answerSkt = isSplit ? s.split_dev : s.joined_dev;
      const sType = s.type ? Q(s.type) : '';
      const sGroup = s.group ? (getLang() === 'kn' && typeof grEnum === 'function' ? grEnum(s.group) : s.group) : '';
      const sSutra = s.sutra ? Q(s.sutra) : '';
      const sRule = s.rule ? Q(s.rule) : '';
      cardHtml = `<div class="comp-sandhi-card">
        <div class="gr-sup-hd">
          <span class="gr-sup-kicker">${esc(isSplit
            ? Q({ en: 'Split this sandhi into its original words', dev: 'सन्धिविच्छेदं कुरुत', hi: 'इस संधि को विच्छेद करें', kn: 'ಈ ಸಂಧಿಯನ್ನು ಬಿಡಿಸಿ' })
            : Q({ en: 'Join these words using sandhi', dev: 'सन्धियोगं कुरुत', hi: 'इन शब्दों की संधि करें', kn: 'ಈ ಪದಗಳನ್ನು ಸಂಧಿ ಮಾಡಿ ಸೇರಿಸಿ' }))}</span>
          <span class="gr-sup-meta">${esc(vRef(item.vk))} · ${esc(nNum(safeIdx + 1))} / ${esc(nNum(pool.length))}</span>
        </div>
        <div class="comp-sandhi-prompt">${esc(skt(promptSkt))}</div>
        ${compState.sandhiRevealed ? `
          <div class="comp-sandhi-ans">
            <div class="comp-sandhi-ans-txt">${esc(skt(answerSkt))}</div>
            ${sType ? `<div class="comp-sandhi-rule"><strong>${esc(sGroup ? (sGroup + ' · ') : '')}${esc(sType)}</strong></div>` : ''}
            ${sSutra ? `<div class="comp-sandhi-rule">${esc(Q({ en: 'Sūtra: ', dev: 'सूत्रम्: ', hi: 'सूत्र: ', kn: 'ಸೂತ್ರ: ' }))}${esc(sSutra)}</div>` : ''}
            ${sRule ? `<div class="comp-sandhi-rule">${esc(sRule)}</div>` : ''}
          </div>
          <div class="gr-sup-links" style="margin-top:10px">
            <button type="button" class="gr-sup-link primary" onclick="gradeCompSandhi(true)">${esc(Q({ en: 'Got it ✓', dev: 'साधु ✓', hi: 'सही रहा ✓', kn: 'ಸರಿಯಾಯಿತು ✓' }))}</button>
            <button type="button" class="gr-sup-link" onclick="gradeCompSandhi(false)">${esc(Q({ en: 'Need review ↻', dev: 'पुनरभ्यासः ↻', hi: 'फिर अभ्यास ↻', kn: 'ಮತ್ತೆ ಅಭ್ಯಾಸ ↻' }))}</button>
            <button type="button" class="lr-jump-btn" onclick="openLearnVerse('${esc(item.vk)}')">${esc(Q({ en: 'Open Verse →', dev: 'श्लोकः →', hi: 'श्लोक खोलें →', kn: 'ಶ್ಲೋಕ ತೆರೆಯಿರಿ →' }))}</button>
          </div>
        ` : `
          <div class="gr-sup-links" style="margin-top:10px">
            <button type="button" class="gr-sup-link primary" onclick="revealCompSandhi()">${esc(Q({ en: 'Reveal Answer ▾', dev: 'उत्तरं दर्शयतु ▾', hi: 'उत्तर देखें ▾', kn: 'ಉತ್ತರ ತೋರಿಸಿ ▾' }))}</button>
            <button type="button" class="lr-jump-btn" onclick="openLearnVerse('${esc(item.vk)}')">${esc(vRef(item.vk))} →</button>
          </div>
        `}
        <div class="comp-sandhi-nav">
          <button type="button" class="nk-chap-pill" onclick="stepCompSandhi(-1)">${esc(Q({ en: '← Prev', dev: '← पूर्वम्', hi: '← पिछला', kn: '← ಹಿಂದಿನದು' }))}</button>
          <button type="button" class="nk-chap-pill" onclick="stepCompSandhi('rand')">${esc(Q({ en: 'Random', dev: 'यादृच्छिकम्', hi: 'यादृच्छिक', kn: 'ಯಾದೃಚ್ಛಿಕ' }))}</button>
          <button type="button" class="nk-chap-pill" onclick="stepCompSandhi(1)">${esc(Q({ en: 'Next →', dev: 'अग्रिमम् →', hi: 'अगला →', kn: 'ಮುಂದಿನದು →' }))}</button>
        </div>
      </div>`;
    }

    return `<section class="ref-sec-box comp-sec-card" id="comp-sec-sandhi">
      <div class="ref-sec-title comp-sec-title">
        <span>${esc(Q({
          en: '3. Interactive Chapter Sandhi Practice Lab',
          dev: '३. सन्धिसमास-अभ्यासशाला (अध्यायक्रमः)',
          hi: '३. अध्यायवार संधि अभ्यास प्रयोगशाला',
          kn: '೩. ಅಧ್ಯಾಯವಾರು ಸಂಧಿ ಅಭ್ಯಾಸ ಪ್ರಯೋಗಶಾಲೆ',
        }))}</span>
        <span class="comp-src-pill">${esc(Q({ en: 'Vol. 2 Ex. 6 · 4,033 Sandhis', dev: 'भागः २ · अभ्यासः ६', hi: 'भाग २ · अभ्यास ६', kn: 'ಭಾಗ ೨ · ಅಭ್ಯಾಸ ೬' }))}</span>
      </div>
      <div class="comp-toolbar">
        <div class="comp-selects">
          <select class="comp-sel" onchange="setCompSandhiCh(this.value)">${chOpts.join('')}</select>
          <div class="gr-seg" role="group">
            <button type="button" class="${isSplit ? 'active' : ''}" onclick="setCompSandhiMode('split')">${esc(Q({ en: 'Split Sandhi', dev: 'विच्छेदः', hi: 'विच्छेद करें', kn: 'ಬಿಡಿಸಿ' }))}</button>
            <button type="button" class="${!isSplit ? 'active' : ''}" onclick="setCompSandhiMode('join')">${esc(Q({ en: 'Join Sandhi', dev: 'सन्धियोगः', hi: 'जोड़ें', kn: 'ಸೇರಿಸಿ' }))}</button>
          </div>
        </div>
        <span class="gr-sup-meta">${esc(Q({
          en: `Session: ${compState.sandhiRight}/${compState.sandhiDone}`,
          dev: `अभ्यासः — ${nNum(compState.sandhiRight)}/${nNum(compState.sandhiDone)}`,
          hi: `सत्र स्कोर: ${nNum(compState.sandhiRight)}/${nNum(compState.sandhiDone)}`,
          kn: `ಅಭ್ಯಾಸ ಅಂಕ: ${nNum(compState.sandhiRight)}/${nNum(compState.sandhiDone)}`,
        }))}</span>
      </div>
      ${cardHtml}
    </section>`;
  }

  function renderCorrelativesSection() {
    const corrRows = CORRELATIVE_ROWS.map(r => `<tr>
      <th class="gr-row-hd">${esc(skt(r.pair))}<br><small style="color:var(--ink-fade);font-weight:500">${esc(Q(r.caseTag))}</small></th>
      <td>${esc(skt(r.skt))}</td>
      <td>${esc(Q(r.gloss))}</td>
      <td><button type="button" class="lr-jump-btn" onclick="openLearnVerse('${r.vk}')">${esc(vRef(r.vk))}</button></td>
    </tr>`).join('');

    const agKey = compState.agreePair || 'tad_kala';
    const ag = AGREE_TABLES[agKey] || AGREE_TABLES.tad_kala;
    const agBtns = Object.keys(AGREE_TABLES).map(k =>
      `<button type="button" class="nk-chap-pill${agKey === k ? ' active' : ''}" onclick="setCompAgreePair('${k}')">${esc(Q(AGREE_TABLES[k].label))}</button>`
    ).join('');

    return `<section class="ref-sec-box comp-sec-card" id="comp-sec-correlatives">
      <div class="ref-sec-title comp-sec-title">
        <span>${esc(Q({
          en: '4. Correlatives (यद्…तद्) & Pronoun–Noun Agreement',
          dev: '४. यद्-तद् नित्यसम्बन्धः सर्वनाम-विशेष्य-योजना च',
          hi: '४. यद्–तद् सहसंबंध और सर्वनाम-संज्ञा मेल',
          kn: '೪. ಯದ್–ತದ್ ಸಹಸಂಬಂಧ ಮತ್ತು ಸರ್ವನಾಮ–ನಾಮಪದ ಹೊಂದಾಣಿಕೆ',
        }))}</span>
        <span class="comp-src-pill">${esc(Q({ en: 'Vol. 1 Ch. 9 · Vol. 2 Ex. 11', dev: 'भागः १ · अ. ९, भागः २ · ११', hi: 'भाग १ · अ. ९, भाग २ · ११', kn: 'ಭಾಗ ೧ · ಅ. ೯, ಭಾಗ ೨ · ೧೧' }))}</span>
      </div>
      <p class="ref-note">${esc(Q({
        en: 'Over 179 Bhagavad Gītā verses pair a relative pronoun (यद्) with a demonstrative (तद्) — doubling यद् creates a distributive meaning (“whoever / whatever”).',
        dev: 'गीतायां १७९ अधिकेषु श्लोकेषु यद्-तद् नित्यसम्बन्धः दृश्यते; द्वित्वेन («यद्यत्…तत्तत्») वीप्सार्थः सिध्यति।',
        hi: 'गीता के १७९ से अधिक श्लोकों में यद्–तद् की जोड़ी आती है — दोहराने («यद्यत्…तत्तत्») पर «जो-जो / जो कोई» अर्थ बनता है।',
        kn: 'ಗೀತೆಯ ೧೭೯ಕ್ಕೂ ಹೆಚ್ಚು ಶ್ಲೋಕಗಳಲ್ಲಿ ಯದ್–ತದ್ ಜೋಡಿ ಕಂಡುಬರುತ್ತದೆ — ದ್ವಿರುಕ್ತಿಯಿಂದ («ಯದ್ಯತ್…ತತ್ತತ್») «ಯಾವ ಯಾವ / ಏನೇನು» ಎಂಬ ಅರ್ಥ ಬರುತ್ತದೆ.',
      }))}</p>
      <div class="gr-chart-scroll"><table class="gr-chart-tbl">
        <thead><tr>
          <th>${esc(Q({ en: 'Pattern', dev: 'रूपम्', hi: 'युग्म', kn: 'ಜೋಡಿ' }))}</th>
          <th>${esc(Q({ en: 'Gītā Phrase', dev: 'गीतावाक्यम्', hi: 'गीता वाक्य', kn: 'ಗೀತಾ ವಾಕ್ಯ' }))}</th>
          <th>${esc(Q({ en: 'Meaning', dev: 'अर्थः', hi: 'अर्थ', kn: 'ಅರ್ಥ' }))}</th>
          <th>${esc(Q({ en: 'Verse', dev: 'श्लोकः', hi: 'श्लोक', kn: 'ಶ್ಲೋಕ' }))}</th>
        </tr></thead>
        <tbody>${corrRows}</tbody>
      </table></div>

      <div class="gr-info-label" style="margin:14px 0 6px">${esc(Q({
        en: 'Simultaneous Pronoun + Noun Declension (7 Cases)',
        dev: 'सर्वनाम-नामपद-समविभक्ति-रूपाणि',
        hi: 'सर्वनाम व संज्ञा की एक साथ ७-विभक्ति तालिका',
        kn: 'ಸರ್ವನಾಮ ಮತ್ತು ನಾಮಪದಗಳ ಏಕಕಾಲ ೭-ವಿಭಕ್ತಿ ಪಟ್ಟಿ',
      }))}</div>
      <div class="nk-chap-pills" style="margin-bottom:8px">${agBtns}</div>
      <div class="gr-chart-scroll"><table class="gr-chart-tbl">
        <thead><tr>
          <th>${esc(Q({ en: 'Case', dev: 'विभक्तिः', hi: 'विभक्ति', kn: 'ವಿಭಕ್ತಿ' }))}</th>
          <th>${esc(Q({ en: 'Singular', dev: 'एकवचनम्', hi: 'एकवचन', kn: 'ಏಕವಚನ' }))}</th>
          <th>${esc(Q({ en: 'Dual', dev: 'द्विवचनम्', hi: 'द्विवचन', kn: 'ದ್ವಿವಚನ' }))}</th>
          <th>${esc(Q({ en: 'Plural', dev: 'बहुवचनम्', hi: 'बहुवचन', kn: 'ಬಹುವಚನ' }))}</th>
        </tr></thead>
        <tbody>
          ${ag.rows.map(r => `<tr>
            <th class="gr-row-hd">${esc(skt(r[0]))}</th>
            <td>${esc(skt(r[1]))}</td>
            <td>${esc(skt(r[2]))}</td>
            <td>${esc(skt(r[3]))}</td>
          </tr>`).join('')}
        </tbody>
      </table></div>
    </section>`;
  }

  function renderPronunciationSection() {
    const numRows = NUMBER_ROWS.map(r => `<tr>
      <th class="gr-row-hd">${esc(nNum(r.n))}</th>
      <td>${esc(skt(r.card))}</td>
      <td>${esc(skt(r.ord))}</td>
      <td>${r.ex
        ? `<button type="button" class="ak-vpill" onclick="openLearnVerse('${r.ex[1]}', ${r.ex[2]})"><strong>${esc(skt(r.ex[0]))}</strong><span>${esc(vRef(r.ex[1]))}</span></button>`
        : '—'}</td>
    </tr>`).join('');

    const cmpChips = NUMBER_COMPOUNDS.map(x =>
      `<button type="button" class="ak-vpill" onclick="openLearnVerse('${x[1]}', ${x[2]})"><strong>${esc(skt(x[0]))}</strong><span>${esc(vRef(x[1]))}</span></button>`
    ).join('');

    return `<section class="ref-sec-box comp-sec-card" id="comp-sec-pronunciation">
      <div class="ref-sec-title comp-sec-title">
        <span>${esc(Q({
          en: '5. Pronunciation (Uccāraṇa-Sthāna) & Sanskrit Numbers (Saṅkhyā)',
          dev: '५. उच्चारणस्थानानि सङ्ख्यावाचकाश्च',
          hi: '५. उच्चारण स्थान और संस्कृत संख्याएँ',
          kn: '೫. ಉಚ್ಚಾರಣ ಸ್ಥಾನಗಳು ಮತ್ತು ಸಂಸ್ಕೃತ ಸಂಖ್ಯೆಗಳು',
        }))}</span>
        <span class="comp-src-pill">${esc(Q({ en: 'Vol. 1 Ch. 1 & 11', dev: 'भागः १ · अ. १, ११', hi: 'भाग १ · अ. १, ११', kn: 'ಭಾಗ ೧ · ಅ. ೧, ೧೧' }))}</span>
      </div>
      ${buildArticulationTableHtml()}
      <div class="gr-info-label" style="margin:14px 0 6px">${esc(Q({
        en: 'Sanskrit Numbers & Ordinals (1–4 decline in 3 genders; 5+ share one form across genders)',
        dev: 'सङ्ख्याः क्रमवाचकाश्च (१–४ त्रिषु लिङ्गेषु भिन्नाः; ५+ समानाः)',
        hi: 'संख्याएँ व क्रमवाचक (१–४ तीनों लिंगों में अलग; ५+ समान)',
        kn: 'ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಕ್ರಮವಾಚಕಗಳು (೧–೪ ಮೂರು ಲಿಂಗಗಳಲ್ಲಿ ಬೇರೆ; ೫+ ಒಂದೇ ರೂಪ)',
      }))}</div>
      <div class="gr-chart-scroll"><table class="gr-chart-tbl">
        <thead><tr>
          <th>#</th>
          <th>${esc(Q({ en: 'Cardinal (M / F / N)', dev: 'सङ्ख्या (पुं. / स्त्री. / नपुं.)', hi: 'गणनावाचक', kn: 'ಸಂಖ್ಯಾವಾಚಕ' }))}</th>
          <th>${esc(Q({ en: 'Ordinal', dev: 'क्रमवाचकः', hi: 'क्रमवाचक', kn: 'ಕ್ರಮವಾಚಕ' }))}</th>
          <th>${esc(Q({ en: 'In the Gītā', dev: 'गीताप्रयोगः', hi: 'गीता में', kn: 'ಗೀತೆಯಲ್ಲಿ' }))}</th>
        </tr></thead>
        <tbody>${numRows}</tbody>
      </table></div>
      <div class="gr-info-label" style="margin:12px 0 6px">${esc(Q({ en: 'Notable Gītā Number Compounds', dev: 'प्रमुख-सङ्ख्यासमासाः', hi: 'प्रमुख संख्या-समास', kn: 'ಪ್ರಮುಖ ಸಂಖ್ಯಾ ಸಮಾಸಗಳು' }))}</div>
      <div class="ak-verse-pills">${cmpChips}</div>
    </section>`;
  }

  function renderLineageSection() {
    const nyasaOpen = Boolean(compState.showNyasa);
    const node = txt => `<div class="comp-tree-node">${esc(skt(txt))}</div>`;
    const arrow = '<div class="comp-tree-arr">↓</div>';

    return `<section class="ref-sec-box comp-sec-card" id="comp-sec-lineage">
      <div class="ref-sec-title comp-sec-title">
        <span>${esc(Q({
          en: '6. Kuru–Yadu–Ikṣvāku Lineage & Traditional Recitation Prelude',
          dev: '६. कुरु-यदु-इक्ष्वाकु-वंशवृक्षः गीतामाहात्म्यं च',
          hi: '६. कुरु–यदु–इक्ष्वाकु वंशवृक्ष और गीता-माहात्म्य',
          kn: '೬. ಕುರು–ಯದು–ಇಕ್ಷ್ವಾಕು ವಂಶವೃಕ್ಷ ಮತ್ತು ಗೀತಾ ಮಾಹಾತ್ಮ್ಯ',
        }))}</span>
        <span class="comp-src-pill">${esc(Q({ en: 'Vol. 3 Front & Back Matter', dev: 'भागः ३ · परिशिष्टम्', hi: 'भाग ३ · प्रारंभ व परिशिष्ट', kn: 'ಭಾಗ ೩ · ಆರಂಭ ಮತ್ತು ಅನುಬಂಧ' }))}</span>
      </div>
      <div class="comp-lineage-root">${esc(skt('ब्रह्मा'))}</div>
      <div class="comp-lineage-grid">
        <div class="comp-lineage-branch">
          <div class="comp-branch-hd">${esc(Q({ en: 'Yadu Dynasty (Śrī Kṛṣṇa)', dev: 'यदुवंशः (श्रीकृष्णः)', hi: 'यदु वंश (श्रीकृष्ण)', kn: 'ಯದು ವಂಶ (ಶ್ರೀಕೃಷ್ಣ)' }))}</div>
          ${node('अत्रिः')} ${arrow} ${node('सोमः → पुरूरवा → आयुः → ययातिः')} ${arrow} ${node('यदुः → सात्वतः → वृष्णिः')} ${arrow} ${node('शूरसेनः → वसुदेवः')} ${arrow} <div class="comp-tree-node hi">${esc(skt('श्रीकृष्णः'))}</div>
          <div class="gr-sup-links" style="justify-content:center;margin-top:8px"><button type="button" class="lr-jump-btn" onclick="openLearnVerse('10.37')">${esc(vRef('10.37'))} →</button></div>
        </div>
        <div class="comp-lineage-branch">
          <div class="comp-branch-hd">${esc(Q({ en: 'Kuru Dynasty (BG 1.1)', dev: 'कुरुवंशः (१.१)', hi: 'कुरु वंश (१.१)', kn: 'ಕುರು ವಂಶ (೧.೧)' }))}</div>
          ${node('ययातिः → पूरुः → दुष्यन्तः → भरतः')} ${arrow} ${node('कुरुः')} ${arrow} ${node('शान्तनुः (+ सत्यवती)')} ${arrow} ${node('भीष्मः · व्यासः')} ${arrow} <div class="comp-tree-node hi">${esc(skt('धृतराष्ट्रः (दुर्योधनः) · पाण्डुः (पाण्डवाः)'))}</div>
          <div class="gr-sup-links" style="justify-content:center;margin-top:8px"><button type="button" class="lr-jump-btn" onclick="openLearnVerse('1.1')">${esc(vRef('1.1'))} →</button></div>
        </div>
        <div class="comp-lineage-branch">
          <div class="comp-branch-hd">${esc(Q({ en: 'Solar / Ikṣvāku Line (BG 4.1)', dev: 'सूर्यवंशः / इक्ष्वाकुः (४.१)', hi: 'सूर्यवंश / इक्ष्वाकु (४.१)', kn: 'ಸೂರ್ಯವಂಶ / ಇಕ್ಷ್ವಾಕು (೪.೧)' }))}</div>
          ${node('मरीचिः → कश्यपः (+ अदितिः)')} ${arrow} ${node('विवस्वान्')} ${arrow} ${node('वैवस्वतमनुः')} ${arrow} ${node('इक्ष्वाकुः → रघुः → दशरथः')} ${arrow} <div class="comp-tree-node hi">${esc(skt('श्रीरामः'))}</div>
          <div class="gr-sup-links" style="justify-content:center;margin-top:8px"><button type="button" class="lr-jump-btn" onclick="openLearnVerse('4.1')">${esc(vRef('4.1'))} →</button></div>
        </div>
      </div>

      <div class="comp-inline-card" style="margin-top:12px">
        <button type="button" class="comp-collapse-btn${nyasaOpen ? ' open' : ''}" onclick="toggleCompNyasa()">
          <span>
            <span class="comp-src-pill">${esc(Q({ en: 'Optional Recitation Prelude', dev: 'ऐच्छिक-पारायण-पीठिका', hi: 'ऐच्छिक पाठ भूमिका', kn: 'ಐಚ್ಛಿಕ ಪಾರಾಯಣ ಪೀಠಿಕೆ' }))}</span>
            <strong>${esc(Q({
              en: 'Gītā-Māhātmyam (7 Classic Verses) & Karādi-Nyāsa Summary',
              dev: 'गीतामाहात्म्यम् (७ श्लोकाः) तथा करादिन्यासः',
              hi: 'गीता-माहात्म्य (७ श्लोक) व करादिन्यास संक्षेप',
              kn: 'ಗೀತಾ ಮಾಹಾತ್ಮ್ಯ (೭ ಶ್ಲೋಕಗಳು) ಮತ್ತು ಕರಾದಿನ್ಯಾಸ ಸಂಕ್ಷೇಪ',
            }))}</strong>
          </span>
          <span class="qa-chev">${nyasaOpen ? '▴' : '▾'}</span>
        </button>
        ${nyasaOpen ? `<div class="comp-collapse-body">
          <div class="comp-mahatmyam-grid">
            ${MAHATMYAM_VERSES.map(v => `<div class="comp-mah-card">
              <div class="gr-sup-kicker">${esc(Q({ en: `Gītā-Māhātmyam ${v.num}`, dev: `गीतामाहात्म्यम् ${nNum(v.num)}`, hi: `गीता-माहात्म्य ${nNum(v.num)}`, kn: `ಗೀತಾ ಮಾಹಾತ್ಮ್ಯ ${nNum(v.num)}` }))}</div>
              <div class="comp-mah-skt">${esc(skt(v.skt)).replace(/\n/g, '<br>')}</div>
            </div>`).join('')}
          </div>
          <div class="gr-sup-panel" style="margin-top:10px">
            <div class="gr-sup-kicker">${esc(Q({ en: 'Karādi-Nyāsa (Recitation Sankalpa)', dev: 'करादिन्यास-सङ्कल्पः', hi: 'करादिन्यास संकल्प', kn: 'ಕರಾದಿನ್ಯಾಸ ಸಂಕಲ್ಪ' }))}</div>
            <div class="gr-sup-note">${esc(Q({
              en: 'Seer (Ṛṣi): Bhagavān Vedavyāsa · Meter (Chandas): Anuṣṭup · Presiding Deity: Śrī Kṛṣṇa Paramātmā · Seed (Bīja): BG 2.11 · Power (Śakti): BG 18.66a · Pivot (Kīlaka): BG 18.66b.',
              dev: 'ऋषिः — भगवान् वेदव्यासः · छन्दः — अनुष्टुप् · देवता — श्रीकृष्णः परमात्मा · बीजम् — २.११ · शक्तिः — १८.६६ (पूर्वार्धम्) · कीलकम् — १८.६६ (उत्तरार्धम्)।',
              hi: 'ऋषि: भगवान वेदव्यास · छंद: अनुष्टुप् · देवता: श्रीकृष्ण परमात्मा · बीज: २.११ · शक्ति: १८.६६ (पूर्वार्ध) · कीलक: १८.६६ (उत्तरार्ध)।',
              kn: 'ಋಷಿ: ಭಗವಾನ್ ವೇದವ್ಯಾಸರು · ಛಂದಸ್ಸು: ಅನುಷ್ಟುಪ್ · ದೇವತೆ: ಶ್ರೀಕೃಷ್ಣ ಪರಮಾತ್ಮ · ಬೀಜ: ೨.೧೧ · ಶಕ್ತಿ: ೧೮.೬೬ (ಪೂರ್ವಾರ್ಧ) · ಕೀಲಕ: ೧೮.೬೬ (ಉತ್ತರಾರ್ಧ).',
            }))}</div>
          </div>
        </div>` : ''}
      </div>
    </section>`;
  }

  window.renderGrammarCompanionTab = function () {
    const sec = compState.section || 'all';
    const rootCnt = Object.keys(window.GITA_ROOT_FAMILIES || {}).length;
    const pills = [
      { id: 'all',           lbl: { en: 'All (6 Modules)', dev: 'सर्वे (६)', hi: 'सभी (६)', kn: 'ಎಲ್ಲಾ (೬)' } },
      { id: 'chandas',       lbl: { en: 'Chandas Scansion', dev: 'छन्दः-गणना', hi: 'छंद गणन', kn: 'ಛಂದೋ ಗಣನೆ' } },
      { id: 'suffixes',      lbl: { en: 'Taddhita & Kṛdanta', dev: 'तद्धित-कृदन्तम्', hi: 'तद्धित-कृदंत', kn: 'ತದ್ಧಿತ-ಕೃದಂತ' } },
      { id: 'sandhi',        lbl: { en: 'Sandhi Lab', dev: 'सन्धि-अभ्यासः', hi: 'संधि अभ्यास', kn: 'ಸಂಧಿ ಪ್ರಯೋಗಶಾಲೆ' } },
      { id: 'correlatives',  lbl: { en: 'Correlatives', dev: 'यद्…तद्', hi: 'यद्…तद्', kn: 'ಯದ್…ತದ್' } },
      { id: 'pronunciation', lbl: { en: 'Pronunciation & Numbers', dev: 'उच्चारण-सङ्ख्याः', hi: 'उच्चारण व संख्या', kn: 'ಉಚ್ಚಾರಣೆ ಮತ್ತು ಸಂಖ್ಯೆ' } },
      { id: 'lineage',       lbl: { en: 'Lineage & Māhātmyam', dev: 'वंशवृक्षः माहात्म्यम्', hi: 'वंशवृक्ष व माहात्म्य', kn: 'ವಂಶವೃಕ್ಷ ಮತ್ತು ಮಾಹಾತ್ಮ್ಯ' } },
    ];

    const bodyHtml = [
      (sec === 'all' || sec === 'chandas') ? renderChandasSection() : '',
      (sec === 'all' || sec === 'suffixes') ? renderSuffixesSection() : '',
      (sec === 'all' || sec === 'sandhi') ? renderSandhiLabSection() : '',
      (sec === 'all' || sec === 'correlatives') ? renderCorrelativesSection() : '',
      (sec === 'all' || sec === 'pronunciation') ? renderPronunciationSection() : '',
      (sec === 'all' || sec === 'lineage') ? renderLineageSection() : '',
    ].join('');

    return `
      <div class="lr-hero comp-hero" style="margin-bottom:12px">
        <div>
          <div class="comp-src-pill" style="margin-bottom:6px">${esc(srcBadgeText())}</div>
          <div class="lr-hero-title">${esc(Q({
            en: 'Supplementary Study Companion — Sanskrit Bhagavad-gītā Grammar',
            dev: 'पूरक-अभ्यासकोशः — संस्कृत-भगवद्गीता-व्याकरणम्',
            hi: 'पूरक अभ्यास कोश — संस्कृत भगवद्गीता व्याकरण',
            kn: 'ಪೂರಕ ಅಭ್ಯಾಸ ಕೋಶ — ಸಂಸ್ಕೃತ ಭಗವದ್ಗೀತಾ ವ್ಯಾಕರಣ',
          }))}</div>
          <div class="lr-hero-sub">${esc(Q({
            en: 'Dedicated reference & drill page adapting the practical study tools from Volumes 1–3 of Sanskrit — Bhagavad-gītā Grammar (Bhaktivedānta Svāmī Language School, 2005). Uses standard Pāṇinian terminology and stays strictly separate from Bannanje Govindacharya’s core Madhva commentary.',
            dev: 'संस्कृत-भगवद्गीता-व्याकरणस्य (१–३ भागाः, २००५) अभ्याससाधनानि अत्र पृथक् सङ्कलितानि — मानकपाणिनीयपरिभाषाभिः युक्तानि, मूल-बन्नंजे-माध्वव्याख्यातः पूर्णतया पृथक्कृतानि।',
            hi: 'यह समर्पित पृष्ठ संस्कृत-भगवद्गीता-व्याकरण (भाग १–३, २००५) की व्यावहारिक अध्ययन सामग्री को एक स्थान पर लाता है — मानक पाणिनीय शब्दों के साथ और मूल बन्नंजे माध्व व्याख्या से पूरी तरह अलग।',
            kn: 'ಸಂಸ್ಕೃತ ಭಗವದ್ಗೀತಾ ವ್ಯಾಕರಣ (ಭಾಗ ೧–೩, ೨೦೦೫) ಗ್ರಂಥದ ಉಪಯುಕ್ತ ಅಭ್ಯಾಸ ಪರಿಕರಗಳನ್ನು ಇಲ್ಲಿ ಪ್ರತ್ಯೇಕ ಪುಟದಲ್ಲಿ ಜೋಡಿಸಲಾಗಿದೆ — ಪ್ರಮಾಣಿತ ಪಾಣಿನೀಯ ಪರಿಭಾಷೆಯಲ್ಲಿ, ಮೂಲ ಬನ್ನಂಜೆ ಮಾಧ್ವ ವ್ಯಾಖ್ಯಾನದಿಂದ ಸ್ಪಷ್ಟವಾಗಿ ಬೇರ್ಪಡಿಸಿ ಇರಿಸಲಾಗಿದೆ.',
          }))}</div>
        </div>
        <div class="lr-hero-acts">
          <button type="button" class="lr-pill-btn" onclick="setView('learn')">${esc(Q({ en: '← Back to Visual Guide', dev: '← शिक्षणमार्गदर्शिका', hi: '← दृश्य मार्गदर्शिका', kn: '← ದೃಶ್ಯ ಮಾರ್ಗದರ್ಶಿ' }))}</button>
        </div>
      </div>

      <div class="ak-stats-bar">
        <div class="ak-stat-pill"><strong>${esc(nNum(6))}</strong><span>${esc(Q({ en: 'Study Modules', dev: 'अभ्यासवर्गाः', hi: 'अभ्यास खंड', kn: 'ಅಭ್ಯಾಸ ವಿಭಾಗಗಳು' }))}</span></div>
        <div class="ak-stat-pill"><strong>${esc(nNum(702))}</strong><span>${esc(Q({ en: 'Scannable Verses', dev: 'छन्दः-श्लोकाः', hi: 'छंद गणन श्लोक', kn: 'ಛಂದೋ ಗಣನೆ ಶ್ಲೋಕಗಳು' }))}</span></div>
        <div class="ak-stat-pill"><strong>${esc(nNum(4033))}</strong><span>${esc(Q({ en: 'Sandhi Drill Cards', dev: 'सन्धि-अभ्यासाः', hi: 'संधि अभ्यास कार्ड', kn: 'ಸಂಧಿ ಅಭ್ಯಾಸ ಪತ್ರಗಳು' }))}</span></div>
        <div class="ak-stat-pill"><strong>${esc(nNum(rootCnt))}</strong><span>${esc(Q({ en: 'Dhātu Word Families', dev: 'धातुपरिवाराः', hi: 'धातु परिवार', kn: 'ಧಾತು ಪರಿವಾರಗಳು' }))}</span></div>
      </div>

      <div class="ak-controls" style="margin-bottom:12px">
        <div class="ak-cat-bar">
          ${pills.map(p => `<button type="button" class="lr-step-pill${sec === p.id ? ' active' : ''}" onclick="setCompanionSection('${p.id}')">${esc(Q(p.lbl))}</button>`).join('')}
        </div>
      </div>

      ${bodyHtml}
    `;
  };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {};
}
