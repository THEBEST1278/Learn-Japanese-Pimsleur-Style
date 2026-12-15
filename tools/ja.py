"""Japanese for the tools: words, romaji, readings and pitch, from the MeCab analyser with UniDic
(pip install fugashi unidic-lite). Used by make_romaji.py and generate_audio.py.

Words: the analyser cuts a sentence into small pieces (飲ん|で|い|ます). The course groups them the way
romaji is usually written, and that grouping is a "word" everywhere in the app (the voice's timing is
merged to match, each word gets its own recording and a meaning in lexicon.js):
  - verb and adjective endings stay on the word: 飲んで, 行きました, 美味しかった, すみません
  - お / ご in front stay on the noun: お茶, ご飯
  - suffixes stay on the word: 田中さん (Tanaka-san), 三時, 日本人
  - particles (は, を, に, か, ね …), です, and helper verbs (います, ください) are words of their own
Romaji: modified Hepburn, long vowels with a macron (Tōkyō, kōhī), but ei and ii as written (sensei,
ii), particles as said (wa, e, o), n' before a vowel (ken'en).
"""
import re
import unicodedata

import fugashi

TAGGER = fugashi.Tagger()
JP = r'々぀-ヿ㐀-鿿'  # 々, kana (with ー), kanji: app/lang.js notLetters
JP_RE = re.compile(f'[{JP}]')

# Readings the analyser gets wrong for this course (the everyday one, or the one the voice says).
# surface -> katakana as said (ー for a long vowel), orthographic katakana
FIX = {
    '私': ('ワタシ', 'ワタシ'),
    '日本': ('ニホン', 'ニホン'),
    '日本人': ('ニホンジン', 'ニホンジン'),
    '日本語': ('ニホンゴ', 'ニホンゴ'),
    '二本': ('ニホン', 'ニホン'),
    '箱': ('ハコ', 'ハコ'),
    '明日': ('アシタ', 'アシタ'),
    'お母さん': ('オカーサン', 'オカアサン'), 'お父さん': ('オトーサン', 'オトウサン'),
    '何時': ('ナンジ', 'ナンジ'), '四時': ('ヨジ', 'ヨジ'), '七時': ('シチジ', 'シチジ'), '九時': ('クジ', 'クジ'),
    '十分': ('ジュップン', 'ジュップン'), '三十歳': ('サンジュッサイ', 'サンジュッサイ'),
    '辛い': ('カライ', 'カライ'), '一週間': ('イッシューカン', 'イッシュウカン'), 'ようこそ': ('ヨーコソ', 'ヨウコソ'),
    '月曜日': ('ゲツヨービ', 'ゲツヨウビ'), '火曜日': ('カヨービ', 'カヨウビ'), '水曜日': ('スイヨービ', 'スイヨウビ'),
    '木曜日': ('モクヨービ', 'モクヨウビ'), '金曜日': ('キンヨービ', 'キンヨウビ'), '土曜日': ('ドヨービ', 'ドヨウビ'),
    '日曜日': ('ニチヨービ', 'ニチヨウビ'), '何曜日': ('ナンヨービ', 'ナンヨウビ'), '曜日': ('ヨービ', 'ヨウビ'),
    '富士山': ('フジサン', 'フジサン'), 'いつか': ('イツカ', 'イツカ'), 'でも': ('デモ', 'デモ'), 'だから': ('ダカラ', 'ダカラ'),
    'それから': ('ソレカラ', 'ソレカラ'), 'ので': ('ノデ', 'ノデ'), '郵便局': ('ユービンキョク', 'ユウビンキョク'),
    'チェックイン': ('チェックイン', 'チェックイン'), 'チェックアウト': ('チェックアウト', 'チェックアウト'),
    '四つ': ('ヨッツ', 'ヨッツ'), '乏しき': ('トボシキ', 'トボシキ'), 'いつつ': ('イツツ', 'イツツ'), 'たもう': ('タモー', 'タモウ'),
    'かさ': ('カサ', 'カサ'), 'しゅくだい': ('シュクダイ', 'シュクダイ'), 'としょかん': ('トショカン', 'トショカン'),
}
# Names in katakana that get a capital in romaji (the analyser only knows names in kanji).
CAPS = {'ケン', 'エマ', 'ケンジ', 'ユキ', 'イエス'}
# Pitch the analyser gets wrong (the accent of the reading above): word -> mora after which it falls.
PITCH_FIX = {'日本': 2, '二本': 1, '箱': 0, '明日': 3}
FIX = {k: v for k, v in FIX.items() if v}
# Particles said on their own (a word card, its recording) as they are said in a sentence.
ALONE = {'は': 'wa', 'へ': 'e', 'を': 'o', '何': 'nani'}

SIMPLE = dict(zip(
    'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン'
    'ガギグゲゴザジズゼゾダヂヅデドバビブベボパピプペポヴ',
    'a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho '
    'ma mi mu me mo ya yu yo ra ri ru re ro wa o n ga gi gu ge go za ji zu ze zo da ji zu de do '
    'ba bi bu be bo pa pi pu pe po vu'.split()))
SMALL = {'ャ': 'a', 'ュ': 'u', 'ョ': 'o'}
TWO = {'ティ': 'ti', 'ディ': 'di', 'トゥ': 'tu', 'ドゥ': 'du', 'デュ': 'dyu', 'ファ': 'fa', 'フィ': 'fi',
       'フェ': 'fe', 'フォ': 'fo', 'ウィ': 'wi', 'ウェ': 'we', 'ウォ': 'wo', 'シェ': 'she', 'ジェ': 'je',
       'チェ': 'che', 'ヴァ': 'va', 'ヴィ': 'vi', 'ヴェ': 've', 'ヴォ': 'vo'}
MACRON = {'a': 'ā', 'i': 'ī', 'u': 'ū', 'e': 'ē', 'o': 'ō'}
PUNCT = {'。': '.', '、': ',', '？': '?', '！': '!', '…': '…', '「': '"', '」': '"', '・': ' ', '〜': '~', '：': ':'}


def kata(s):
    return ''.join(chr(ord(c) + 0x60) if 'ぁ' <= c <= 'ゖ' else c for c in s)


def hira(s):
    return ''.join(chr(ord(c) - 0x60) if 'ァ' <= c <= 'ヶ' else c for c in s)


def morae(k):
    """Katakana cut into morae: キョ, ー, ッ, ン each count as one."""
    out = []
    for c in k:
        if c in 'ャュョァィゥェォゃゅょぁぃぅぇぉ' and out:
            out[-1] += c
        else:
            out.append(c)
    return out


def romaji_of(said, written):
    """Hepburn for one word. `said`: katakana as pronounced (UniDic pron: トーキョー, ワ for the particle
    は); `written`: katakana as spelled (トウキョウ), to keep ei and ii."""
    if len(said) != len(written):
        written = said
    out, k = '', 0
    while k < len(said):
        c = said[k]
        two = said[k:k + 2]
        if c == 'ー':
            w = written[k]
            last = out[-1] if out else ''
            if w in 'イ' and last in 'ei':
                out += 'i'
            elif last in MACRON:
                out = out[:-1] + MACRON[last]
            k += 1
            continue
        if c == 'ッ':
            nxt = romaji_of(said[k + 1:k + 3], written[k + 1:k + 3]) if k + 1 < len(said) else ''
            if nxt.startswith('ch'):
                out += 't'
            elif nxt and nxt[0] not in 'aiueoāīūēōn':
                out += nxt[0]
            k += 1
            continue
        if two in TWO:
            out += TWO[two]
            k += 2
            continue
        if k + 1 < len(said) and said[k + 1] in SMALL and c in SIMPLE:
            base = SIMPLE[c]
            v = SMALL[said[k + 1]]
            if base in ('shi', 'chi', 'ji'):
                out += base[:-1] + v
            else:
                out += base[:-1] + 'y' + v
            k += 2
            continue
        r = SIMPLE.get(c)
        if r is None:
            r = c if not re.match(f'[{JP}]', c) else ''
        if out.endswith('n') and out[-2:-1] != 'n' and k and said[k - 1] == 'ン' and r[:1] in ('a', 'i', 'u', 'e', 'o', 'y'):
            out += "'"
        out += r
        k += 1
    return out


def _tokens(text):
    out = []
    pos = 0
    # analyse each stretch between punctuation alone: 二、三 is two numbers, not one
    # (the analyser's nodes last only until its next call: copy what is needed first)
    words = [(w.surface, w.feature) for part in re.split('([、。！？!?,.\\s]+)', text) if part
             for w in TAGGER(part)]
    for s, f in words:
        at = text.find(s, pos)
        if at < 0:
            at = pos
        pos = at + len(s)
        said, written = getattr(f, 'pron', None), getattr(f, 'kana', None)
        if s in FIX:
            said, written = FIX[s]
        elif s == '人' and out and out[-1]['proper'] and f.pos1 == '接尾辞':
            said = written = 'ジン'
        if not said or said == '*':
            said = written = kata(s) if re.fullmatch('[぀-ヿー]+', s) else ''
        out.append({
            'surface': s, 'start': at, 'end': pos, 'said': said, 'written': written or said,
            'pos1': f.pos1, 'pos2': f.pos2, 'type': getattr(f, 'aType', '*'), 'lemma': getattr(f, 'lemma', ''),
            # names get a capital: written in kanji or katakana, more than one character
            'proper': f.pos2 == '固有名詞' and len(s) > 1 and not re.fullmatch('[\u3040-\u309f]+', s),
        })
    return out

def tokens(text):
    """The analyser's pieces, with FIX words of several pieces (二 + 本) merged into one."""
    toks = _tokens(text)
    for k, t in enumerate(toks):
        nxt = toks[k + 1]['surface'] if k + 1 < len(toks) else ''
        if t['surface'] == '何' and nxt in ('を', 'が', 'も', 'か'):
            t['said'] = t['written'] = 'ナニ'  # 何を nani o, 何も nani mo (何です is nan)
        if t['surface'] in CAPS:
            t['proper'] = True
    for word, (said, written) in FIX.items():
        if len(word) < 2:
            continue
        k = 0
        while k < len(toks):
            j, s = k, ''
            while j < len(toks) and len(s) < len(word):
                s += toks[j]['surface']
                j += 1
            if s == word and j - k > 1 and text[toks[k]['start']:toks[j - 1]['end']] == word:
                t = dict(toks[k], surface=word, end=toks[j - 1]['end'], said=said, written=written, pos1='名詞', pos2='普通名詞', type=str(PITCH_FIX.get(word, '*')), proper=word.startswith('日本') or word == '富士山')
                toks[k:j] = [t]
            k += 1
    return toks



VERBY = ('動詞', '形容詞', '助動詞')
COUNTERS = {'時', '分', '半', '円', '人', '歳', '才', '個', '枚', '本', '杯', '回', '階', '月', '日', '年', '週間', '時間', '分間', '曜日', 'つ', '番', '度', '万', '千', '百', '十', '番線', '号', '名'}
HELPERS = {'いる', 'ある', 'くださる', 'いく', '行く', 'くる', '来る', 'みる', '見る', 'おく', '置く', 'しまう', 'ござる', 'もらう', 'あげる', 'くれる', 'いただく'}


def groups(text):
    """The words of `text`, as the course groups them. Each: surface, start, end, said, written, toks."""
    toks = [t for t in tokens(text)]
    gs = []
    for t in toks:
        jp = bool(JP_RE.search(t['surface']))
        prev = gs[-1] if gs else None
        last = prev['toks'][-1] if prev else None
        join = False
        latin = re.compile('[A-Za-z0-9-]+')
        if prev and last and last['end'] == t['start'] and latin.fullmatch(t['surface']) and latin.fullmatch(last['surface']):
            join = True  # Wi-Fi
        elif prev and jp and last and JP_RE.search(last['surface']) and last['end'] == t['start']:
            if re.fullmatch('[ぁぃぅぇぉゃゅょァィゥェォャュョ]+', t['surface']):
                join = True  # にゅ, ひゃ: one sound, whatever the analyser says
            elif last['pos1'] == '接頭辞':
                join = True
            elif t['pos1'] == '接尾辞':
                join = True
            elif t['pos1'] == '助動詞' and last['pos1'] in VERBY and t['lemma'] not in ('です', 'だ'):
                join = True
            elif t['pos1'] == '助動詞' and t['lemma'] in ('です', 'だ') and last['pos1'] == '助動詞' and last['lemma'] in ('ない', 'たい'):
                join = False
            elif t['pos1'] == '助詞' and t['pos2'] == '接続助詞' and t['surface'] in ('て', 'で', 'ば', 'ちゃ', 'じゃ') and last['pos1'] in VERBY:
                join = True
            elif t['pos1'] == '動詞' and last['pos1'] == '動詞' and last['surface'][-1:] in 'いきしちにひみりぎじびぴえけせてねへめれげぜでべぺ' and t['lemma'] not in HELPERS and t['pos2'] == '非自立可能':
                join = True  # compound verbs (出かける is one token anyway)
            elif t['pos2'] == '数詞' and last['pos2'] == '数詞':
                join = True  # 二十五
            elif (last['pos2'] == '数詞' or last['surface'] == '何') and t['surface'] in COUNTERS:
                join = True  # 三時, 千円, 何時
            elif last['proper'] and t['surface'] in ('語', '人'):
                join = True  # 日本語, 日本人
            elif t['pos1'] == '形容詞' and t['lemma'] == '無い' and last['pos1'] in VERBY and last['surface'][-1:] in 'くでは':
                join = True  # 食べたくない
        if join:
            prev['toks'].append(t)
            prev['end'] = t['end']
            prev['surface'] = text[prev['start']:prev['end']]
        else:
            gs.append({'surface': t['surface'], 'start': t['start'], 'end': t['end'], 'toks': [t]})
    return gs


HONORIFIC = ('さん', 'くん', 'ちゃん', '様', 'さま')


def group_romaji(g):
    toks = g['toks']
    if not JP_RE.search(g['surface']):
        return ''.join(PUNCT.get(c, c) for c in g['surface'])
    # A name with -san: the two halves on their own, joined with a hyphen.
    if len(toks) > 1 and toks[-1]['surface'] in HONORIFIC and toks[-2]['proper']:
        head = dict(g, toks=toks[:-1])
        return group_romaji(head) + '-' + romaji_of(toks[-1]['said'], toks[-1]['written'])
    r = romaji_of(''.join(t['said'] for t in toks), ''.join(t['written'] for t in toks))
    if toks[0]['proper'] or (toks[0]['pos1'] == '接頭辞' and len(toks) > 1 and toks[1]['proper']):
        r = r[:1].upper() + r[1:]
    return r


def romanize(text):
    """Romaji of a whole text: one unit per word (see groups), punctuation kept."""
    if text in ALONE:
        return ALONE[text]
    gs = groups(text)
    out = ''
    for g in gs:
        jp = bool(JP_RE.search(g['surface'])) or bool(re.search('[A-Za-z0-9]', g['surface']))
        r = group_romaji(g)
        if not r.strip():
            continue
        if jp:
            if out and not out.endswith((' ', '"', '~')) or (out.endswith('"') and out.count('"') % 2 == 0):
                out += ' '
            out += r
        else:
            r = r.strip()
            if r == '"' and out.count('"') % 2 == 0 and out:
                out += ' "'
            else:
                out += r
    return re.sub(r'\s+', ' ', out).strip()


def reading(text):
    """Hiragana as written (the furigana of the whole text)."""
    return ''.join(hira(t['written']) if JP_RE.search(t['surface']) and t['written'] else t['surface'] for t in tokens(text))


def word_ends(text):
    """Character offsets where a word ends (each group's end)."""
    return {g['end'] for g in groups(text)}


def count_words(text):
    return max(1, sum(1 for g in groups(text) if JP_RE.search(g['surface'])))


def pitch(word):
    """[said morae (katakana), drop] for one content word (with お / ご in front, a suffix behind, and
    any particles after it: 花が): drop = the mora after which the pitch falls (0: it never falls in
    the word; a particle after it stays high). None if unknown."""
    toks = [t for t in tokens(word) if JP_RE.search(t['surface'])]
    core = [t for t in toks if t['pos1'] not in ('接頭辞', '助詞')]
    if not core or any(t['pos1'] == '助詞' for t in toks[:toks.index(core[-1])]):
        return None
    head = word[:core[-1]['end']] if len(core) > 1 else None
    if len(core) != 1 and not (head in PITCH_FIX):
        return None
    t = core[0]
    if t['surface'] in PITCH_FIX or head in PITCH_FIX:
        drop = PITCH_FIX.get(head) if head in PITCH_FIX else PITCH_FIX[t['surface']]
        pre = 0
    else:
        m = re.match(r'(\d+)', t['type'] or '')
        if not m:
            return None
        drop = int(m.group(1))
        pre = sum(len(morae(x['said'])) for x in toks if x['pos1'] == '接頭辞')
    said = ''.join(x['said'] for x in toks)
    if drop and pre:
        drop += pre
    return [said, drop]
