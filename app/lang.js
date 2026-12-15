// The language this app teaches. Everything the engine (app.js) needs to know about Japanese is here.
(function () {
  // Romaji, kana readings and pitch for every text the app speaks, made by tools/make_romaji.py
  // (app/romaji.js) with the analyser in tools/ja.py.
  const TABLES = () => {
    if (typeof window !== 'undefined' && window.ROMAJI) return window;
    try { return require('./romaji.js'); } catch (e) { return { ROMAJI: {}, KANA: {}, PITCH: {} }; }
  };
  const JP = /[々぀-ヿ㐀-鿿]/;
  const hira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
  const api = {
    code: 'ja',
    // Standard Japanese (the Tokyo speech heard on the news): the browser voice (only if a recording is
    // missing) and speech recognition for "check my speaking".
    bcp47: 'ja-JP',
    name: 'Japanese',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Keita and Nanami, until native
    // recordings replace them).
    speakers: { male: 'Kenji', female: 'Yuki' },
    testPhrase: 'こんにちは！',
    // Anything that is not part of a word: kana (with ー), kanji and 々 are.
    notLetters: /[^々぀-ヿ㐀-鿿]/g,
    wordRe: JP,
    // Romaji has one unit per word, with spaces between words (tools/ja.py: groups).
    romUnit: /[^\s]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Speech recognition: compare without punctuation, and with katakana as hiragana (the recogniser
    // writes some words either way).
    speechNorm: s => hira(s).replace(/[\s.,!?…'"、。！？：；「」『』（）・〜ー-]/g, ''),
    syncUrl: 'https://learn-japanese-sync.businessempire767.workers.dev',

    // The reading of a word in hiragana (for kanji), or '' if it is written in kana anyway.
    kana: text => TABLES().KANA?.[text] || '',
    // A word's pitch: { morae: ['は','し'], rom: ['ha','shi'], drop: 1 } or null.
    pitch(text) {
      const p = TABLES().PITCH?.[text];
      return p ? { morae: p[0], rom: p[1], drop: p[2] } : null;
    },

    // Letters › Sounds: which characters of `text` are the kana of the card `it` (one true / false per
    // character). Hiragana and katakana count as the same kana; a card of two (きゃ) lights both.
    part(it, text) {
      const chars = [...text], on = chars.map(() => false);
      const want = hira(it.th);
      const flat = hira(text);
      for (let i = 0; i + want.length <= chars.length; i++) {
        if (flat.slice(i, i + want.length) !== want) continue;
        // a one-kana card does not light the first half of きゃ (き + small ゃ)
        if (want.length === 1 && /[ゃゅょぁぃぅぇぉ]/.test(flat[i + 1] || '') && !/[ゃゅょぁぃぅぇぉ]/.test(want)) continue;
        for (let k = 0; k < want.length; k++) on[i + k] = true;
      }
      return on;
    },

    // The Letters tab: hiragana and katakana.
    letters: {
      tab: 'Kana',
      kinds: { vowel: 'kana', kana: 'kana', voiced: 'kana', combo: 'kana pair', special: 'sign', katakana: 'katakana' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which ${k} makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} cards: hiragana first, then katakana, a few new ones each round`,
      spoken: false,            // a card's name is said by the voice: "same as" shows the kana
      today: 'Five minutes on hiragana and katakana.',
    },

    // The pronunciation guide: romaji, one unit per word, from app/romaji.js. A text that is not there
    // (a typo, or the course changed without running the tool) gets none.
    romanize(text) {
      // A text with a gender mark ({ケン|アン}): the romaji of both forms, with the mark where they differ.
      if (/\{/.test(text)) {
        const a = api.romanize(api.fillForms(text, false, false)).split(' '), b = api.romanize(api.fillForms(text, true, true)).split(' ');
        let p = 0, q = 0;
        while (p < a.length && p < b.length && a[p] === b[p]) p++;
        while (q < a.length - p && q < b.length - p && a[a.length - 1 - q] === b[b.length - 1 - q]) q++;
        const mid = `{${/\{>/.test(text) ? '>' : ''}${a.slice(p, a.length - q).join(' ')}|${b.slice(p, b.length - q).join(' ')}}`;
        return [...a.slice(0, p), mid, ...a.slice(a.length - q)].join(' ');
      }
      const r = TABLES().ROMAJI?.[text];
      if (r != null) return r;
      if (typeof console !== 'undefined' && JP.test(text) && typeof window !== 'undefined' && window.document && window.ROMAJI) console.warn('no romaji for', text);
      return '';
    },

    // Japanese verbs and adjectives do not change with who speaks or who listens. Men and women talk
    // a little differently in casual speech, but this course teaches the polite speech everyone uses
    // (私, です, ます), so the marks are only needed for names:
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
