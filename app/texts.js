// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Japanese, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["営業中", null, "Open"],
    ["今日は休みです", null, "Closed today"],
    ["出口", null, "Exit"],
    ["トイレ", null, "Toilet"],
    ["薬局", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Emma introduces herself", kind: "An introduction", lines: [
    ["こんにちは！私の名前はエマです。", null, "Hello! My name is Emma."],
    ["東京に住んでいます。", null, "I live in Tokyo."],
    ["三十歳です。教師です。", null, "I'm thirty, and I'm a teacher."],
    ["結婚しています。子供が二人います。", null, "I'm married and I have two children."],
    ["音楽が好きです。", null, "I like music."],
  ], questions: [
    ["How old is Emma?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["こんにちは！遅れてすみません。", null, "Hi! Sorry, I'm late."],
    ["雨がたくさん降っています。", null, "It's raining a lot."],
    ["今、バスです。", null, "I'm on the bus."],
    ["十分後にカフェに着きます。", null, "I'll be at the café in ten minutes."],
    ["とてもおなかがすきました！また後で！", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["市場に行ってください。", null, "Please go to the market."],
    ["パンと牛乳と卵をください。", null, "We need bread, milk and eggs."],
    ["それから、トマトを一キロ。", null, "And a kilo of tomatoes."],
    ["魚は買わないでください。高すぎます。", null, "Don't buy fish: it's too expensive."],
    ["ありがとうございます！夜、会いましょう。", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Kyoto", kind: "A message", lines: [
    ["こんにちは！今、京都にいます。", null, "Hi! I'm in Kyoto now."],
    ["ここは初めてです。とてもきれいです。", null, "This is my first time here, and it's very beautiful."],
    ["昨日、美術館に行きました。", null, "Yesterday I went to the museum."],
    ["食べ物はとてもおいしいです。そして、安いです。", null, "The food is very good, and it's cheap."],
    ["明日は雨です。だから、ホテルにいます。", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["会いたいです！", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["こんにちは！今日は元気ですか？", null, "Hello, my dear! How are you today?"],
    ["お母さんから聞きました。熱がありますね。", null, "Your mum says you have a fever."],
    ["お茶を飲んで、たくさん寝てください。", null, "Drink tea and sleep a lot."],
    ["明日は会社に行かないでください。", null, "Don't go to work tomorrow."],
    ["毎日祈っています。", null, "I'm praying for you."],
    ["お大事に。神様の祝福がありますように。", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["ある日、花さんは市場に行きました。", null, "One day Hana went to the market."],
    ["突然、「私の財布はどこ？」と言いました。", null, "Suddenly she said: “Where is my wallet?”"],
    ["とても心配でした。", null, "She was very worried."],
    ["男の人が「これはあなたの財布ですか？」と言いました。", null, "A man said: “Is this your wallet?”"],
    ["「はい！ありがとうございます！」と花さんは言いました。", null, "“Yes! Thank you!” said Hana."],
    ["最後に、花さんはうれしかったです。「神様に感謝します！」", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Hana go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
