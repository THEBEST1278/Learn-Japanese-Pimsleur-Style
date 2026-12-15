# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday Japanese:** standard Japanese (Tokyo speech) as people say it today, in everyday
  situations. Polite です / ます forms in the main course, as you would speak to people you don't know
  well; casual forms only where noted.
- **Script and punctuation:** Japanese written the normal way, kanji and kana mixed, with no spaces;
  Japanese punctuation (、。？！). Write numbers in kanji (三十, not 30), so every one has its reading.
- **Romaji:** leave `rom` out; run `python tools/make_romaji.py` (it reads every text with
  [fugashi](https://github.com/polm/fugashi) and UniDic), then read the new lines in `app/romaji.js`.
  Wrong readings go in the `FIX` table of `tools/ja.py` (the word, as said and as spelled in katakana),
  wrong pitch in `PITCH_FIX`. Long vowels have a macron (*Tōkyō*), particles are written as said (*wa*,
  *e*, *o*).
- **Notes:** a note can have Japanese in it; the Japanese voice says it. Don't write romaji in a note
  (the English voice can't say it).
- **Check your work:** `node tools/check_course.js` catches duplicates, romaji that doesn't match the
  words, and missing word meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
