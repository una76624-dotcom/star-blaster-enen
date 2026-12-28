// =========================================================================
// 📚 恩恩專屬滾動式學習題庫＆10 大階段音樂／進化武器設定檔
// 目前版本：115 學年度第一學期期末考（二橋國小一年級）
// 專攻三大主科：國語（聽音挑國字／挑注音／語詞筆順 L1～L6）
//             數學（10以內加減／合成分解／30以內數／時鐘／生活題 Ch6～Ch9）
//             英語（聽音挑單字／大小寫字母／生活句型 Super Starter 1 全冊）
// 滾動式更新說明：下學期換單元時，只需替換本檔 QUIZ_TERM_META 與 CAMPAIGN_STAGES 題目即可！
// =========================================================================

// 當前題庫學期中繼資料（供系統檢查是否到期提醒媽媽更新題庫）
const QUIZ_TERM_META = {
  termId: "115-1-final-v2",                      // 本期題庫編號（換學期時遞增即可重置答題紀錄）
  gameSeasonTitle: "星際能源解鎖大冒險",          // 顯示給小朋友看的純遊戲賽季名稱（不出現學校考試字樣！）
  parentScopeLabel: "二橋國小一年級・一上期末考（國L1~6／數Ch6~9／英全冊）", // 僅於家長控制台顯示
  nextReviewDate: "2027-02-18",                  // 下次滾動更新提醒日（一下開學滿一週，避開春節連假）
  parentPin: "6570",                             // 家長解鎖／管理密碼（給媽媽延長時間或重設今日時數用）
  dailyLimitSeconds: 600                         // 每日預設遊玩上限：600 秒（10 分鐘）
};

// 10 大階段完整配置（每階段 5 關，共 50 關；每階段配 1 首恩恩歌單不重複＋自動進化神槍＋5 題多元測驗）
const CAMPAIGN_STAGES = [
  {
    stage: 1,
    waveStart: 1,
    waveEnd: 5,
    title: "第 1 大關・星際起飛",
    stagePerk: "⚡ 雷射光束覺醒",
    music: {
      title: "星期五晚上", artist: "Energy", videoId: "btPv0-d3NbE",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/77/c1/e1/77c1e1ea-3dfc-a443-3ae1-a6c605c29221/mzaf_10129747841768085775.plus.aac.p.m4a",
      itunesQuery: "星期五晚上 Energy", itunesCountry: "TW"
    },
    gunId: "water_pistol",
    meleeId: "wood_sword",
    baseEnemyCount: 4,
    maxConcurrent: 3,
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
        prompt: "🎧 聽聽看唸哪個字，挑出正確的【國字】！",
        speech: "拍手的拍！請挑出國字，拍！",
        options: ["拍", "手", "左", "右"],
        answer: 0,
        hint: "「拍手」要用手去拍，所以左邊有一個提手旁「扌」喔！"
      },
      {
        id: "q3",
        subject: "數學",
        tag: "⚡ 拆解密碼",
        mode: "text",
        prompt: "8 可以分成 3 和幾？",
        speech: "8 可以分成 3 和幾？",
        options: ["4", "5", "6", "3"],
        answer: 1,
        hint: "想一想，3 再加上幾會變成 8 呢？"
      },
      {
        id: "q4",
        subject: "國語",
        tag: "✍️ 神筆密碼",
        mode: "text",
        prompt: "寫國字「口」時，一共要分幾筆寫？",
        speech: "寫國字口的時候，一共要分成幾筆寫？",
        options: ["1 筆", "2 筆", "3 筆", "4 筆"],
        answer: 2,
        hint: "小秘訣：「口」不能一圈畫完，要分 3 筆寫喔！"
      },
      {
        id: "q5",
        subject: "英語",
        tag: "🌍 星際暗號",
        mode: "listen",
        prompt: "🎧 聽英文單字發音，挑出對的字！",
        speech: "apple, apple",
        speechLang: "en-US",
        options: ["🍎 apple", "🐜 ant", "🐱 cat", "🐶 dog"],
        answer: 0,
        hint: "A is for apple！香甜脆脆的蘋果！"
      }
    ]
  },
  {
    stage: 2,
    waveStart: 6,
    waveEnd: 10,
    title: "第 2 大關・彩虹連線",
    stagePerk: "🌀 星際傳送光門",
    music: {
      title: "APT.", artist: "ROSÉ & Bruno Mars", videoId: "ekr2nIex040",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7a/15/38/7a1538f3-f41a-a2eb-0f24-8eb6712ee043/mzaf_7740628412097685267.plus.aac.p.m4a",
      itunesQuery: "APT ROSE Bruno Mars", itunesCountry: "TW"
    },
    gunId: "rainbow_shotgun",
    meleeId: "light_saber",
    baseEnemyCount: 5,
    maxConcurrent: 3,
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
        prompt: "🎧 聽聲音挑國字：哪一個是「ㄗㄨㄛˇ」？",
        speech: "左邊的左！請挑出國字，左！",
        options: ["右", "左", "上", "下"],
        answer: 1,
        hint: "「左」下面是一個「工」，「右」下面是「口」喔！"
      },
      {
        id: "q8",
        subject: "數學",
        tag: "🌟 冒險任務",
        mode: "text",
        prompt: "小英雄有 7 顆能量糖，送夥伴 2 顆，還剩幾顆？",
        speech: "小英雄有 7 顆能量糖，送給夥伴 2 顆，還剩幾顆？",
        options: ["9 顆", "5 顆", "4 顆", "6 顆"],
        answer: 1,
        hint: "先想變多還是變少？給出去變少了，要用減法：7 減 2！"
      },
      {
        id: "q9",
        subject: "國語",
        tag: "🎧 聲波密碼",
        mode: "listen",
        prompt: "🎧 聽聽看：「分」享的注音是哪一個？",
        speech: "分享的分！請挑出正確的注音！",
        options: ["ㄈㄥ", "ㄈㄣ", "ㄆㄣ", "ㄅㄣ"],
        answer: 1,
        hint: "唸唸看：ㄈ～ㄣ，分！不是 ㄈㄥ 喔！"
      },
      {
        id: "q10",
        subject: "英語",
        tag: "🌍 星際暗號",
        mode: "listen",
        prompt: "🎧 聽英文發音，挑出正確的動物單字！",
        speech: "bird, bird",
        speechLang: "en-US",
        options: ["👦 boy", "🐦 bird", "🐜 ant", "🍎 apple"],
        answer: 1,
        hint: "B is for bird！在天空飛的小鳥！"
      }
    ]
  },
  {
    stage: 3,
    waveStart: 11,
    waveEnd: 15,
    title: "第 3 大關・閃電衝刺",
    stagePerk: "⚡ 連鎖閃電＋治療光圈",
    music: {
      title: "Try Everything", artist: "Shakira（動物方城市）", videoId: "c6rP-YP4c5I",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/28/c8/2d/28c82d58-fe60-4517-a0da-e322fe96e979/mzaf_16490713264143380765.plus.aac.p.m4a",
      itunesQuery: "Try Everything Shakira", itunesCountry: "US"
    },
    gunId: "lightning_laser",
    meleeId: "thunder_spear",
    baseEnemyCount: 6,
    maxConcurrent: 4,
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
        tag: "✍️ 神筆密碼",
        mode: "text",
        prompt: "寫國字「日」時，最後一筆要寫哪裡？",
        speech: "寫國字日的時候，最後一筆要寫哪裡？",
        options: ["最底下的橫", "中間的橫", "左邊的豎", "上面的橫"],
        answer: 0,
        hint: "記住口訣：先寫裡面那一橫，最後再把底下封口喔！"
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
        tag: "🎧 聲波密碼",
        mode: "listen",
        prompt: "🎧 聽聲音挑國字：「這枝筆是（　）的？」",
        speech: "這枝筆是誰的？請挑出國字，誰！",
        options: ["誰", "拍", "高", "路"],
        answer: 0,
        hint: "問人的時候會說話，所以「誰」左邊有言字旁「讠／言」喔！"
      },
      {
        id: "q15",
        subject: "英語",
        tag: "🌍 星際暗號",
        mode: "listen",
        prompt: "🎧 聽英文發音，挑出正確單字！",
        speech: "cat, cat",
        speechLang: "en-US",
        options: ["☕ cup", "🐱 cat", "🐶 dog", "🦆 duck"],
        answer: 1,
        hint: "C is for cat！喵喵叫的小貓咪！"
      }
    ]
  },
  {
    stage: 4,
    waveStart: 16,
    waveEnd: 20,
    title: "第 4 大關・急凍冰霜",
    stagePerk: "❄️ 冰霜緩速星陣",
    music: {
      title: "Soda Pop", artist: "Saja Boys（KPop Demon Hunters）", videoId: "983bBbJx0Mk",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9c/77/47/9c77475f-bbd8-a691-d45e-b759a8a52912/mzaf_7746732510469093884.plus.aac.p.m4a",
      itunesQuery: "Soda Pop Saja Boys", itunesCountry: "US"
    },
    gunId: "frost_rifle",
    meleeId: "frost_cleaver",
    baseEnemyCount: 7,
    maxConcurrent: 4,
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
        prompt: "🎧 聽聽看：「秋」千的注音是哪一個？",
        speech: "秋千的秋！請挑出正確的注音！",
        options: ["ㄐㄧㄡ", "ㄑㄧㄡ", "ㄒㄧㄡ", "ㄑㄧㄣ"],
        answer: 1,
        hint: "唸唸看：ㄑ～ㄧㄡ，秋天的秋！"
      },
      {
        id: "q18",
        subject: "數學",
        tag: "🌟 冒險任務",
        mode: "text",
        prompt: "冰箱有 6 顆蛋，媽媽又買 4 顆，共有幾顆？",
        speech: "冰箱原本有 6 顆蛋，媽媽又買了 4 顆，現在共有幾顆？",
        options: ["2 顆", "9 顆", "10 顆", "8 顆"],
        answer: 2,
        hint: "媽媽又買了，蛋變多了！用加法：6 加 4！"
      },
      {
        id: "q19",
        subject: "國語",
        tag: "🎧 聲波密碼",
        mode: "listen",
        prompt: "🎧 聽聲音挑詞語：「我和好（　）一起玩。」",
        speech: "我和好朋友一起玩！請挑出詞語，朋友！",
        options: ["朋友", "青蛙", "大門", "小路"],
        answer: 0,
        hint: "兩個月亮排在一起是「朋」，好夥伴就是「朋友」！"
      },
      {
        id: "q20",
        subject: "英語",
        tag: "🌍 星際暗號",
        mode: "listen",
        prompt: "🎧 聽英文發音，挑出正確單字！",
        speech: "dog, dog",
        speechLang: "en-US",
        options: ["🦆 duck", "🐦 bird", "🐶 dog", "👦 boy"],
        answer: 2,
        hint: "D is for dog！汪汪叫的小狗！"
      }
    ]
  },
  {
    stage: 5,
    waveStart: 21,
    waveEnd: 25,
    title: "第 5 大關・煙火轟炸",
    stagePerk: "🌠 星空流星雨",
    music: {
      title: "Kiss the Sky", artist: "Maren Morris（荒野機器人）", videoId: "6VwRCtXoKKs",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/52/a5/08/52a50887-d678-7b18-66ae-a585c0a50adf/mzaf_12999812326881063451.plus.aac.p.m4a",
      itunesQuery: "Kiss the Sky Maren Morris", itunesCountry: "US"
    },
    gunId: "candy_bazooka",
    meleeId: "twin_saber",
    baseEnemyCount: 8,
    maxConcurrent: 5,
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
        tag: "✍️ 神筆密碼",
        mode: "text",
        prompt: "寫國字「橫畫（一）」時，正確方向是？",
        speech: "寫國字橫畫的時候，正確方向是哪邊到哪邊？",
        options: ["從右寫到左", "從左寫到右", "從下寫到上", "隨便都可以"],
        answer: 1,
        hint: "小秘訣：所有橫畫一律「由左往右」寫喔！"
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
        speech: "elephant, elephant",
        speechLang: "en-US",
        options: ["🥚 egg", "🐟 fish", "🐘 elephant", "🪭 fan"],
        answer: 2,
        hint: "E is for elephant！長鼻子的大象！"
      }
    ]
  },
  {
    stage: 6,
    waveStart: 26,
    waveEnd: 30,
    title: "第 6 大關・超人獨角獸",
    stagePerk: "⚡ 雷神護體電球",
    music: {
      title: "Superman", artist: "倪子岡", videoId: "XKigvhkz-HY",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e7/33/e6/e733e62a-1890-4505-c57c-42b27d059cd4/mzaf_5840924708711719496.plus.aac.p.m4a",
      itunesQuery: "Superman 倪子岡", itunesCountry: "TW"
    },
    gunId: "unicorn_blaster",
    meleeId: "dragon_katana",
    baseEnemyCount: 9,
    maxConcurrent: 5,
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
        prompt: "🎧 聽聲音挑國字：哪一個是「ㄌㄧㄤˇ」？",
        speech: "兩個人的兩！請挑出國字，兩！",
        options: ["人", "兩", "拉", "找"],
        answer: 1,
        hint: "屋簷裡面住著兩個人，就是「兩」字！"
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
        tag: "🎧 聲波密碼",
        mode: "listen",
        prompt: "🎧 聽聲音挑國字：「一（　）青蛙跳進水裡。」",
        speech: "一隻青蛙跳進水裡！請挑出國字，隻！",
        options: ["朵", "隻", "個", "把"],
        answer: 1,
        hint: "小動物常用「隻」來數喔：一隻青蛙！"
      },
      {
        id: "q30",
        subject: "英語",
        tag: "🌍 星際暗號",
        mode: "listen",
        prompt: "🎧 聽英文發音，挑出正確單字！",
        speech: "fish, fish",
        speechLang: "en-US",
        options: ["🪭 fan", "🐟 fish", "🐦 bird", "🐜 ant"],
        answer: 1,
        hint: "F is for fish！在水裡游的小魚！"
      }
    ]
  },
  {
    stage: 7,
    waveStart: 31,
    waveEnd: 35,
    title: "第 7 大關・星辰掃射",
    stagePerk: "🌈 霓虹極光光波",
    music: {
      title: "稻香", artist: "周杰倫", videoId: "4dIiSXT8oYk",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/af/d8/da/afd8daa7-b2aa-fb44-b4e0-258ad25187f5/mzaf_18323630198043973445.plus.aac.p.m4a",
      itunesQuery: "稻香 周杰倫", itunesCountry: "TW"
    },
    gunId: "star_minigun",
    meleeId: "star_scythe",
    baseEnemyCount: 10,
    maxConcurrent: 5,
    questions: [
      {
        id: "q31",
        subject: "數學",
        tag: "⏰ 時光密碼",
        mode: "text",
        prompt: "短針指著 7，長針指著 12，現在是幾點？",
        speech: "時鐘上，短針指著 7，長針指著 12，現在是幾點鐘？",
        options: ["12 點鐘", "7 點鐘", "7 點半", "6 點鐘"],
        answer: 1,
        hint: "長針指著 12 就是整點，看短針指著 7 就是 7 點鐘！"
      },
      {
        id: "q32",
        subject: "國語",
        tag: "🎧 聲波密碼",
        mode: "listen",
        prompt: "🎧 聽聽看：「什」麼的注音是哪一個？",
        speech: "什麼的什！請挑出正確的注音！",
        options: ["ㄕㄣˊ", "ㄕㄜˊ", "ㄙㄜˊ", "ㄕㄥˊ"],
        answer: 1,
        hint: "課本裡的「什麼」唸「ㄕㄜˊ ˙ㄇㄜ」喔！"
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
        tag: "🧩 配對密碼",
        mode: "text",
        prompt: "相反詞配對：「裡面」的相反詞是？",
        speech: "裡面的相反詞是什麼？",
        options: ["前面", "外面", "上面", "後面"],
        answer: 1,
        hint: "門的裡面和門的「外面」是相反的喔！"
      },
      {
        id: "q35",
        subject: "英語",
        tag: "🌍 星際暗號",
        mode: "text",
        prompt: "大寫字母「D」的小寫是哪一個？",
        speech: "D",
        speechLang: "en-US",
        options: ["b", "d", "p", "g"],
        answer: 1,
        hint: "小寫 d 的肚子朝左邊，跟 b 剛好相反喔！"
      }
    ]
  },
  {
    stage: 8,
    waveStart: 36,
    waveEnd: 40,
    title: "第 8 大關・磁能光柱",
    stagePerk: "🛡️ 星際能量護盾",
    music: {
      title: "Bling-Bang-Bang-Born", artist: "Creepy Nuts", videoId: "mLW35YMzELE",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5c/54/5e/5c545e9a-c8ca-c673-f85d-a74b14c2c882/mzaf_2313943576213161760.plus.aac.p.m4a",
      itunesQuery: "Bling-Bang-Bang-Born Creepy Nuts", itunesCountry: "JP"
    },
    gunId: "railgun",
    meleeId: "dragon_greatsword",
    baseEnemyCount: 11,
    maxConcurrent: 6,
    questions: [
      {
        id: "q36",
        subject: "數學",
        tag: "⏰ 時光密碼",
        mode: "text",
        prompt: "短針在 3 和 4 中間，長針指著 6，是幾點？",
        speech: "時鐘上，短針在 3 和 4 中間，長針指著 6，現在是幾點？",
        options: ["4 點半", "3 點鐘", "3 點半", "6 點鐘"],
        answer: 2,
        hint: "長針指著 6 是「半」，短針剛過 3 還沒到 4，所以是 3 點半！"
      },
      {
        id: "q37",
        subject: "國語",
        tag: "🧩 配對密碼",
        mode: "text",
        prompt: "相反詞配對：「早上」的相反詞是？",
        speech: "早上的相反詞是什麼？",
        options: ["晚上", "中午", "明天", "昨天"],
        answer: 0,
        hint: "太陽出來是早上，月亮出來是「晚上」！"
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
        hint: "數花的時候用「朵」：一朵花！"
      },
      {
        id: "q40",
        subject: "英語",
        tag: "🌍 星際暗號",
        mode: "listen",
        prompt: "🎧 聽英文發音，挑出正確單字！",
        speech: "egg, egg",
        speechLang: "en-US",
        options: ["🥚 egg", "☕ cup", "🐱 cat", "🐟 fish"],
        answer: 0,
        hint: "E is for egg！營養好吃的蛋！"
      }
    ]
  },
  {
    stage: 9,
    waveStart: 41,
    waveEnd: 45,
    title: "第 9 大關・黃金巨龍",
    stagePerk: "🐉 龍炎追蹤飛彈",
    music: {
      title: "Golden", artist: "HUNTR/X（KPop Demon Hunters）", videoId: "yebNIHKAC4A",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4a/9d/a1/4a9da1c4-096f-8f45-4a3b-c883c45ca451/mzaf_3059921854949935161.plus.aac.p.m4a",
      itunesQuery: "Golden HUNTR/X", itunesCountry: "US"
    },
    gunId: "dragon_cannon",
    meleeId: "phoenix_sword",
    baseEnemyCount: 12,
    maxConcurrent: 6,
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
        tag: "🎧 聲波密碼",
        mode: "listen",
        prompt: "🎧 聽聽看：「長」短的注音是哪一個？",
        speech: "長短的長！請挑出正確的注音！",
        options: ["ㄓㄤˇ", "ㄔㄤˊ", "ㄘㄤˊ", "ㄔㄤˇ"],
        answer: 1,
        hint: "小路很長、長短的「長」唸 ㄔㄤˊ（二聲）喔！"
      },
      {
        id: "q43",
        subject: "數學",
        tag: "🌟 冒險任務",
        mode: "text",
        prompt: "樹上有 4 隻鳥，又飛來 5 隻，共有幾隻？",
        speech: "樹上有 4 隻小鳥，又飛來了 5 隻，現在共有幾隻？",
        options: ["1 隻", "8 隻", "9 隻", "10 隻"],
        answer: 2,
        hint: "又飛來了代表變多，用加法：4 加 5 等於 9！"
      },
      {
        id: "q44",
        subject: "國語",
        tag: "🎧 聲波密碼",
        mode: "listen",
        prompt: "🎧 聽聽看：「走」路的注音是哪一個？",
        speech: "走路的走！請挑出正確的注音！",
        options: ["ㄓㄡˇ", "ㄗㄡˇ", "ㄘㄡˇ", "ㄗㄨㄛˇ"],
        answer: 1,
        hint: "走路的「走」不用捲舌，是 ㄗㄡˇ！"
      },
      {
        id: "q45",
        subject: "英語",
        tag: "🌍 星際暗號",
        mode: "listen",
        prompt: "🎧 聽英文發音，挑出正確單字！",
        speech: "duck, duck",
        speechLang: "en-US",
        options: ["🐶 dog", "☕ cup", "🦆 duck", "🥚 egg"],
        answer: 2,
        hint: "D is for duck！呱呱叫的小鴨子！"
      }
    ]
  },
  {
    stage: 10,
    waveStart: 46,
    waveEnd: 50,
    title: "第 10 大關・宇宙王者終戰",
    stagePerk: "👑 王者彩虹覺醒",
    music: {
      title: "Zoo", artist: "Shakira（動物方城市 2）", videoId: "Kw3935PH01E",
      audioUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4e/80/c1/4e80c137-3efd-8051-6a8b-47831fccb1db/mzaf_17520220544889564927.plus.aac.p.m4a",
      itunesQuery: "Zoo Shakira Zootopia", itunesCountry: "US"
    },
    gunId: "cosmic_king_cannon",
    meleeId: "rainbow_genesis_sword",
    baseEnemyCount: 13,
    maxConcurrent: 7,
    questions: [
      {
        id: "q46",
        subject: "數學",
        tag: "⏰ 時光密碼",
        mode: "text",
        prompt: "時鐘上，哪一根針代表「幾點鐘」？",
        speech: "時鐘上，哪一根針代表幾點鐘？",
        options: ["長長的針", "短短的針", "細細的針", "數字 12"],
        answer: 1,
        hint: "口訣記起來：短針看幾點，長針看幾分！"
      },
      {
        id: "q47",
        subject: "國語",
        tag: "🎧 聲波密碼",
        mode: "listen",
        prompt: "🎧 聽聽看：「紅」花的注音是哪一個？",
        speech: "紅花的紅！請挑出正確的注音！",
        options: ["ㄏㄨㄥˊ", "ㄏㄥˊ", "ㄍㄨㄥˊ", "ㄎㄨㄥˊ"],
        answer: 0,
        hint: "紅色的紅：ㄏ～ㄨㄥˊ，二聲紅！"
      },
      {
        id: "q48",
        subject: "數學",
        tag: "🌟 冒險任務",
        mode: "text",
        prompt: "籃子有 9 顆蘋果，吃掉 6 顆，還剩幾顆？",
        speech: "籃子裡有 9 顆蘋果，吃掉了 6 顆，還剩下幾顆？",
        options: ["15 顆", "4 顆", "3 顆", "2 顆"],
        answer: 2,
        hint: "吃掉就變少了，用減法：9 減 6 等於 3！"
      },
      {
        id: "q49",
        subject: "國語",
        tag: "🎧 聲波密碼",
        mode: "listen",
        prompt: "🎧 聽聲音挑詞語：「大家（　）去玩秋千！」",
        speech: "大家一起去玩秋千！請挑出詞語，一起！",
        options: ["一起", "什麼", "長短", "外面"],
        answer: 0,
        hint: "大家共同做一件事，要用「一起」喔！"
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

// 備用萬用熱血歌曲（萬一某首 YouTube 影片在該裝置被限制嵌入時自動接棒）
const FALLBACK_TRACK = {
  title: "Soda Pop",
  artist: "Saja Boys（KPop Demon Hunters）",
  videoId: "983bBbJx0Mk"
};

// 工具函式：依據當前波次（1～50）取得對應大關階段設定（1～10）
function getStageByWave(waveNum) {
  const clamped = Math.max(1, Math.min(50, waveNum));
  const idx = Math.floor((clamped - 1) / 5);
  return CAMPAIGN_STAGES[idx] || CAMPAIGN_STAGES[0];
}
