// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Japanese, romaji, meaning]   (romaji: null, from app/romaji.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['こんばんは。お元気ですか？', 'Good evening. Are you well?'], ['はい、元気です。ありがとうございます。', "Yes, I'm fine. Thank you."], ['おはよう！', 'Morning!'], ['ありがとう、また明日！', 'Thanks, see you tomorrow!']),
  S('getting-by', ['すみません、知りません。', "Sorry, I don't know."], ['英語が分かりません。', "I don't understand English."], ['日本語を話せますか？', 'Do you speak Japanese?'], ['もう一度、ゆっくりお願いします。', 'Once more, slowly, please.']),
  S('numbers', ['二十歳です。', "I'm twenty."], ['三つください。', 'Three, please.'], ['百二十', 'A hundred and twenty.'], ['五つありますか？', 'Are there five?']),
  S('money', ['三百円です。', "It's three hundred yen."], ['これは安いですね。', "This one is cheap, isn't it."], ['現金がありません。', "I don't have cash."], ['二千円？高いですね！', "Two thousand yen? That's expensive!"]),
  S('want-have-can', ['お茶は要りません。', "I don't need tea."], ['水はありますか？', 'Is there water?'], ['水を飲みたいです。', 'I want to drink water.'], ['日本に行きたいです。', 'I want to go to Japan.']),
  S('question-words', ['どこに行きますか？', 'Where are you going?'], ['これは誰ですか？', 'Who is this?'], ['どうして日本語を勉強しますか？', 'Why do you study Japanese?'], ['どれがいいですか？', 'Which one is good?']),
  S('cafe', ['お茶を二つください。', 'Two teas, please.'], ['このコーヒーはおいしいです。', 'This coffee is good.'], ['アイスでお願いします。', 'Iced, please.'], ['三人です。', 'Three people.']),
  S('food', ['魚が好きです。', 'I like fish.'], ['肉は食べません。', "I don't eat meat."], ['このラーメンはおいしいです！', 'This ramen is delicious!'], ['野菜をください。', 'Vegetables, please.']),
  S('market', ['りんごを五つください。', 'Five apples, please.'], ['パンはありますか？', 'Do you have bread?'], ['もっと小さいのはありますか？', 'Do you have a smaller one?'], ['これを二つ買います。', "I'll buy two of these."]),
  S('directions', ['ホテルはどこですか？', 'Where is the hotel?'], ['左に曲がって、まっすぐ行ってください。', 'Turn left and go straight on.'], ['遠いですか？', 'Is it far?'], ['銀行はあそこです。', 'The bank is over there.']),
  S('transport', ['バスで行きます。', "I'm going by bus."], ['明日、大阪に行きます。', "I'm going to Osaka tomorrow."], ['切符を二枚お願いします。', 'Two tickets, please.'], ['次の駅で降ります。', "I'm getting off at the next station."]),
  S('airport', ['仕事で来ました。', 'I came for work.'], ['二週間です。', 'Two weeks.'], ['イギリスから来ました。', "I'm from Britain."], ['出口はあそこです。', 'The exit is over there.']),
  S('hotel', ['朝ご飯は何時からですか？', 'From what time is breakfast?'], ['部屋の鍵がありません。', "I don't have the room key."], ['タオルをお願いします。', 'A towel, please.'], ['荷物はどこですか？', 'Where is my luggage?']),
  S('about-you', ['京都に住んでいます。', 'I live in Kyoto.'], ['私は学生です。', 'I am a student.'], ['日本人ですか？', 'Are you Japanese?'], ['英語を勉強しています。', "I'm learning English."]),
  S('family', ['兄が二人います。', 'I have two older brothers.'], ['妹は学生です。', 'My younger sister is a student.'], ['お父さんは先生ですか？', 'Is your father a teacher?'], ['子供はいません。', "I don't have children."]),
  S('free-time', ['映画が好きですか？', 'Do you like films?'], ['サッカーはあまり好きじゃないです。', "I don't really like football."], ['一緒に飲みに行きましょう。', "Let's go for a drink together."], ['週末は忙しいです。', "I'm busy at the weekend."]),
  S('days', ['明日は土曜日です。', 'Tomorrow is Saturday.'], ['毎日お茶を飲みます。', 'I drink tea every day.'], ['来週、京都に行きます。', "I'm going to Kyoto next week."], ['昨日は日曜日でした。', 'Yesterday was Sunday.']),
  S('telling-time', ['八時に会いましょう。', "Let's meet at eight."], ['今、九時半です。', "It's half past nine now."], ['午後二時です。', "It's two p.m."], ['何時に行きますか？', 'What time are you going?']),
  S('weather', ['今日は寒いですね。', "It's cold today, isn't it."], ['明日は雪ですか？', 'Will it snow tomorrow?'], ['春が好きです。', 'I like spring.'], ['傘がありますか？', 'Do you have an umbrella?']),
  S('feelings', ['昨日は楽しかったです。', 'Yesterday was fun.'], ['ちょっと眠いです。', "I'm a bit sleepy."], ['とても悲しいです。', "I'm very sad."], ['おなかがすきましたか？', 'Are you hungry?']),
  S('health', ['頭が少し痛いです。', 'My head hurts a little.'], ['病院はどこですか？', 'Where is the hospital?'], ['薬をください。', 'Medicine, please.'], ['熱がありますか？', 'Do you have a fever?']),
  S('phone', ['田中さんはいますか？', 'Is Tanaka there?'], ['後でメッセージを送ります。', "I'll send a message later."], ['電話番号を教えてください。', 'Please tell me your phone number.'], ['また後でかけます。今、忙しいです。', "I'll call back later. I'm busy now."]),
  S('city', ['公園はどこですか？', 'Where is the park?'], ['この近くに銀行はありますか？', 'Is there a bank near here?'], ['あの神社はきれいですね。', "That shrine is beautiful, isn't it."], ['駅は混んでいます。', 'The station is crowded.']),
  S('faith', ['毎日祈ります。', 'I pray every day.'], ['聖書を読みます。', 'I read the Bible.'], ['神様は私を愛しています。', 'God loves me.'], ['教会はどこですか？', 'Where is the church?']),
  S('reactions', ['本当にすごいですね！', "That's really amazing!"], ['そうですか。面白いですね。', "Is that so? Interesting."], ['もちろん、いいですよ。', 'Of course, sure.'], ['たぶん、そう思います。', 'Maybe. I think so.']),
  S('home', ['きれいな部屋ですね。', 'What a lovely room.'], ['お風呂はどこですか？', 'Where is the bath?'], ['台所はあそこです。', 'The kitchen is over there.'], ['行ってきます。また明日！', "I'm off. See you tomorrow!"]),
  S('problems', ['携帯がありません！', "My phone is gone!"], ['警察はどこですか？', 'Where are the police?'], ['気をつけてください。', 'Please be careful.'], ['すみません、間違えました。', "Sorry, I made a mistake."]),
  S('opinions', ['日本語は難しいと思います。', 'I think Japanese is difficult.'], ['これが一番いいと思います。', 'I think this one is the best.'], ['私もそう思います。', 'I think so too.'], ['簡単じゃないです。', "It isn't easy."]),
  S('work', ['明日は会議があります。', "There's a meeting tomorrow."], ['今日は残業します。', "I'm working overtime today."], ['会社は東京です。', 'The company is in Tokyo.'], ['上司は優しいです。', 'My boss is kind.']),
  S('describing', ['この部屋は大きいですね。', "This room is big, isn't it."], ['新しい車です。', "It's a new car."], ['あまり高くないです。', "It isn't very expensive."], ['とても静かです。', "It's very quiet."]),
  S('past', ['昨日、映画を見ました。', 'Yesterday I watched a film.'], ['ラーメンを食べました。', 'I ate ramen.'], ['どこに行きましたか？', 'Where did you go?'], ['何も買いませんでした。', "I didn't buy anything."]),
  S('future', ['来年、日本に行くつもりです。', "I'm planning to go to Japan next year."], ['明日は何もしません。', "I'm not doing anything tomorrow."], ['いつか富士山に登りたいです。', 'Someday I want to climb Mount Fuji.'], ['今年の夏は忙しいです。', "This summer I'm busy."]),
  S('doing-now', ['今、テレビを見ています。', "I'm watching TV now."], ['駅で待っています。', "I'm waiting at the station."], ['友達と話しています。', "I'm talking with a friend."], ['雨が降っていますか？', 'Is it raining?']),
  S('comparing', ['東京は京都より大きいです。', 'Tokyo is bigger than Kyoto.'], ['すしが一番好きです。', 'I like sushi best.'], ['コーヒーのほうがいいです。', "I'd prefer coffee."], ['日本語は英語より難しいです。', 'Japanese is harder than English.']),
  S('connectors', ['お茶とコーヒーをください。', 'Tea and coffee, please.'], ['私も行きます。', "I'm going too."], ['高いですが、いいです。', "It's expensive, but good."], ['疲れたので、寝ます。', "I'm tired, so I'm going to bed."]),
  S('story', ['去年、京都に行きました。', 'Last year I went to Kyoto.'], ['山に登りました。', 'I climbed a mountain.'], ['それから、すしを食べました。', 'Then I ate sushi.'], ['友達ができました。', 'I made a friend.']),
];

// The romaji comes from app/romaji.js (app/lang.js: romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
