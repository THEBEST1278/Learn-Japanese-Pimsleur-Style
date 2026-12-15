# Checking the Japanese: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people in Japan actually say it this way?** The course teaches everyday polite Japanese
   (です / ます), not textbook Japanese. If people would say it differently, change it.
2. **The romaji** in [app/romaji.js](../app/romaji.js): the reading of every kanji, long vowels
   (*ō*, *ū*), the small っ, and particles written as said (*wa*, *e*, *o*).
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice reads a kanji wrong or puts a
   word's pitch in the wrong place, note it. A recording of yours (see
   [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `python tools/make_romaji.py`, `node tools/check_course.js` and
`python tools/generate_audio.py`. A wrong reading is fixed in the `FIX` table of `tools/ja.py`, a wrong
pitch in its `PITCH_FIX` table.

Also worth a look:

- **The kana** in [app/letters.js](../app/letters.js): the key words and how each sound is described.
- **The pitch page** in [app/tones.js](../app/tones.js): the pitch chart, the words that differ only in
  pitch, the sounds that change, and the pairs for Tricky sounds. The pitch of every word comes from the
  UniDic dictionary (Tokyo accent): please check the words on that page first.
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Kanji stories and families** in [app/etymology.js](../app/etymology.js): how kanji are built.
- **Songs** in [app/songs.js](../app/songs.js): two chants written for the course, さくら さくら and
  Psalm 23.
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `bill` | お会計をお願いします: or お勘定 / just すみません and a gesture? |
| `eat-here` | 店内でお願いします: what people say at the counter? Or こちらで食べます? |
| `bag` | 袋は要りますか？: what cashiers actually ask? (袋はご利用ですか？) |
| `wifi`, `wifi-password` | Wi-Fi, said *waifai*: fine? |
| `thirsty` | のどがかわきました: natural, or のどがかわいた in speech? |
| `bored` | 退屈です: natural for "I'm bored", or つまらない? |
| `is-there` | 田中さんはいらっしゃいますか？ on the phone: right level of politeness? |
| `late` | 遅れてすみません: natural? |
| `numbers` (new sentences) | 二十歳です: the voices say *nijussai* or *hatachi*? Which should learners hear? |
| `pitch` | The pitch pairs: 箸 / 橋 / 端, 柿 / 牡蠣, 酒 / 鮭, 着る / 切る, 帰る / 変える: are the patterns right in Tokyo speech? |
| `psalm` | Psalm 23:1–2 from the Meiji translation (1887), in modern kana: please check against your Bible. |
