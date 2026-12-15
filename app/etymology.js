// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// Kanji are Chinese characters, and each means something: many are little pictures (人 a person, 木 a
// tree, 日 the sun), and most words are two of them (電車, a train = electric + vehicle). A kanji has
// a Japanese reading (日, hi, the sun) and one or more readings from Chinese (日 in 日本, ni; in 毎日,
// nichi): words of two kanji mostly use the Chinese ones.
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Japanese, romaji, meaning of the piece on its own]
//          (romaji: the reading the piece has in this word; null: from app/romaji.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The stories are the ones Japanese teachers tell; for some, scholars know an older, more complicated
// history. Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  '日本': { en: 'Japan', parts: [['日', 'ni', 'the sun; a day'], ['本', 'hon', 'an origin; a book']], note: 'The origin of the sun: the land of the rising sun, seen from China. Here 日 is read ni and 本 hon.' },
  '日本語': { en: 'Japanese (the language)', parts: [['日本', 'Nihon', 'Japan'], ['語', 'go', 'a language, words']], note: 'Country + 語: 英語, English (英 from England); 中国語, Chinese.' },
  '日本人': { en: 'a Japanese person', parts: [['日本', 'Nihon', 'Japan'], ['人', 'jin', 'a person']], note: 'Country + 人, read jin: アメリカ人, an American; イギリス人, a British person.' },
  '人': { en: 'a person', parts: [['人', 'hito', 'a person: two legs, walking']], note: 'A picture of a person seen from the side. Alone it is hito; after a country, jin; when counting, nin (三人, three people).' },
  '先生': { en: 'a teacher; a doctor', parts: [['先', 'sen', 'before, ahead'], ['生', 'sei', 'to live, be born']], note: 'Someone born before you: an elder, a teacher. Doctors and lawyers are called 先生 too.' },
  '学生': { en: 'a student', parts: [['学', 'gaku', 'learning'], ['生', 'sei', 'to live; a person']], note: 'A learning person. 学校, a school, is a learning place.' },
  '電車': { en: 'a train', parts: [['電', 'den', 'electricity (lightning in the rain: 雨 on top)'], ['車', 'sha', 'a vehicle, a car']], note: '車 is a cart seen from above: the box and the axle. 電話, a phone, is electric talk.' },
  '電話': { en: 'a telephone', parts: [['電', 'den', 'electricity'], ['話', 'wa', 'talk, a story']] },
  '新幹線': { en: 'the bullet train', parts: [['新', 'shin', 'new'], ['幹', 'kan', 'a trunk, main'], ['線', 'sen', 'a line']], note: 'The new main line: the high-speed line built for the Tokyo Olympics of 1964.' },
  '大丈夫': { en: 'all right, fine', parts: [['大', 'dai', 'big'], ['丈夫', 'jōbu', 'strong, sturdy']], note: 'Big and sturdy: nothing can go wrong. Said for: it is fine, no thank you, are you all right?' },
  '大きい': { en: 'big', parts: [['大', 'ō', 'big: a person with arms stretched wide']], note: '大 is a person, 人, with outstretched arms. 小さい, small, has 小: three little dots.' },
  '小さい': { en: 'small', parts: [['小', 'chii', 'small: little bits']] },
  '山': { en: 'a mountain', parts: [['山', 'yama', 'three peaks']], note: 'A picture of three peaks. In 富士山, Mount Fuji, it is read san.' },
  '川': { en: 'a river', parts: [['川', 'kawa', 'flowing water']] },
  '木曜日': { en: 'Thursday', parts: [['木', 'moku', 'a tree, wood'], ['曜日', 'yōbi', 'day of the week']], note: '木 is a tree: trunk, branches and roots. The days are named after the sun, moon and five elements: 日 sun, 月 moon, 火 fire, 水 water, 木 wood, 金 gold, 土 earth.' },
  '月曜日': { en: 'Monday', parts: [['月', 'getsu', 'the moon; a month'], ['曜日', 'yōbi', 'day of the week']], note: 'Moon day, as in English. 月 is a crescent moon.' },
  '日曜日': { en: 'Sunday', parts: [['日', 'nichi', 'the sun; a day'], ['曜日', 'yōbi', 'day of the week']], note: 'Sun day. 日 was once a circle with a dot: the sun.' },
  '火曜日': { en: 'Tuesday', parts: [['火', 'ka', 'fire'], ['曜日', 'yōbi', 'day of the week']], note: 'Fire day. 火 is a flame with sparks.' },
  '水曜日': { en: 'Wednesday', parts: [['水', 'sui', 'water'], ['曜日', 'yōbi', 'day of the week']], note: 'Water day. 水 is a stream with drops.' },
  '金曜日': { en: 'Friday', parts: [['金', 'kin', 'gold; money'], ['曜日', 'yōbi', 'day of the week']], note: 'Gold day. お金, money, is the honourable gold.' },
  '土曜日': { en: 'Saturday', parts: [['土', 'do', 'earth, soil'], ['曜日', 'yōbi', 'day of the week']] },
  '休み': { en: 'a holiday, a day off', parts: [['休', 'yasu', 'to rest: a person leaning on a tree']], note: '休 is 人, a person, next to 木, a tree: resting in the shade.' },
  '本当': { en: 'true, real', parts: [['本', 'hon', 'an origin, a root'], ['当', 'tō', 'to hit the mark']], note: 'Hitting the real point. 本当ですか？ Really?' },
  '会社': { en: 'a company', parts: [['会', 'kai', 'to meet'], ['社', 'sha', 'a society, a shrine']], note: 'People meeting together. A company worker is 会社員; 神社, a shrine, is a gods\' place.' },
  '神社': { en: 'a Shinto shrine', parts: [['神', 'jin', 'God, a god'], ['社', 'ja', 'a shrine']] },
  '神様': { en: 'God', parts: [['神', 'kami', 'God, a god'], ['様', 'sama', 'very polite さん']], note: 'Christians in Japan say 神様 for God; 神 alone is any god.' },
  '教会': { en: 'a church', parts: [['教', 'kyō', 'to teach'], ['会', 'kai', 'to meet, a meeting']], note: 'A meeting for teaching.' },
  '聖書': { en: 'the Bible', parts: [['聖', 'sei', 'holy'], ['書', 'sho', 'writing, a book']], note: 'The holy writing.' },
  '病院': { en: 'a hospital', parts: [['病', 'byō', 'illness'], ['院', 'in', 'an institution']], note: '病気 is ill: illness spirit. 美容院, a hair salon, is a beauty institution.' },
  '元気': { en: 'well, healthy, lively', parts: [['元', 'gen', 'the origin'], ['気', 'ki', 'spirit, energy']], note: '気 is everywhere: 天気, weather (the sky\'s spirit), 病気, illness, 気分, mood.' },
  '天気': { en: 'the weather', parts: [['天', 'ten', 'the sky, heaven'], ['気', 'ki', 'spirit, air']] },
  '駅': { en: 'a station', parts: [['馬', 'uma', 'a horse'], ['尺', 'shaku', 'a measure']], note: 'Long ago a station was where you changed horses: 馬, a horse, is on the left.' },
  '東京': { en: 'Tokyo', parts: [['東', 'tō', 'east: the sun behind a tree'], ['京', 'kyō', 'a capital']], note: 'The eastern capital. 京都, Kyoto, the old capital, is the capital city.' },
  '京都': { en: 'Kyoto', parts: [['京', 'kyō', 'a capital'], ['都', 'to', 'a city, a metropolis']] },
  '大阪': { en: 'Osaka', parts: [['大', 'ō', 'big'], ['阪', 'saka', 'a slope']], note: 'The big slope.' },
  '富士山': { en: 'Mount Fuji', parts: [['富士', 'Fuji', 'Fuji (rich + scholar, written for the sound)'], ['山', 'san', 'a mountain']] },
  '明日': { en: 'tomorrow', parts: [['明', 'mei', 'bright: the sun and the moon'], ['日', 'nichi', 'a day']], note: 'Said ashita: the whole word has its own reading (mei and nichi are the readings in other words). The bright day: the next one. 明 is 日, the sun, next to 月, the moon.' },
  '毎日': { en: 'every day', parts: [['毎', 'mai', 'every'], ['日', 'nichi', 'a day']], note: '毎週, every week; 毎朝, every morning.' },
  '友達': { en: 'a friend', parts: [['友', 'tomo', 'a friend: two hands together'], ['達', 'dachi', '(more than one)']] },
  '家族': { en: 'a family', parts: [['家', 'ka', 'a house: a pig under a roof'], ['族', 'zoku', 'a clan']], note: '家 is a roof with a pig beneath it: long ago, wealth lived in the house too.' },
  '出口': { en: 'an exit', parts: [['出', 'de', 'to go out'], ['口', 'guchi', 'a mouth, an opening']], note: '入口, an entrance, is the going-in mouth. Look for both on every station sign.' },
  '安い': { en: 'cheap', parts: [['安', 'yasu', 'calm: a woman under a roof']] },
};

// Families of words that share a kanji: once you know it, you can guess the word.
window.ROOTS = [
  { root: '人', en: 'a person', note: 'Country + 人, read jin: someone from there.', words: [['日本人', null, 'a Japanese person'], ['アメリカ人', null, 'an American'], ['イギリス人', null, 'a British person']] },
  { root: '語', en: 'a language', note: 'Country + 語, read go: its language.', words: [['日本語', null, 'Japanese'], ['英語', null, 'English']] },
  { root: '曜日', en: 'the days of the week', note: 'Sun, moon and the five elements, then 曜日.', words: [['日曜日', null, 'Sunday: sun day'], ['月曜日', null, 'Monday: moon day'], ['火曜日', null, 'Tuesday: fire day'], ['水曜日', null, 'Wednesday: water day'], ['木曜日', null, 'Thursday: wood day'], ['金曜日', null, 'Friday: gold day'], ['土曜日', null, 'Saturday: earth day']] },
  { root: '電', en: 'electric', words: [['電車', null, 'a train'], ['電話', null, 'a telephone'], ['電池', null, 'a battery']] },
  { root: '車', en: 'a vehicle', words: [['電車', null, 'a train'], ['救急車', null, 'an ambulance']] },
  { root: '社', en: 'a company; a shrine', words: [['会社', null, 'a company'], ['会社員', null, 'a company worker'], ['神社', null, 'a shrine']] },
  { root: '気', en: 'spirit, energy', words: [['元気', null, 'well, lively'], ['天気', null, 'the weather'], ['気分', null, 'a mood, a feeling']] },
  { root: '日', en: 'the sun; a day', note: 'Read hi, ni, nichi or bi, and in 明日 and 昨日 the whole word is special.', words: [['日本', null, 'Japan'], ['毎日', null, 'every day'], ['日曜日', null, 'Sunday'], ['明日', null, 'tomorrow']] },
  { root: '大', en: 'big', words: [['大きい', null, 'big'], ['大丈夫', null, 'fine, all right'], ['大切', null, 'important, precious'], ['大阪', null, 'Osaka']] },
];

// The romaji comes from app/romaji.js (app/lang.js: romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
