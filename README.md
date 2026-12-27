# Learn Japanese by Ear

*耳で覚える日本語*

A free, audio-first course in **Japanese** (standard Tokyo Japanese, polite です / ます speech) for
English speakers. It works like Pimsleur and Anki combined: **you learn by listening and speaking, with
no reading required at the start**. And because Japanese is a language of even beats and pitch, not
stress, **the rhythm, the long sounds and the pitch accent are trained from the first week**.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Hebrew by Ear and Learn Mandarin by Ear: the same method and engine, adapted for Japanese. The
Mandarin course's tone tools have been rebuilt for Japanese pitch accent.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Kana.** Hiragana, then katakana, a few minutes a day.
4. **A few minutes, when you can: Listen › Hear the pitch and Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation: beats, long sounds and pitch

Japanese is said in even beats (mora), one per kana, and each beat is high or low. English speakers
miss two things most: the **length** of a sound (*obasan*, an aunt; *obāsan*, a grandmother) and the
**pitch** (*A-me*, high then low, rain; *a-ME*, low then high, candy). The course treats both as part of
every word:

- **Romaji that shows length.** Long vowels have a macron (*Tōkyō*, *kōhī*), the small っ doubles the
  next letter (*kitte*), ん before a vowel has an apostrophe (*kin'en*), and particles are written as
  said (は *wa*, へ *e*, を *o*).
- **Kana › Pitch:** the four pitch patterns, each with a colour and a drawing; a chart of words of two,
  three and four beats in each pattern (all with が after them, where the difference shows); twelve sets
  of words that differ only in pitch (雨 / 飴, 箸 / 橋 / 端, 花 / 鼻, 柿 / 牡蠣, 酒 / 鮭…); and the sounds
  that are not said as spelled: particles, the quiet *u* and *i* (*desu*, *shita*), long vowels, the
  small っ and the three sounds of ん.
- **Listen › Hear the pitch:** a word plays; where does the voice go? High then down, up then down, or
  up and staying up. Scores are kept per pattern, so the one you miss comes up more.
- **Listen › Tricky sounds:** pairs one beat apart: long or short, っ or not, ん or not, *kyo* or
  *kiyo*, *tsu* or *su*.
- **Tap any word** in the follow-along text: the word card shows its beats drawn high and low, its
  reading in hiragana, and what it means.

## The method

- **Words** is audio flashcards with spaced repetition (like Anki). Every phrase has two cards:
  *What does this mean?* (Japanese → English, trains the ear) and *How do you say…?* (English →
  Japanese, trains the mouth). Due cards come back just before you'd forget them.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation between Kenji and
  Yuki ([app/dialogues.js](app/dialogues.js)): the conversation at natural speed, each line built up
  from its end, saying the line before you hear it, lines coming back at growing intervals, and the
  conversation again at the end.
- **Kana** teaches hiragana and katakana ([app/letters.js](app/letters.js)): the vowels, each row
  of hiragana, the voiced sounds (*ga*, *za*, *da*, *ba*, *pa*), the pairs (*kya*, *sho*…), the small っ
  and the long-vowel mark ー, then katakana, 131 cards, each with a key word. **Read** shows phrases you
  already know by ear, in Japanese script with the reading of each kanji above it, to read aloud.
- **Listen** is practice the app marks for you, nothing self-rated: the pitch and the tricky sounds
  (above), and new sentences made only of words you know.
- **Word families** (Words › Families): words that share a kanji. 人 a person: 日本人 a Japanese
  person, アメリカ人 an American. 電 electric: 電車 a train, 電話 a phone. Tapping a word also shows how
  its kanji are built: 休 to rest is a person leaning on a tree.
- **Songs:** a pitch chant (あめ と あめ), さくら さくら (the traditional song, first printed in 1888), a
  counting chant, and Psalm 23:1–2 in the Meiji translation (1887).
- **Follow along:** while Japanese plays, the text and its romaji are shown with the word being spoken
  lit up. Tap a word to hear it on its own and see what it means.

### Romaji, readings and pitch

The romaji, the kana reading of every kanji word and the pitch of every word are made by
`tools/make_romaji.py` (with [fugashi](https://github.com/polm/fugashi) and the
[UniDic](https://clrd.ninjal.ac.jp/unidic/) dictionary, which knows how each word is said and its Tokyo
pitch accent), checked by hand, and stored in `app/romaji.js`. One romaji unit per word: verb and
adjective endings stay on their word (*tabetakunai*), particles and です are words of their own.
Readings the dictionary gets wrong for this course are fixed in the `FIX` table of `tools/ja.py`, and
pitch in `PITCH_FIX`.

### The voices

The computer voices are Microsoft's Japanese neural voices, Keita (called Kenji here) and Nanami
(Yuki), made with [edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). They are
clear and natural, but now and then put a word's pitch in the wrong place. Recordings by native
speakers are better still, and the app is built for them: see below.

### Native speaker audio

Wherever a native speaker has recorded a phrase, the app plays their recording instead of the computer
voice (learners can turn this off under More › Settings). Record on [record.html](record.html); the
steps are in [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **The engine** works for Japanese: pitch patterns in colour, pitch and length drills, computer voices
  (Kenji and Yuki), follow-along Japanese and romaji, native speaker audio, sync between devices.
- **A1, Units 1 to 30:** hello, getting by, numbers, money, want / have / can, question words, the café,
  food, shopping, directions, getting around, arriving, the hotel, about you, family, free time, days,
  telling the time, weather, feelings, health, the phone, the city, faith, reactions, home, problems,
  opinions, work, describing things.
- **A2, Units 31 to 36:** what happened (ました), plans (つもり), doing it now (ています), comparing
  (より), and / but / because, telling a story.
- **Kana:** hiragana and katakana in 10 groups (131 cards), the Pitch page, Sounds and Read, a
  printable kana chart. **Listen:** Hear the pitch, 14 sound pairs, new sentences in 36 sets. 9 word
  families and 42 kanji stories; four songs; 656 word meanings.

Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Japanese the engine needs: codes, voices, romaji, pitch
app/romaji.js           the romaji, kana readings and pitch of every text (tools/make_romaji.py)
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          hiragana and katakana, for the Kana tab
app/tones.js            the pitch chart, pitch pairs, sound changes and sound pairs
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/write.js             the letters to write by hand (Letters › Write); licences in docs/licenses
app/trace.js             the pad they are written on, and how it checks them (tools/check_write.js)
app/etymology.js        how kanji are built, and the word families (Words › Families)
app/songs.js            the songs
app/native-audio.js     which phrases have native recordings (written by tools/add_native.py)
app/app.js              player, scheduling, speech, sessions and the pitch tools (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
docs/recording-*.md     what to record (tools/recording_list.js)
docs/RECORDING-GUIDE.md how to record your voice, step by step
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

Add an item to a unit in `app/course.js`, in Japanese script, with Japanese punctuation:

```js
I('want-tea', 'tea, please', 'お茶をください。'),
```

Then:

```sh
pip install edge-tts fugashi unidic-lite
python tools/make_romaji.py         # romaji for the new phrase: check it, fix it in tools/ja.py FIX if wrong
node tools/check_course.js          # catch mistakes: missing romaji, duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
python tools/make_romaji.py         # again: romaji for the single words the voices said
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

### Adding native recordings

See [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md). In short: record the phrases in
[docs/recording-male.md](docs/recording-male.md), name each file after the phrase's file name
(`1a2b3c4d5e.m4a`), put them in a folder and run:

```sh
python tools/add_native.py --voice male --by "Your name" path/to/folder
node tools/recording_list.js
sh tools/bump.sh
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Help tab links to it. To build it
yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

The app is plain static files: there is nothing to build. To publish with **GitHub Pages**: repository
**Settings › Pages**, source **Deploy from a branch**, branch `main`, folder `/ (root)`. On a free
GitHub plan the repository must be public. Personal links (`<site>/dana`) work through the 404 page.

**Sync between devices** runs on a small Cloudflare Worker (`worker/`). Its address is `syncUrl` in
`app/lang.js`, and it only accepts requests from the sites in `ALLOWED_ORIGINS` in
`worker/wrangler.toml`. A learner's progress is kept under the name in their personal link, so the same
link on a phone and a laptop shares progress, live. There are no passwords: the link is the key. On a new
device, the first screen also takes the name from a link (*Already learning on another device?*). To
redeploy: `cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
