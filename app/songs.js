// Songs for the Song tab. Only words that are free to use: chants written for this app, a traditional
// song, and two verses of a Psalm in a Bible translation from 1887. (A modern song needs its writer's
// permission; one without it can still be "words only", with sections: [], teaching its vocabulary while
// the lyrics are read at the source.)
//   sections: lines of th (Japanese), en (meaning), gloss: [English, Japanese] pairs in English order, so
//             the meaning lights up word by word. rom (romaji) comes from app/romaji.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
window.SONGS = [
  {
    id: 'pitch',
    title: 'あめとあめ',
    titleEn: 'The pitch chant',
    artist: 'A pitch chant · written for this app',
    source: '',
    video: '',
    about: 'Words that sound the same except for their pitch, then little sentences that use them. Exaggerate it: high-low for rain, low-high for candy. Move your hand up and down with your voice.',
    sections: [
      { name: 'Chant', lines: [
        { th: '雨、飴', en: 'rain, candy', gloss: [['rain', '雨'], ['candy', '飴']] },
        { th: '雨の日に飴', en: 'candy on a rainy day', gloss: [['candy', '飴'], ['a rainy day', '雨の日に']] },
        { th: '箸、橋', en: 'chopsticks, bridge', gloss: [['chopsticks', '箸'], ['bridge', '橋']] },
        { th: '橋で箸を買う', en: 'buy chopsticks on the bridge', gloss: [['buy', '買う'], ['chopsticks', '箸を'], ['on the bridge', '橋で']] },
        { th: '神、紙', en: 'God, paper', gloss: [['God', '神'], ['paper', '紙']] },
        { th: '柿、牡蠣', en: 'persimmon, oyster', gloss: [['persimmon', '柿'], ['oyster', '牡蠣']] },
        { th: '秋に柿を食べる', en: 'eat persimmons in autumn', gloss: [['eat', '食べる'], ['persimmons', '柿を'], ['in autumn', '秋に']] },
      ] },
    ],
    words: [
      { id: 'song-ame', en: 'candy, a sweet', th: '飴' },
      { id: 'song-hashi', en: 'chopsticks', th: '箸' },
      { id: 'song-hashi2', en: 'a bridge', th: '橋' },
      { id: 'song-kaki', en: 'a persimmon', th: '柿' },
    ],
    more: [
      { id: 'song-kami', en: 'paper', th: '紙' },
      { id: 'song-kaki2', en: 'an oyster', th: '牡蠣' },
      { id: 'song-kau', en: 'to buy', th: '買う' },
    ],
  },
  {
    id: 'sakura',
    title: 'さくら さくら',
    titleEn: 'Sakura, sakura (cherry blossoms)',
    artist: 'Traditional · first printed in 1888',
    source: '',
    video: '',
    about: 'The best-known Japanese folk song, about the cherry blossoms of early spring. Its words are old Japanese: 弥生 is the old name for the third month, and いざや, 見にゆかん means come, let us go and see. Sing it slowly, one beat to each kana.',
    sections: [
      { name: 'Song', lines: [
        { th: 'さくら さくら', en: 'cherry blossoms, cherry blossoms', gloss: [['cherry blossoms', 'さくら'], ['cherry blossoms', 'さくら']] },
        { th: '弥生の空は', en: 'the sky of the third month', gloss: [['the sky', '空は'], ['of the third month', '弥生の']] },
        { th: '見わたす限り', en: 'as far as the eye can see', gloss: [['as far as', '限り'], ['the eye can see', '見わたす']] },
        { th: 'かすみか雲か', en: 'is it mist, or clouds?', gloss: [['is it mist', 'かすみか'], ['or clouds', '雲か']] },
        { th: '匂いぞ出ずる', en: 'how sweet they smell', gloss: [['how sweet they smell', '匂いぞ出ずる']] },
        { th: 'いざや いざや', en: 'come now, come now', gloss: [['come now', 'いざや'], ['come now', 'いざや']] },
        { th: '見にゆかん', en: "let's go and see them", gloss: [["let's go", 'ゆかん'], ['and see them', '見に']] },
      ] },
    ],
    words: [
      { id: 'song-sakura', en: 'cherry blossom', th: '桜' },
      { id: 'song-sora', en: 'the sky', th: '空' },
      { id: 'song-kumo', en: 'a cloud', th: '雲' },
    ],
    more: [
      { id: 'song-mieru', en: 'to look out over', th: '見わたす' },
      { id: 'song-kasumi', en: 'mist, haze', th: 'かすみ' },
    ],
  },
  {
    id: 'count',
    title: 'ひとつ、ふたつ',
    titleEn: 'One thing, two things',
    artist: 'A counting chant · written for this app',
    source: '',
    video: '',
    about: 'Japanese has two ways to count: いち, に, さん for numbers, and ひとつ, ふたつ, みっつ for things. This chant does both. Keep every beat the same length, and hold the small っ in みっつ and よっつ: a beat of silence.',
    sections: [
      { name: 'Chant', lines: [
        { th: 'いち、に、さん、し', en: 'one, two, three, four', gloss: [['one', 'いち'], ['two', 'に'], ['three', 'さん'], ['four', 'し']] },
        { th: 'ご、ろく、なな、はち', en: 'five, six, seven, eight', gloss: [['five', 'ご'], ['six', 'ろく'], ['seven', 'なな'], ['eight', 'はち']] },
        { th: 'ひとつ、ふたつ、みっつ', en: 'one, two, three (things)', gloss: [['one', 'ひとつ'], ['two', 'ふたつ'], ['three', 'みっつ']] },
        { th: 'よっつ、いつつ', en: 'four, five (things)', gloss: [['four', 'よっつ'], ['five', 'いつつ']] },
        { th: 'りんごを三つください', en: 'three apples, please', gloss: [['three', '三つ'], ['apples', 'りんごを'], ['please', 'ください']] },
        { th: 'おすしを二つください', en: 'two sushi, please', gloss: [['two', '二つ'], ['sushi', 'おすしを'], ['please', 'ください']] },
      ] },
    ],
    words: [
      { id: 'song-mittsu', en: 'three (things)', th: '三つ' },
      { id: 'song-yottsu', en: 'four (things)', th: '四つ' },
      { id: 'song-itsutsu', en: 'five (things)', th: '五つ' },
    ],
    more: [],
  },
  {
    id: 'psalm',
    title: 'エホバはわが牧者なり',
    titleEn: 'The Lord is my shepherd (Psalm 23:1–2)',
    artist: 'Psalm 23:1–2 · the Meiji translation (明治元訳), 1887 · spelling modernised',
    source: '',
    video: '',
    about: 'The first two verses of Psalm 23 in the first complete Japanese Bible. Its language is old and formal, like the King James Bible in English: なり is です, あらじ is there will not be. The verses are free to use.',
    sections: [
      { name: 'Verse 1', lines: [
        { th: 'エホバはわが牧者なり', en: 'the Lord is my shepherd', gloss: [['the Lord', 'エホバは'], ['is', 'なり'], ['my', 'わが'], ['shepherd', '牧者']] },
        { th: 'われ乏しき事あらじ', en: 'I shall not want', gloss: [['I', 'われ'], ['shall not', 'あらじ'], ['want', '乏しき事']] },
      ] },
      { name: 'Verse 2', lines: [
        { th: 'エホバはわれをみどりの野にふさせ', en: 'he makes me lie down in green pastures', gloss: [['he', 'エホバは'], ['makes lie down', 'ふさせ'], ['me', 'われを'], ['in green pastures', 'みどりの野に']] },
        { th: 'いこいのみぎわにともないたもう', en: 'he leads me beside the still waters', gloss: [['he leads me', 'ともないたもう'], ['beside the still waters', 'いこいのみぎわに']] },
      ] },
    ],
    words: [
      { id: 'song-bokusha', en: 'a shepherd', th: '牧者' },
      { id: 'song-midori', en: 'green', th: 'みどり' },
      { id: 'song-ikoi', en: 'rest', th: 'いこい' },
    ],
    more: [
      { id: 'song-ware', en: 'I (old, formal)', th: 'われ' },
    ],
  },
];

// The romaji comes from app/romaji.js (app/lang.js: romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
