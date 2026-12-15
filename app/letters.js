// Hiragana and katakana, for the Kana tab. Japanese is written with three scripts at once: kanji
// (Chinese characters) for the meaning of most words, hiragana for endings and little words, and
// katakana for words from other languages. Each kana is one beat, always said the same way, so once
// you know them you can read anything written in kana, and the kana reading of any kanji.
//
// Each item is one kana and the sound it makes.
//   th      – the kana, shown big on screen
//   name    – what the voice says for the card: the kana itself (っ, ー, は and へ: a word with it, as は
//             and へ on their own are the particles wa and e)
//   rom     – its romaji (from app/romaji.js)
//   kind    – 'vowel', 'kana', 'voiced', 'combo', 'special' or 'katakana'
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – a word with it, written in kana {th, en}
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, sound, say, example, more = {}) => ({ id: 'L:' + th, th, name: th, rom: kind === 'special' ? undefined : sound, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });
  const V = (...a) => S('vowel', ...a), K = (...a) => S('kana', ...a), D = (...a) => S('voiced', ...a), C = (...a) => S('combo', ...a), A = (...a) => S('katakana', ...a);

  window.LETTERS = {
    groups: [
      {
        key: 'vowels', title: 'Hiragana 1 · The five vowels',
        items: [
          V('あ', 'a', 'あ is a, as in father, short and open', ex('あさ', 'morning')),
          V('い', 'i', 'い is i, like the ee in see, but short', ex('いえ', 'a house')),
          V('う', 'u', 'う is u, like the oo in food, but short and with the lips hardly rounded: just relaxed', ex('うえ', 'up, above')),
          V('え', 'e', 'え is e, as in pet', ex('え', 'a picture')),
          V('お', 'o', 'お is o, as in the start of over, short and round, never oh-oo', ex('おと', 'a sound')),
        ],
      },
      {
        key: 'ks', title: 'Hiragana 2 · K and S',
        items: [
          K('か', 'ka', 'か is ka', ex('かさ', 'an umbrella')),
          K('き', 'ki', 'き is ki', ex('きく', 'to listen')),
          K('く', 'ku', 'く is ku', ex('くち', 'a mouth')),
          K('け', 'ke', 'け is ke', ex('いけ', 'a pond')),
          K('こ', 'ko', 'こ is ko', ex('ここ', 'here')),
          K('さ', 'sa', 'さ is sa', ex('さけ', 'sake, rice wine')),
          K('し', 'shi', 'し is shi, as in she. There is no si in Japanese', ex('しお', 'salt')),
          K('す', 'su', 'す is su. At the end of です and ます the u is almost silent: dess, mass', ex('すし', 'sushi')),
          K('せ', 'se', 'せ is se', ex('せかい', 'the world')),
          K('そ', 'so', 'そ is so', ex('そこ', 'there')),
        ],
      },
      {
        key: 'tn', title: 'Hiragana 3 · T and N',
        items: [
          K('た', 'ta', 'た is ta, with the tongue on the teeth, not behind them', ex('たかい', 'high; expensive')),
          K('ち', 'chi', 'ち is chi, as in cheese. There is no ti', ex('ちかい', 'near')),
          K('つ', 'tsu', 'つ is tsu, like the ts in cats, with a short u. Start it with the t, not with s', ex('つくえ', 'a desk')),
          K('て', 'te', 'て is te', ex('て', 'a hand')),
          K('と', 'to', 'と is to', ex('とけい', 'a clock')),
          K('な', 'na', 'な is na', ex('なつ', 'summer')),
          K('に', 'ni', 'に is ni', ex('にく', 'meat')),
          K('ぬ', 'nu', 'ぬ is nu', ex('いぬ', 'a dog')),
          K('ね', 'ne', 'ね is ne', ex('ねこ', 'a cat')),
          K('の', 'no', 'の is no', ex('のむ', 'to drink')),
        ],
      },
      {
        key: 'hm', title: 'Hiragana 4 · H and M',
        items: [
          K('は', 'ha', 'は is ha. As the topic particle it is said wa: わたしは, watashi wa', ex('はし', 'chopsticks; a bridge'), { name: 'はな', rom: 'hana' }), // said in a word: は alone is the particle wa
          K('ひ', 'hi', 'ひ is hi, with a breathy h, almost like the h in huge', ex('ひと', 'a person')),
          K('ふ', 'fu', 'ふ is fu, but blown softly through both lips, as if cooling soup: no teeth on the lip', ex('ふね', 'a ship')),
          K('へ', 'he', 'へ is he. As the particle to (toward) it is said e', ex('へび', 'a snake'), { name: 'へや', rom: 'heya' }), // said in a word: へ alone is the particle e
          K('ほ', 'ho', 'ほ is ho', ex('ほし', 'a star')),
          K('ま', 'ma', 'ま is ma', ex('まど', 'a window')),
          K('み', 'mi', 'み is mi', ex('みみ', 'an ear')),
          K('む', 'mu', 'む is mu', ex('むし', 'an insect')),
          K('め', 'me', 'め is me', ex('め', 'an eye')),
          K('も', 'mo', 'も is mo', ex('もも', 'a peach')),
        ],
      },
      {
        key: 'yrw', title: 'Hiragana 5 · Y, R, W and ん',
        items: [
          K('や', 'ya', 'や is ya', ex('やま', 'a mountain')),
          K('ゆ', 'yu', 'ゆ is yu', ex('ゆき', 'snow')),
          K('よ', 'yo', 'よ is yo', ex('よる', 'night')),
          K('ら', 'ra', 'ら is ra. The Japanese r is a quick tap of the tongue behind the teeth, between an r, an l and a d: like the tt in American butter', ex('そら', 'the sky')),
          K('り', 'ri', 'り is ri, with the same quick tap', ex('りんご', 'an apple')),
          K('る', 'ru', 'る is ru', ex('くるま', 'a car')),
          K('れ', 're', 'れ is re', ex('これ', 'this')),
          K('ろ', 'ro', 'ろ is ro', ex('いろ', 'a colour')),
          K('わ', 'wa', 'わ is wa, with the lips hardly rounded', ex('わたし', 'I')),
          K('を', 'o', 'を is said o, like お. It is only used as the particle that marks what you act on: みずをのむ, drink water', ex('みずを', 'water (as what you drink)')),
          K('ん', 'n', 'ん is n, and a whole beat of its own. Before b, p and m it is said m, before k and g it is ng', ex('ほん', 'a book')),
        ],
      },
      {
        key: 'voiced', title: 'Hiragana 6 · Two dots and a circle: g z d b p',
        items: [
          D('が', 'ga', 'two little dots make a sound voiced: か ka becomes が ga', ex('がっこう', 'a school')),
          D('ぎ', 'gi', 'ぎ is gi, a hard g as in give', ex('ぎんこう', 'a bank')),
          D('ぐ', 'gu', 'ぐ is gu', ex('かぐ', 'furniture')),
          D('げ', 'ge', 'げ is ge, a hard g as in get', ex('げんき', 'well, lively')),
          D('ご', 'go', 'ご is go', ex('ごはん', 'rice; a meal')),
          D('ざ', 'za', 'さ sa with two dots is ざ za', ex('ざっし', 'a magazine')),
          D('じ', 'ji', 'じ is ji, as in jeans', ex('じかん', 'time')),
          D('ず', 'zu', 'ず is zu', ex('みず', 'water')),
          D('ぜ', 'ze', 'ぜ is ze', ex('かぜ', 'wind; a cold')),
          D('ぞ', 'zo', 'ぞ is zo', ex('ぞう', 'an elephant')),
          D('だ', 'da', 'た ta with two dots is だ da', ex('だいがく', 'a university')),
          D('で', 'de', 'で is de', ex('でんわ', 'a telephone')),
          D('ど', 'do', 'ど is do', ex('まど', 'a window')),
          D('ば', 'ba', 'は ha with two dots is ば ba', ex('ばしょ', 'a place')),
          D('び', 'bi', 'び is bi', ex('びょういん', 'a hospital')),
          D('ぶ', 'bu', 'ぶ is bu', ex('しんぶん', 'a newspaper')),
          D('べ', 'be', 'べ is be', ex('たべる', 'to eat')),
          D('ぼ', 'bo', 'ぼ is bo', ex('ぼうし', 'a hat')),
          D('ぱ', 'pa', 'a little circle on は ha makes ぱ pa', ex('かんぱい', 'cheers!')),
          D('ぴ', 'pi', 'ぴ is pi', ex('えんぴつ', 'a pencil')),
          D('ぷ', 'pu', 'ぷ is pu', ex('てんぷら', 'tempura')),
          D('ぺ', 'pe', 'ぺ is pe', ex('ぺらぺら', 'fluent')),
          D('ぽ', 'po', 'ぽ is po', ex('さんぽ', 'a walk')),
        ],
      },
      {
        key: 'combo', title: 'Hiragana 7 · Pairs: kya, sha, cho …',
        items: [
          C('きゃ', 'kya', 'a small ゃ, ゅ or ょ after an i-kana joins them into one beat: き ki + ゃ ya is きゃ kya, not ki-ya', ex('おきゃく', 'a guest')),
          C('きょ', 'kyo', 'きょ is kyo, one beat: きょう, today, is kyō, two beats. きよう, ki-yō, is three, and another word', ex('きょう', 'today')),
          C('しゃ', 'sha', 'しゃ is sha', ex('しゃしん', 'a photo')),
          C('しゅ', 'shu', 'しゅ is shu', ex('しゅくだい', 'homework')),
          C('しょ', 'sho', 'しょ is sho', ex('としょかん', 'a library')),
          C('ちゃ', 'cha', 'ちゃ is cha', ex('おちゃ', 'tea')),
          C('ちゅ', 'chu', 'ちゅ is chu', ex('ちゅうごく', 'China')),
          C('ちょ', 'cho', 'ちょ is cho', ex('ちょっと', 'a little')),
          C('にゅ', 'nyu', 'にゅ is nyu', ex('ぎゅうにゅう', 'milk')),
          C('ひゃ', 'hya', 'ひゃ is hya', ex('ひゃく', 'a hundred')),
          C('りょ', 'ryo', 'りょ is ryo, with the quick tapped r', ex('りょこう', 'a trip')),
          C('じゃ', 'ja', 'じゃ is ja', ex('じゃあね', 'see you!')),
          C('じゅ', 'ju', 'じゅ is ju', ex('じゅぎょう', 'a class, a lesson')),
          C('じょ', 'jo', 'じょ is jo', ex('じょうず', 'good at (something)')),
          C('びょ', 'byo', 'びょ is byo, one beat: びょういん byōin is a hospital. びよういん, bi-yō-in, is a hair salon', ex('びょうき', 'ill')),
        ],
      },
      {
        key: 'special', title: 'Hiragana 8 · Small っ and long vowels',
        items: [
          S('special', 'っ', 'a stop', 'a small っ is a beat of silence: stop for one beat, then say the next sound hard. きって is ki, stop, te. Romaji writes it by doubling the next letter', ex('きって', 'a stamp'), { name: 'きって' }),
          S('special', 'ー', 'long', 'in katakana, a dash ー makes the vowel before it twice as long. In hiragana the vowel is written again: おかあさん, o-ka-a-sa-n, five beats', ex('コーヒー', 'coffee'), { name: 'コーヒー' }),
        ],
      },
      {
        key: 'kata1', title: 'Katakana 1 · ア to ト',
        items: [
          A('ア', 'a', 'ア is a, the katakana of あ. Katakana spells words from other languages, and names', ex('アメリカ', 'America')),
          A('イ', 'i', 'イ is i', ex('イギリス', 'Britain')),
          A('ウ', 'u', 'ウ is u', ex('ウイルス', 'a virus')),
          A('エ', 'e', 'エ is e', ex('エレベーター', 'a lift, an elevator')),
          A('オ', 'o', 'オ is o', ex('オレンジ', 'an orange')),
          A('カ', 'ka', 'カ is ka', ex('カメラ', 'a camera')),
          A('キ', 'ki', 'キ is ki', ex('キロ', 'a kilo')),
          A('ク', 'ku', 'ク is ku', ex('クラス', 'a class')),
          A('ケ', 'ke', 'ケ is ke', ex('ケーキ', 'a cake')),
          A('コ', 'ko', 'コ is ko', ex('コーヒー', 'coffee')),
          A('サ', 'sa', 'サ is sa', ex('サラダ', 'a salad')),
          A('シ', 'shi', 'シ is shi. It looks like ツ tsu: シ has its strokes going up from the left', ex('シャツ', 'a shirt')),
          A('ス', 'su', 'ス is su', ex('スープ', 'soup')),
          A('セ', 'se', 'セ is se', ex('セーター', 'a sweater')),
          A('ソ', 'so', 'ソ is so. Like ン n, but the long stroke comes down from the top', ex('ソース', 'a sauce')),
          A('タ', 'ta', 'タ is ta', ex('タクシー', 'a taxi')),
          A('チ', 'chi', 'チ is chi', ex('チーズ', 'cheese')),
          A('ツ', 'tsu', 'ツ is tsu: its strokes come down from the top', ex('ツアー', 'a tour')),
          A('テ', 'te', 'テ is te', ex('テレビ', 'a television')),
          A('ト', 'to', 'ト is to', ex('トイレ', 'a toilet')),
        ],
      },
      {
        key: 'kata2', title: 'Katakana 2 · ナ to ン',
        items: [
          A('ナ', 'na', 'ナ is na', ex('バナナ', 'a banana')),
          A('ニ', 'ni', 'ニ is ni', ex('テニス', 'tennis')),
          A('ヌ', 'nu', 'ヌ is nu', ex('ヌードル', 'noodles')),
          A('ネ', 'ne', 'ネ is ne', ex('ネクタイ', 'a tie')),
          A('ノ', 'no', 'ノ is no', ex('ノート', 'a notebook')),
          A('ハ', 'ha', 'ハ is ha', ex('ハンバーガー', 'a hamburger')),
          A('ヒ', 'hi', 'ヒ is hi', ex('コーヒー', 'coffee')),
          A('フ', 'fu', 'フ is fu, blown softly through the lips', ex('フランス', 'France')),
          A('ヘ', 'he', 'ヘ is he, the same shape as hiragana へ', ex('ヘリコプター', 'a helicopter')),
          A('ホ', 'ho', 'ホ is ho', ex('ホテル', 'a hotel')),
          A('マ', 'ma', 'マ is ma', ex('マスク', 'a mask')),
          A('ミ', 'mi', 'ミ is mi', ex('ミルク', 'milk')),
          A('ム', 'mu', 'ム is mu', ex('ゲーム', 'a game')),
          A('メ', 'me', 'メ is me', ex('メール', 'an email')),
          A('モ', 'mo', 'モ is mo', ex('メモ', 'a note')),
          A('ヤ', 'ya', 'ヤ is ya', ex('タイヤ', 'a tyre')),
          A('ユ', 'yu', 'ユ is yu', ex('ユーモア', 'humour')),
          A('ヨ', 'yo', 'ヨ is yo', ex('ヨーロッパ', 'Europe')),
          A('ラ', 'ra', 'ラ is ra, with the tapped r', ex('ラジオ', 'a radio')),
          A('リ', 'ri', 'リ is ri', ex('リモコン', 'a remote control')),
          A('ル', 'ru', 'ル is ru', ex('ホテル', 'a hotel')),
          A('レ', 're', 'レ is re', ex('レストラン', 'a restaurant')),
          A('ロ', 'ro', 'ロ is ro', ex('ロボット', 'a robot')),
          A('ワ', 'wa', 'ワ is wa', ex('ワイン', 'wine')),
          A('ン', 'n', 'ン is n. Its long stroke goes up from the bottom; ソ so comes down', ex('パン', 'bread')),
        ],
      },
    ],
  };

  // The romaji of the kana and the examples comes from app/romaji.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
