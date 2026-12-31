// =========================================================================
// 📚 恩恩專屬滾動式學習題庫＆10 大階段音樂／進化武器設定檔
// 目前版本：115 學年度第一學期期末考・恩恩實戰錯題特訓整合版（二橋國小一年級）
// 整合來源（2026/12/30 媽媽上傳真實作業＋考卷＋聯絡簿）：
//   1. 國語聽寫作業簿 8 頁全部紅圈字與注音（這是／分啊／誰的／你我／青蛙／陪玩／秋千／朋友／
//      看到／找好／開心／裡外／早晚／又是／有心／走在／說開／外向ㄨㄞˋ／從頭／一朵ㄉㄨㄛˇ／小路）
//   2. 二橋國小國語科第一、二課考試卷全數錯題（改錯字、詞語辨析、疑問語氣、課文理解、
//      語句重組、動詞辨識、照樣短語與造句、閱讀測驗《一舉兩得的好事》4 題）
//   3. 一上數學第 9 單元（第 19 回《時鐘大地震》＋第 20 回《白雪公主的一天》看時鐘與順序）
//   4. 英語聯絡簿（Write S K O W T 大小寫與單字發音＋Super Starter 1 單字句型）
// =========================================================================

// 當前題庫學期中繼資料（供系統檢查是否到期提醒媽媽更新題庫）
const QUIZ_TERM_META = {
  termId: "115-1-final-v4-l9",                    // 本期題庫編號（換版時保留武器與鑰匙，刷新闖關進度）
  gameSeasonTitle: "星際能源解鎖大冒險",          // 顯示給小朋友看的純遊戲賽季名稱（不出現學校考試字樣！）
  parentScopeLabel: "二橋國小一上＋美語L9特訓版（聽寫8頁＋1-2課考卷＋時鐘＋L9 Vv Ww Xx）", // 僅於家長控制台顯示
  nextReviewDate: "2027-02-18",                   // 下次滾動更新提醒日（一下開學滿一週，避開春節連假）
  parentPin: "6570",                              // 家長解鎖／管理密碼（給媽媽延長時間或重設今日時數用）
  dailyLimitSeconds: 600                          // 每日預設遊玩上限：600 秒（10 分鐘）
};

// =========================================================================
// 🔥 恩恩專屬實戰錯題特訓庫（42 題｜涵蓋全部作業紅圈、65分考卷錯題、時鐘圖解、英文SKOWT）
// 說明：主線每 5 關自動優先抽考未攻克的題目，首頁「⚡ 密碼特訓」也可隨時 5 題刷鑰匙練習！
// =========================================================================
const ENEN_WEAKNESS_DRILL_BANK = [
  // -------------------- A. 國語聽寫作業簿 8 頁全部紅圈字詞（18 題） --------------------
  {
    id: "d_zh_zheshi",
    subject: "國語",
    cat: "zh_char",
    tag: "🎧 聽寫特訓",
    mode: "listen",
    prompt: "🎧 聽聲音挑國字：「（　）是我的書包。」",
    speech: "這是我的書包！請挑出國字，這！",
    options: ["這", "送", "進", "過"],
    answer: 0,
    hint: "「這」裡面是一個「言」字，外面是辵字底「辶」喔！"
  },
  {
    id: "d_zh_fena",
    subject: "國語",
    cat: "zh_char",
    tag: "🎧 聽寫特訓",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「大家一起來（　）！」",
    speech: "大家一起來分啊！請挑出詞語，分啊！",
    options: ["分啊", "公啊", "分阿", "八啊"],
    answer: 0,
    hint: "「分」是八下面一個刀；語氣詞「啊」左邊有一個口字旁喔！"
  },
  {
    id: "d_zh_sheide",
    subject: "國語",
    cat: "zh_char",
    tag: "🎧 聽寫特訓",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「這枝筆是（　）？」",
    speech: "這枝筆是誰的？請挑出詞語，誰的！",
    options: ["誰的", "推的", "難的", "誰白"],
    answer: 0,
    hint: "問人是「誰」會開口說話，所以左邊是「言」字旁，「的」左邊是白、右邊是勺！"
  },
  {
    id: "d_zh_niwo",
    subject: "國語",
    cat: "zh_char",
    tag: "🎧 聽寫特訓",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「（　）都是好朋友。」",
    speech: "你我都是好朋友！請挑出詞語，你我！",
    options: ["你我", "他我", "妳找", "你找"],
    answer: 0,
    hint: "「你」左邊是單人旁「亻」，右邊是「尔」喔！"
  },
  {
    id: "d_zh_qingwa",
    subject: "國語",
    cat: "zh_char",
    tag: "🎧 聽寫特訓",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「池塘裡有一隻小（　）。」",
    speech: "池塘裡有一隻小青蛙！請挑出詞語，青蛙！",
    options: ["青蛙", "清娃", "青娃", "晴蛙"],
    answer: 0,
    hint: "「青」下面是「月」，「蛙」是小動物所以左邊是虫字旁＋兩個土！"
  },
  {
    id: "d_zh_peiwan",
    subject: "國語",
    cat: "zh_char",
    tag: "🎧 聽寫特訓",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「謝謝你來（　）！」",
    speech: "謝謝你來陪玩！請挑出詞語，陪玩！",
    options: ["陪玩", "部玩", "陪完", "倍玩"],
    answer: 0,
    hint: "「陪」左邊是耳朵旁「阝」＋立＋口；「玩」左邊是王字旁＋元！"
  },
  {
    id: "d_zh_qiujian",
    subject: "國語",
    cat: "zh_char",
    tag: "🎧 聽寫特訓",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「公園裡可以盪（　）。」",
    speech: "公園裡可以盪秋千！請挑出詞語，秋千！",
    options: ["秋千", "和千", "秋干", "伙千"],
    answer: 0,
    hint: "「秋」左邊是「禾」、右邊是「火」；「千」上面是撇不是平橫喔！"
  },
  {
    id: "d_zh_pengyou",
    subject: "國語",
    cat: "zh_char",
    tag: "🎧 聽寫特訓",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「我和好（　）一起玩。」",
    speech: "我和好朋友一起玩！請挑出詞語，朋友！",
    options: ["朋友", "明友", "朋左", "服友"],
    answer: 0,
    hint: "兩個「月」肩並肩在一起就是好「朋」友的「朋」！"
  },
  {
    id: "d_zh_kandao",
    subject: "國語",
    cat: "zh_char",
    tag: "🎧 聽寫特訓",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「我（　）一隻蝴蝶！」",
    speech: "我看到一隻蝴蝶！請挑出詞語，看到！",
    options: ["看到", "着到", "看倒", "省到"],
    answer: 0,
    hint: "把手舉在眼睛「目」上面就是「看」；「到」左邊是至、右邊是立刀旁「刂」！"
  },
  {
    id: "d_zh_zhaohao",
    subject: "國語",
    cat: "zh_char",
    tag: "🎧 聽寫特訓",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「躲貓貓要（　）朋友。」",
    speech: "躲貓貓要找好朋友！請挑出詞語，找好！",
    options: ["找好", "我好", "拍好", "找女"],
    answer: 0,
    hint: "用手去「找」東西，左邊是提手旁「扌」、右邊是「戈」喔！"
  },
  {
    id: "d_zh_kaixin",
    subject: "國語",
    cat: "zh_char",
    tag: "🎧 聽寫特訓",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「大家玩得好（　）！」",
    speech: "大家玩得好開心！請挑出詞語，開心！",
    options: ["開心", "關心", "門心", "開必"],
    answer: 0,
    hint: "大「門」裡面放一個「开」，把門打開就會很「開」心！"
  },
  {
    id: "d_zh_liwai",
    subject: "國語",
    cat: "zh_char",
    tag: "🎧 聽寫特訓",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「教室（　）都很乾淨。」",
    speech: "教室裡外都很乾淨！請挑出詞語，裡外！",
    options: ["裡外", "理外", "裡處", "禮外"],
    answer: 0,
    hint: "特別記起來！「裡」左邊是衣字旁「衤」（有兩點！），右邊是「里」！"
  },
  {
    id: "d_zh_zaowan",
    subject: "國語",
    cat: "zh_char",
    tag: "🎧 聽寫特訓",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「（　）都要記得刷牙。」",
    speech: "早晚都要記得刷牙！請挑出詞語，早晚！",
    options: ["早晚", "草晚", "早免", "日免"],
    answer: 0,
    hint: "「早」上面是日、下面是十；「晚」左邊也是日、右邊是免！"
  },
  {
    id: "d_zh_youshi",
    subject: "國語",
    cat: "zh_char",
    tag: "🎧 聽寫特訓",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「今天（　）好天氣！」",
    speech: "今天又是好天氣！請挑出詞語，又是！",
    options: ["又是", "有是", "右是", "友是"],
    answer: 0,
    hint: "「又」代表再一次（又是晴天），跟「有」東西不一樣喔！"
  },
  {
    id: "d_zh_youxin",
    subject: "國語",
    cat: "zh_char",
    tag: "🎧 聽寫特訓",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「你真是個（　）的孩子。」",
    speech: "你真是個有心的孩子！請挑出詞語，有心！",
    options: ["有心", "又心", "右心", "友心"],
    answer: 0,
    hint: "擁有東西或「有心」要用「有」（上面一橫一撇，下面是月）！"
  },
  {
    id: "d_zh_zouzai",
    subject: "國語",
    cat: "zh_char",
    tag: "🎧 聽寫特訓",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「我（　）前面帶路。」",
    speech: "我走在前面帶路！請挑出詞語，走在！",
    options: ["走在", "左在", "走左", "是在"],
    answer: 0,
    hint: "「走」上面是土；「在」裡面是一豎一土，不要跟「左」（裡面是工）搞混喔！"
  },
  {
    id: "d_zh_shuokai",
    subject: "國語",
    cat: "zh_char",
    tag: "🎧 聽寫特訓",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「有誤會要（　）才不會生氣。」",
    speech: "有誤會要說開才不會生氣！請挑出詞語，說開！",
    options: ["說開", "話開", "說關", "誰開"],
    answer: 0,
    hint: "「說」左邊是言字旁、右邊是「兌」；「開」是門裡面一個开！"
  },
  {
    id: "d_zh_waixiang",
    subject: "國語",
    cat: "zh_char",
    tag: "🎧 聽寫特訓",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「他很活潑，個性很（　）。」",
    speech: "他很活潑，個性很外向！請挑出詞語，外向！",
    options: ["外向", "處向", "外問", "外同"],
    answer: 0,
    hint: "「外」左邊是夕、右邊是卜；「向」上面有一撇，裡面是一個口！"
  },
  {
    id: "d_zh_congtou",
    subject: "國語",
    cat: "zh_char",
    tag: "🎧 聽寫特訓",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「積木倒了，我們（　）再蓋。」",
    speech: "積木倒了，我們從頭再蓋！請挑出詞語，從頭！",
    options: ["從頭", "徒頭", "從豆", "走頭"],
    answer: 0,
    hint: "「從」裡面有兩個人跟著走；「頭」左邊是豆、右邊是頁！"
  },
  {
    id: "d_zh_xiaolu",
    subject: "國語",
    cat: "zh_char",
    tag: "🎧 聽寫特訓",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「花園裡有一條（　）。」",
    speech: "花園裡有一條小路！請挑出詞語，小路！",
    options: ["小路", "小各", "小足", "少路"],
    answer: 0,
    hint: "用腳走路，所以「路」的左邊有一個足字旁「⻊」，右邊是「各」！"
  },

  // -------------------- B. 作業簿紅圈注音特訓（4 題：重點打擊 外ㄨㄞˋ、朵ㄉㄨㄛˇ、從ㄘㄨㄥˊ、誰ㄕㄟˊ） --------------------
  {
    id: "d_zy_wai",
    subject: "國語",
    cat: "zh_zhuyin",
    tag: "🎧 注音特訓",
    mode: "listen",
    prompt: "🎧 聽聽看：「外」向的「外」，注音是哪一個？",
    speech: "外向的外，裡外的外！請挑出正確的注音！",
    options: ["ㄨㄞˋ", "ㄨㄢˋ", "ㄨㄟˋ", "ㄨㄤˋ"],
    answer: 0,
    hint: "張大嘴唸唸看：ㄨ～ㄞˋ，外（四聲）！是 ㄞ 不是 ㄢ 喔！"
  },
  {
    id: "d_zy_duo",
    subject: "國語",
    cat: "zh_zhuyin",
    tag: "🎧 注音特訓",
    mode: "listen",
    prompt: "🎧 聽聽看：一「朵」花的「朵」，注音是哪一個？",
    speech: "一朵花的朵！請挑出正確的注音！",
    options: ["ㄉㄨㄛˇ", "ㄉㄛˇ", "ㄉㄨㄛˋ", "ㄊㄨㄛˇ"],
    answer: 0,
    hint: "不能漏掉中間的「ㄨ」喔！ㄉ～ㄨ～ㄛˇ，三聲朵！"
  },
  {
    id: "d_zy_cong",
    subject: "國語",
    cat: "zh_zhuyin",
    tag: "🎧 注音特訓",
    mode: "listen",
    prompt: "🎧 聽聽看：「從」頭的「從」，注音是哪一個？",
    speech: "從頭的從！請挑出正確的注音！",
    options: ["ㄘㄨㄥˊ", "ㄔㄨㄥˊ", "ㄗㄨㄥˊ", "ㄘㄥˊ"],
    answer: 0,
    hint: "「從」不用捲舌喔！是 ㄘ～ㄨㄥˊ（二聲）！"
  },
  {
    id: "d_zy_shei",
    subject: "國語",
    cat: "zh_zhuyin",
    tag: "🎧 注音特訓",
    mode: "listen",
    prompt: "🎧 聽聽看：「誰」的書包？「誰」的注音是哪一個？",
    speech: "這是誰的誰！請挑出正確的注音！",
    options: ["ㄕㄟˊ", "ㄙㄟˊ", "ㄕㄨㄟˇ", "ㄕㄟˇ"],
    answer: 0,
    hint: "「誰」要捲舌而且是二聲：ㄕ～ㄟˊ！"
  },

  // -------------------- C. 二橋國小第一、二課考卷全數錯題（13 題） --------------------
  {
    id: "d_ex_gai",
    subject: "國語",
    cat: "zh_exam",
    tag: "🔍 找錯字",
    mode: "text",
    prompt: "改錯字：「妹妹一『哥』人在畫圖。」錯字「哥」要改成哪個字？",
    speech: "妹妹一哥人在畫圖，錯字哥要改成哪一個國字？",
    options: ["個", "各", "歌", "這"],
    answer: 0,
    hint: "數人數的時候要用「一個人的個」（亻＋固）喔！"
  },
  {
    id: "d_ex_c2",
    subject: "國語",
    cat: "zh_exam",
    tag: "🧩 詞語密碼",
    mode: "text",
    prompt: "「爺爺要我陪他出去□□□。」哪一個詞語【不能】填進去？",
    speech: "爺爺要我陪他出去空格，下面哪一個詞語不能填進去？",
    options: ["拍一拍", "看一看", "跑一跑", "走一走"],
    answer: 0,
    hint: "出去可以走一走、跑一跑、看一看，但不會說「出去拍一拍」喔！"
  },
  {
    id: "d_ex_c4",
    subject: "國語",
    cat: "zh_exam",
    tag: "❓ 語氣密碼",
    mode: "text",
    prompt: "下面哪一個句子有【疑問（發問）】的語氣？",
    speech: "下面哪一個句子有疑問發問的語氣？",
    options: ["這是誰的？", "這是我的。", "這是你的。", "這是他的。"],
    answer: 0,
    hint: "問不知道是「誰的」才有疑問語氣，結尾還會加上問號「？」喔！"
  },
  {
    id: "d_ex_c5",
    subject: "國語",
    cat: "zh_exam",
    tag: "📖 課文密碼",
    mode: "text",
    prompt: "《拍拍手》這一課裡，小朋友玩拍手遊戲時怎麼拍？",
    speech: "拍拍手這一課裡，小朋友玩拍手遊戲的時候，會怎麼樣拍？",
    options: ["左右上下都要拍", "只拍右邊三下", "只拍左邊三下", "不用拍手"],
    answer: 0,
    hint: "想想課文：「上上下下，左左右右，拍拍手！」所以左右上下都要拍！"
  },
  {
    id: "d_ex_c6",
    subject: "國語",
    cat: "zh_exam",
    tag: "💡 禮貌密碼",
    mode: "text",
    prompt: "遇到下面哪一種事情，我們【不應該】拍手？",
    speech: "遇到下面哪一種事情，我們不應該拍手？",
    options: ["同學傷心時", "表演精采時", "有人上臺領獎時", "歡迎新同學時"],
    answer: 0,
    hint: "同學傷心難過時要溫柔安慰他，不可以拍手喔！"
  },
  {
    id: "d_ex_c8",
    subject: "國語",
    cat: "zh_exam",
    tag: "📖 課文密碼",
    mode: "text",
    prompt: "《這是誰的》課文最後說「多了一個，這是誰的？」是什麼意思？",
    speech: "這是誰的課文最後說，多了一個，這是誰的？這句話是什麼意思？",
    options: ["每人分到三個，多了一個沒人拿", "積木剛好分完", "每個人都分到四個", "有一個人少拿了一個"],
    answer: 0,
    hint: "課文裡你三個、我三個、他三個，分完九個後還多出一個沒人拿喔！"
  },
  {
    id: "d_ex_c9",
    subject: "國語",
    cat: "zh_exam",
    tag: "🧩 句子重組",
    mode: "text",
    prompt: "下面哪一個句子的語句順序是【正確】的？",
    speech: "下面哪一個句子的語句順序是正確的？",
    options: ["這是誰的鉛筆？", "鉛筆這是誰的？", "誰的鉛筆這是？", "這是鉛筆誰的？"],
    answer: 0,
    hint: "唸唸看最順口的一句：「這是＋誰的＋鉛筆？」！"
  },
  {
    id: "d_ex_c10",
    subject: "國語",
    cat: "zh_exam",
    tag: "⚡ 動作密碼",
    mode: "text",
    prompt: "「你拍拍，他也拍。」這句話裡哪個字表示【動作】？",
    speech: "你拍拍，他也拍，這句話裡的哪一個字表示動作？",
    options: ["拍", "你", "他", "也"],
    answer: 0,
    hint: "「你」和「他」都是人，只有「拍」是用手做出來的動作喔！"
  },
  {
    id: "d_ex_phrase",
    subject: "國語",
    cat: "zh_exam",
    tag: "✍️ 照樣短語",
    mode: "text",
    prompt: "照樣配對：「（拍拍）（手）」，下面哪一組格式最正確？",
    speech: "照著拍拍手的樣子寫短語，下面哪一組最正確？",
    options: ["（點點）（頭）", "（高高）（大）", "（你我）（他）", "（早晚）（吃）"],
    answer: 0,
    hint: "秘訣：前面是「疊字動作」，後面是「身體部位」，所以「點點頭」或「揮揮手」最棒！"
  },
  {
    id: "d_ex_sent",
    subject: "國語",
    cat: "zh_exam",
    tag: "✍️ 照樣造句",
    mode: "text",
    prompt: "照樣造句：「你（拍拍），他也（拍）。」下面哪一句寫對了？",
    speech: "照著你拍拍他也拍的樣子造句，下面哪一句寫對了？",
    options: ["你跳跳，他也跳。", "你我，他也吃。", "你手，他也拍。", "你拍拍，我也看。"],
    answer: 0,
    hint: "注意看喔！前面是兩個一樣的動作「跳跳」，後面也要配同一個動作「跳」！"
  },
  {
    id: "d_ex_read1",
    subject: "國語",
    cat: "zh_exam",
    tag: "📚 故事密碼",
    mode: "text",
    prompt: "故事《一舉兩得的好事》：爸爸每天陪我走到公車站，請問我怎麼上學？",
    speech: "爸爸每天會陪我一起走路到公車站，看著我上公車才放心離開。請問故事裡的我怎樣上學？",
    options: ["爸爸陪我走到公車站再搭公車", "爸爸開車接送", "媽媽開車接送", "我自己走路上學"],
    answer: 0,
    hint: "故事第一句有說：爸爸每天陪我走到公車站，看著我上公車喔！"
  },
  {
    id: "d_ex_read2",
    subject: "國語",
    cat: "zh_exam",
    tag: "📚 故事密碼",
    mode: "text",
    prompt: "故事《一舉兩得的好事》：爸爸說陪你邊走邊聊天又能健身，他為什麼不開車？",
    speech: "爸爸笑著說，開車雖然方便，但我更喜歡陪你邊走邊聊天，而且又可以健身！請問爸爸為什麼不開車？",
    options: ["喜歡陪我邊走邊聊天又能健身", "因為開車很麻煩", "因為爸爸沒時間", "因為家裡沒有車"],
    answer: 0,
    hint: "爸爸很珍惜陪孩子一起走路聊天、又能強健身體的時光喔！"
  },
  {
    id: "d_ex_read3",
    subject: "國語",
    cat: "zh_exam",
    tag: "📚 故事密碼",
    mode: "text",
    prompt: "故事《一舉兩得的好事》：為什麼「我」覺得自己很幸福？",
    speech: "聽了爸爸的話，我才真正感受到，有爸爸媽媽的陪伴真幸福！請問為什麼我覺得自己很幸福？",
    options: ["因為有爸爸媽媽的陪伴", "因為有哥哥姐姐陪伴", "因為爸爸給我零用錢", "因為媽媽買新衣服"],
    answer: 0,
    hint: "故事最後一句寫著：「有爸爸、媽媽的陪伴，真幸福！」"
  },

  // -------------------- D. 數學第 9 單元《時鐘大地震》＋《白雪公主的一天》看時鐘特訓（5 題） --------------------
  {
    id: "d_clk_1230",
    subject: "數學",
    cat: "math_clock",
    tag: "⏰ 時鐘大地震",
    mode: "text",
    clock: { h: 12, m: 30 },
    prompt: "看時鐘：短針在 12 和 1 中間，長針指著 6，現在是幾點？",
    speech: "看看時鐘，短針在 12 和 1 中間，長針指著 6，現在是幾點？",
    options: ["12 點半", "1 點半", "12 點鐘", "6 點鐘"],
    answer: 0,
    hint: "長針指著 6 是「半」，短針剛走過 12 還沒到 1，所以是 12 點半！"
  },
  {
    id: "d_clk_630",
    subject: "數學",
    cat: "math_clock",
    tag: "⏰ 時鐘大地震",
    mode: "text",
    clock: { h: 6, m: 30 },
    prompt: "看時鐘：短針在 6 和 7 中間，長針指著 6，現在是幾點？",
    speech: "看看時鐘，短針在 6 和 7 中間，長針指著 6，現在是幾點？",
    options: ["6 點半", "7 點半", "6 點鐘", "12 點半"],
    answer: 0,
    hint: "短針剛過 6 還沒到 7，長針在 6，合起來就是 6 點半！"
  },
  {
    id: "d_clk_830",
    subject: "數學",
    cat: "math_clock",
    tag: "⏰ 白雪公主",
    mode: "text",
    clock: { h: 8, m: 30 },
    prompt: "小矮人出門工作囉！看看時鐘，現在是上午幾點？",
    speech: "小矮人出門工作囉，看看時鐘，短針在 8 和 9 中間，長針指著 6，現在是上午幾點？",
    options: ["8 點半", "9 點半", "8 點鐘", "6 點半"],
    answer: 0,
    hint: "短針在 8 和 9 中間、長針指著 6，就是 8 點半！"
  },
  {
    id: "d_clk_230",
    subject: "數學",
    cat: "math_clock",
    tag: "⏰ 白雪公主",
    mode: "text",
    clock: { h: 2, m: 30 },
    prompt: "看看時鐘：短針在 2 和 3 中間，長針指著 6，是下午幾點？",
    speech: "看看時鐘，短針在 2 和 3 中間，長針指著 6，是下午幾點？",
    options: ["2 點半", "3 點半", "2 點鐘", "6 點鐘"],
    answer: 0,
    hint: "短針剛走過 2 還沒到 3，長針指著 6 就是 2 點半！"
  },
  {
    id: "d_clk_order",
    subject: "數學",
    cat: "math_clock",
    tag: "⏰ 先後順序",
    mode: "text",
    prompt: "上午 7 點吃早餐、中午 12 點聊天、下午 5 點回家，哪件事【最早】發生？",
    speech: "上午 7 點吃早餐、中午 12 點聊天、下午 5 點回家，哪一件事最早發生？",
    options: ["上午 7 點吃早餐", "中午 12 點聊天", "下午 5 點回家", "一樣早"],
    answer: 0,
    hint: "一天是從「上午 → 中午 → 下午」照順序排的，上午 7 點最早喔！"
  },

  // -------------------- E. 英語聯絡簿（Write S K O W T ＋ TS Lesson 9 Vv/Ww/Xx 單字句型與 P.54 聽辨！） --------------------
  {
    id: "d_en_S",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 字母特訓",
    mode: "listen",
    prompt: "🎧 聽發音挑對的英文單字（字母 S）！",
    speech: "S, sun, sun",
    speechLang: "en-US",
    options: ["☀️ sun", "🐯 tiger", "⌚ watch", "🐙 octopus"],
    answer: 0,
    hint: "S is for sun！發 /s/ 的音，溫暖的太陽！"
  },
  {
    id: "d_en_K",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 字母特訓",
    mode: "listen",
    prompt: "🎧 聽發音挑對的英文單字（字母 K）！",
    speech: "K, key, key",
    speechLang: "en-US",
    options: ["🔑 key", "☀️ sun", "🐙 octopus", "🐯 tiger"],
    answer: 0,
    hint: "K is for key！發 /k/ 的音，就是我們遊戲裡的金鑰匙！"
  },
  {
    id: "d_en_O",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 字母特訓",
    mode: "listen",
    prompt: "🎧 聽發音挑對的英文單字（字母 O）！",
    speech: "O, octopus, octopus",
    speechLang: "en-US",
    options: ["🐙 octopus", "🔑 key", "⌚ watch", "☀️ sun"],
    answer: 0,
    hint: "O is for octopus！圓圓的大頭小章魚！"
  },
  {
    id: "d_en_W",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 L9 單字",
    mode: "listen",
    prompt: "🎧 聽發音挑出 L9 單字（Ww）！",
    speech: "W, w, watch, watch",
    speechLang: "en-US",
    options: ["⌚ watch", "🐋 whale", "🐺 wolf", "💧 water"],
    answer: 0,
    hint: "W, w, watch！戴在手腕上看時間的手錶！"
  },
  {
    id: "d_en_T",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 字母特訓",
    mode: "listen",
    prompt: "🎧 聽發音挑對的英文單字（字母 T）！",
    speech: "T, tiger, tiger",
    speechLang: "en-US",
    options: ["🐯 tiger", "⌚ watch", "🐙 octopus", "🔑 key"],
    answer: 0,
    hint: "T is for tiger！帥氣的小老虎！"
  },
  {
    id: "d_l9_vacuum",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 L9 韻文",
    mode: "listen",
    prompt: "🎧 聽 L9 韻文：「V, v, ______. Clean! Clean!」是哪個單字？",
    speech: "V, v, vacuum. Clean! Clean!",
    speechLang: "en-US",
    options: ["🧹 vacuum", "💧 water", "🪓 ax", "📦 box"],
    answer: 0,
    hint: "課本 P.49 韻文：V, v, vacuum（吸塵器）. Clean! Clean!"
  },
  {
    id: "d_l9_water",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 L9 韻文",
    mode: "listen",
    prompt: "🎧 聽 L9 韻文：「W, w, ______. Flow! Flow!」是哪個單字？",
    speech: "W, w, water. Flow! Flow!",
    speechLang: "en-US",
    options: ["💧 water", "🧹 vacuum", "🚐 van", "🦊 fox"],
    answer: 0,
    hint: "課本 P.49 韻文：W, w, water（水）. Flow! Flow!"
  },
  {
    id: "d_l9_ax_end",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 L9 韻文",
    mode: "listen",
    prompt: "🎧 聽 L9 韻文：「Ax ends in __! Chop! Chop!」ax 的結尾是哪個字母？",
    speech: "Ax ends in X! Chop! Chop!",
    speechLang: "en-US",
    options: ["X", "V", "W", "S"],
    answer: 0,
    hint: "課本 P.49：ax（斧頭）的尾巴結尾字母是 X（/ks/ 的音）喔！"
  },
  {
    id: "d_l9_vampire",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 L9 單字",
    mode: "listen",
    prompt: "🎧 聽發音挑出 L9 單字（Vv）！",
    speech: "vampire, vampire",
    speechLang: "en-US",
    options: ["🧛 vampire", "💐 vase", "🚐 van", "🐺 wolf"],
    answer: 0,
    hint: "V, v, vampire！披著黑色披風的小吸血鬼！"
  },
  {
    id: "d_l9_vase",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 L9 單字",
    mode: "listen",
    prompt: "🎧 聽發音挑出 L9 單字（Vv）！",
    speech: "vase, vase",
    speechLang: "en-US",
    options: ["💐 vase", "🧛 vampire", "🚐 van", "⌚ watch"],
    answer: 0,
    hint: "V, v, vase！用來插滿漂亮花朵的花瓶！"
  },
  {
    id: "d_l9_van",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 L9 單字",
    mode: "listen",
    prompt: "🎧 聽發音挑出 L9 單字（Vv）！",
    speech: "van, van",
    speechLang: "en-US",
    options: ["🚐 van", "💐 vase", "🐋 whale", "📦 box"],
    answer: 0,
    hint: "V, v, van！課本裡那台黃色的廂型車！"
  },
  {
    id: "d_l9_whale",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 L9 單字",
    mode: "listen",
    prompt: "🎧 聽發音挑出 L9 單字（Ww）！",
    speech: "whale, whale",
    speechLang: "en-US",
    options: ["🐋 whale", "🐺 wolf", "⌚ watch", "🦊 fox"],
    answer: 0,
    hint: "W, w, whale！在大海裡游的超大隻鯨魚！"
  },
  {
    id: "d_l9_wolf",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 L9 單字",
    mode: "listen",
    prompt: "🎧 聽發音挑出 L9 單字（Ww）！",
    speech: "wolf, wolf",
    speechLang: "en-US",
    options: ["🐺 wolf", "🦊 fox", "🐋 whale", "🧛 vampire"],
    answer: 0,
    hint: "W, w, wolf！在森林裡嗷嗚叫的大野狼！"
  },
  {
    id: "d_l9_fox",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 L9 單字",
    mode: "listen",
    prompt: "🎧 聽發音挑出 L9 結尾是 X 的單字！",
    speech: "fox, fox",
    speechLang: "en-US",
    options: ["🦊 fox", "📦 box", "🪓 ax", "🐺 wolf"],
    answer: 0,
    hint: "fox（狐狸）最後一個字母是 X，發出 /ks/ 的音喔！"
  },
  {
    id: "d_l9_box",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 L9 單字",
    mode: "listen",
    prompt: "🎧 聽發音挑出 L9 結尾是 X 的單字！",
    speech: "box, box",
    speechLang: "en-US",
    options: ["📦 box", "🦊 fox", "🪓 ax", "🚐 van"],
    answer: 0,
    hint: "box（紙箱／盒子）結尾也是字母 X 喔！"
  },
  {
    id: "d_l9_vw_circle",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 L9 聽辨",
    mode: "listen",
    prompt: "🎧 聽單字挑開頭字母：vase（花瓶）開頭是哪個字母？",
    speech: "vase, vase",
    speechLang: "en-US",
    options: ["V", "W", "X", "S"],
    answer: 0,
    hint: "唸 vase 時上排牙齒輕咬下嘴唇發出 /v/，是字母 V 喔！"
  },
  {
    id: "d_l9_p54_d",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 P.54 錯題",
    mode: "listen",
    prompt: "🎧 仔細聽字母發音，挑出正確的小寫字母（P.54 練習）！",
    speech: "D, d, dog, d",
    speechLang: "en-US",
    options: ["d", "f", "p", "g"],
    answer: 0,
    hint: "唸 D /d/ 的音！小寫 d 的圓肚子朝左邊，別跟 f 或 p 搞混喔！"
  }
];

// =========================================================================
// 10 大階段完整配置（每階段 5 關，共 50 關；每階段配 1 首恩恩歌單＋進化神槍＋5 題測驗）
// 已將恩恩最常錯的聽寫紅圈字、考卷觀念題、SVG 真實時鐘圖與英文 SKOWT 直接升級進主線！
// =========================================================================
const CAMPAIGN_STAGES = [
  {
    stage: 1,
    waveStart: 1,
    waveEnd: 5,
    title: "第 1 大關・彈珠起飛",
    stagePerk: "🔫 彈珠神槍進化啟動",
    music: {
      title: "星期五晚上", artist: "Energy",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/77/c1/e1/77c1e1ea-3dfc-a443-3ae1-a6c605c29221/mzaf_10129747841768085775.plus.aac.p.m4a",
      itunesQuery: "星期五晚上 Energy", itunesCountry: "TW"
    },
    gunId: "water_pistol",
    meleeId: "wood_sword",
    unlockWeapon: "marble",
    baseEnemyCount: 12,
    maxConcurrent: 7,
    questions: [
      {
        id: "q1",
        subject: "數學",
        tag: "⚡ 數字密碼",
        mode: "text",
        prompt: "算算看：3 + 4 = ？",
        speech: "算算看，3 加 4 等於多少？",
        options: ["6", "7", "8", "9"],
        answer: 1,
        hint: "用手指數數看：3 之後再數 4 下，4、5、6、7！"
      },
      {
        id: "q2",
        subject: "國語",
        tag: "🎧 聲波密碼",
        mode: "listen",
        prompt: "🎧 聽聲音挑詞語：「（　）我的小書包。」",
        speech: "這是我的小書包！請挑出詞語，這是！",
        options: ["這是", "送是", "這走", "過是"],
        answer: 0,
        hint: "「這」裡面是言＋外面辶；「是」上面是日喔！"
      },
      {
        id: "q3",
        subject: "數學",
        tag: "⏰ 時光密碼",
        mode: "text",
        clock: { h: 2, m: 0 },
        prompt: "看看時鐘：短針指著 2，長針指著 12，現在是幾點？",
        speech: "看看時鐘，短針指著 2，長針指著 12，現在是幾點？",
        options: ["12 點鐘", "2 點鐘", "2 點半", "6 點鐘"],
        answer: 1,
        hint: "長針指著 12 就是整點，看短針指著 2 就是 2 點鐘！"
      },
      {
        id: "q4",
        subject: "國語",
        tag: "❓ 語氣密碼",
        mode: "text",
        prompt: "下面哪一個句子有【疑問】的語氣？",
        speech: "下面哪一個句子有疑問的語氣？",
        options: ["這是我的。", "這是你的。", "這是誰的？", "這是他的。"],
        answer: 2,
        hint: "問不知道是「誰的」才有疑問語氣，結尾配問號「？」喔！"
      },
      {
        id: "q5",
        subject: "英語",
        tag: "🌍 星際暗號",
        mode: "listen",
        prompt: "🎧 聽英文發音，挑出對的字母單字！",
        speech: "S, sun, sun",
        speechLang: "en-US",
        options: ["☀️ sun", "🐜 ant", "🐱 cat", "🐶 dog"],
        answer: 0,
        hint: "S is for sun！高掛天空的太陽！"
      }
    ]
  },
  {
    stage: 2,
    waveStart: 6,
    waveEnd: 10,
    title: "第 2 大關・電球守護",
    stagePerk: "⚡ 新增武器：旋風守護電球",
    music: {
      title: "APT.", artist: "ROSÉ & Bruno Mars",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7a/15/38/7a1538f3-f41a-a2eb-0f24-8eb6712ee043/mzaf_7740628412097685267.plus.aac.p.m4a",
      itunesQuery: "APT ROSE Bruno Mars", itunesCountry: "TW"
    },
    gunId: "rainbow_shotgun",
    meleeId: "light_saber",
    unlockWeapon: "orbs",
    baseEnemyCount: 18,
    maxConcurrent: 10,
    questions: [
      {
        id: "q6",
        subject: "數學",
        tag: "⚡ 數字密碼",
        mode: "text",
        prompt: "算算看：9 - 4 = ？",
        speech: "算算看，9 減 4 等於多少？",
        options: ["4", "5", "6", "3"],
        answer: 1,
        hint: "伸出 9 根手指，收起 4 根，還剩下幾根呢？"
      },
      {
        id: "q7",
        subject: "國語",
        tag: "🎧 聲波密碼",
        mode: "listen",
        prompt: "🎧 聽聲音挑詞語：「這枝筆是（　）？」",
        speech: "這枝筆是誰的？請挑出詞語，誰的！",
        options: ["推的", "誰的", "左的", "右的"],
        answer: 1,
        hint: "問人是「誰」會開口說話，所以左邊有言字旁「言」喔！"
      },
      {
        id: "q8",
        subject: "數學",
        tag: "⏰ 時光密碼",
        mode: "text",
        clock: { h: 12, m: 30 },
        prompt: "看看時鐘：短針在 12 和 1 中間，長針指著 6，是幾點？",
        speech: "看看時鐘，短針在 12 和 1 中間，長針指著 6，現在是幾點？",
        options: ["1 點半", "12 點半", "12 點鐘", "6 點鐘"],
        answer: 1,
        hint: "長針指著 6 是「半」，短針剛過 12 還沒到 1，就是 12 點半！"
      },
      {
        id: "q9",
        subject: "國語",
        tag: "🎧 聲波密碼",
        mode: "listen",
        prompt: "🎧 聽聽看：「外」向的注音是哪一個？",
        speech: "外向的外，裡外的外！請挑出正確的注音！",
        options: ["ㄨㄢˋ", "ㄨㄞˋ", "ㄨㄤˋ", "ㄨㄟˋ"],
        answer: 1,
        hint: "唸唸看：ㄨ～ㄞˋ，外！是 ㄞ 不是 ㄢ 喔！"
      },
      {
        id: "q10",
        subject: "英語",
        tag: "🌍 星際暗號",
        mode: "listen",
        prompt: "🎧 聽英文發音，挑出正確的單字！",
        speech: "K, key, key",
        speechLang: "en-US",
        options: ["🐦 bird", "🔑 key", "🐜 ant", "🍎 apple"],
        answer: 1,
        hint: "K is for key！打怪就能拿到的金鑰匙！"
      }
    ]
  },
  {
    stage: 3,
    waveStart: 11,
    waveEnd: 15,
    title: "第 3 大關・天雷轟擊",
    stagePerk: "⚡ 新增武器：天雷連鎖閃電",
    music: {
      title: "Try Everything", artist: "Shakira（動物方城市）",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/28/c8/2d/28c82d58-fe60-4517-a0da-e322fe96e979/mzaf_16490713264143380765.plus.aac.p.m4a",
      itunesQuery: "Try Everything Shakira", itunesCountry: "US"
    },
    gunId: "lightning_laser",
    meleeId: "thunder_spear",
    unlockWeapon: "lightning",
    baseEnemyCount: 25,
    maxConcurrent: 13,
    questions: [
      {
        id: "q11",
        subject: "數學",
        tag: "⚡ 數字密碼",
        mode: "text",
        prompt: "算算看：6 + 4 = ？",
        speech: "算算看，6 加 4 等於多少？",
        options: ["9", "10", "8", "11"],
        answer: 1,
        hint: "6 和 4 是好朋友，合起來剛好是 10！"
      },
      {
        id: "q12",
        subject: "國語",
        tag: "🔍 找錯字",
        mode: "text",
        prompt: "改錯字：「妹妹一『哥』人在畫圖。」要改成哪個國字？",
        speech: "妹妹一哥人在畫圖，錯字哥要改成哪一個國字？",
        options: ["個", "各", "歌", "這"],
        answer: 0,
        hint: "「一個人」要用單人旁的「個」喔！"
      },
      {
        id: "q13",
        subject: "數學",
        tag: "⚡ 數字密碼",
        mode: "text",
        prompt: "算算看：10 - 3 = ？",
        speech: "算算看，10 減 3 等於多少？",
        options: ["6", "7", "8", "5"],
        answer: 1,
        hint: "10 可以分成 3 和 7，所以 10 減 3 等於 7！"
      },
      {
        id: "q14",
        subject: "國語",
        tag: "🧩 句子重組",
        mode: "text",
        prompt: "下面哪一個句子的順序是【正確】的？",
        speech: "下面哪一個句子的順序是正確的？",
        options: ["這是誰的鉛筆？", "鉛筆這是誰的？", "誰的鉛筆這是？", "這是鉛筆誰的？"],
        answer: 0,
        hint: "唸唸看最順口的一句：「這是誰的鉛筆？」！"
      },
      {
        id: "q15",
        subject: "英語",
        tag: "🌍 星際暗號",
        mode: "listen",
        prompt: "🎧 聽英文發音，挑出正確單字！",
        speech: "O, octopus, octopus",
        speechLang: "en-US",
        options: ["☕ cup", "🐙 octopus", "🐶 dog", "🦆 duck"],
        answer: 1,
        hint: "O is for octopus！八隻腳的小章魚！"
      }
    ]
  },
  {
    stage: 4,
    waveStart: 16,
    waveEnd: 20,
    title: "第 4 大關・急凍超進化",
    stagePerk: "❄️ 全武器免費 ＋1 級進化",
    music: {
      title: "Soda Pop", artist: "Saja Boys（KPop Demon Hunters）",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9c/77/47/9c77475f-bbd8-a691-d45e-b759a8a52912/mzaf_7746732510469093884.plus.aac.p.m4a",
      itunesQuery: "Soda Pop Saja Boys", itunesCountry: "US"
    },
    gunId: "frost_rifle",
    meleeId: "frost_cleaver",
    baseEnemyCount: 32,
    maxConcurrent: 16,
    questions: [
      {
        id: "q16",
        subject: "數學",
        tag: "⚡ 拆解密碼",
        mode: "text",
        prompt: "9 可以分成 4 和幾？",
        speech: "9 可以分成 4 和幾？",
        options: ["3", "4", "5", "6"],
        answer: 2,
        hint: "4 再加上 5，剛好就會變成 9 喔！"
      },
      {
        id: "q17",
        subject: "國語",
        tag: "🎧 聲波密碼",
        mode: "listen",
        prompt: "🎧 聽聽看：一「朵」花的注音是哪一個？",
        speech: "一朵花的朵！請挑出正確的注音！",
        options: ["ㄉㄛˇ", "ㄉㄨㄛˇ", "ㄊㄨㄛˇ", "ㄉㄨㄛˋ"],
        answer: 1,
        hint: "別忘了中間的「ㄨ」！ㄉ～ㄨ～ㄛˇ，三聲朵！"
      },
      {
        id: "q18",
        subject: "數學",
        tag: "⏰ 時光密碼",
        mode: "text",
        clock: { h: 6, m: 30 },
        prompt: "看看時鐘：短針在 6 和 7 中間，長針指著 6，是幾點？",
        speech: "看看時鐘，短針在 6 和 7 中間，長針指著 6，現在是幾點？",
        options: ["7 點半", "6 點鐘", "6 點半", "12 點半"],
        answer: 2,
        hint: "長針指著 6 是「半」，短針剛過 6 還沒到 7，所以是 6 點半！"
      },
      {
        id: "q19",
        subject: "國語",
        tag: "🎧 聲波密碼",
        mode: "listen",
        prompt: "🎧 聽聲音挑詞語：「謝謝你來（　）！」",
        speech: "謝謝你來陪玩！請挑出詞語，陪玩！",
        options: ["陪玩", "青蛙", "大門", "小路"],
        answer: 0,
        hint: "「陪」左邊是耳朵旁「阝」，「玩」左邊是王字旁喔！"
      },
      {
        id: "q20",
        subject: "英語",
        tag: "🌍 星際暗號",
        mode: "listen",
        prompt: "🎧 聽英文發音，挑出正確單字！",
        speech: "W, watch, watch",
        speechLang: "en-US",
        options: ["🦆 duck", "🐦 bird", "⌚ watch", "👦 boy"],
        answer: 2,
        hint: "W is for watch！看時間的手錶！"
      }
    ]
  },
  {
    stage: 5,
    waveStart: 21,
    waveEnd: 25,
    title: "第 5 大關・龍炎飛彈",
    stagePerk: "🐉 新增武器：龍炎追蹤飛彈",
    music: {
      title: "Kiss the Sky", artist: "Maren Morris（荒野機器人）",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/52/a5/08/52a50887-d678-7b18-66ae-a585c0a50adf/mzaf_12999812326881063451.plus.aac.p.m4a",
      itunesQuery: "Kiss the Sky Maren Morris", itunesCountry: "US"
    },
    gunId: "candy_bazooka",
    meleeId: "twin_saber",
    unlockWeapon: "missile",
    baseEnemyCount: 42,
    maxConcurrent: 19,
    questions: [
      {
        id: "q21",
        subject: "數學",
        tag: "⚡ 數字密碼",
        mode: "text",
        prompt: "19 往後再多數 1 個是多少？",
        speech: "19 往後再多數 1 個是多少？",
        options: ["18", "20", "21", "10"],
        answer: 1,
        hint: "17、18、19，下一個整十就是 20！"
      },
      {
        id: "q22",
        subject: "國語",
        tag: "⚡ 動作密碼",
        mode: "text",
        prompt: "「你拍拍，他也拍。」哪一個字表示【動作】？",
        speech: "你拍拍，他也拍，這句話裡的哪一個字表示動作？",
        options: ["你", "拍", "他", "也"],
        answer: 1,
        hint: "「你、他」都是人，只有「拍」是用手做出來的動作！"
      },
      {
        id: "q23",
        subject: "數學",
        tag: "⚡ 數字密碼",
        mode: "text",
        prompt: "算算看：8 - 5 = ？",
        speech: "算算看，8 減 5 等於多少？",
        options: ["2", "3", "4", "5"],
        answer: 1,
        hint: "8 拿走 5，還剩下 3 喔！"
      },
      {
        id: "q24",
        subject: "國語",
        tag: "🎧 聲波密碼",
        mode: "listen",
        prompt: "🎧 聽聽看：「青」蛙的注音是哪一個？",
        speech: "青蛙的青！請挑出正確的注音！",
        options: ["ㄑㄧㄣ", "ㄑㄧㄥ", "ㄐㄧㄥ", "ㄒㄧㄥ"],
        answer: 1,
        hint: "青蛙的「青」是後鼻音 ㄥ：ㄑㄧㄥ！"
      },
      {
        id: "q25",
        subject: "英語",
        tag: "🌍 星際暗號",
        mode: "listen",
        prompt: "🎧 聽英文發音，挑出正確單字！",
        speech: "T, tiger, tiger",
        speechLang: "en-US",
        options: ["🥚 egg", "🐟 fish", "🐯 tiger", "🪭 fan"],
        answer: 2,
        hint: "T is for tiger！威風凜凜的小老虎！"
      }
    ]
  },
  {
    stage: 6,
    waveStart: 26,
    waveEnd: 30,
    title: "第 6 大關・四武齊發",
    stagePerk: "⚡ 全武器火力再超進化",
    music: {
      title: "Superman", artist: "倪子岡",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e7/33/e6/e733e62a-1890-4505-c57c-42b27d059cd4/mzaf_5840924708711719496.plus.aac.p.m4a",
      itunesQuery: "Superman 倪子岡", itunesCountry: "TW"
    },
    gunId: "unicorn_blaster",
    meleeId: "dragon_katana",
    baseEnemyCount: 52,
    maxConcurrent: 22,
    questions: [
      {
        id: "q26",
        subject: "數學",
        tag: "⚡ 數字密碼",
        mode: "text",
        prompt: "2 個「十」和 5 個「一」合起來是多少？",
        speech: "2 個十和 5 個一合起來是多少？",
        options: ["52", "25", "15", "20"],
        answer: 1,
        hint: "2 個十是 20，再加 5 個一就是 25！"
      },
      {
        id: "q27",
        subject: "國語",
        tag: "🎧 聲波密碼",
        mode: "listen",
        prompt: "🎧 聽聲音挑詞語：「教室（　）都很乾淨。」",
        speech: "教室裡外都很乾淨！請挑出詞語，裡外！",
        options: ["理外", "裡外", "裡處", "禮外"],
        answer: 1,
        hint: "「裡」左邊是衣字旁「衤」（有兩點！），右邊是「里」喔！"
      },
      {
        id: "q28",
        subject: "數學",
        tag: "🌟 冒險任務",
        mode: "text",
        prompt: "你有 10 元，買糖花掉 3 元，還剩幾元？",
        speech: "你有 10 元，買糖花掉 3 元，還剩下幾元？",
        options: ["13 元", "6 元", "7 元", "8 元"],
        answer: 2,
        hint: "花掉錢變少了，用減法：10 減 3 等於 7！"
      },
      {
        id: "q29",
        subject: "國語",
        tag: "💡 禮貌密碼",
        mode: "text",
        prompt: "遇到下面哪一種事情，我們【不應該】拍手？",
        speech: "遇到下面哪一種事情，我們不應該拍手？",
        options: ["表演精采時", "同學傷心時", "有人領獎時", "歡迎新同學時"],
        answer: 1,
        hint: "同學傷心難過時要安慰他，不可以拍手喔！"
      },
      {
        id: "q30",
        subject: "英語",
        tag: "🌍 L9 星際暗號",
        mode: "listen",
        prompt: "🎧 聽 L9 韻文：「V, v, ______. Clean! Clean!」挑出對的單字！",
        speech: "V, v, vacuum. Clean! Clean!",
        speechLang: "en-US",
        options: ["💧 water", "🧹 vacuum", "🪓 ax", "🦊 fox"],
        answer: 1,
        hint: "V, v, vacuum（吸塵器）. Clean! Clean!"
      }
    ]
  },
  {
    stage: 7,
    waveStart: 31,
    waveEnd: 35,
    title: "第 7 大關・流星轟炸",
    stagePerk: "🌠 新增武器：星空彩虹流星雨",
    music: {
      title: "稻香", artist: "周杰倫",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/af/d8/da/afd8daa7-b2aa-fb44-b4e0-258ad25187f5/mzaf_18323630198043973445.plus.aac.p.m4a",
      itunesQuery: "稻香 周杰倫", itunesCountry: "TW"
    },
    gunId: "star_minigun",
    meleeId: "star_scythe",
    unlockWeapon: "meteor",
    baseEnemyCount: 64,
    maxConcurrent: 24,
    questions: [
      {
        id: "q31",
        subject: "數學",
        tag: "⏰ 時光密碼",
        mode: "text",
        clock: { h: 8, m: 0 },
        prompt: "看看時鐘：短針指著 8，長針指著 12，現在是幾點？",
        speech: "看看時鐘，短針指著 8，長針指著 12，現在是幾點鐘？",
        options: ["12 點鐘", "8 點鐘", "8 點半", "6 點鐘"],
        answer: 1,
        hint: "長針指著 12 就是整點，看短針指著 8 就是 8 點鐘！"
      },
      {
        id: "q32",
        subject: "國語",
        tag: "🧩 詞語密碼",
        mode: "text",
        prompt: "「爺爺要我陪他出去□□□。」哪一個【不能】填進去？",
        speech: "爺爺要我陪他出去空格，哪一個詞語不能填進去？",
        options: ["看一看", "拍一拍", "跑一跑", "走一走"],
        answer: 1,
        hint: "出去走一走、跑一跑、看一看都可以，但不會說「出去拍一拍」喔！"
      },
      {
        id: "q33",
        subject: "數學",
        tag: "⚡ 數字密碼",
        mode: "text",
        prompt: "下面哪一個數字最大？",
        speech: "19、23、28、26，哪一個數字最大？",
        options: ["19", "23", "28", "26"],
        answer: 2,
        hint: "先比十位再比個位，28 是最大的！"
      },
      {
        id: "q34",
        subject: "國語",
        tag: "🎧 聲波密碼",
        mode: "listen",
        prompt: "🎧 聽聲音挑詞語：「今天（　）好天氣！」",
        speech: "今天又是好天氣！請挑出詞語，又是！",
        options: ["有是", "又是", "右是", "友是"],
        answer: 1,
        hint: "再一次要用「又」（又是好天氣），不要跟「有」搞混喔！"
      },
      {
        id: "q35",
        subject: "英語",
        tag: "🌍 L9 星際暗號",
        mode: "listen",
        prompt: "🎧 聽 L9 單字發音，挑出正確的單字！",
        speech: "wolf, wolf",
        speechLang: "en-US",
        options: ["🦊 fox", "🐺 wolf", "🐋 whale", "💐 vase"],
        answer: 1,
        hint: "W, w, wolf！森林裡的大野狼！"
      }
    ]
  },
  {
    stage: 8,
    waveStart: 36,
    waveEnd: 40,
    title: "第 8 大關・護盾無雙",
    stagePerk: "🛡️ 能量護盾＋全武器進化",
    music: {
      title: "Bling-Bang-Bang-Born", artist: "Creepy Nuts",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5c/54/5e/5c545e9a-c8ca-c673-f85d-a74b14c2c882/mzaf_2313943576213161760.plus.aac.p.m4a",
      itunesQuery: "Bling-Bang-Bang-Born Creepy Nuts", itunesCountry: "JP"
    },
    gunId: "railgun",
    meleeId: "dragon_greatsword",
    baseEnemyCount: 76,
    maxConcurrent: 26,
    questions: [
      {
        id: "q36",
        subject: "數學",
        tag: "⏰ 時光密碼",
        mode: "text",
        clock: { h: 3, m: 30 },
        prompt: "看看時鐘：短針在 3 和 4 中間，長針指著 6，是幾點？",
        speech: "看看時鐘，短針在 3 和 4 中間，長針指著 6，現在是幾點？",
        options: ["4 點半", "3 點鐘", "3 點半", "6 點鐘"],
        answer: 2,
        hint: "長針指著 6 是「半」，短針剛過 3 還沒到 4，所以是 3 點半！"
      },
      {
        id: "q37",
        subject: "國語",
        tag: "🎧 聲波密碼",
        mode: "listen",
        prompt: "🎧 聽聲音挑詞語：「（　）都要記得刷牙。」",
        speech: "早晚都要記得刷牙！請挑出詞語，早晚！",
        options: ["早晚", "草晚", "早免", "日免"],
        answer: 0,
        hint: "「早」上面是日、「晚」左邊也是日，都跟太陽時間有關！"
      },
      {
        id: "q38",
        subject: "數學",
        tag: "⚡ 數字密碼",
        mode: "text",
        prompt: "算算看：5 + 5 = ？",
        speech: "算算看，5 加 5 等於多少？",
        options: ["8", "9", "10", "0"],
        answer: 2,
        hint: "兩隻手加起來，5 加 5 等於 10！"
      },
      {
        id: "q39",
        subject: "國語",
        tag: "🎧 聲波密碼",
        mode: "listen",
        prompt: "🎧 聽聲音挑國字：「路邊開了一（　）白花。」",
        speech: "路邊開了一朵白花！請挑出國字，朵！",
        options: ["隻", "朵", "條", "本"],
        answer: 1,
        hint: "數花的時候用「朵」：一朵花（上面是几，下面是木）！"
      },
      {
        id: "q40",
        subject: "英語",
        tag: "🌍 L9 星際暗號",
        mode: "listen",
        prompt: "🎧 聽 L9 韻文：「Ax ends in __! Chop! Chop!」結尾是哪個字母？",
        speech: "Ax ends in X! Chop! Chop!",
        speechLang: "en-US",
        options: ["X", "V", "W", "S"],
        answer: 0,
        hint: "ax（斧頭）的結尾字母是 X 喔！"
      }
    ]
  },
  {
    stage: 9,
    waveStart: 41,
    waveEnd: 45,
    title: "第 9 大關・極光掃射",
    stagePerk: "🌈 新增武器：360° 極光掃射雷射",
    music: {
      title: "Golden", artist: "HUNTR/X（KPop Demon Hunters）",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4a/9d/a1/4a9da1c4-096f-8f45-4a3b-c883c45ca451/mzaf_3059921854949935161.plus.aac.p.m4a",
      itunesQuery: "Golden HUNTR/X", itunesCountry: "US"
    },
    gunId: "dragon_cannon",
    meleeId: "phoenix_sword",
    unlockWeapon: "laser",
    baseEnemyCount: 90,
    maxConcurrent: 28,
    questions: [
      {
        id: "q41",
        subject: "數學",
        tag: "⚡ 數字密碼",
        mode: "text",
        prompt: "照順序填：26、27、（　）、29",
        speech: "照順序填填看，26、27、多少、29？",
        options: ["25", "28", "30", "24"],
        answer: 1,
        hint: "27 接著往下數一個就是 28！"
      },
      {
        id: "q42",
        subject: "國語",
        tag: "✍️ 照樣造句",
        mode: "text",
        prompt: "照樣造句：「你（拍拍），他也（拍）。」哪一句寫對了？",
        speech: "照著你拍拍他也拍的樣子造句，下面哪一句寫對了？",
        options: ["你我，他也吃。", "你跳跳，他也跳。", "你手，他也拍。", "你拍拍，我也看。"],
        answer: 1,
        hint: "前後要配同一個動作喔：「你跳跳，他也跳。」！"
      },
      {
        id: "q43",
        subject: "數學",
        tag: "⏰ 白雪公主",
        mode: "text",
        clock: { h: 1, m: 30 },
        prompt: "看看時鐘：短針在 1 和 2 中間，長針指著 6，現在是幾點？",
        speech: "看看時鐘，短針在 1 和 2 中間，長針指著 6，現在是幾點？",
        options: ["2 點半", "1 點鐘", "1 點半", "6 點鐘"],
        answer: 2,
        hint: "短針剛走過 1 還沒到 2，長針指著 6 就是 1 點半！"
      },
      {
        id: "q44",
        subject: "國語",
        tag: "🎧 聲波密碼",
        mode: "listen",
        prompt: "🎧 聽聽看：「走」在前面的「走」，注音是哪一個？",
        speech: "走在前面的走！請挑出正確的注音！",
        options: ["ㄓㄡˇ", "ㄗㄡˇ", "ㄘㄡˇ", "ㄗㄨㄛˇ"],
        answer: 1,
        hint: "走路的「走」不用捲舌，是 ㄗㄡˇ！"
      },
      {
        id: "q45",
        subject: "英語",
        tag: "🌍 L9 星際暗號",
        mode: "listen",
        prompt: "🎧 聽發音挑出 L9 單字（結尾是 X）！",
        speech: "fox, fox",
        speechLang: "en-US",
        options: ["📦 box", "🪓 ax", "🦊 fox", "🚐 van"],
        answer: 2,
        hint: "fox（狐狸）最後一個字母是 X 喔！"
      }
    ]
  },
  {
    stage: 10,
    waveStart: 46,
    waveEnd: 50,
    title: "第 10 大關・六武割草王者",
    stagePerk: "👑 六把武器全開・終極無雙",
    music: {
      title: "Zoo", artist: "Shakira（動物方城市 2）",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4e/80/c1/4e80c137-3efd-8051-6a8b-47831fccb1db/mzaf_17520220544889564927.plus.aac.p.m4a",
      itunesQuery: "Zoo Shakira Zootopia", itunesCountry: "US"
    },
    gunId: "cosmic_king_cannon",
    meleeId: "rainbow_genesis_sword",
    baseEnemyCount: 105,
    maxConcurrent: 30,
    questions: [
      {
        id: "q46",
        subject: "數學",
        tag: "⏰ 時光密碼",
        mode: "text",
        clock: { h: 10, m: 0 },
        prompt: "看看時鐘：短針指著 10，長針指著 12，現在是幾點？",
        speech: "看看時鐘，短針指著 10，長針指著 12，現在是幾點鐘？",
        options: ["12 點鐘", "10 點鐘", "10 點半", "2 點鐘"],
        answer: 1,
        hint: "長針指著 12 是整點，看短針指著 10 就是 10 點鐘！"
      },
      {
        id: "q47",
        subject: "國語",
        tag: "📚 故事密碼",
        mode: "text",
        prompt: "故事《一舉兩得的好事》：為什麼爸爸喜歡走路陪我上學？",
        speech: "故事一舉兩得的好事裡，為什麼爸爸喜歡走路陪我上學？",
        options: ["能邊走邊聊天又能健身", "因為家裡沒有車", "因為想省公車錢", "因為開車會遲到"],
        answer: 0,
        hint: "邊走邊聊天又能強健身體，這就是「一舉兩得」的好事喔！"
      },
      {
        id: "q48",
        subject: "數學",
        tag: "⏰ 先後順序",
        mode: "text",
        prompt: "上午 8 點半出門、中午 12 點吃飯、下午 2 點半午休，哪件事【最後】發生？",
        speech: "上午 8 點半出門、中午 12 點吃飯、下午 2 點半午休，哪一件事最後發生？",
        options: ["上午 8 點半出門", "中午 12 點吃飯", "下午 2 點半午休", "一樣晚"],
        answer: 2,
        hint: "一天照著「上午 → 中午 → 下午」前進，所以下午 2 點半最後發生！"
      },
      {
        id: "q49",
        subject: "國語",
        tag: "🎧 聲波密碼",
        mode: "listen",
        prompt: "🎧 聽聲音挑詞語：「積木倒了，我們（　）再蓋！」",
        speech: "積木倒了，我們從頭再蓋！請挑出詞語，從頭！",
        options: ["從頭", "小路", "外向", "說開"],
        answer: 0,
        hint: "重新開始就是「從頭」（兩人跟著走的從＋豆頁頭）！"
      },
      {
        id: "q50",
        subject: "英語",
        tag: "🌍 星際暗號",
        mode: "listen",
        prompt: "🎧 聽到 Here you are.（給你），要回什麼？",
        speech: "Here you are.",
        speechLang: "en-US",
        options: ["Thank you.", "It's a dog.", "What's this?", "Goodbye!"],
        answer: 0,
        hint: "收到東西要有禮貌說「謝謝你」：Thank you.！"
      }
    ]
  }
];

// 備用萬用熱血歌曲（萬一某首音訊來源異常時自動接棒）
const FALLBACK_TRACK = {
  title: "Soda Pop",
  artist: "Saja Boys（KPop Demon Hunters）",
  videoId: "983bBbJx0Mk"
};

// =========================================================================
// 🚀 同題型延伸類似題庫（64 題｜當恩恩單輪答對 > 4 題或連續全對時，依現有題型自動派發全新類似內容！）
// 設計原則：完全延續恩恩目前二橋國小一年級 7 大題型，但更換全新語境、近形干擾項、純看時鐘與微進階思考，
//          讓單輪首次答對率自然維持在 3～4 題的黃金學習區，不落入反覆全對失去挑戰感！
// =========================================================================
const ENEN_EXTENDED_SIMILAR_BANK = [
  // -------------------- A. 國語聽寫近形／同音字詞延伸（12 題） --------------------
  {
    id: "sim_zh_char_1",
    subject: "國語",
    cat: "zh_char",
    tag: "🌟 詞語進階",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「我每天早起（　）去上學。」",
    speech: "我每天早起走路去上學！請挑出詞語，走路！",
    options: ["走路", "左路", "走各", "是路"],
    answer: 0,
    hint: "用腳「走」「路」，「走」上面是土，「路」左邊是足字旁喔！"
  },
  {
    id: "sim_zh_char_2",
    subject: "國語",
    cat: "zh_char",
    tag: "🌟 詞語進階",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「過馬路前要先看（　）兩邊。」",
    speech: "過馬路前要先看左右兩邊！請挑出詞語，左右！",
    options: ["左右", "在右", "左有", "石右"],
    answer: 0,
    hint: "記住口訣：「左」裡面是「工」，「右」裡面是「口」喔！"
  },
  {
    id: "sim_zh_char_3",
    subject: "國語",
    cat: "zh_char",
    tag: "🌟 詞語進階",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「離開教室時要記得（　）。」",
    speech: "離開教室時要記得關門！請挑出詞語，關門！",
    options: ["關門", "開門", "天門", "關問"],
    answer: 0,
    hint: "把門合起來是「關門」，注意不要跟「開門」搞混喔！"
  },
  {
    id: "sim_zh_char_4",
    subject: "國語",
    cat: "zh_char",
    tag: "🌟 詞語進階",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「今天的（　）好適合去公園玩！」",
    speech: "今天的晴天好適合去公園玩！請挑出詞語，晴天！",
    options: ["晴天", "青天", "清天", "睛天"],
    answer: 0,
    hint: "有太陽才是「晴」天，所以左邊是「日」字旁喔！"
  },
  {
    id: "sim_zh_char_5",
    subject: "國語",
    cat: "zh_char",
    tag: "🌟 詞語進階",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「（　）放假，大家一起去公園！」",
    speech: "明天放假，大家一起去公園！請挑出詞語，明天！",
    options: ["明天", "朋天", "名天", "明大"],
    answer: 0,
    hint: "「明」左邊是日、右邊是月，不要看成兩個月的「朋」喔！"
  },
  {
    id: "sim_zh_char_6",
    subject: "國語",
    cat: "zh_char",
    tag: "🌟 詞語進階",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「上課的時候不可以亂（　）。」",
    speech: "上課的時候不可以亂說話！請挑出詞語，說話！",
    options: ["說話", "誰話", "說活", "話說"],
    answer: 0,
    hint: "「說」和「話」都跟嘴巴開口有關，兩個字左邊都是言字旁喔！"
  },
  {
    id: "sim_zh_char_7",
    subject: "國語",
    cat: "zh_char",
    tag: "🌟 詞語進階",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「我喜歡去（　）和同學一起玩。」",
    speech: "我喜歡去學校和同學一起玩！請挑出詞語，學校！",
    options: ["學校", "學交", "子校", "學木"],
    answer: 0,
    hint: "「校」左邊是木字旁、右邊是交，合起來就是學校！"
  },
  {
    id: "sim_zh_char_8",
    subject: "國語",
    cat: "zh_char",
    tag: "🌟 詞語進階",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「大家（　）把積木收整齊吧！」",
    speech: "大家一起把積木收整齊吧！請挑出詞語，一起！",
    options: ["一起", "一走", "一氣", "一已"],
    answer: 0,
    hint: "「起」左邊是「走」、右邊是「己」，合起來念一起！"
  },
  {
    id: "sim_zh_char_9",
    subject: "國語",
    cat: "zh_char",
    tag: "🌟 詞語進階",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「吃飯前一定要先（　）！」",
    speech: "吃飯前一定要先洗手！請挑出詞語，洗手！",
    options: ["洗手", "先手", "活手", "洗毛"],
    answer: 0,
    hint: "用水「洗」手，所以「洗」的左邊有三點水「氵」喔！"
  },
  {
    id: "sim_zh_char_10",
    subject: "國語",
    cat: "zh_char",
    tag: "🌟 詞語進階",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「藍藍的天空飄著一朵（　）。」",
    speech: "藍藍的天空飄著一朵白雲！請挑出詞語，白雲！",
    options: ["白雲", "百雲", "自雲", "白雨"],
    answer: 0,
    hint: "「白」裡面只有一橫（自裡面是兩橫），「雲」上面是雨字頭喔！"
  },
  {
    id: "sim_zh_char_11",
    subject: "國語",
    cat: "zh_char",
    tag: "🌟 詞語進階",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「先敲門，我們才（　）屋裡。」",
    speech: "先敲門，我們才進去屋裡！請挑出詞語，進去！",
    options: ["進去", "這去", "近去", "送去"],
    answer: 0,
    hint: "「進」裡面是「隹」，不要跟裡面是「言」的「這」搞混喔！"
  },
  {
    id: "sim_zh_char_12",
    subject: "國語",
    cat: "zh_char",
    tag: "🌟 詞語進階",
    mode: "listen",
    prompt: "🎧 聽聲音挑詞語：「祝好朋友生日（　）！」",
    speech: "祝好朋友生日快樂！請挑出詞語，快樂！",
    options: ["快樂", "決樂", "快東", "塊樂"],
    answer: 0,
    hint: "心裡很開心所以「快」是豎心旁「忄」，加上「樂」就是快樂！"
  },

  // -------------------- B. 國語注音進階辨析（平翹舌／前後鼻音／結合韻｜10 題） --------------------
  {
    id: "sim_zh_zy_1",
    subject: "國語",
    cat: "zh_zhuyin",
    tag: "🎧 注音進階",
    mode: "listen",
    prompt: "🎧 聽聽看：「早」上的「早」，注音是哪一個？",
    speech: "早上的早，早晚的早！請挑出正確的注音！",
    options: ["ㄗㄠˇ", "ㄓㄠˇ", "ㄘㄠˇ", "ㄗㄠˋ"],
    answer: 0,
    hint: "「早」不用捲舌喔！是 ㄗ～ㄠˇ（三聲）！"
  },
  {
    id: "sim_zh_zy_2",
    subject: "國語",
    cat: "zh_zhuyin",
    tag: "🎧 注音進階",
    mode: "listen",
    prompt: "🎧 聽聽看：「找」好朋友的「找」，注音是哪一個？",
    speech: "找好朋友的找！請挑出正確的注音！",
    options: ["ㄓㄠˇ", "ㄗㄠˇ", "ㄔㄠˇ", "ㄓㄠˋ"],
    answer: 0,
    hint: "「找」要捲舌喔！是 ㄓ～ㄠˇ（三聲），別跟不捲舌的「早」搞混！"
  },
  {
    id: "sim_zh_zy_3",
    subject: "國語",
    cat: "zh_zhuyin",
    tag: "🎧 注音進階",
    mode: "listen",
    prompt: "🎧 聽聽看：「左」邊的「左」，注音是哪一個？",
    speech: "左邊的左，左右的左！請挑出正確的注音！",
    options: ["ㄗㄨㄛˇ", "ㄗㄛˇ", "ㄓㄨㄛˇ", "ㄘㄨㄛˇ"],
    answer: 0,
    hint: "不能漏掉中間的「ㄨ」喔！ㄗ～ㄨ～ㄛˇ（三聲左）！"
  },
  {
    id: "sim_zh_zy_4",
    subject: "國語",
    cat: "zh_zhuyin",
    tag: "🎧 注音進階",
    mode: "listen",
    prompt: "🎧 聽聽看：「說」話的「說」，注音是哪一個？",
    speech: "說話的說，說開的說！請挑出正確的注音！",
    options: ["ㄕㄨㄛ", "ㄙㄨㄛ", "ㄕㄛ", "ㄕㄨㄛˊ"],
    answer: 0,
    hint: "「說」要捲舌而且中間有「ㄨ」：ㄕ～ㄨ～ㄛ（一聲）！"
  },
  {
    id: "sim_zh_zy_5",
    subject: "國語",
    cat: "zh_zhuyin",
    tag: "🎧 注音進階",
    mode: "listen",
    prompt: "🎧 聽聽看：「朋」友的「朋」，注音是哪一個？",
    speech: "好朋友的朋！請挑出正確的注音！",
    options: ["ㄆㄥˊ", "ㄆㄣˊ", "ㄅㄥˊ", "ㄆㄥˇ"],
    answer: 0,
    hint: "「朋」是後鼻音 ㄥ 而且是二聲：ㄆ～ㄥˊ！"
  },
  {
    id: "sim_zh_zy_6",
    subject: "國語",
    cat: "zh_zhuyin",
    tag: "🎧 注音進階",
    mode: "listen",
    prompt: "🎧 聽聽看：「分」享的「分」，注音是哪一個？",
    speech: "分享的分，分啊的分！請挑出正確的注音！",
    options: ["ㄈㄣ", "ㄈㄥ", "ㄏㄣ", "ㄈㄣˊ"],
    answer: 0,
    hint: "「分」是前鼻音 ㄣ，嘴巴不要太開：ㄈ～ㄣ（一聲）！"
  },
  {
    id: "sim_zh_zy_7",
    subject: "國語",
    cat: "zh_zhuyin",
    tag: "🎧 注音進階",
    mode: "listen",
    prompt: "🎧 聽聽看：「晚」上的「晚」，注音是哪一個？",
    speech: "晚上的晚，早晚的晚！請挑出正確的注音！",
    options: ["ㄨㄢˇ", "ㄨㄤˇ", "ㄨㄞˇ", "ㄨㄢˋ"],
    answer: 0,
    hint: "仔細唸唸看：ㄨ～ㄢˇ（三聲晚），結尾是 ㄢ 不是 ㄤ 喔！"
  },
  {
    id: "sim_zh_zy_8",
    subject: "國語",
    cat: "zh_zhuyin",
    tag: "🎧 注音進階",
    mode: "listen",
    prompt: "🎧 聽聽看：「真」棒的「真」，注音是哪一個？",
    speech: "真棒的真，認真的真！請挑出正確的注音！",
    options: ["ㄓㄣ", "ㄓㄥ", "ㄗㄣ", "ㄔㄣ"],
    answer: 0,
    hint: "「真」要捲舌配前鼻音 ㄣ：ㄓ～ㄣ（一聲）！"
  },
  {
    id: "sim_zh_zy_9",
    subject: "國語",
    cat: "zh_zhuyin",
    tag: "🎧 注音進階",
    mode: "listen",
    prompt: "🎧 聽聽看：「草」原的「草」，注音是哪一個？",
    speech: "陽光大草原的草！請挑出正確的注音！",
    options: ["ㄘㄠˇ", "ㄔㄠˇ", "ㄗㄠˇ", "ㄘㄠˋ"],
    answer: 0,
    hint: "「草」不用捲舌喔！是 ㄘ～ㄠˇ（三聲草）！"
  },
  {
    id: "sim_zh_zy_10",
    subject: "國語",
    cat: "zh_zhuyin",
    tag: "🎧 注音進階",
    mode: "listen",
    prompt: "🎧 聽聽看：「花」朵的「花」，注音是哪一個？",
    speech: "一朵白花的花！請挑出正確的注音！",
    options: ["ㄏㄨㄚ", "ㄏㄚ", "ㄈㄨㄚ", "ㄏㄨㄚˊ"],
    answer: 0,
    hint: "中間有「ㄨ」不能少：ㄏ～ㄨ～ㄚ（一聲花）！"
  },

  // -------------------- C. 國語考卷觀念／改錯字／語氣／動詞／句子重組／照樣造句／新故事閱讀（14 題） --------------------
  {
    id: "sim_zh_ex_1",
    subject: "國語",
    cat: "zh_exam",
    tag: "🔍 改錯進階",
    mode: "text",
    prompt: "改錯字：「和朋友一起玩好『關』心！」錯字「關」要改成哪個字？",
    speech: "和朋友一起玩好關心，錯字關要改成哪一個國字？",
    options: ["開", "門", "天", "問"],
    answer: 0,
    hint: "玩得很愉快是「開心」，門裡面是一個「开」喔！"
  },
  {
    id: "sim_zh_ex_2",
    subject: "國語",
    cat: "zh_exam",
    tag: "🔍 改錯進階",
    mode: "text",
    prompt: "改錯字：「池塘裡有一隻綠色的小青『娃』。」錯字「娃」要改成哪個字？",
    speech: "池塘裡有一隻綠色的小青娃，錯字娃要改成哪一個國字？",
    options: ["蛙", "佳", "哇", "鞋"],
    answer: 0,
    hint: "青蛙是小動物，所以要用虫字旁的「蛙」喔！"
  },
  {
    id: "sim_zh_ex_3",
    subject: "國語",
    cat: "zh_exam",
    tag: "🧩 詞語進階",
    mode: "text",
    prompt: "「小狗在草地上開心的□□□。」哪一個詞語【不能】填進去？",
    speech: "小狗在草地上開心的空格，下面哪一個詞語不能填進去？",
    options: ["寫一寫", "跑一跑", "跳一跳", "走一走"],
    answer: 0,
    hint: "小狗可以在草地上跑一跑、跳一跳、走一走，但不會「寫一寫」喔！"
  },
  {
    id: "sim_zh_ex_4",
    subject: "國語",
    cat: "zh_exam",
    tag: "❓ 語氣進階",
    mode: "text",
    prompt: "下面哪一個句子有【疑問（發問）】的語氣？",
    speech: "下面哪一個句子有疑問發問的語氣？",
    options: ["今天會下雨嗎？", "今天下雨了。", "今天天氣真好！", "我帶了雨傘。"],
    answer: 0,
    hint: "想知道會不會下雨、結尾有「嗎？」就是疑問語氣喔！"
  },
  {
    id: "sim_zh_ex_5",
    subject: "國語",
    cat: "zh_exam",
    tag: "✨ 語氣進階",
    mode: "text",
    prompt: "下面哪一個句子是在【開心的讚美】？",
    speech: "下面哪一個句子是在開心的讚美？",
    options: ["這朵白花好漂亮啊！", "這朵白花是誰的？", "路邊有一朵白花。", "請把花放桌上。"],
    answer: 0,
    hint: "說「好漂亮啊！」加上驚嘆號，就是在開心讚美喔！"
  },
  {
    id: "sim_zh_ex_6",
    subject: "國語",
    cat: "zh_exam",
    tag: "💡 禮貌進階",
    mode: "text",
    prompt: "在安靜看書的教室裡，下面哪一件事【不應該】做？",
    speech: "在安靜看書的教室裡，下面哪一件事不應該做？",
    options: ["大聲跑跳吵鬧", "安靜坐著看書", "看完把書放好", "輕輕走路"],
    answer: 0,
    hint: "大家在安靜看書時，不可以大聲跑跳吵鬧打擾同學喔！"
  },
  {
    id: "sim_zh_ex_7",
    subject: "國語",
    cat: "zh_exam",
    tag: "🧩 重組進階",
    mode: "text",
    prompt: "下面哪一個句子的語句順序是【正確】的？",
    speech: "下面哪一個句子的語句順序是正確的？",
    options: ["我和好朋友一起盪秋千。", "好朋友一起我和盪秋千。", "盪秋千一起我和好朋友。", "一起我和盪秋千好朋友。"],
    answer: 0,
    hint: "順著唸唸看：誰（我和好朋友）＋一起＋做什麼（盪秋千）！"
  },
  {
    id: "sim_zh_ex_8",
    subject: "國語",
    cat: "zh_exam",
    tag: "⚡ 動作進階",
    mode: "text",
    prompt: "「小貓輕輕跳上木頭。」這句話裡哪個字表示【動作】？",
    speech: "小貓輕輕跳上木頭，這句話裡哪一個字表示動作？",
    options: ["跳", "貓", "木", "小"],
    answer: 0,
    hint: "「貓」和「木」是動物跟東西，只有「跳」是用腳做出來的動作！"
  },
  {
    id: "sim_zh_ex_9",
    subject: "國語",
    cat: "zh_exam",
    tag: "✍️ 短語進階",
    mode: "text",
    prompt: "照樣配對：「（拍拍）（手）」，下面哪一組格式最正確？",
    speech: "照著拍拍手的樣子配對短語，下面哪一組最正確？",
    options: ["（搖搖）（頭）", "（大小）（紅）", "（早上）（走）", "（你他）（我）"],
    answer: 0,
    hint: "前面是疊字動作「搖搖」，後面是身體部位「頭」，跟「拍拍手」一模一樣！"
  },
  {
    id: "sim_zh_ex_10",
    subject: "國語",
    cat: "zh_exam",
    tag: "✍️ 造句進階",
    mode: "text",
    prompt: "照樣造句：「你（拍拍），他也（拍）。」下面哪一句寫對了？",
    speech: "照著你拍拍他也拍的樣子造句，下面哪一句寫對了？",
    options: ["你跑跑，他也跑。", "你跑跑，我也看。", "你手，他也拍。", "你跳，他也大。"],
    answer: 0,
    hint: "前後要配同一個動作喔：前面「跑跑」，後面也要配「跑」！"
  },
  {
    id: "sim_zh_ex_11",
    subject: "國語",
    cat: "zh_exam",
    tag: "🧩 量詞進階",
    mode: "text",
    prompt: "「書包裡放著一（　）故事書。」括號裡要填哪個字？",
    speech: "書包裡放著一空格故事書，括號裡應該填哪一個字？",
    options: ["本", "朵", "條", "隻"],
    answer: 0,
    hint: "數書的時候用「本」（一本故事書），花才用「朵」、路用「條」喔！"
  },
  {
    id: "sim_zh_ex_12",
    subject: "國語",
    cat: "zh_exam",
    tag: "📚 新故事題",
    mode: "text",
    prompt: "故事《小兔分蘋果》：小兔有 4 顆蘋果，分給小鳥和青蛙各 1 顆，大家一起吃好開心！小兔把蘋果分給了誰？",
    speech: "故事小兔分蘋果。小兔有 4 顆蘋果，分給小鳥和青蛙各 1 顆，大家一起吃好開心！請問小兔把蘋果分給了誰？",
    options: ["小鳥和青蛙", "小狗和小貓", "爸爸和媽媽", "小魚和小鴨"],
    answer: 0,
    hint: "看故事第一句：小兔分給「小鳥和青蛙」各 1 顆蘋果喔！"
  },
  {
    id: "sim_zh_ex_13",
    subject: "國語",
    cat: "zh_exam",
    tag: "📚 新故事題",
    mode: "text",
    prompt: "故事《小兔分蘋果》：小兔把蘋果分給朋友後，為什麼覺得更開心？",
    speech: "小兔說，自己吃雖然甜甜的，但和好朋友一起分享吃更快樂！請問小兔為什麼覺得更開心？",
    options: ["因為和好朋友一起分享更快樂", "因為蘋果不好吃", "因為小兔吃不完", "因為籃子太重"],
    answer: 0,
    hint: "把好東西和好朋友一起分享，快樂會變加倍喔！"
  },
  {
    id: "sim_zh_ex_14",
    subject: "國語",
    cat: "zh_exam",
    tag: "📚 新故事題",
    mode: "text",
    prompt: "故事《雨後彩虹》：下午下了一場大雨，雨停後太陽出來，天空出現彩虹！彩虹什麼時候出現？",
    speech: "下午下了一場大雨，雨停後太陽出來了，天空出現一道七彩彩虹！請問彩虹是在什麼時候出現的？",
    options: ["雨停太陽出來之後", "還沒下雨的早上", "晚上睡覺的時候", "刮大風的時候"],
    answer: 0,
    hint: "故事有說：雨停後太陽出來，天空就出現彩虹囉！"
  },

  // -------------------- D. 數學時鐘進階（純看 SVG 時鐘不文字破梗＋經過時間＋時間排序｜10 題） --------------------
  {
    id: "sim_clk_1",
    subject: "數學",
    cat: "math_clock",
    tag: "⏰ 看鐘挑戰",
    mode: "text",
    clock: { h: 4, m: 30 },
    prompt: "仔細看時鐘！現在是幾點呢？",
    speech: "仔細看時鐘上的短針和長針，現在是幾點呢？",
    options: ["4 點半", "5 點半", "4 點鐘", "6 點半"],
    answer: 0,
    hint: "長針指著 6 是「半」，短針剛過 4 還沒到 5，所以是 4 點半！"
  },
  {
    id: "sim_clk_2",
    subject: "數學",
    cat: "math_clock",
    tag: "⏰ 看鐘挑戰",
    mode: "text",
    clock: { h: 7, m: 30 },
    prompt: "仔細看時鐘！現在是幾點呢？",
    speech: "仔細看時鐘上的短針和長針，現在是幾點呢？",
    options: ["7 點半", "8 點半", "7 點鐘", "6 點鐘"],
    answer: 0,
    hint: "長針指著 6 是「半」，短針剛走過 7 還沒到 8，所以是 7 點半！"
  },
  {
    id: "sim_clk_3",
    subject: "數學",
    cat: "math_clock",
    tag: "⏰ 看鐘挑戰",
    mode: "text",
    clock: { h: 9, m: 30 },
    prompt: "仔細看時鐘！現在是幾點呢？",
    speech: "仔細看時鐘上的短針和長針，現在是幾點呢？",
    options: ["9 點半", "10 點半", "9 點鐘", "6 點半"],
    answer: 0,
    hint: "長針指著 6 是「半」，短針在 9 和 10 中間，所以是 9 點半！"
  },
  {
    id: "sim_clk_4",
    subject: "數學",
    cat: "math_clock",
    tag: "⏰ 看鐘挑戰",
    mode: "text",
    clock: { h: 11, m: 30 },
    prompt: "仔細看時鐘！現在是幾點呢？",
    speech: "仔細看時鐘上的短針和長針，現在是幾點呢？",
    options: ["11 點半", "12 點半", "11 點鐘", "6 點半"],
    answer: 0,
    hint: "短針剛走過 11 還沒到 12，長針指著 6，合起來就是 11 點半！"
  },
  {
    id: "sim_clk_5",
    subject: "數學",
    cat: "math_clock",
    tag: "⏰ 看鐘挑戰",
    mode: "text",
    clock: { h: 5, m: 0 },
    prompt: "仔細看時鐘！現在是幾點呢？",
    speech: "仔細看時鐘上的短針和長針，現在是幾點呢？",
    options: ["5 點鐘", "12 點鐘", "5 點半", "6 點鐘"],
    answer: 0,
    hint: "長針指著 12 是整點，短針指著 5，就是 5 點鐘喔！"
  },
  {
    id: "sim_clk_6",
    subject: "數學",
    cat: "math_clock",
    tag: "⏰ 時間推理",
    mode: "text",
    clock: { h: 3, m: 0 },
    prompt: "看時鐘現在是 3 點鐘，再過 1 小時會是幾點？",
    speech: "看時鐘現在是 3 點鐘，再過 1 小時會是幾點？",
    options: ["4 點鐘", "2 點鐘", "3 點半", "5 點鐘"],
    answer: 0,
    hint: "3 點鐘再往後走 1 小時，3 加 1 就是 4 點鐘！"
  },
  {
    id: "sim_clk_7",
    subject: "數學",
    cat: "math_clock",
    tag: "⏰ 時間推理",
    mode: "text",
    clock: { h: 9, m: 0 },
    prompt: "看時鐘現在是 9 點鐘，1 小時以前是幾點？",
    speech: "看時鐘現在是 9 點鐘，1 小時以前是幾點？",
    options: ["8 點鐘", "10 點鐘", "9 點半", "7 點鐘"],
    answer: 0,
    hint: "以前是往前倒退 1 小時，9 減 1 就是 8 點鐘喔！"
  },
  {
    id: "sim_clk_8",
    subject: "數學",
    cat: "math_clock",
    tag: "⏰ 時間推理",
    mode: "text",
    clock: { h: 10, m: 30 },
    prompt: "看時鐘現在是 10 點半，再過半小時會是幾點？",
    speech: "看時鐘現在是 10 點半，再過半小時會是幾點？",
    options: ["11 點鐘", "10 點鐘", "11 點半", "12 點鐘"],
    answer: 0,
    hint: "10 點半的長針再走半圈回到 12，就變成 11 點鐘囉！"
  },
  {
    id: "sim_clk_9",
    subject: "數學",
    cat: "math_clock",
    tag: "⏰ 順序進階",
    mode: "text",
    prompt: "上午 9 點畫圖、上午 10 點半玩遊戲、下午 1 點吃午飯，哪件事排在【中間】？",
    speech: "上午 9 點畫圖、上午 10 點半玩遊戲、下午 1 點吃午飯，哪一件事排在中間？",
    options: ["上午 10 點半玩遊戲", "上午 9 點畫圖", "下午 1 點吃午飯", "一樣早"],
    answer: 0,
    hint: "照時間排隊：上午 9 點 → 上午 10 點半 → 下午 1 點，中間是上午 10 點半！"
  },
  {
    id: "sim_clk_10",
    subject: "數學",
    cat: "math_clock",
    tag: "⏰ 順序進階",
    mode: "text",
    prompt: "晚上 7 點看故事、晚上 8 點半洗澡、晚上 9 點睡覺，哪件事【最早】做？",
    speech: "晚上 7 點看故事、晚上 8 點半洗澡、晚上 9 點睡覺，哪一件事最早做？",
    options: ["晚上 7 點看故事", "晚上 8 點半洗澡", "晚上 9 點睡覺", "一樣晚"],
    answer: 0,
    hint: "都是晚上，比數字大小：7 點比 8 點半和 9 點都早喔！"
  },

  // -------------------- E. 數學加減／拆解／數序進階應用（8 題，搭配動態生成器無限變化） --------------------
  {
    id: "sim_m_add1",
    subject: "數學",
    cat: "math_add",
    tag: "⚡ 進階算式",
    mode: "text",
    prompt: "動動腦：6 + （　） = 10，括號裡要填多少？",
    speech: "動動腦，6 加多少等於 10？",
    options: ["4", "3", "5", "6"],
    answer: 0,
    hint: "從 6 往後數到 10：7、8、9、10，一共數了 4 下！"
  },
  {
    id: "sim_m_add2",
    subject: "數學",
    cat: "math_add",
    tag: "⚡ 進階算式",
    mode: "text",
    prompt: "算算看：8 + 5 = ？",
    speech: "算算看，8 加 5 等於多少？",
    options: ["13", "12", "14", "11"],
    answer: 0,
    hint: "把 5 分成 2 和 3，8 加 2 變成 10，10 再加 3 就是 13！"
  },
  {
    id: "sim_m_add3",
    subject: "數學",
    cat: "math_add",
    tag: "⚡ 進階算式",
    mode: "text",
    prompt: "算算看：7 + 6 = ？",
    speech: "算算看，7 加 6 等於多少？",
    options: ["13", "12", "14", "15"],
    answer: 0,
    hint: "7 加 3 湊成 10，剩下的 3 再加上去就是 13 喔！"
  },
  {
    id: "sim_m_sub1",
    subject: "數學",
    cat: "math_sub",
    tag: "🌟 應用挑戰",
    mode: "text",
    prompt: "哥哥有 12 顆彈珠，妹妹有 7 顆，哥哥比妹妹多幾顆？",
    speech: "哥哥有 12 顆彈珠，妹妹有 7 顆，哥哥比妹妹多幾顆？",
    options: ["5 顆", "4 顆", "6 顆", "7 顆"],
    answer: 0,
    hint: "比多比少用減法：12 減 7 等於 5 顆！"
  },
  {
    id: "sim_m_sub2",
    subject: "數學",
    cat: "math_sub",
    tag: "⚡ 進階算式",
    mode: "text",
    prompt: "算算看：14 - 6 = ？",
    speech: "算算看，14 減 6 等於多少？",
    options: ["8", "7", "9", "6"],
    answer: 0,
    hint: "先用 10 減 6 剩 4，4 再加上原本的 4 就是 8 喔！"
  },
  {
    id: "sim_m_sub3",
    subject: "數學",
    cat: "math_sub",
    tag: "🌟 應用挑戰",
    mode: "text",
    prompt: "排隊買糖果，小兔排在第 5 個，小兔前面有幾個人？",
    speech: "排隊買糖果，小兔排在第 5 個，請問小兔前面有幾個人？",
    options: ["4 個人", "5 個人", "6 個人", "3 個人"],
    answer: 0,
    hint: "第 5 個前面有第 1、2、3、4 個，5 減 1 等於 4 個人喔！"
  },
  {
    id: "sim_m_num1",
    subject: "數學",
    cat: "math_num30",
    tag: "⚡ 跳數挑戰",
    mode: "text",
    prompt: "2 個一數填填看：12、14、（　）、18",
    speech: "2 個一數填填看，12、14、多少、18？",
    options: ["16", "15", "17", "20"],
    answer: 0,
    hint: "每次多加 2：12 加 2 是 14，14 再加 2 就是 16！"
  },
  {
    id: "sim_m_num2",
    subject: "數學",
    cat: "math_num30",
    tag: "⚡ 倒數挑戰",
    mode: "text",
    prompt: "倒著數填填看：25、24、（　）、22",
    speech: "倒著數填填看，25、24、多少、22？",
    options: ["23", "26", "21", "20"],
    answer: 0,
    hint: "倒著往回數每次少 1：25、24、23、22！"
  },

  // -------------------- F. 英語字母聽辨／L9 混淆音／日常對話延伸（10 題） --------------------
  {
    id: "sim_en_1",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 聽辨進階",
    mode: "listen",
    prompt: "🎧 聽單字挑開頭字母：wolf（大野狼）開頭是哪個字母？",
    speech: "wolf, wolf",
    speechLang: "en-US",
    options: ["W", "V", "X", "T"],
    answer: 0,
    hint: "唸 wolf 時嘴唇圓圓發出 /w/，開頭是字母 W 喔！"
  },
  {
    id: "sim_en_2",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 聽辨進階",
    mode: "listen",
    prompt: "🎧 聽單字挑開頭字母：van（廂型車）開頭是哪個字母？",
    speech: "van, van",
    speechLang: "en-US",
    options: ["V", "W", "S", "X"],
    answer: 0,
    hint: "唸 van 時上排牙齒輕咬下嘴唇發出 /v/，是字母 V！"
  },
  {
    id: "sim_en_3",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 尾音挑戰",
    mode: "listen",
    prompt: "🎧 聽發音挑出結尾是 X 的數字單字！",
    speech: "six, six",
    speechLang: "en-US",
    options: ["6️⃣ six", "☀️ sun", "🦊 fox", "📦 box"],
    answer: 0,
    hint: "six 就是數字 6，尾巴結尾字母也是 X（/ks/）喔！"
  },
  {
    id: "sim_en_4",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 字母進階",
    mode: "listen",
    prompt: "🎧 聽發音挑對的英文單字（字母 K）！",
    speech: "K, kite, kite",
    speechLang: "en-US",
    options: ["🪁 kite", "🔑 key", "☀️ sun", "🐯 tiger"],
    answer: 0,
    hint: "K is for kite！在天空高高飛的風箏！"
  },
  {
    id: "sim_en_5",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 易錯小寫",
    mode: "listen",
    prompt: "🎧 仔細聽字母發音，挑出正確的小寫字母（注意 b 和 d）！",
    speech: "B, b, ball, b",
    speechLang: "en-US",
    options: ["b", "d", "p", "q"],
    answer: 0,
    hint: "小寫 b 的圓肚子朝右邊，小寫 d 才朝左邊喔！"
  },
  {
    id: "sim_en_6",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 易錯小寫",
    mode: "listen",
    prompt: "🎧 仔細聽字母發音，挑出正確的小寫字母（注意 p 和 q）！",
    speech: "P, p, pig, p",
    speechLang: "en-US",
    options: ["p", "q", "b", "d"],
    answer: 0,
    hint: "唸 P /p/ 的音！小寫 p 的頭朝右邊、長尾巴往下垂喔！"
  },
  {
    id: "sim_en_7",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 字母進階",
    mode: "listen",
    prompt: "🎧 聽發音挑對的英文單字（字母 S）！",
    speech: "S, star, star",
    speechLang: "en-US",
    options: ["⭐ star", "☀️ sun", "🐯 tiger", "🔑 key"],
    answer: 0,
    hint: "S is for star！天空一閃一閃亮晶晶的星星！"
  },
  {
    id: "sim_en_8",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 字母進階",
    mode: "listen",
    prompt: "🎧 聽發音挑對的英文單字（字母 T）！",
    speech: "T, turtle, turtle",
    speechLang: "en-US",
    options: ["🐢 turtle", "🐯 tiger", "💧 water", "🦊 fox"],
    answer: 0,
    hint: "T is for turtle！背著硬殼慢慢走的可愛小烏龜！"
  },
  {
    id: "sim_en_9",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 對話進階",
    mode: "listen",
    prompt: "🎧 聽到 Thank you.（謝謝你），要有禮貌回什麼？",
    speech: "Thank you.",
    speechLang: "en-US",
    options: ["You're welcome.", "Goodbye!", "What's this?", "Here you are."],
    answer: 0,
    hint: "別人說謝謝時，要禮貌回答「不客氣」：You're welcome.！"
  },
  {
    id: "sim_en_10",
    subject: "英語",
    cat: "en_vocab",
    tag: "🌍 對話進階",
    mode: "listen",
    prompt: "🎧 聽到 How are you?（你好嗎？），可以怎麼回答？",
    speech: "How are you?",
    speechLang: "en-US",
    options: ["I'm fine, thank you.", "It's a fox.", "Here you are.", "Goodbye!"],
    answer: 0,
    hint: "回答「我很好，謝謝你」就是 I'm fine, thank you.！"
  }
];

// 工具函式：依據當前波次（1～50）取得對應大關階段設定（1～10）
function getStageByWave(waveNum) {
  const clamped = Math.max(1, Math.min(50, waveNum));
  const idx = Math.floor((clamped - 1) / 5);
  return CAMPAIGN_STAGES[idx] || CAMPAIGN_STAGES[0];
}
