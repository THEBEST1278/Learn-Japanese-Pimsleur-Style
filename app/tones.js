// Pitch accent and tricky sounds of Japanese, for the Pitch page (Kana › Pitch), Listen › Hear the
// pitch and Listen › Tricky sounds.
//
// Japanese words are said in beats of equal length, called morae: に・ほ・ん is three, と・う・きょ・う
// (Tōkyō) is four, and a long vowel, a small っ and ん are a beat each. Every beat is said high or
// low, and the pattern is part of the word: あめ high-low is rain (雨), low-high is candy (飴). There
// are only four patterns, named after where the voice falls:
//   head  頭高 atamadaka: the first beat is high, then down:          あ̄め  rain
//   mid   中高 nakadaka:  up after the first beat, down inside the word: こ・こ̄・ろ  heart
//   tail  尾高 odaka:     up after the first beat, down after the word:  は・な̄ (が)  flower
//   flat  平板 heiban:    up after the first beat, and it stays up:     は・な̄ (が)  nose
// Tail and flat sound the same on their own; a particle after the word tells them apart (はなが).
//
//   check(word)        the pitch of a word: its beats, each high or low, and its pattern
//   CHART              words of two, three and four beats in each pattern
//   CONTRASTS          words that differ only in pitch, for the Pitch page and the ear drill
//   CHANGES            sounds that are not said the way they are spelled, with examples
//   SOUNDS, KINDS      pairs of words one beat apart, for Listen › Tricky sounds
//
// The pitch comes from the UniDic dictionary (tools/make_romaji.py → app/romaji.js) and is the
// Tokyo pitch heard on the news. Have a native speaker check every word here (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  // The four patterns as the drills ask them. On its own, a tail word sounds flat, so the ear drill
  // only asks head, mid or up (flat, or tail with nothing after it).
  const LIST = ['head', 'mid', 'up'];
  const TONE_NAMES = { head: 'high-start', mid: 'mid-drop', tail: 'end-drop', flat: 'flat', up: 'rising' };
  const LABEL = { head: 'High, then down', mid: 'Up, then down', up: 'Up, and stays up', tail: 'Up, down after it', flat: 'Up, and stays up' };
  const SHORT = { head: 'high-low', mid: 'low-high-low', up: 'low-high', tail: 'low-high (-low)', flat: 'low-high' };
  const TONE_HOW = {
    head: 'the first beat is high and the rest are low. Like rain, あめ: Á-me',
    mid: 'the first beat is low, the voice goes up, then falls before the word ends. Like heart, こころ: ko-KÓ-ro',
    tail: 'low first, then high to the end of the word, and a particle after it falls. Flower, はなが: ha-NÁ-ga',
    flat: 'low first, then high, and it stays high, even on a particle after it. Nose, はなが: ha-NA-GA',
    up: 'the first beat is low, then high to the end: no fall inside the word',
  };
  // A little drawing of each pattern (a line from beat to beat), for the chart and the tags.
  const CONTOUR = { head: 'M2 3 L8 3 L13 13 L22 13', mid: 'M2 13 L7 3 L13 3 L17 13 L22 13', tail: 'M2 13 L7 3 L16 3 L22 13', flat: 'M2 13 L7 3 L22 3', up: 'M2 13 L7 3 L22 3' };

  // The pitch of a word: one entry per beat, high or low, and its pattern. With `alone`, a tail word
  // counts as 'up' (that is how it sounds with nothing after it). Null if the word's pitch is unknown.
  function check(word, rom, alone = true) {
    const p = LANG.pitch(String(word || '').replace(LANG.notLetters, ''));
    if (!p || p.drop == null || !p.morae.length) return null;
    const n = p.morae.length, d = p.drop;
    const tones = p.morae.map((m, k) => {
      if (d === 1) return k === 0 ? 'hi' : 'lo';
      if (k === 0) return n === 1 ? (d ? 'hi' : 'lo') : 'lo';
      return d === 0 || k < d ? 'hi' : 'lo';
    });
    const syls = p.morae.map((ch, k) => ({ ch, text: p.rom[k], tone: tones[k], drop: d > 0 && k === d - 1 }));
    // The word without particles after it, to name the pattern.
    const core = coreLength(word, n);
    // The pattern of the word; `tone` is what the ear hears in this recording: a tail word falls on
    // the particle after it (花が sounds up-then-down), alone it sounds like a flat one.
    const pattern = d === 0 ? 'flat' : d === 1 ? 'head' : d < core ? 'mid' : 'tail';
    const tone = pattern === 'head' || pattern === 'mid' ? pattern : pattern === 'tail' && core < n ? 'mid' : 'up';
    const a = { syls, tones, tone, pattern, drop: d, said: tones, morae: n };
    a.why = why(a);
    return a;
  }
  // How many beats the word has before its particles (が, は, を …).
  function coreLength(word, n) {
    const w = String(word || '');
    const m = w.match(/^(.*?)([がはをにもとで]|から|まで)$/);
    if (!m || !m[1] || !LANG.pitch(m[1])) return n;
    return LANG.pitch(m[1]).morae.length;
  }
  function why(a) {
    const beats = a.syls.map(s => s.text).join('・');
    const where = a.drop ? `the voice falls after ${a.syls[a.drop - 1].text}` : 'the voice never falls';
    return `${a.morae} beat${a.morae > 1 ? 's' : ''} (${beats}): ${where}. ${LABEL[a.pattern]}: ${TONE_HOW[a.pattern]}.`;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  // The chart: across, words of 2, 3 and 4 beats; down, the four patterns. Each word with が after it,
  // so you hear where the voice falls even at the end of the word.
  const CHART = {
    heads: ['2 beats', '3 beats', '4 beats'],
    cols: [
      { key: 'head', label: '頭高', sub: 'high, then down' },
      { key: 'mid', label: '中高', sub: 'down inside' },
      { key: 'tail', label: '尾高', sub: 'down after' },
      { key: 'flat', label: '平板', sub: 'stays up' },
    ],
    rows: {
      '2 beats': { head: [W('雨が', null, 'rain')], mid: [], tail: [W('花が', null, 'a flower')], flat: [W('鼻が', null, 'a nose')] },
      '3 beats': { head: [W('緑が', null, 'green')], mid: [W('心が', null, 'the heart')], tail: [W('男が', null, 'a man')], flat: [W('桜が', null, 'cherry blossom')] },
      '4 beats': { head: [W('ラーメンが', null, 'ramen')], mid: [W('先生が', null, 'a teacher')], tail: [W('弟が', null, 'a younger brother')], flat: [W('友達が', null, 'a friend')] },
    },
  };

  // Words that differ only in pitch. The ear drill plays one and asks which.
  const CONTRASTS = [
    { key: 'ame', title: 'ame: rain or candy', note: 'Rain starts high: Á-me. Candy starts low and goes up: a-MÉ.', words: [W('雨', null, 'rain'), W('飴', null, 'candy')] },
    { key: 'hashi', title: 'hashi: chopsticks, bridge, edge', note: 'The famous three. Chopsticks start high. Bridge goes up and falls on the particle. Edge goes up and stays up. Listen to が after each.', words: [W('箸が', null, 'chopsticks'), W('橋が', null, 'a bridge'), W('端が', null, 'the edge')] },
    { key: 'hana', title: 'hana: flower or nose', note: 'Alone they sound the same. Add が: flower falls on が (ha-NÁ-ga), nose stays up (ha-NA-GA).', words: [W('花が', null, 'a flower'), W('鼻が', null, 'a nose')] },
    { key: 'kaki', title: 'kaki: persimmon or oyster', note: 'Persimmon (a fruit) is flat; oyster starts high.', words: [W('柿', null, 'a persimmon'), W('牡蠣', null, 'an oyster')] },
    { key: 'sake', title: 'sake: rice wine or salmon', note: 'Sake, the drink, is flat; salmon starts high.', words: [W('酒', null, 'sake, rice wine'), W('鮭', null, 'salmon')] },
    { key: 'kami', title: 'kami: God or paper', note: 'God starts high: KÁ-mi. Paper rises: ka-MI.', words: [W('神', null, 'God, a god'), W('紙', null, 'paper')] },
    { key: 'ima', title: 'ima: now or living room', note: 'Now starts high; the living room rises.', words: [W('今', null, 'now'), W('居間', null, 'a living room')] },
    { key: 'kiru', title: 'kiru: wear or cut', note: 'To wear (a shirt) rises; to cut starts high.', words: [W('着る', null, 'to wear'), W('切る', null, 'to cut')] },
    { key: 'kau', title: 'kau: buy or keep (a pet)', note: 'To buy rises; to keep an animal starts high.', words: [W('買う', null, 'to buy'), W('飼う', null, 'to keep (a pet)')] },
    { key: 'kaeru', title: 'kaeru: go home or change', note: 'Go home starts high: KÁ-e-ru. Change rises: ka-E-RU.', words: [W('帰る', null, 'to go home'), W('変える', null, 'to change')] },
    { key: 'aki', title: 'aki: autumn or empty', note: 'Autumn starts high; empty (a free seat) rises.', words: [W('秋', null, 'autumn'), W('空き', null, 'empty, free (a seat)')] },
    { key: 'ha', title: 'ha: tooth or leaf', note: 'One beat each, so add が: tooth is high-low (HÁ-ga), leaf low-high (ha-GA).', words: [W('歯が', null, 'a tooth'), W('葉が', null, 'a leaf')] },
  ];

  // Sounds that are not said the way they are spelled. Shown on the Pitch page, one card each.
  const CHANGES = [
    { key: 'particles', title: 'は, へ, を as particles: wa, e, o', note: 'As particles (little words after a noun), は is said wa, へ is said e, and を is o. Romaji writes them as they are said.',
      words: [W('私は', null, 'I (topic)'), W('東京へ', null, 'to Tokyo'), W('水を', null, 'water (object)'), W('こんにちは', null, 'hello')] },
    { key: 'devoice', title: 'Whispered u and i', note: 'Between voiceless sounds (k, s, t, h, p) and at the end of です and ます, u and i are whispered or dropped: です is almost dess, 好き almost ski. Listen for it.',
      words: [W('です', null, 'is, am, are'), W('行きます', null, 'I go'), W('好き', null, 'to like'), W('下', null, 'below, under')] },
    { key: 'long', title: 'Long vowels: a beat each', note: 'A long vowel lasts two beats. おう and おお are a long o (ō), うう a long u (ū), and えい in Japanese words is mostly said as a long e, though romaji writes ei.',
      words: [W('東京', null, 'Tokyo'), W('学校', null, 'a school'), W('先生', null, 'a teacher'), W('映画', null, 'a film')] },
    { key: 'small-tsu', title: 'Small っ: a beat of silence', note: 'A small っ is a short stop, one beat long, before the next consonant: きって is ki-(stop)-te. Romaji doubles the consonant.',
      words: [W('切手', null, 'a stamp'), W('学校', null, 'a school'), W('ちょっと', null, 'a little'), W('一緒', null, 'together')] },
    { key: 'n', title: 'ん: a beat of its own', note: 'ん is a whole beat. Before b, p and m it is said m (さんぽ, しんぶん), before k and g it is ng (げんき), and at the end it is said far back, with the mouth a little open.',
      words: [W('散歩', null, 'a walk'), W('新聞', null, 'a newspaper'), W('元気', null, 'well, healthy'), W('本', null, 'a book')] },
  ];

  // Pairs one beat apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'obasan', kind: 'long', title: 'obasan or obāsan', words: [W('おばさん', null, 'an aunt; a lady'), W('おばあさん', null, 'a grandmother; an old lady')] },
    { key: 'ojisan', kind: 'long', title: 'ojisan or ojiisan', words: [W('おじさん', null, 'an uncle; a man'), W('おじいさん', null, 'a grandfather; an old man')] },
    { key: 'biru', kind: 'long', title: 'biru or bīru', words: [W('ビル', null, 'a building'), W('ビール', null, 'beer')] },
    { key: 'yuki', kind: 'long', title: 'yuki or yūki', words: [W('雪', null, 'snow'), W('勇気', null, 'courage')] },
    { key: 'koko', kind: 'long', title: 'koko or kōkō', words: [W('ここ', null, 'here'), W('高校', null, 'a high school')] },
    { key: 'shujin', kind: 'long', title: 'shujin or shūjin', words: [W('主人', null, 'a husband'), W('囚人', null, 'a prisoner')] },
    { key: 'kite', kind: 'double', title: 'kite or kitte', words: [W('来て', null, 'come (and…)'), W('切って', null, 'cut (and…)')] },
    { key: 'saka', kind: 'double', title: 'saka or sakka', words: [W('坂', null, 'a slope'), W('作家', null, 'a writer')] },
    { key: 'oto', kind: 'double', title: 'oto or otto', words: [W('音', null, 'a sound'), W('夫', null, 'a husband')] },
    { key: 'kinen', kind: 'n', title: 'kinen or kin\'en', words: [W('記念', null, 'a memorial, a souvenir'), W('禁煙', null, 'no smoking')] },
    { key: 'tani', kind: 'n', title: 'tani or tan\'i', words: [W('谷', null, 'a valley'), W('単位', null, 'a unit, a credit')] },
    { key: 'kyo', kind: 'ya', title: 'kyō or kiyō', words: [W('今日', null, 'today'), W('器用', null, 'handy, skilful')] },
    { key: 'byoin', kind: 'ya', title: 'byōin or biyōin', words: [W('病院', null, 'a hospital'), W('美容院', null, 'a hair salon')] },
    { key: 'tsuki', kind: 'tsu', title: 'tsuki or suki', words: [W('月', null, 'the moon'), W('好き', null, 'to like')] },
  ];
  const KINDS = { long: 'Long vowel or short', double: 'Small っ or not', n: 'ん or not', ya: 'kyo or kiyo', tsu: 'tsu or su' };

  const api = { check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
