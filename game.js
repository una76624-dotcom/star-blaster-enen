// =========================================================================
// 🌟 星際特攻隊：雙人鑰匙武器大亂鬥（單人闖關 ＋ 雙手機/iPad 即時競技）
// 武器資料（25 種槍 ＋ 25 種刀）與造型繪製引擎定義於 weapons.js
// =========================================================================

// -------------------- 2. 六大主題場地資料（全部加入會動的動態障礙物！） --------------------
const MAPS = [
  {
    id: "meadow",
    name: "陽光大草原",
    icon: "🌳",
    desc: "綠草花地＋會滑動的巡邏木箱掩體，跑位超有趣！",
    cardBg: "linear-gradient(135deg, #2ecc71, #1e8449)",
    floorColor: "#388e3c",
    gridColor: "rgba(255, 255, 255, 0.08)",
    obstacleColor: "#a0683c",
    obstacleBorder: "#ffe082",
    slippery: false,
    hasLava: false,
    obstacles: [
      { x: 0.25, y: 0.26, w: 92, h: 52, move: "horizontal", range: 130, speed: 1.3, phase: 0 },
      { x: 0.75, y: 0.74, w: 92, h: 52, move: "horizontal", range: 130, speed: 1.3, phase: Math.PI },
      { x: 0.22, y: 0.70, w: 72, h: 72, move: "static" },
      { x: 0.78, y: 0.30, w: 72, h: 72, move: "static" },
      { x: 0.50, y: 0.50, w: 84, h: 40, move: "orbit", range: 150, speed: 0.9, phase: 0 }
    ]
  },
  {
    id: "castle",
    name: "積木城堡",
    icon: "🏰",
    desc: "會上下開合的彩色積木城門，躲門後偷襲超刺激！",
    cardBg: "linear-gradient(135deg, #f39c12, #d35400)",
    floorColor: "#5c4d7d",
    gridColor: "rgba(255, 230, 180, 0.08)",
    obstacleColor: "#e67e22",
    obstacleBorder: "#ffd54f",
    slippery: false,
    hasLava: false,
    obstacles: [
      { x: 0.32, y: 0.50, w: 46, h: 120, move: "vertical", range: 145, speed: 1.5, phase: 0 },
      { x: 0.68, y: 0.50, w: 46, h: 120, move: "vertical", range: 145, speed: 1.5, phase: Math.PI },
      { x: 0.50, y: 0.24, w: 145, h: 42, move: "horizontal", range: 120, speed: 1.1, phase: 0 },
      { x: 0.50, y: 0.76, w: 145, h: 42, move: "horizontal", range: 120, speed: 1.1, phase: Math.PI }
    ]
  },
  {
    id: "ice",
    name: "冰雪滑冰場",
    icon: "❄️",
    desc: "滑溜冰面＋到處滑行的發光巨冰塊，飄移對決超爽！",
    cardBg: "linear-gradient(135deg, #3498db, #1b4f72)",
    floorColor: "#2471a3",
    gridColor: "rgba(210, 245, 255, 0.14)",
    obstacleColor: "#85c1e9",
    obstacleBorder: "#ffffff",
    slippery: true,
    hasLava: false,
    obstacles: [
      { x: 0.50, y: 0.30, w: 86, h: 56, move: "horizontal", range: 230, speed: 1.7, phase: 0 },
      { x: 0.50, y: 0.70, w: 86, h: 56, move: "horizontal", range: 230, speed: 1.7, phase: Math.PI },
      { x: 0.50, y: 0.50, w: 66, h: 66, move: "orbit", range: 170, speed: 1.2, phase: 0 },
      { x: 0.50, y: 0.50, w: 66, h: 66, move: "orbit", range: 170, speed: 1.2, phase: Math.PI }
    ]
  },
  {
    id: "volcano",
    name: "熔岩火山口",
    icon: "🌋",
    desc: "發光岩漿池＋移動黑曜石護盾牆，邊閃邊打超刺激！",
    cardBg: "linear-gradient(135deg, #e74c3c, #7b241c)",
    floorColor: "#2c2228",
    gridColor: "rgba(255, 110, 64, 0.10)",
    obstacleColor: "#54414e",
    obstacleBorder: "#ff7043",
    slippery: false,
    hasLava: true,
    obstacles: [
      { x: 0.50, y: 0.50, w: 78, h: 48, move: "orbit", range: 195, speed: 1.15, phase: 0 },
      { x: 0.50, y: 0.50, w: 78, h: 48, move: "orbit", range: 195, speed: 1.15, phase: Math.PI },
      { x: 0.22, y: 0.50, w: 50, h: 105, move: "vertical", range: 140, speed: 1.4, phase: 0 },
      { x: 0.78, y: 0.50, w: 50, h: 105, move: "vertical", range: 140, speed: 1.4, phase: Math.PI }
    ]
  },
  {
    id: "space",
    name: "星際太空站",
    icon: "🚀",
    desc: "繞行公轉的科幻衛星掩體＋自動開合雷射貨櫃！",
    cardBg: "linear-gradient(135deg, #6c5ce7, #192a56)",
    floorColor: "#141a33",
    gridColor: "rgba(77, 238, 234, 0.12)",
    obstacleColor: "#2d3a6e",
    obstacleBorder: "#4deeea",
    slippery: false,
    hasLava: false,
    obstacles: [
      { x: 0.50, y: 0.50, w: 70, h: 70, move: "orbit", range: 175, speed: 1.0, phase: 0 },
      { x: 0.50, y: 0.50, w: 70, h: 70, move: "orbit", range: 175, speed: 1.0, phase: Math.PI * 0.66 },
      { x: 0.50, y: 0.50, w: 70, h: 70, move: "orbit", range: 175, speed: 1.0, phase: Math.PI * 1.33 },
      { x: 0.50, y: 0.20, w: 120, h: 38, move: "horizontal", range: 180, speed: 1.5, phase: 0 },
      { x: 0.50, y: 0.80, w: 120, h: 38, move: "horizontal", range: 180, speed: 1.5, phase: Math.PI }
    ]
  },
  {
    id: "candy",
    name: "糖果樂園",
    icon: "🍬",
    desc: "餅乾地板＋會左右彈跳滑動的巨型彩色棒棒糖！",
    cardBg: "linear-gradient(135deg, #ff7eb3, #8e44ad)",
    floorColor: "#6c3461",
    gridColor: "rgba(255, 215, 240, 0.12)",
    obstacleColor: "#ff85b3",
    obstacleBorder: "#fff0f6",
    slippery: false,
    hasLava: false,
    obstacles: [
      { x: 0.30, y: 0.32, w: 76, h: 76, move: "horizontal", range: 140, speed: 1.4, phase: 0 },
      { x: 0.70, y: 0.68, w: 76, h: 76, move: "horizontal", range: 140, speed: 1.4, phase: Math.PI },
      { x: 0.28, y: 0.68, w: 72, h: 72, move: "vertical", range: 120, speed: 1.3, phase: 0.5 },
      { x: 0.72, y: 0.32, w: 72, h: 72, move: "vertical", range: 120, speed: 1.3, phase: 3.6 }
    ]
  }
];

// -------------------- 3. 音效合成器 --------------------
const SoundFX = {
  ctx: null,
  enabled: true,

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
  },

  playTone(freqStart, freqEnd, duration, type = "sine", volume = 0.12) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  },

  shoot() { this.playTone(620, 220, 0.09, "triangle", 0.11); },
  shotgun() { this.playTone(320, 90, 0.16, "sawtooth", 0.12); },
  laser() { this.playTone(1100, 380, 0.12, "square", 0.08); },
  rocket() { this.playTone(260, 80, 0.22, "sawtooth", 0.14); },
  slash() { this.playTone(520, 140, 0.11, "sine", 0.13); },
  deflect() { this.playTone(900, 1450, 0.10, "triangle", 0.14); },
  hit() { this.playTone(280, 160, 0.06, "triangle", 0.08); },
  pop() { this.playTone(440, 880, 0.12, "sine", 0.13); },
  key() {
    this.playTone(880, 1320, 0.09, "sine", 0.14);
    setTimeout(() => this.playTone(1320, 1760, 0.12, "sine", 0.12), 70);
  },
  buy() {
    this.playTone(523, 784, 0.10, "triangle", 0.14);
    setTimeout(() => this.playTone(784, 1046, 0.16, "triangle", 0.14), 90);
  },
  dash() { this.playTone(300, 720, 0.11, "sine", 0.10); },
  hurt() { this.playTone(180, 90, 0.18, "sawtooth", 0.12); }
};

// -------------------- 3.4 預載 16 隻高還原 Poppy Playtime ＋ 最夯流行卡通元素透明精靈圖 --------------------
const MONSTER_SPRITES = {};
const SPRITE_KEYS = [
  "huggy", "kissy", "mommy", "prototype",
  "catnap", "yarnaby", "pianosaurus", "doey",
  "pixel_cube", "thunder_mon", "space_bean", "wild_bot",
  "jelly_octo", "burger_mon", "cactus_mon", "toaster_bot"
];
SPRITE_KEYS.forEach(key => {
  const img = new Image();
  img.src = `sprites/${key}.png`;
  MONSTER_SPRITES[key] = img;
});

// -------------------- 3.5 純 YouTube 原曲直連播放引擎（100% 播恩恩清單真實原曲，絕不用合成電子音！） --------------------
const EnergyMusicPlayer = {
  isPlaying: false,
  userPaused: false,
  currentStageNum: 1,
  currentTrack: CAMPAIGN_STAGES[0].music,

  // 組合標準官方 YouTube 內嵌原曲網址（autoplay + playsinline + loop，支援 iPad／手機／電腦！）
  buildEmbedUrl(videoId) {
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&controls=1&playsinline=1&loop=1&playlist=${videoId}&rel=0&modestbranding=1`;
  },

  // 切換並直接播放指定大關階段（1～10）的 YouTube 原曲（10 首完全不重複！）
  playStageTrack(stageNum, forcePlay = false) {
    const idx = Math.max(0, Math.min(CAMPAIGN_STAGES.length - 1, stageNum - 1));
    const nextTrack = CAMPAIGN_STAGES[idx].music;
    const isChanged = this.currentStageNum !== stageNum || this.currentTrack.videoId !== nextTrack.videoId;
    this.currentStageNum = stageNum;
    this.currentTrack = nextTrack;

    if (forcePlay) this.userPaused = false;
    this.updateUI();

    if (this.userPaused) return;

    const dock = document.getElementById("ytMiniDock");
    const iframe = document.getElementById("ytDirectIframe");
    if (dock) dock.classList.remove("hidden");
    if (iframe && (isChanged || !this.isPlaying || !iframe.src.includes(nextTrack.videoId))) {
      iframe.src = this.buildEmbedUrl(nextTrack.videoId);
    }
    this.isPlaying = true;
    this.updateUI();
  },

  // 手動切換到下一首恩恩原曲（1～10 循環試聽）
  nextTrack() {
    const nextStage = (this.currentStageNum % CAMPAIGN_STAGES.length) + 1;
    this.playStageTrack(nextStage, true);
  },

  // 答題階段預留（純 iframe 模式保持原曲順播不中斷，避免 iPad 重載需重按！）
  setDucking() {},

  // 播放目前階段的 YouTube 原曲
  play() {
    this.userPaused = false;
    this.playStageTrack(this.currentStageNum, true);
  },

  // 暫停並清空原曲播放
  pause() {
    this.userPaused = true;
    this.isPlaying = false;
    const iframe = document.getElementById("ytDirectIframe");
    const dock = document.getElementById("ytMiniDock");
    if (iframe) iframe.src = "";
    if (dock) dock.classList.add("hidden");
    this.updateUI();
  },

  // 單一按鈕切換播放／暫停
  toggle() {
    if (this.isPlaying) this.pause();
    else this.play();
  },

  updateUI() {
    const title = this.currentTrack ? this.currentTrack.title : "星期五晚上";
    const shortTitle = title.length > 9 ? title.slice(0, 9) + "…" : title;
    const btnLobby = document.getElementById("btnLobbyMusic");
    const btnHud = document.getElementById("btnMusicBox");
    const dockTitle = document.getElementById("ytMiniTitle");
    if (dockTitle) dockTitle.textContent = `🎵 ${this.currentStageNum}/10・${title}`;
    if (btnLobby) {
      btnLobby.classList.toggle("playing", this.isPlaying);
      btnLobby.innerHTML = this.isPlaying ? toZhuyinHTML("⏸️ 停音樂") : toZhuyinHTML("🎵 放音樂");
    }
    if (btnHud) {
      btnHud.classList.toggle("playing", this.isPlaying);
      btnHud.textContent = this.isPlaying ? `⏸️ ${shortTitle}` : `🎵 ${shortTitle}`;
    }
  }
};

window.onYouTubeIframeAPIReady = function () {};

// -------------------- 3.8 每日 10 分鐘護眼定時鎖定引擎（防重新整理偷玩！） --------------------
const TIMER_KEY = "star_blaster_enen_timer_v1";

const PlayTimer = {
  date: "",
  usedSeconds: 0,
  bonusSeconds: 0,
  saveAccum: 0,

  // 取得台灣本地今日日期字串（YYYY-MM-DD）
  getTodayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  },

  load() {
    const today = this.getTodayStr();
    try {
      const raw = localStorage.getItem(TIMER_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.date === today) {
          this.date = today;
          this.usedSeconds = Number(parsed.usedSeconds) || 0;
          this.bonusSeconds = Number(parsed.bonusSeconds) || 0;
          return;
        }
      }
    } catch (e) {
      console.warn("讀取每日計時器失敗", e);
    }
    // 新的一天自動歸零重新享有 10 分鐘！
    this.date = today;
    this.usedSeconds = 0;
    this.bonusSeconds = 0;
    this.persist();
  },

  persist() {
    try {
      localStorage.setItem(TIMER_KEY, JSON.stringify({
        date: this.date || this.getTodayStr(),
        usedSeconds: Math.floor(this.usedSeconds),
        bonusSeconds: Math.floor(this.bonusSeconds)
      }));
    } catch (e) {
      console.warn("寫入每日計時器失敗", e);
    }
  },

  getTotalLimit() {
    return (QUIZ_TERM_META.dailyLimitSeconds || 600) + this.bonusSeconds;
  },

  getRemainingSeconds() {
    // 跨午夜自動刷新
    if (this.date !== this.getTodayStr()) this.load();
    return Math.max(0, this.getTotalLimit() - this.usedSeconds);
  },

  isTimeUp() {
    return this.getRemainingSeconds() <= 0;
  },

  formatMMSS(sec) {
    const s = Math.max(0, Math.ceil(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  },

  // 僅在實際打怪戰鬥期間扣秒（答題思考不扣遊戲時間！）
  tick(dt) {
    if (this.date !== this.getTodayStr()) this.load();
    this.usedSeconds += dt;
    this.saveAccum += dt;
    if (this.saveAccum >= 3) {
      this.saveAccum = 0;
      this.persist();
    }
    this.updateUI();
    if (this.isTimeUp()) {
      this.persist();
      triggerDailyTimeUp();
    }
  },

  addBonusMinutes(mins) {
    if (this.date !== this.getTodayStr()) this.load();
    this.bonusSeconds += mins * 60;
    this.persist();
    this.updateUI();
  },

  resetToday() {
    this.date = this.getTodayStr();
    this.usedSeconds = 0;
    this.bonusSeconds = 0;
    this.persist();
    this.updateUI();
  },

  updateUI() {
    const rem = this.getRemainingSeconds();
    const formatted = this.formatMMSS(rem);
    const hudTimerEl = document.getElementById("hudPlayTimer");
    const pillEl = document.getElementById("playTimerPill");
    const lobbyEl = document.getElementById("lobbyTimeLeft");

    if (hudTimerEl) hudTimerEl.textContent = formatted;
    if (lobbyEl) lobbyEl.textContent = rem <= 0 ? "時間到" : formatted;
    if (pillEl) {
      pillEl.classList.toggle("warn", rem > 60 && rem <= 120);
      pillEl.classList.toggle("danger", rem <= 60);
    }
  }
};

// 時間到：立刻存好進度、暫停遊戲與音樂並顯示鎖定畫面
function triggerDailyTimeUp() {
  if (gameMode === "solo" && wave >= 1) {
    saveData.campaignWave = Math.max(1, Math.min(50, wave));
    persistSave();
  }
  cleanupPeer();
  gameState = "timeup";
  touchFiring = false;
  mouse.down = false;
  EnergyMusicPlayer.pause();
  SoundFX.buy();

  hudTop.classList.add("hidden");
  hudBottom.classList.add("hidden");
  touchControls.classList.add("hidden");
  bossBarWrap.classList.add("hidden");
  lobbyOverlay.classList.add("hidden");
  pauseOverlay.classList.add("hidden");
  shopOverlay.classList.add("hidden");
  mpOverlay.classList.add("hidden");
  quizOverlay.classList.add("hidden");
  stageUnlockOverlay.classList.add("hidden");
  gameOverOverlay.classList.add("hidden");

  document.getElementById("timeUpWave").innerHTML = toZhuyinHTML(`第 ${saveData.campaignWave}/50 關`);
  document.getElementById("timeUpQuiz").innerHTML = toZhuyinHTML(`${saveData.clearedStages.length * 5}/50 格`);
  timeUpOverlay.classList.remove("hidden");
}

window.addEventListener("beforeunload", () => {
  PlayTimer.persist();
});

// -------------------- 4. 玩家存檔狀態（localStorage） --------------------
const SAVE_KEY = "star_blaster_enen_save_v1";

let saveData = {
  termId: QUIZ_TERM_META.termId, // 滾動題庫學期版本（換學期自動刷新答題進度）
  level: 1,                      // 玩家冒險等級（越高等解鎖越強武器＋血量上限更高！）
  xp: 0,                         // 目前經驗值
  keys: 0,                       // 鑰匙必須靠打敗怪物或過關任務獲得！
  unlockedGuns: ["water_pistol"],
  unlockedMelees: ["wood_sword"],
  unlockedSuits: ["classic"],
  unlockedAccessories: ["none"],
  equippedGun: "water_pistol",
  equippedMelee: "wood_sword",
  equippedSuit: "classic",
  equippedAccessory: "none",
  selectedMap: "meadow",
  bestScore: 0,
  campaignWave: 1,               // 目前單人 50 關闖關存檔點（1～50）
  clearedStages: [],             // 已全對通過的 5 題大關編號（1～10）
  totalAnsweredCorrect: 0        // 累計答對題數
};

// 計算升到下一級所需的經驗值（Lv.1 → Lv.15 流暢成長）
function getXpToNextLevel(lv) {
  return 75 + (lv - 1) * 45;
}

// 獲得經驗值並自動檢查升級
function gainXp(amount) {
  saveData.xp += amount;
  let leveledUp = false;
  while (saveData.xp >= getXpToNextLevel(saveData.level)) {
    saveData.xp -= getXpToNextLevel(saveData.level);
    saveData.level += 1;
    leveledUp = true;
  }
  persistSave();
  if (leveledUp) {
    SoundFX.buy();
    if (player) {
      player.maxHp = 100 + (saveData.level - 1) * 10;
      player.hp = player.maxHp; // 升級貼心自動補滿血！
      spawnBurst(player.x, player.y, "#e0aaff", 30, 260);
    }
    showBanner(`🎉 升級啦！達到 Lv.${saveData.level}！`, 2.4);
  }
}

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      saveData = { ...saveData, ...parsed };
      if (saveData.equippedGun === "bubble_gun") saveData.equippedGun = "water_pistol";
      if (!saveData.unlockedGuns.includes("water_pistol")) saveData.unlockedGuns.push("water_pistol");
      if (!Array.isArray(saveData.unlockedSuits) || !saveData.unlockedSuits.includes("classic")) saveData.unlockedSuits = ["classic"];
      if (!Array.isArray(saveData.unlockedAccessories) || !saveData.unlockedAccessories.includes("none")) saveData.unlockedAccessories = ["none"];
      if (!saveData.equippedSuit) saveData.equippedSuit = "classic";
      if (!saveData.equippedAccessory) saveData.equippedAccessory = "none";
      if (!Array.isArray(saveData.clearedStages)) saveData.clearedStages = [];
      if (!saveData.campaignWave || saveData.campaignWave < 1 || saveData.campaignWave > 50) saveData.campaignWave = 1;
      // 若換了新學期題庫版本，保留所有武器與鑰匙，僅重置 50 題與闖關進度重新挑戰！
      if (saveData.termId !== QUIZ_TERM_META.termId) {
        saveData.termId = QUIZ_TERM_META.termId;
        saveData.campaignWave = 1;
        saveData.clearedStages = [];
        persistSave();
      }
    }
  } catch (e) {
    console.warn("讀取存檔失敗", e);
  }
}

function persistSave() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
  } catch (e) {
    console.warn("寫入存檔失敗", e);
  }
}

function getGunById(id) { return GUN_WEAPONS.find(w => w.id === id) || GUN_WEAPONS[0]; }
function getMeleeById(id) { return MELEE_WEAPONS.find(w => w.id === id) || MELEE_WEAPONS[0]; }
function getEquippedGun() { return getGunById(saveData.equippedGun); }
function getEquippedMelee() { return getMeleeById(saveData.equippedMelee); }
function getMapById(id) { return MAPS.find(m => m.id === id) || MAPS[0]; }
function getSelectedMap() { return getMapById(activeMapId || saveData.selectedMap); }

// -------------------- 5. DOM 參照與畫布初始化 --------------------
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const WORLD_W = 1440;
const WORLD_H = 960;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const hudTop = document.getElementById("hudTop");
const hudBottom = document.getElementById("hudBottom");
const hpBarFill = document.getElementById("hpBarFill");
const hpText = document.getElementById("hpText");
const hudLevel = document.getElementById("hudLevel");
const hudXpFill = document.getElementById("hudXpFill");
const waveIcon = document.getElementById("waveIcon");
const waveText = document.getElementById("waveText");
const mapBadgeText = document.getElementById("mapBadgeText");
const hudKeys = document.getElementById("hudKeys");
const hudScore = document.getElementById("hudScore");
const scorePill = document.getElementById("scorePill");
const vsScoreBoard = document.getElementById("vsScoreBoard");
const vsP1Score = document.getElementById("vsP1Score");
const vsP2Score = document.getElementById("vsP2Score");
const vsTimerEl = document.getElementById("vsTimer");
const bossBarWrap = document.getElementById("bossBarWrap");
const bossNameEl = document.getElementById("bossName");
const bossHpFill = document.getElementById("bossHpFill");
const centerBanner = document.getElementById("centerBanner");
const dashBarFill = document.getElementById("dashBarFill");
const touchControls = document.getElementById("touchControls");

const slotGun = document.getElementById("slotGun");
const slotMelee = document.getElementById("slotMelee");
const slotGunIcon = document.getElementById("slotGunIcon");
const slotGunName = document.getElementById("slotGunName");
const slotMeleeIcon = document.getElementById("slotMeleeIcon");
const slotMeleeName = document.getElementById("slotMeleeName");

const lobbyOverlay = document.getElementById("lobbyOverlay");
const mpOverlay = document.getElementById("mpOverlay");
const shopOverlay = document.getElementById("shopOverlay");
const pauseOverlay = document.getElementById("pauseOverlay");
const gameOverOverlay = document.getElementById("gameOverOverlay");
const quizOverlay = document.getElementById("quizOverlay");
const stageUnlockOverlay = document.getElementById("stageUnlockOverlay");
const timeUpOverlay = document.getElementById("timeUpOverlay");
const parentOverlay = document.getElementById("parentOverlay");

// -------------------- 6. 遊戲與雙人連線核心狀態 --------------------
let gameState = "lobby"; // lobby | playing | paused | gameover
let gameMode = "solo";   // solo（單人闖關） | vs（雙人即時搶鑰匙大賽）
let activeMapId = "meadow";
let shopReturnState = "lobby";
let currentShopTab = "guns";

// 雙人連線狀態（WebSocket）
let ws = null;
let myRole = "solo"; // "solo" | "p1"（藍隊房主） | "p2"（粉隊挑戰者）
let currentRoomCode = "";
let netSyncAccum = 0;

// 雙人比賽狀態
let vsTimeLeft = 90;
let p1Score = 0;
let p2Score = 0;
let p2RemoteInput = { moveX: 0, moveY: 0, angle: Math.PI, firing: false, activeSlot: "gun", gunId: "water_pistol", meleeId: "wood_sword", dashReq: false };

// 實體清單
let player = null;     // 本機控制的英雄（單人為唯一英雄；雙人若為 p1 則是藍隊，若為 p2 則是粉隊）
let rival = null;      // 雙人模式中的對手英雄
let bullets = [];
let enemyBullets = [];
let enemies = [];
let pickups = [];
let particles = [];
let slashEffects = [];
let floatingTexts = [];
let activeObstacles = [];

// 單人波次與通用狀態
let wave = 1;
let enemiesToSpawn = 0;
let spawnTimer = 0;
let vsSpawnTimer = 0;
let vsKeyTimer = 0;
let score = 0;
let sessionKeys = 0;
let combo = 0;
let comboTimer = 0;
let screenShake = 0;
let bannerTimer = 0;
let starField = [];

const camera = { x: 0, y: 0 };

// 鍵盤、滑鼠與手機虛擬搖桿輸入狀態
const keysPressed = {};
const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, down: false };
const isTouchDevice = ("ontouchstart" in window) || (navigator.maxTouchPoints > 0);
let touchEnabled = isTouchDevice;
const joyState = { active: false, id: null, dx: 0, dy: 0 };
let touchFiring = false;

// -------------------- 7. 介面渲染（大廳與商店） --------------------
function renderLobby() {
  document.getElementById("lobbyLevel").textContent = `Lv.${saveData.level}`;
  document.getElementById("lobbyKeys").textContent = saveData.keys;
  const suit = getSuitById(saveData.equippedSuit);
  setZyText("lobbyGun", `${suit.icon} ${suit.name}`);

  // 更新大廳純電玩風格冒險進度卡（極簡文字＋國字旁注音，完全沒有學校考試感！）
  setZyText("lobbyCampaignWave", `第 ${saveData.campaignWave}/50 關`);
  setZyText("lobbyQuizDone", `${saveData.clearedStages.length * 5}/50 格`);
  PlayTimer.updateUI();

  // 即時繪製大廳「我的站姿小英雄拿著槍預覽」（換服裝、戴帽子、換神槍全部即時更新！）
  const heroPreview = document.getElementById("lobbyHeroCanvas");
  if (heroPreview) {
    const hctx = heroPreview.getContext("2d");
    hctx.clearRect(0, 0, heroPreview.width, heroPreview.height);
    hctx.save();
    hctx.translate(46, 66);
    drawHeroModel(hctx, {
      team: "p1",
      suitId: saveData.equippedSuit,
      accId: saveData.equippedAccessory,
      gunId: saveData.equippedGun,
      meleeId: saveData.equippedMelee,
      activeSlot: "gun",
      angle: -0.06,
      scale: 1.18
    });
    hctx.restore();
  }

  // 檢查是否到達下學期題庫滾動更新提醒日
  const noticeEl = document.getElementById("lobbyTermNotice");
  if (noticeEl) {
    const today = PlayTimer.getTodayStr();
    noticeEl.classList.toggle("hidden", today < QUIZ_TERM_META.nextReviewDate);
  }

  // 依目前存檔關卡更新開始按鈕字樣（國字旁注音，支援隔天接續闖關！）
  const btnStart = document.getElementById("btnStartGame");
  if (btnStart) {
    btnStart.innerHTML = toZhuyinHTML(
      saveData.campaignWave > 1 ? `🚀 繼續第 ${saveData.campaignWave} 關` : "🚀 開始闖關"
    );
  }

  // 讓大廳歌單按鈕顯示目前進度對應的熱血歌曲
  const curStage = getStageByWave(saveData.campaignWave);
  if (!EnergyMusicPlayer.isPlaying) {
    EnergyMusicPlayer.currentStageNum = curStage.stage;
    EnergyMusicPlayer.currentTrack = curStage.music;
    EnergyMusicPlayer.updateUI();
  }

  // 極簡 6 大冒險場地卡片：只留大圖示＋短名＋國字旁直排注音，砍掉長說明！
  const mapGrid = document.getElementById("mapGrid");
  mapGrid.innerHTML = "";
  const shortMapNames = {
    meadow: "陽光草原",
    castle: "積木城堡",
    ice: "冰雪滑場",
    volcano: "熔岩火山",
    space: "太空基地",
    candy: "糖果樂園"
  };
  MAPS.forEach(map => {
    const isSelected = map.id === saveData.selectedMap;
    const card = document.createElement("button");
    card.className = `map-card map-card-compact ${isSelected ? "selected" : ""}`;
    card.style.background = map.cardBg;
    card.innerHTML = `
      <span class="map-card-title">${map.icon} ${toZhuyinHTML(shortMapNames[map.id] || map.name)}</span>
      ${isSelected ? '<span class="map-check">✓</span>' : ""}
    `;
    card.addEventListener("click", () => {
      SoundFX.pop();
      saveData.selectedMap = map.id;
      activeMapId = map.id;
      persistSave();
      buildMapObstacles();
      renderLobby();
    });
    mapGrid.appendChild(card);
  });
}

function renderShop() {
  document.getElementById("shopLevel").textContent = `Lv.${saveData.level}`;
  document.getElementById("shopKeys").textContent = saveData.keys;
  document.getElementById("tabGuns").classList.toggle("active", currentShopTab === "guns");
  document.getElementById("tabMelees").classList.toggle("active", currentShopTab === "melees");
  document.getElementById("tabSuits").classList.toggle("active", currentShopTab === "suits");
  document.getElementById("tabAccessories").classList.toggle("active", currentShopTab === "accessories");

  const isGunTab = currentShopTab === "guns";
  const isMeleeTab = currentShopTab === "melees";
  const isSuitTab = currentShopTab === "suits";
  const isAccTab = currentShopTab === "accessories";

  const list = isGunTab ? GUN_WEAPONS : isMeleeTab ? MELEE_WEAPONS : isSuitTab ? HERO_SUITS : HERO_ACCESSORIES;
  const unlockedList = isGunTab ? saveData.unlockedGuns : isMeleeTab ? saveData.unlockedMelees : isSuitTab ? saveData.unlockedSuits : saveData.unlockedAccessories;
  const equippedId = isGunTab ? saveData.equippedGun : isMeleeTab ? saveData.equippedMelee : isSuitTab ? saveData.equippedSuit : saveData.equippedAccessory;

  const shopGrid = document.getElementById("shopGrid");
  shopGrid.innerHTML = "";

  list.forEach(item => {
    const owned = unlockedList.includes(item.id);
    const equipped = equippedId === item.id;
    const reqLv = item.reqLevel || 1;
    const levelMet = saveData.level >= reqLv;
    const canAfford = saveData.keys >= item.cost && levelMet;

    const card = document.createElement("div");
    card.className = `weapon-item-card ${equipped ? "equipped" : ""}`;

    let btnHtml = "";
    if (equipped) btnHtml = `<button class="weapon-buy-btn btn-equipped" disabled>${toZhuyinHTML("✅ 穿戴中")}</button>`;
    else if (owned) btnHtml = `<button class="weapon-buy-btn btn-equip">${toZhuyinHTML("⚡ 換上")}</button>`;
    else if (!levelMet) btnHtml = `<button class="weapon-buy-btn btn-buy-key" disabled>🔒 Lv.${reqLv}</button>`;
    else btnHtml = `<button class="weapon-buy-btn btn-buy-key" ${canAfford ? "" : "disabled"}>🔑 ${item.cost} ${toZhuyinHTML("兌換")}</button>`;

    const barsHtml = (isGunTab || isMeleeTab) ? `
      <div class="weapon-bars">
        <div class="mini-stat-row">
          <span>${toZhuyinHTML("威力")}</span>
          <div class="mini-bar-bg"><div class="mini-bar-fill" style="width:${item.powerBar}%"></div></div>
        </div>
        <div class="mini-stat-row">
          <span>${toZhuyinHTML("攻速")}</span>
          <div class="mini-bar-bg"><div class="mini-bar-fill" style="width:${item.speedBar}%"></div></div>
        </div>
      </div>` : `<div class="weapon-role" style="text-align:center;color:#7cffc4;font-weight:900;">${toZhuyinHTML(item.role)}</div>`;

    card.innerHTML = `
      <div>
        <div class="weapon-head">
          <span class="weapon-big-icon">${item.icon}</span>
          <div>
            <div class="weapon-name">${toZhuyinHTML(item.name)}</div>
          </div>
        </div>
        <div class="weapon-preview-box" style="${(isSuitTab || isAccTab) ? "height:94px;" : ""}">
          <canvas width="160" height="${(isSuitTab || isAccTab) ? 90 : 50}"></canvas>
        </div>
      </div>
      ${barsHtml}
      ${btnHtml}
    `;

    // 即時繪製武器造型 或 主角實際穿上戰袍／配件的酷炫試穿預覽！
    const previewCanvas = card.querySelector("canvas");
    if (previewCanvas) {
      const pctx = previewCanvas.getContext("2d");
      pctx.save();
      if (isGunTab || isMeleeTab) {
        pctx.translate(isGunTab ? 52 : 42, 25);
        drawWeaponShape(pctx, item, isGunTab, 1.45);
      } else {
        pctx.translate(70, 56);
        drawHeroModel(pctx, {
          team: "p1",
          suitId: isSuitTab ? item.id : saveData.equippedSuit,
          accId: isAccTab ? item.id : saveData.equippedAccessory,
          gunId: saveData.equippedGun,
          meleeId: saveData.equippedMelee,
          activeSlot: "gun",
          angle: -0.04,
          scale: 1.0
        });
      }
      pctx.restore();
    }

    const btn = card.querySelector("button");
    if (btn && !btn.disabled) {
      btn.addEventListener("click", () => {
        if (!owned) {
          if (saveData.keys < item.cost) return;
          saveData.keys -= item.cost;
          unlockedList.push(item.id);
          SoundFX.buy();
        } else {
          SoundFX.pop();
        }
        if (isGunTab) {
          saveData.equippedGun = item.id;
          if (player) { player.gunId = item.id; player.activeSlot = "gun"; }
        } else if (isMeleeTab) {
          saveData.equippedMelee = item.id;
          if (player) { player.meleeId = item.id; player.activeSlot = "melee"; }
        } else if (isSuitTab) {
          saveData.equippedSuit = item.id;
          if (player) applyHeroGearStats(player);
        } else if (isAccTab) {
          saveData.equippedAccessory = item.id;
          if (player) applyHeroGearStats(player);
        }
        persistSave();
        renderShop();
        renderLobby();
        updateHudWeaponSlots();
        hudKeys.textContent = saveData.keys;
      });
    }
    shopGrid.appendChild(card);
  });
}

function updateHudWeaponSlots() {
  const gun = getEquippedGun();
  const melee = getEquippedMelee();
  slotGunIcon.textContent = gun.icon;
  slotGunName.textContent = gun.name;
  slotMeleeIcon.textContent = melee.icon;
  slotMeleeName.textContent = melee.name;
  if (player) {
    slotGun.classList.toggle("active", player.activeSlot === "gun");
    slotMelee.classList.toggle("active", player.activeSlot === "melee");
  }
}

function showBanner(text, seconds = 2.0) {
  centerBanner.textContent = text;
  centerBanner.classList.remove("hidden");
  bannerTimer = seconds;
}

// -------------------- 8. 雙人即時連線（免開電腦伺服器！PeerJS WebRTC 點對點直連） --------------------
const mpStatusBanner = document.getElementById("mpStatusBanner");
const mpEntryView = document.getElementById("mpEntryView");
const mpWaitingView = document.getElementById("mpWaitingView");
const displayRoomCode = document.getElementById("displayRoomCode");
const waitMapHint = document.getElementById("waitMapHint");

const PEER_PREFIX = "starblaster-tw-";
const ICE_CONFIG = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:stun1.l.google.com:19302" }
  ]
};

let peerInstance = null; // 本機 PeerJS 節點
let peerConn = null;     // 與對手建立的點對點連線

function setMpStatus(text, isError = false) {
  mpStatusBanner.textContent = text;
  mpStatusBanner.classList.toggle("error", isError);
}

// 銷毀舊的點對點連線，避免重複佔用
function cleanupPeer() {
  try {
    if (peerConn) { peerConn.close(); peerConn = null; }
    if (peerInstance) { peerInstance.destroy(); peerInstance = null; }
  } catch (e) {}
}

// 傳送即時封包給對手（直接點對點傳送，不需自架伺服器！）
function wsSend(obj) {
  if (peerConn && peerConn.open) {
    try { peerConn.send(obj); } catch (e) {}
  }
}

// 更新分享網址與掃碼 QR Code（自動帶入 ?room=房號，對手一掃連房號都幫她填好！）
function updateShareQr(roomCode) {
  const baseUrl = location.href.split("?")[0].split("#")[0];
  const applyQr = url => {
    const joinUrl = `${url}?room=${roomCode}`;
    const urlEl = document.getElementById("shareLanUrl");
    const qrEl = document.getElementById("qrJoinImg");
    if (urlEl) urlEl.textContent = url;
    if (qrEl) qrEl.src = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(joinUrl)}`;
  };

  // 若在電腦 localhost 開啟，嘗試抓取區網網址；在雲端網址開啟則直接使用目前網址
  if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
    fetch("/api/info")
      .then(r => r.json())
      .then(info => applyQr(info.lanUrl || baseUrl))
      .catch(() => applyQr(baseUrl));
  } else {
    applyQr(baseUrl);
  }
}

// 1 號玩家（房主）建立免伺服器點對點房間
function createP2PRoom(retryCount = 0) {
  if (typeof window.Peer === "undefined") {
    setMpStatus("❌ 連線元件尚未載入，請確認手機／電腦有連上網際網路後再重新整理喔！", true);
    return;
  }
  cleanupPeer();
  const code = String(Math.floor(1000 + Math.random() * 9000));
  setMpStatus("📡 正在建立免伺服器雙人房間…");

  peerInstance = new window.Peer(PEER_PREFIX + code, { config: ICE_CONFIG });

  peerInstance.on("open", () => {
    currentRoomCode = code;
    myRole = "p1";
    displayRoomCode.textContent = code;
    const map = getMapById(saveData.selectedMap);
    waitMapHint.textContent = `🗺️ 本場場地：${map.icon} ${map.name}`;
    mpEntryView.classList.add("hidden");
    mpWaitingView.classList.remove("hidden");
    setMpStatus("✅ 房間開好囉！對方掃碼或輸入 4 碼房號就會自動開戰！");
    updateShareQr(code);
  });

  // 等待 2 號玩家連進來
  peerInstance.on("connection", conn => {
    if (peerConn && peerConn.open) {
      conn.on("open", () => {
        conn.send({ type: "room_error", message: "這個房間已經滿 2 個人囉！" });
        setTimeout(() => conn.close(), 300);
      });
      return;
    }
    peerConn = conn;
    setupPeerConnEvents(conn, true);
  });

  peerInstance.on("error", err => {
    if (err.type === "unavailable-id" && retryCount < 3) {
      createP2PRoom(retryCount + 1);
      return;
    }
    setMpStatus(`❌ 建立房間失敗（${err.type || "請確認網路連線"}），請再點一次試試！`, true);
  });
}

// 2 號玩家輸入 4 碼房號直連房主！
function joinP2PRoom(code) {
  if (typeof window.Peer === "undefined") {
    setMpStatus("❌ 連線元件尚未載入，請確認手機／電腦有連上網際網路後再試喔！", true);
    return;
  }
  cleanupPeer();
  setMpStatus(`📡 正在加入房間 ${code}…`);

  peerInstance = new window.Peer({ config: ICE_CONFIG });

  peerInstance.on("open", () => {
    const conn = peerInstance.connect(PEER_PREFIX + code, { reliable: true });
    peerConn = conn;
    setupPeerConnEvents(conn, false);

    // 若超過 8 秒連不上，給清楚提示
    setTimeout(() => {
      if (peerConn === conn && !conn.open) {
        setMpStatus(`❌ 找不到房號 ${code} 或連線逾時，請確認房主還在等待畫面喔！`, true);
      }
    }, 8000);
  });

  peerInstance.on("error", err => {
    if (err.type === "peer-unavailable") {
      setMpStatus(`❌ 找不到房號 ${code}，請確認 4 個數字有沒有打錯喔！`, true);
    } else {
      setMpStatus(`❌ 連線遇到問題（${err.type || "網路不穩"}），請再試一次！`, true);
    }
  });
}

// 綁定點對點資料通道事件（雙方通用）
function setupPeerConnEvents(conn, isHost) {
  conn.on("open", () => {
    if (isHost) {
      // 房主通知 2 號玩家同步場地並立刻開戰！
      const mapId = saveData.selectedMap || "meadow";
      conn.send({ type: "match_start", code: currentRoomCode, role: "p2", mapId });
      handleServerMessage({ type: "match_start", code: currentRoomCode, role: "p1", mapId });
    }
  });

  conn.on("data", data => {
    if (data && typeof data === "object") {
      handleServerMessage(data);
    }
  });

  conn.on("close", () => {
    handleServerMessage({ type: "peer_left" });
  });

  conn.on("error", () => {
    if (gameMode === "vs" && gameState === "playing") {
      showBanner("📡 連線中斷", 2.5);
    }
  });
}

// 處理雙人配對與即時同步訊息
function handleServerMessage(msg) {
  if (msg.type === "room_error") {
    setMpStatus(`❌ ${msg.message}`, true);
  } else if (msg.type === "match_start") {
    currentRoomCode = msg.code;
    myRole = msg.role; // "p1" 或 "p2"
    activeMapId = msg.mapId || "meadow";
    mpOverlay.classList.add("hidden");
    startVersusMatch();
  } else if (msg.type === "p2_input" && myRole === "p1") {
    p2RemoteInput = { ...p2RemoteInput, ...msg.input };
    if (msg.input.dashReq) p2RemoteInput.dashReq = true;
  } else if (msg.type === "world_state" && myRole === "p2") {
    applyWorldSnapshot(msg.state);
  } else if (msg.type === "p2_got_key" && myRole === "p2") {
    saveData.keys += msg.amount;
    sessionKeys += msg.amount;
    persistSave();
    SoundFX.key();
  } else if (msg.type === "vs_end" && myRole === "p2") {
    p1Score = msg.p1Score;
    p2Score = msg.p2Score;
    endVersusMatch();
  } else if (msg.type === "peer_left") {
    if (gameMode === "vs" && gameState === "playing") {
      showBanner("👋 對手離開房間了！", 2.5);
      setTimeout(() => backToLobby(), 1800);
    }
  }
}

// 套用戰袍與酷炫配件的血量、速度、衝刺與傷害加成！
function applyHeroGearStats(hero) {
  if (!hero) return;
  hero.suitId = saveData.equippedSuit || "classic";
  hero.accId = saveData.equippedAccessory || "none";
  const suit = getSuitById(hero.suitId);
  const acc = getAccessoryById(hero.accId);
  const baseMaxHp = 100 + (saveData.level - 1) * 10 + (suit.bonusHp || 0);
  const hpDiff = Math.max(0, baseMaxHp - hero.maxHp);
  hero.maxHp = baseMaxHp;
  hero.hp = Math.min(hero.maxHp, hero.hp + hpDiff);
  hero.speed = Math.round(315 * (suit.speedMult || 1));
  hero.dashMaxCd = Math.max(1.1, 2.0 - (acc.dashBonus || 0));
  hero.dmgMult = acc.dmgMult || 1.0;
}

// -------------------- 9. 建立英雄與場地初始化 --------------------
function createHero(x, y, team, gunId, meleeId) {
  const suit = getSuitById(saveData.equippedSuit || "classic");
  const acc = getAccessoryById(saveData.equippedAccessory || "none");
  const lvMaxHp = 100 + (saveData.level - 1) * 10 + (suit.bonusHp || 0);
  return {
    team, // "p1"（藍隊）或 "p2"（粉隊）
    x,
    y,
    vx: 0,
    vy: 0,
    radius: 20,
    hp: lvMaxHp,
    maxHp: lvMaxHp,
    speed: Math.round(315 * (suit.speedMult || 1)),
    angle: team === "p1" ? 0 : Math.PI,
    activeSlot: "gun",
    gunId,
    meleeId,
    suitId: suit.id,
    accId: acc.id,
    dmgMult: acc.dmgMult || 1.0,
    attackCd: 0,
    dashCd: 0,
    dashMaxCd: Math.max(1.1, 2.0 - (acc.dashBonus || 0)),
    dashTime: 0,
    invulnTime: 0,
    starPowerTime: 0,
    slowTimer: 0,
    respawnTimer: 0, // 雙人模式被彈飛時的泡泡保護重生倒數（零血腥！）
    muzzleFlash: 0,  // 開火瞬間的酷炫星星火光
    walkAnim: 0,     // 角色跑步擺動計時
    dashTrail: []
  };
}

let mapClock = 0; // 控制動態障礙物平順移動的時間軸
let mapDecor = []; // 場地主題地板裝飾（草花、星點、糖果珠、磚塊等）

function buildMapObstacles() {
  const map = getSelectedMap();
  mapClock = 0;
  activeObstacles = map.obstacles.map(o => {
    const baseCx = o.x * WORLD_W;
    const baseCy = o.y * WORLD_H;
    return {
      baseCx,
      baseCy,
      x: baseCx - o.w / 2,
      y: baseCy - o.h / 2,
      w: o.w,
      h: o.h,
      move: o.move || "static",
      range: o.range || 0,
      speed: o.speed || 1,
      phase: o.phase || 0
    };
  });

  // 依主題場地建立豐富不單調的地板裝飾
  mapDecor = [];
  for (let i = 0; i < 42; i++) {
    mapDecor.push({
      x: 60 + Math.random() * (WORLD_W - 120),
      y: 60 + Math.random() * (WORLD_H - 120),
      size: 6 + Math.random() * 14,
      rot: Math.random() * Math.PI * 2,
      color: ["#ffe066", "#ff85b3", "#74ee15", "#4deeea", "#ffffff"][i % 5]
    });
  }

  starField = [];
  for (let i = 0; i < 90; i++) {
    starField.push({
      x: Math.random() * WORLD_W,
      y: Math.random() * WORLD_H,
      r: 1 + Math.random() * 2.2,
      a: 0.3 + Math.random() * 0.7
    });
  }
}

// 每幀更新會動的障礙物座標（左右巡邏、上下開合、繞圈公轉！）
function updateDynamicObstacles(dt) {
  mapClock += dt;
  for (const obs of activeObstacles) {
    if (obs.move === "horizontal") {
      const cx = obs.baseCx + Math.sin(mapClock * obs.speed + obs.phase) * obs.range;
      obs.x = cx - obs.w / 2;
      obs.y = obs.baseCy - obs.h / 2;
    } else if (obs.move === "vertical") {
      const cy = obs.baseCy + Math.sin(mapClock * obs.speed + obs.phase) * obs.range;
      obs.x = obs.baseCx - obs.w / 2;
      obs.y = cy - obs.h / 2;
    } else if (obs.move === "orbit") {
      const ang = mapClock * obs.speed + obs.phase;
      const cx = obs.baseCx + Math.cos(ang) * obs.range;
      const cy = obs.baseCy + Math.sin(ang) * obs.range;
      obs.x = cx - obs.w / 2;
      obs.y = cy - obs.h / 2;
    }
  }
}

// 開始「單人闖關模式」（支援 50 關 10 階段接關＋自動切換恩恩歌單＋每日 10 分鐘計時）
function startSoloGame() {
  // 若今日 10 分鐘已用完，立刻顯示護眼鎖定畫面！
  if (PlayTimer.isTimeUp()) {
    triggerDailyTimeUp();
    return;
  }

  SoundFX.init();
  SoundFX.buy();

  gameMode = "solo";
  myRole = "solo";
  activeMapId = saveData.selectedMap;
  buildMapObstacles();

  const resumeWave = Math.max(1, Math.min(50, saveData.campaignWave || 1));
  const stageCfg = getStageByWave(resumeWave);

  // 確保目前大階段應有的酷炫進化武器已自動免費解鎖！
  if (!saveData.unlockedGuns.includes(stageCfg.gunId)) {
    saveData.unlockedGuns.push(stageCfg.gunId);
    saveData.equippedGun = stageCfg.gunId;
  }
  if (!saveData.unlockedMelees.includes(stageCfg.meleeId)) {
    saveData.unlockedMelees.push(stageCfg.meleeId);
    saveData.equippedMelee = stageCfg.meleeId;
  }
  persistSave();

  // 播放本 5 關大階段專屬的恩恩歌單曲目（每 5 關換一首不重複！）
  EnergyMusicPlayer.setDucking(false);
  if (!EnergyMusicPlayer.userPaused) {
    EnergyMusicPlayer.playStageTrack(stageCfg.stage);
  }

  player = createHero(WORLD_W / 2, WORLD_H / 2 + 95, "p1", saveData.equippedGun, saveData.equippedMelee);
  rival = null;

  resetArenaEntities();
  wave = resumeWave;
  score = 0;
  sessionKeys = 0;
  combo = 0;
  comboTimer = 0;

  showPlayingUI(false);
  gameState = "playing";
  startWave(resumeWave);
}

// 開始「雙人即時搶鑰匙大賽」
function startVersusMatch() {
  if (PlayTimer.isTimeUp()) {
    triggerDailyTimeUp();
    return;
  }

  SoundFX.init();
  SoundFX.buy();
  // 雙人比賽開打直接播放目前階段的恩恩專屬歌曲！
  EnergyMusicPlayer.setDucking(false);
  if (!EnergyMusicPlayer.isPlaying && !EnergyMusicPlayer.userPaused) {
    EnergyMusicPlayer.play();
  }

  gameMode = "vs";
  buildMapObstacles();
  resetArenaEntities();

  vsTimeLeft = 90;
  p1Score = 0;
  p2Score = 0;
  sessionKeys = 0;
  vsSpawnTimer = 1.5;
  vsKeyTimer = 2.0;

  // 建立雙人英雄（藍隊在左、粉隊在右）
  const blueHero = createHero(180, WORLD_H / 2, "p1", saveData.equippedGun, saveData.equippedMelee);
  const pinkHero = createHero(WORLD_W - 180, WORLD_H / 2, "p2", saveData.equippedGun, saveData.equippedMelee);

  if (myRole === "p1") {
    player = blueHero;
    rival = pinkHero;
    // 雙人比賽開局先在場中派出可愛怪物，打敗怪物就能拿金鑰匙！
    spawnEnemy("slime");
    spawnEnemy("slime");
    spawnEnemy("shooter");
  } else {
    player = pinkHero;
    rival = blueHero;
  }

  showPlayingUI(true);
  gameState = "playing";
  showBanner(myRole === "p1" ? "🟦 你是藍隊！90 秒搶鑰匙大賽開始！" : "🟥 你是粉紅隊！90 秒搶鑰匙大賽開始！", 2.5);
}

function resetArenaEntities() {
  bullets = [];
  enemyBullets = [];
  enemies = [];
  pickups = [];
  particles = [];
  slashEffects = [];
  floatingTexts = [];
  screenShake = 0;
}

function showPlayingUI(isVs) {
  lobbyOverlay.classList.add("hidden");
  mpOverlay.classList.add("hidden");
  shopOverlay.classList.add("hidden");
  pauseOverlay.classList.add("hidden");
  gameOverOverlay.classList.add("hidden");
  hudTop.classList.remove("hidden");
  hudBottom.classList.remove("hidden");
  bossBarWrap.classList.add("hidden");

  vsScoreBoard.classList.toggle("hidden", !isVs);
  scorePill.classList.toggle("hidden", isVs);
  waveIcon.textContent = isVs ? "⚔️" : "🌊";
  waveText.textContent = isVs ? (myRole === "p1" ? "藍隊英雄" : "粉隊英雄") : `第 ${wave}/50 關`;
  PlayTimer.updateUI();

  // 雙人比賽中暫不開放中途暫停與開商店，避免打斷對手
  document.getElementById("btnOpenShopInGame").classList.toggle("hidden", isVs);
  document.getElementById("btnPause").classList.toggle("hidden", isVs);

  // 手機／iPad 自動顯示虛擬搖桿與大按鈕
  touchControls.classList.toggle("hidden", !touchEnabled);

  const map = getSelectedMap();
  mapBadgeText.textContent = `${map.icon} ${map.name}`;
  updateHudWeaponSlots();
  updateHudNumbers();
}

// -------------------- 10. 單人 50 關波次與持武怪物生成（每 5 關升級怪物數量＋第 5 關必出大魔王！） --------------------
function startWave(waveNum) {
  wave = Math.max(1, Math.min(50, waveNum));
  saveData.campaignWave = wave;
  persistSave();

  const stageCfg = getStageByWave(wave);
  const waveInStage = ((wave - 1) % 5) + 1; // 1～5
  const isBossWave = waveInStage === 5;     // 每 5 關的最後一關派大魔王守關，打贏馬上出 5 題！

  waveText.textContent = `第 ${wave}/50 關`;

  // 每過 5 關（階段 1 → 10），怪物總量逐步遞增，配合進化後的新神槍越打越過癮！
  enemiesToSpawn = isBossWave
    ? stageCfg.baseEnemyCount + 2
    : stageCfg.baseEnemyCount + (waveInStage - 1);
  spawnTimer = 0.55;

  // 若剛進入新階段第 1 關，確保背景音樂已自動切換到該階段專屬歌曲
  if (waveInStage === 1 && !EnergyMusicPlayer.userPaused) {
    EnergyMusicPlayer.playStageTrack(stageCfg.stage);
  }

  if (isBossWave) {
    spawnEnemy("boss");
    showBanner(`👑 第 ${wave} 關魔王戰！打贏挑戰 5 題進化神槍！`, 2.8);
  } else if (waveInStage === 1) {
    showBanner(`🎵 ${stageCfg.title}｜播放《${stageCfg.music.title}》！`, 2.6);
  } else {
    showBanner(`⚔️ 第 ${wave}/50 關（階段 ${stageCfg.stage}）開戰！`, 1.9);
  }
}

function spawnEnemy(forceType = null) {
  const edge = Math.floor(Math.random() * 4);
  let x = 0, y = 0;
  const pad = 55;
  if (edge === 0) { x = Math.random() * WORLD_W; y = pad; }
  else if (edge === 1) { x = WORLD_W - pad; y = Math.random() * WORLD_H; }
  else if (edge === 2) { x = Math.random() * WORLD_W; y = WORLD_H - pad; }
  else { x = pad; y = Math.random() * WORLD_H; }

  let type = forceType;
  if (!type) {
    const r = Math.random();
    if (gameMode === "vs") {
      type = r < 0.35 ? "slime" : r < 0.70 ? "shooter" : r < 0.90 ? "ufo" : "tank";
    } else {
      // 第一波就有劍士與神槍手跟主角對打，越後面出現雙槍俠與巨斧騎士！
      if (r < 0.38) type = "slime";
      else if (r < 0.72) type = "shooter";
      else if (wave >= 2 && r < 0.90) type = "ufo";
      else type = wave >= 2 ? "tank" : "shooter";
    }
  }

  // 16 隻高還原 Poppy Playtime ＋ 國小最夯流行卡通元素怪物圖鑑（每 5 關解鎖更多熱門角色！）
  const stageNum = Math.floor((Math.max(1, wave) - 1) / 5) + 1;
  const spriteRoster = {
    huggy:       { sprite: "huggy",       label: "哈吉瓦吉",     radius: 26, hp: 30,  speed: 102, color: "#2e86de", score: 100, keyDrop: 1, wIsGun: false, wId: "light_saber",    ai: "slime" },
    kissy:       { sprite: "kissy",       label: "親親蜜絲",     radius: 26, hp: 32,  speed: 96,  color: "#ff6b9d", score: 120, keyDrop: 2, wIsGun: true,  wId: "lightning_laser", ai: "shooter" },
    catnap:      { sprite: "catnap",      label: "貓咪小睡",     radius: 27, hp: 36,  speed: 98,  color: "#9b59b6", score: 150, keyDrop: 2, wIsGun: true,  wId: "lightning_laser", ai: "shooter" },
    yarnaby:     { sprite: "yarnaby",     label: "毛線獅雅納比", radius: 27, hp: 38,  speed: 118, color: "#ff9f43", score: 160, keyDrop: 2, wIsGun: true,  wId: "neon_smg",        ai: "ufo" },
    pixel_cube:  { sprite: "pixel_cube",  label: "像素方塊怪",   radius: 27, hp: 36,  speed: 104, color: "#2ecc71", score: 150, keyDrop: 2, wIsGun: false, wId: "light_saber",    ai: "slime" },
    thunder_mon: { sprite: "thunder_mon", label: "閃電小萌獸",   radius: 26, hp: 34,  speed: 116, color: "#ffd54f", score: 160, keyDrop: 2, wIsGun: true,  wId: "lightning_laser", ai: "shooter" },
    space_bean:  { sprite: "space_bean",  label: "太空小豆人",   radius: 26, hp: 35,  speed: 112, color: "#ff4757", score: 160, keyDrop: 2, wIsGun: true,  wId: "neon_smg",        ai: "ufo" },
    wild_bot:    { sprite: "wild_bot",    label: "森林機器人",   radius: 30, hp: 54,  speed: 88,  color: "#4deeea", score: 200, keyDrop: 3, wIsGun: true,  wId: "lightning_laser", ai: "tank" },
    jelly_octo:  { sprite: "jelly_octo",  label: "果凍章魚怪",   radius: 26, hp: 34,  speed: 108, color: "#4deeea", score: 140, keyDrop: 2, wIsGun: true,  wId: "neon_smg",        ai: "ufo" },
    burger_mon:  { sprite: "burger_mon",  label: "起司漢堡怪",   radius: 30, hp: 54,  speed: 78,  color: "#f9ca24", score: 200, keyDrop: 3, wIsGun: false, wId: "blizzard_axe",    ai: "tank" },
    cactus_mon:  { sprite: "cactus_mon",  label: "墨鏡仙人掌",   radius: 28, hp: 46,  speed: 88,  color: "#2ecc71", score: 180, keyDrop: 2, wIsGun: true,  wId: "lightning_laser", ai: "shooter" },
    toaster_bot: { sprite: "toaster_bot", label: "烤吐司怪",     radius: 28, hp: 50,  speed: 104, color: "#feca57", score: 190, keyDrop: 3, wIsGun: true,  wId: "neon_smg",        ai: "ufo" },
    mommy:       { sprite: "mommy",       label: "長腿媽咪",     radius: 52, hp: 280, speed: 78,  color: "#ff6b9d", score: 1000, keyDrop: 10, wIsGun: true, wId: "dragon_cannon",   ai: "boss" },
    doey:        { sprite: "doey",        label: "黏土人多伊",   radius: 52, hp: 310, speed: 76,  color: "#48dbfb", score: 1000, keyDrop: 10, wIsGun: true, wId: "dragon_cannon",   ai: "boss" },
    pianosaurus: { sprite: "pianosaurus", label: "鋼琴恐龍",     radius: 54, hp: 330, speed: 80,  color: "#2ecc71", score: 1000, keyDrop: 10, wIsGun: true, wId: "dragon_cannon",   ai: "boss" },
    prototype:   { sprite: "prototype",   label: "原型體 1006",  radius: 56, hp: 360, speed: 82,  color: "#ff4757", score: 1200, keyDrop: 12, wIsGun: true, wId: "dragon_cannon",   ai: "boss" }
  };

  // 每 5 關逐步解鎖最夯卡通元素與新角色！（第 1 階段 Poppy 主力，第 2 階段起加入麥塊方塊怪、閃電萌獸、太空小豆人、荒野機器人！）
  let pickKey = "huggy";
  if (forceType === "boss") {
    const bossOrder = ["mommy", "doey", "pianosaurus", "prototype"];
    pickKey = bossOrder[(stageNum - 1) % bossOrder.length];
  } else if (gameMode === "vs") {
    const vsPool = ["huggy", "kissy", "pixel_cube", "thunder_mon", "space_bean", "wild_bot"];
    pickKey = vsPool[Math.floor(Math.random() * vsPool.length)];
  } else {
    let pool = ["huggy", "kissy"];
    if (stageNum === 2) pool = ["huggy", "catnap", "pixel_cube", "thunder_mon"];
    else if (stageNum === 3) pool = ["kissy", "yarnaby", "space_bean", "wild_bot", "thunder_mon"];
    else if (stageNum === 4) pool = ["catnap", "yarnaby", "pixel_cube", "space_bean", "jelly_octo", "burger_mon"];
    else if (stageNum >= 5) pool = ["huggy", "kissy", "catnap", "yarnaby", "pixel_cube", "thunder_mon", "space_bean", "wild_bot", "jelly_octo", "burger_mon", "cactus_mon", "toaster_bot"];
    pickKey = pool[Math.floor(Math.random() * pool.length)];
  }

  const d = spriteRoster[pickKey] || spriteRoster.huggy;
  // 調降血量成長坡度，讓一年級小朋友能爽快清怪、不卡關！
  const hpScale = gameMode === "vs" ? 0.85 : (1 + (wave - 1) * 0.085);
  enemies.push({
    type: d.ai,
    spriteKey: d.sprite,
    bossVariant: d.sprite,
    poppyLabel: d.label,
    x,
    y,
    radius: d.radius,
    hp: Math.round(d.hp * hpScale),
    maxHp: Math.round(d.hp * hpScale),
    speed: d.speed + (gameMode === "solo" ? Math.min(20, wave * 1.2) : 0),
    color: d.color,
    armor: d.color,
    scoreValue: d.score,
    keyDrop: d.keyDrop,
    wIsGun: d.wIsGun,
    wId: d.wId,
    aimAngle: 0,
    shootCd: 1.5 + Math.random() * 1.0,
    slowTimer: 0,
    hitFlash: 0,
    wobble: Math.random() * Math.PI * 2
  });
}

// -------------------- 11. 碰撞與零血腥特效工具 --------------------
function resolveCircleRect(entity, rect) {
  const closestX = Math.max(rect.x, Math.min(entity.x, rect.x + rect.w));
  const closestY = Math.max(rect.y, Math.min(entity.y, rect.y + rect.h));
  const dx = entity.x - closestX;
  const dy = entity.y - closestY;
  const distSq = dx * dx + dy * dy;
  if (distSq < entity.radius * entity.radius) {
    const dist = Math.sqrt(distSq) || 0.001;
    const overlap = entity.radius - dist;
    entity.x += (dx / dist) * overlap;
    entity.y += (dy / dist) * overlap;
    return true;
  }
  return false;
}

function pointHitsObstacle(x, y, radius = 0) {
  for (const r of activeObstacles) {
    if (x + radius > r.x && x - radius < r.x + r.w && y + radius > r.y && y - radius < r.y + r.h) {
      return true;
    }
  }
  return false;
}

function spawnBurst(x, y, color, count = 12, speed = 180) {
  const palette = [color, "#ffd54f", "#ffffff", "#4deeea", "#ff6b9d"];
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = speed * (0.35 + Math.random() * 0.85);
    particles.push({
      x, y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      size: 3 + Math.random() * 5,
      color: palette[Math.floor(Math.random() * palette.length)],
      life: 0.35 + Math.random() * 0.35,
      maxLife: 0.7,
      isStar: Math.random() < 0.55
    });
  }
}

function spawnFloatingText(x, y, text, color = "#ffd54f", size = 18) {
  floatingTexts.push({ x, y, text, color, size, life: 0.9, maxLife: 0.9 });
}

function spawnPickup(x, y, type) {
  pickups.push({
    x: Math.max(50, Math.min(WORLD_W - 50, x)),
    y: Math.max(50, Math.min(WORLD_H - 50, y)),
    type,
    bob: Math.random() * Math.PI * 2,
    life: 20
  });
}

// -------------------- 12. 英雄攻擊（槍類射擊 & 刀類揮斬） --------------------
function performHeroAttack(hero) {
  if (!hero || hero.attackCd > 0 || hero.respawnTimer > 0) return;

  const isLocal = hero === player;
  if (hero.activeSlot === "gun") {
    const gun = getGunById(hero.gunId);
    hero.attackCd = gun.cooldown;
    hero.muzzleFlash = 0.09; // 觸發開火槍口閃光特效！

    if (isLocal) {
      if (gun.id === "rainbow_shotgun") SoundFX.shotgun();
      else if (gun.id === "lightning_laser") SoundFX.laser();
      else if (gun.id === "candy_bazooka") SoundFX.rocket();
      else SoundFX.shoot();
      screenShake = Math.max(screenShake, gun.splash > 0 ? 7 : 2.2);
    }

    const rainbowColors = ["#ff6b9d", "#ffd54f", "#74ee15", "#4deeea", "#a29bfe"];
    for (let i = 0; i < gun.pellets; i++) {
      const offset = gun.pellets === 1
        ? (Math.random() - 0.5) * gun.spread
        : -gun.spread / 2 + (gun.spread / (gun.pellets - 1)) * i;
      const ang = hero.angle + offset;
      const bColor = (gun.id === "rainbow_shotgun" || gun.id === "unicorn_blaster" || gun.id === "aurora_prism" || gun.id === "cosmic_king_cannon")
        ? rainbowColors[i % rainbowColors.length] : gun.color;

      bullets.push({
        owner: hero.team,
        x: hero.x + Math.cos(ang) * 6,
        y: hero.y + Math.sin(ang) * 6,
        vx: Math.cos(ang) * gun.speed,
        vy: Math.sin(ang) * gun.speed,
        radius: gun.bulletRadius + 3,
        damage: Math.round(gun.damage * 1.15 * (hero.dmgMult || 1)),
        color: bColor,
        pierceLeft: gun.pierce,
        splash: gun.splash,
        slow: !!gun.slow,
        hitIds: new Set(),
        life: 1.7
      });
    }
  } else {
    const melee = getMeleeById(hero.meleeId);
    hero.attackCd = melee.cooldown;
    if (isLocal) {
      SoundFX.slash();
      screenShake = Math.max(screenShake, 3.8);
    }

    slashEffects.push({
      x: hero.x,
      y: hero.y,
      angle: hero.angle,
      range: melee.range,
      arc: melee.arc,
      color: melee.color,
      life: 0.18,
      maxLife: 0.18
    });

    // 1. 砍中場上怪物
    for (let j = enemies.length - 1; j >= 0; j--) {
      const e = enemies[j];
      const dx = e.x - hero.x;
      const dy = e.y - hero.y;
      const dist = Math.hypot(dx, dy);
      if (dist <= melee.range + e.radius) {
        let diff = Math.atan2(dy, dx) - hero.angle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        if (Math.abs(diff) <= melee.arc / 2 + 0.25) {
          damageEnemy(e, Math.round(melee.damage * (hero.dmgMult || 1)), melee.color, hero.team);
          const push = e.type === "boss" ? 10 : 36;
          e.x += (dx / (dist || 1)) * push;
          e.y += (dy / (dist || 1)) * push;
          if (melee.slowEffect) e.slowTimer = 3.0;
        }
      }
    }

    // 2. 雙人模式：砍中對手英雄（無血腥泡泡擊飛！）
    if (gameMode === "vs") {
      const targetHero = hero.team === "p1" ? rival : player;
      if (targetHero && targetHero.respawnTimer <= 0) {
        const dx = targetHero.x - hero.x;
        const dy = targetHero.y - hero.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= melee.range + targetHero.radius) {
          let diff = Math.atan2(dy, dx) - hero.angle;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          if (Math.abs(diff) <= melee.arc / 2 + 0.25) {
            hurtHero(targetHero, Math.round(melee.damage * 0.65), hero.team);
            if (melee.slowEffect) targetHero.slowTimer = 2.5;
          }
        }
      }
    }

    // 3. 劈開敵人或對手飛來的子彈！
    let deflected = 0;
    for (let i = enemyBullets.length - 1; i >= 0; i--) {
      const eb = enemyBullets[i];
      if (Math.hypot(eb.x - hero.x, eb.y - hero.y) <= melee.range + 16) {
        spawnBurst(eb.x, eb.y, "#4deeea", 8, 160);
        enemyBullets.splice(i, 1);
        deflected++;
      }
    }
    for (let i = bullets.length - 1; i >= 0; i--) {
      const b = bullets[i];
      if (b.owner !== hero.team && Math.hypot(b.x - hero.x, b.y - hero.y) <= melee.range + 16) {
        spawnBurst(b.x, b.y, "#4deeea", 8, 160);
        bullets.splice(i, 1);
        deflected++;
      }
    }
    if (deflected > 0 && isLocal) {
      SoundFX.deflect();
      spawnFloatingText(hero.x, hero.y - 34, "⚔️ 劈開子彈！", "#4deeea", 16);
      if (gameMode === "solo") score += deflected * 30;
    }

    // 4. 高階神劍劍氣波（烈焰龍紋太刀 1 道、彩虹星河神劍 3 道！）
    if (melee.waveCount > 0) {
      const count = melee.waveCount;
      const spread = 0.34;
      for (let w = 0; w < count; w++) {
        const ang = count === 1 ? hero.angle : hero.angle - spread + (spread * 2 / (count - 1)) * w;
        bullets.push({
          owner: hero.team,
          x: hero.x + Math.cos(ang) * 28,
          y: hero.y + Math.sin(ang) * 28,
          vx: Math.cos(ang) * 640,
          vy: Math.sin(ang) * 640,
          radius: 16,
          damage: count > 1 ? 46 : 40,
          color: melee.color,
          pierceLeft: 4,
          splash: 0,
          isWave: true,
          angle: ang,
          hitIds: new Set(),
          life: 0.68
        });
      }
    }
  }
}

function damageEnemy(enemy, dmg, color, attackerTeam = "p1") {
  enemy.hp -= dmg;
  enemy.hitFlash = 0.1;
  SoundFX.hit();
  spawnBurst(enemy.x, enemy.y, color, 6, 120);

  if (enemy.hp <= 0) {
    SoundFX.pop();
    spawnBurst(enemy.x, enemy.y, enemy.color, enemy.type === "boss" ? 40 : 18, enemy.type === "boss" ? 320 : 220);

    if (gameMode === "solo") {
      combo++;
      comboTimer = 3.2;
      score += Math.round(enemy.scoreValue * (1 + Math.min(combo, 15) * 0.08));
      gainXp(enemy.type === "boss" ? 95 : enemy.type === "tank" ? 32 : 16);
      if (combo >= 5 && combo % 5 === 0) {
        spawnFloatingText(player.x, player.y - 44, `🔥 ${combo} 連擊！`, "#ffd54f", 20);
      }
    } else {
      // 雙人比賽打敗怪物加分＋加經驗！
      if (attackerTeam === "p1") {
        p1Score += 1;
        if (myRole === "p1") gainXp(16);
      } else {
        p2Score += 1;
      }
    }

    // 打敗怪物 100% 必定掉落金鑰匙！越強的怪物掉越多把（1 / 2 / 4 / 10 把）
    const dropCount = enemy.keyDrop || 1;
    for (let k = 0; k < dropCount; k++) {
      const spreadR = dropCount === 1 ? 0 : 18 + dropCount * 4;
      const ang = (Math.PI * 2 / dropCount) * k + Math.random() * 0.4;
      spawnPickup(enemy.x + Math.cos(ang) * spreadR, enemy.y + Math.sin(ang) * spreadR, "key");
    }

    if (enemy.type === "boss") {
      spawnPickup(enemy.x, enemy.y, "heart");
      showBanner("🎉 太神啦！打敗機甲王噴出 10 把金鑰匙！", 2.6);
      screenShake = 14;
    }

    if (Math.random() < 0.12) spawnPickup(enemy.x + 14, enemy.y + 14, "heart");
    else if (Math.random() < 0.04) spawnPickup(enemy.x - 14, enemy.y, "star");

    const idx = enemies.indexOf(enemy);
    if (idx !== -1) enemies.splice(idx, 1);
  }
}

// 英雄受傷（雙人模式 HP 歸零不會血腥死亡，而是變「泡泡保護罩重生」並掉出 2 把金鑰匙！）
function hurtHero(hero, amount, attackerTeam = null) {
  if (!hero || hero.invulnTime > 0 || hero.dashTime > 0 || hero.respawnTimer > 0 || hero.starPowerTime > 0) return;

  hero.hp = Math.max(0, hero.hp - amount);
  hero.invulnTime = 1.25; // 受傷後給 1.25 秒無敵閃爍保護，絕對不會瞬間連續掉血！
  // 立刻把周圍貼身的怪物通通溫柔彈飛拉開安全距離，主角絕對不會被卡住走不了！
  if (hero === player && gameMode === "solo") {
    for (const e of enemies) {
      const d = Math.hypot(e.x - hero.x, e.y - hero.y);
      if (d < e.radius + hero.radius + 90) {
        const pushAng = Math.atan2(e.y - hero.y, e.x - hero.x) || 0;
        const pushDist = 140;
        e.x = Math.max(e.radius + 10, Math.min(WORLD_W - e.radius - 10, e.x + Math.cos(pushAng) * pushDist));
        e.y = Math.max(e.radius + 10, Math.min(WORLD_H - e.radius - 10, e.y + Math.sin(pushAng) * pushDist));
      }
    }
    spawnBurst(hero.x, hero.y, "#4deeea", 16, 220);
  }
  if (hero === player) {
    screenShake = 6;
    SoundFX.hurt();
  }
  spawnBurst(hero.x, hero.y, "#ff6b9d", 10, 160);

  if (hero.hp <= 0) {
    if (gameMode === "solo") {
      endSoloGame();
    } else {
      // 雙人歡樂泡泡彈飛重生！對手直接加 3 分（鑰匙全靠打敗怪物獲得）
      hero.respawnTimer = 2.6;
      hero.hp = hero.maxHp;
      spawnBurst(hero.x, hero.y, "#ffd54f", 24, 240);
      spawnFloatingText(hero.x, hero.y - 26, "🫧 泡泡重生中！", "#4deeea", 20);
      if (attackerTeam === "p1") p1Score += 3;
      if (attackerTeam === "p2") p2Score += 3;
    }
  }
}

function triggerSplashExplosion(b) {
  SoundFX.rocket();
  screenShake = Math.max(screenShake, 9);
  spawnBurst(b.x, b.y, "#ff9f43", 26, 260);
  for (let j = enemies.length - 1; j >= 0; j--) {
    const e = enemies[j];
    if (Math.hypot(b.x - e.x, b.y - e.y) <= b.splash + e.radius) {
      damageEnemy(e, b.damage, "#ffd54f", b.owner);
    }
  }
  if (gameMode === "vs") {
    const target = b.owner === "p1" ? rival : player;
    if (target && Math.hypot(b.x - target.x, b.y - target.y) <= b.splash + target.radius) {
      hurtHero(target, Math.round(b.damage * 0.6), b.owner);
    }
  }
}

// -------------------- 13. 智慧瞄準（讓手機與 iPad 超好操作！） --------------------
function getLocalMoveInput() {
  let mx = 0, my = 0;
  if (keysPressed["KeyW"] || keysPressed["ArrowUp"]) my -= 1;
  if (keysPressed["KeyS"] || keysPressed["ArrowDown"]) my += 1;
  if (keysPressed["KeyA"] || keysPressed["ArrowLeft"]) mx -= 1;
  if (keysPressed["KeyD"] || keysPressed["ArrowRight"]) mx += 1;

  if (joyState.active) {
    mx = joyState.dx;
    my = joyState.dy;
  } else if (mx !== 0 || my !== 0) {
    const len = Math.hypot(mx, my);
    mx /= len;
    my /= len;
  }
  return { mx, my };
}

function computeSmartAimAngle(hero, moveX, moveY) {
  // 優先檢查有沒有貼身怪物（距離 < 130px），就算在電腦上也會自動輔助鎖定，貼臉也能一槍打飛！
  let closestClose = null;
  let closestCloseD = 135;
  for (const e of enemies) {
    const d = Math.hypot(e.x - hero.x, e.y - hero.y);
    if (d < closestCloseD) {
      closestCloseD = d;
      closestClose = e;
    }
  }
  if (closestClose) {
    return Math.atan2(closestClose.y - hero.y, closestClose.x - hero.x);
  }

  // 如果是電腦滑鼠操作且沒啟用觸控搖桿：保留滑鼠方向，並對準心附近的怪物微幅吸附超好打！
  if (!touchEnabled && !joyState.active && !touchFiring) {
    const rawAng = Math.atan2(mouse.y + camera.y - hero.y, mouse.x + camera.x - hero.x);
    let assistTarget = null;
    let bestDiff = 0.28; // 約 ±16 度內的怪物自動微調瞄準
    for (const e of enemies) {
      const angToE = Math.atan2(e.y - hero.y, e.x - hero.x);
      let diff = angToE - rawAng;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      if (Math.abs(diff) < bestDiff) {
        bestDiff = Math.abs(diff);
        assistTarget = angToE;
      }
    }
    return assistTarget !== null ? assistTarget : rawAng;
  }

  // 手機／iPad 智慧鎖定：自動瞄準畫面內最近的對手或怪物！
  let bestTarget = null;
  let bestDist = 460;

  if (gameMode === "vs" && rival && rival.respawnTimer <= 0) {
    const d = Math.hypot(rival.x - hero.x, rival.y - hero.y);
    if (d < bestDist) {
      bestDist = d;
      bestTarget = rival;
    }
  }
  for (const e of enemies) {
    const d = Math.hypot(e.x - hero.x, e.y - hero.y);
    if (d < bestDist) {
      bestDist = d;
      bestTarget = e;
    }
  }

  if (bestTarget) {
    return Math.atan2(bestTarget.y - hero.y, bestTarget.x - hero.x);
  }
  if (Math.hypot(moveX, moveY) > 0.15) {
    return Math.atan2(moveY, moveX);
  }
  return hero.angle;
}

// -------------------- 14. 英雄物理更新（單人與雙人共用） --------------------
function stepHeroMovement(hero, moveX, moveY, dt, map) {
  if (hero.attackCd > 0) hero.attackCd -= dt;
  if (hero.dashCd > 0) hero.dashCd -= dt;
  if (hero.dashTime > 0) hero.dashTime -= dt;
  if (hero.invulnTime > 0) hero.invulnTime -= dt;
  if (hero.starPowerTime > 0) hero.starPowerTime -= dt;
  if (hero.slowTimer > 0) hero.slowTimer -= dt;
  if (hero.muzzleFlash > 0) hero.muzzleFlash -= dt;

  // 跑動時累計腳步動畫並偶爾噴出推進小星光
  if (Math.hypot(moveX, moveY) > 0.1) {
    hero.walkAnim = (hero.walkAnim || 0) + dt * 14;
    if (Math.random() < 0.25) {
      particles.push({
        x: hero.x - moveX * 14 + (Math.random() - 0.5) * 8,
        y: hero.y - moveY * 14 + 10,
        vx: -moveX * 40, vy: -moveY * 40,
        size: 2.5 + Math.random() * 2,
        color: hero.team === "p1" ? "#4deeea" : "#ff85b3",
        life: 0.22, maxLife: 0.22, isStar: true
      });
    }
  }

  // 泡泡重生保護中：飄回己方出生點
  if (hero.respawnTimer > 0) {
    hero.respawnTimer -= dt;
    const homeX = hero.team === "p1" ? 180 : WORLD_W - 180;
    const homeY = WORLD_H / 2;
    hero.x += (homeX - hero.x) * Math.min(1, dt * 4);
    hero.y += (homeY - hero.y) * Math.min(1, dt * 4);
    if (hero.respawnTimer <= 0) {
      hero.invulnTime = 1.5;
    }
    return;
  }

  let spd = hero.speed;
  if (hero.starPowerTime > 0) spd *= 1.38;
  if (hero.slowTimer > 0) spd *= 0.52;
  if (map.hasLava && Math.hypot(hero.x - WORLD_W / 2, hero.y - WORLD_H / 2) < 120) spd *= 0.72;

  if (hero.dashTime > 0) {
    hero.dashTrail.push({ x: hero.x, y: hero.y, life: 0.2 });
    hero.x += hero.vx * dt;
    hero.y += hero.vy * dt;
  } else if (map.slippery) {
    hero.vx += (moveX * spd - hero.vx) * Math.min(1, 9.5 * dt);
    hero.vy += (moveY * spd - hero.vy) * Math.min(1, 9.5 * dt);
    hero.x += hero.vx * dt;
    hero.y += hero.vy * dt;
  } else {
    hero.vx = moveX * spd;
    hero.vy = moveY * spd;
    hero.x += hero.vx * dt;
    hero.y += hero.vy * dt;
  }

  for (let i = hero.dashTrail.length - 1; i >= 0; i--) {
    hero.dashTrail[i].life -= dt;
    if (hero.dashTrail[i].life <= 0) hero.dashTrail.splice(i, 1);
  }

  hero.x = Math.max(hero.radius + 10, Math.min(WORLD_W - hero.radius - 10, hero.x));
  hero.y = Math.max(hero.radius + 10, Math.min(WORLD_H - hero.radius - 10, hero.y));
  for (const obs of activeObstacles) resolveCircleRect(hero, obs);
}

function executeDashForHero(hero, dx, dy) {
  if (!hero || hero.dashCd > 0 || hero.respawnTimer > 0) return;
  const ang = (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) ? hero.angle : Math.atan2(dy, dx);
  hero.vx = Math.cos(ang) * 780;
  hero.vy = Math.sin(ang) * 780;
  hero.dashTime = 0.16;
  hero.dashCd = hero.dashMaxCd;
  if (hero === player) SoundFX.dash();
  spawnBurst(hero.x, hero.y, "#4deeea", 8, 120);
}

// -------------------- 15. 每幀核心遊戲更新（Update） --------------------
function updateGame(dt) {
  // 每日 10 分鐘護眼倒數（僅在實際戰鬥狀態下扣時間，答題思考不扣時！）
  PlayTimer.tick(dt);
  if (gameState !== "playing") return;

  const map = getSelectedMap();

  if (bannerTimer > 0) {
    bannerTimer -= dt;
    if (bannerTimer <= 0) centerBanner.classList.add("hidden");
  }
  if (comboTimer > 0) {
    comboTimer -= dt;
    if (comboTimer <= 0) combo = 0;
  }
  if (screenShake > 0) screenShake = Math.max(0, screenShake - dt * 28);

  const { mx, my } = getLocalMoveInput();
  const isFiringNow = mouse.down || touchFiring;

  // 若為雙人比賽的 2 號玩家（客端）：只傳送自己的操作給房主，並跟隨同步畫面
  if (gameMode === "vs" && myRole === "p2") {
    player.angle = computeSmartAimAngle(player, mx, my);
    netSyncAccum += dt;
    if (netSyncAccum >= 0.04) {
      netSyncAccum = 0;
      wsSend({
        type: "p2_input",
        input: {
          moveX: mx,
          moveY: my,
          angle: player.angle,
          firing: isFiringNow,
          activeSlot: player.activeSlot,
          gunId: saveData.equippedGun,
          meleeId: saveData.equippedMelee,
          dashReq: false
        }
      });
    }
    updateCamera(dt);
    updateParticlesOnly(dt);
    updateHudNumbers();
    return;
  }

  // ---- 以下由單人模式 或 雙人房主（P1）執行完整物理與判定 ----
  // 每幀驅動會移動的動態障礙物！
  updateDynamicObstacles(dt);

  player.gunId = saveData.equippedGun;
  player.meleeId = saveData.equippedMelee;
  player.angle = computeSmartAimAngle(player, mx, my);
  stepHeroMovement(player, mx, my, dt, map);
  if (isFiringNow) performHeroAttack(player);

  // 雙人房主同時模擬 P2（粉隊英雄）的移動與攻擊
  if (gameMode === "vs" && rival) {
    rival.gunId = p2RemoteInput.gunId || "water_pistol";
    rival.meleeId = p2RemoteInput.meleeId || "wood_sword";
    rival.activeSlot = p2RemoteInput.activeSlot || "gun";
    rival.angle = p2RemoteInput.angle;
    if (p2RemoteInput.dashReq) {
      executeDashForHero(rival, p2RemoteInput.moveX, p2RemoteInput.moveY);
      p2RemoteInput.dashReq = false;
    }
    stepHeroMovement(rival, p2RemoteInput.moveX, p2RemoteInput.moveY, dt, map);
    if (p2RemoteInput.firing) performHeroAttack(rival);

    // 雙人比賽 90 秒倒數
    vsTimeLeft = Math.max(0, vsTimeLeft - dt);
    if (vsTimeLeft <= 0) {
      wsSend({ type: "vs_end", p1Score, p2Score });
      endVersusMatch();
      return;
    }

    // 雙人模式保持場上最多 3 隻武裝怪物，清爽搶打不擁擠！
    vsSpawnTimer -= dt;
    if (vsSpawnTimer <= 0 && enemies.length < 3) {
      const r = Math.random();
      spawnEnemy(r < 0.20 ? "tank" : null);
      vsSpawnTimer = 2.6;
    }
  }

  // 單人模式 50 關波次刷怪（每 5 關提高怪物同場數量，打完第 5/10/.../50 關跳出 5 題測驗！）
  if (gameMode === "solo") {
    const stageCfg = getStageByWave(wave);
    const maxConcurrent = stageCfg.maxConcurrent || Math.min(6, 3 + Math.floor(wave / 5));
    if (enemiesToSpawn > 0) {
      if (enemies.length < maxConcurrent) {
        spawnTimer -= dt;
        if (spawnTimer <= 0) {
          spawnEnemy();
          enemiesToSpawn--;
          spawnTimer = Math.max(0.75, 1.35 - stageCfg.stage * 0.05);
        }
      }
    } else if (enemies.length === 0) {
      SoundFX.buy();
      player.hp = Math.min(player.maxHp, player.hp + 45);
      if (wave % 5 === 0) {
        // 每過 5 關立刻跳出 5 題學習任務，全部答對才解鎖下 5 關＋進化酷炫神槍＋換新歌！
        QuizController.start(stageCfg.stage, false);
        return;
      } else {
        spawnFloatingText(player.x, player.y - 45, "🎉 過關回血 +45 ❤️！", "#38ef7d", 22);
        startWave(wave + 1);
      }
    }
  }

  // 更新玩家／雙方子彈
  for (let i = bullets.length - 1; i >= 0; i--) {
    const b = bullets[i];
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.life -= dt;

    const hitWall = b.x < 0 || b.x > WORLD_W || b.y < 0 || b.y > WORLD_H || (!b.isWave && pointHitsObstacle(b.x, b.y, b.radius * 0.6));
    if (hitWall || b.life <= 0) {
      if (b.splash > 0) triggerSplashExplosion(b);
      else if (hitWall) spawnBurst(b.x, b.y, b.color, 5, 90);
      bullets.splice(i, 1);
      continue;
    }

    let removed = false;
    // 雙人比賽：子彈打中對手英雄！
    if (gameMode === "vs") {
      const targetHero = b.owner === "p1" ? rival : player;
      if (targetHero && targetHero.respawnTimer <= 0 && !b.hitIds.has(targetHero)) {
        if (Math.hypot(b.x - targetHero.x, b.y - targetHero.y) <= b.radius + targetHero.radius) {
          b.hitIds.add(targetHero);
          if (b.splash > 0) {
            triggerSplashExplosion(b);
            bullets.splice(i, 1);
            continue;
          } else {
            hurtHero(targetHero, Math.round(b.damage * 0.6), b.owner);
            if (b.slow) targetHero.slowTimer = 2.2;
            bullets.splice(i, 1);
            continue;
          }
        }
      }
    }

    // 子彈打中怪物（加大 +12px 寬鬆判定＋每次打中把怪物輕輕震退，貼臉也能輕鬆打到！）
    for (let j = enemies.length - 1; j >= 0; j--) {
      const e = enemies[j];
      if (b.hitIds.has(e)) continue;
      if (Math.hypot(b.x - e.x, b.y - e.y) <= b.radius + e.radius + 12) {
        b.hitIds.add(e);
        // 子彈命中擊退效果：防止怪物一直貼著主角走不了！
        const kbAng = Math.atan2(b.vy, b.vx);
        const kbForce = e.type === "boss" ? 8 : 22;
        e.x = Math.max(e.radius + 8, Math.min(WORLD_W - e.radius - 8, e.x + Math.cos(kbAng) * kbForce));
        e.y = Math.max(e.radius + 8, Math.min(WORLD_H - e.radius - 8, e.y + Math.sin(kbAng) * kbForce));
        if (b.splash > 0) {
          triggerSplashExplosion(b);
          if (b.slow) e.slowTimer = 2.6;
          bullets.splice(i, 1);
          removed = true;
          break;
        } else {
          if (b.slow) e.slowTimer = 2.6;
          damageEnemy(e, b.damage, b.color, b.owner);
          if (b.pierceLeft > 0) b.pierceLeft--;
          else { bullets.splice(i, 1); removed = true; break; }
        }
      }
    }
    if (removed) continue;
  }

  // 更新怪物追擊（雙人模式自動追離自己比較近的英雄）
  const activeHeroes = gameMode === "vs" && rival ? [player, rival] : [player];
  let activeBoss = null;

  for (const e of enemies) {
    if (e.type === "boss") activeBoss = e;
    if (e.hitFlash > 0) e.hitFlash -= dt;
    if (e.slowTimer > 0) e.slowTimer -= dt;
    e.wobble += dt * 7;

    // 選擇最近且非重生中的英雄
    let target = player;
    let bestD = Infinity;
    for (const h of activeHeroes) {
      if (h.respawnTimer > 0) continue;
      const d = Math.hypot(h.x - e.x, h.y - e.y);
      if (d < bestD) { bestD = d; target = h; }
    }

    const dx = target.x - e.x;
    const dy = target.y - e.y;
    const dist = Math.hypot(dx, dy) || 1;
    const aim = Math.atan2(dy, dx);
    e.aimAngle = aim;
    const spd = e.slowTimer > 0 ? e.speed * 0.45 : e.speed;

    // 持槍怪物保持中距離拉扯對射；持刀斧怪物衝上來近戰揮砍！
    if (e.wIsGun && e.type !== "boss" && dist < 270) {
      const dir = (e.wobble % 6 < 3) ? 1 : -1;
      e.x += (-dy / dist) * spd * 0.78 * dir * dt;
      e.y += (dx / dist) * spd * 0.78 * dir * dt;
    } else {
      e.x += (dx / dist) * spd * dt;
      e.y += (dy / dist) * spd * dt;
    }

    for (const obs of activeObstacles) resolveCircleRect(e, obs);
    e.x = Math.max(e.radius, Math.min(WORLD_W - e.radius, e.x));
    e.y = Math.max(e.radius, Math.min(WORLD_H - e.radius, e.y));

    // 所有怪物都會用自己手上的武器主動跟玩家對打（調慢彈速與冷卻，讓一年級好閃好過關！）
    e.shootCd -= dt;
    if (e.shootCd <= 0) {
      if (e.type === "boss") {
        // 大魔王發射 5 發扇形彩虹光彈（慢速好閃！）
        for (let k = -2; k <= 2; k++) {
          const ang = aim + k * 0.26;
          enemyBullets.push({ x: e.x + Math.cos(ang) * 34, y: e.y + Math.sin(ang) * 34, vx: Math.cos(ang) * 195, vy: Math.sin(ang) * 195, radius: 9, color: "#ff9f43", life: 3.6 });
        }
        e.shootCd = 2.8;
      } else if (e.type === "shooter") {
        enemyBullets.push({ x: e.x + Math.cos(aim) * 24, y: e.y + Math.sin(aim) * 24, vx: Math.cos(aim) * 200, vy: Math.sin(aim) * 200, radius: 7, color: "#ffe600", life: 3.0 });
        e.shootCd = 2.6 + Math.random() * 0.8;
      } else if (e.type === "ufo") {
        for (const off of [-0.18, 0.18]) {
          const ang = aim + off;
          enemyBullets.push({ x: e.x + Math.cos(ang) * 22, y: e.y + Math.sin(ang) * 22, vx: Math.cos(ang) * 205, vy: Math.sin(ang) * 205, radius: 6, color: "#ff477e", life: 2.8 });
        }
        e.shootCd = 2.9 + Math.random() * 0.8;
      } else if (e.type === "tank") {
        enemyBullets.push({ x: e.x + Math.cos(aim) * 28, y: e.y + Math.sin(aim) * 28, vx: Math.cos(aim) * 175, vy: Math.sin(aim) * 175, radius: 10, color: "#7ee8ff", life: 2.8 });
        e.shootCd = 3.2;
      } else if (e.type === "slime" && dist < 95) {
        slashEffects.push({ x: e.x, y: e.y, angle: aim, range: 74, arc: Math.PI * 0.65, color: "#00f2fe", life: 0.20, maxLife: 0.20 });
        if (dist < 76 && target.starPowerTime <= 0) hurtHero(target, 5);
        e.shootCd = 2.1;
      }
    }

    for (const h of activeHeroes) {
      if (h.respawnTimer > 0) continue;
      const touchD = Math.hypot(h.x - e.x, h.y - e.y);
      if (touchD < e.radius + h.radius - 4) {
        if (h.starPowerTime > 0) {
          damageEnemy(e, 999, "#ffd54f", h.team);
        } else {
          // 即使在無敵閃爍期間碰到怪物，也會立刻把怪物彈開，絕對不卡住主角！
          const sepAng = Math.atan2(e.y - h.y, e.x - h.x) || 0;
          e.x = Math.max(e.radius + 10, Math.min(WORLD_W - e.radius - 10, e.x + Math.cos(sepAng) * 95));
          e.y = Math.max(e.radius + 10, Math.min(WORLD_H - e.radius - 10, e.y + Math.sin(sepAng) * 95));
          hurtHero(h, e.type === "boss" ? 9 : 5);
        }
      }
    }
  }

  if (activeBoss && gameMode === "solo") {
    bossBarWrap.classList.remove("hidden");
    bossNameEl.textContent = `👑 第 ${wave} 關大魔王：${activeBoss.poppyLabel || "長腿媽咪 Q 版"}`;
    bossHpFill.style.width = `${Math.max(0, (activeBoss.hp / activeBoss.maxHp) * 100)}%`;
  } else {
    bossBarWrap.classList.add("hidden");
  }

  // 更新怪物子彈
  for (let i = enemyBullets.length - 1; i >= 0; i--) {
    const eb = enemyBullets[i];
    eb.x += eb.vx * dt;
    eb.y += eb.vy * dt;
    eb.life -= dt;
    if (eb.life <= 0 || eb.x < 0 || eb.x > WORLD_W || eb.y < 0 || eb.y > WORLD_H || pointHitsObstacle(eb.x, eb.y, eb.radius)) {
      enemyBullets.splice(i, 1);
      continue;
    }
    for (const h of activeHeroes) {
      if (h.respawnTimer <= 0 && Math.hypot(eb.x - h.x, eb.y - h.y) < eb.radius + h.radius - 3) {
        enemyBullets.splice(i, 1);
        hurtHero(h, 5);
        break;
      }
    }
  }

  // 更新道具磁吸與撿取
  for (let i = pickups.length - 1; i >= 0; i--) {
    const p = pickups[i];
    p.bob += dt * 5;
    p.life -= dt;
    if (p.life <= 0) { pickups.splice(i, 1); continue; }

    let picked = false;
    for (const h of activeHeroes) {
      if (h.respawnTimer > 0) continue;
      const dx = h.x - p.x;
      const dy = h.y - p.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 130) {
        p.x += (dx / (dist || 1)) * 420 * dt;
        p.y += (dy / (dist || 1)) * 420 * dt;
      }
      if (dist < h.radius + 16) {
        if (p.type === "key") {
          if (h === player) {
            saveData.keys += 1;
            sessionKeys += 1;
            persistSave();
            SoundFX.key();
          } else if (gameMode === "vs") {
            wsSend({ type: "p2_got_key", amount: 1 });
          }
          if (gameMode === "vs") {
            if (h.team === "p1") p1Score += 2;
            else p2Score += 2;
          }
          spawnFloatingText(p.x, p.y - 12, "+1 🔑", "#ffd54f", 20);
          spawnBurst(p.x, p.y, "#ffd54f", 10, 140);
        } else if (p.type === "heart") {
          h.hp = Math.min(h.maxHp, h.hp + 28);
          if (h === player) SoundFX.buy();
          spawnFloatingText(p.x, p.y - 12, "+28 ❤️", "#ff6b9d", 19);
        } else if (p.type === "star") {
          h.starPowerTime = 5.0;
          if (h === player) {
            SoundFX.buy();
            showBanner("⭐ 無敵星星啟動！", 1.8);
          }
        }
        pickups.splice(i, 1);
        picked = true;
        break;
      }
    }
    if (picked) continue;
  }

  updateParticlesOnly(dt);
  updateCamera(dt);
  updateHudNumbers();

  // 若為雙人房主（P1），每秒 25 次同步戰場畫面給 P2！
  if (gameMode === "vs" && myRole === "p1") {
    netSyncAccum += dt;
    if (netSyncAccum >= 0.04) {
      netSyncAccum = 0;
      wsSend({
        type: "world_state",
        state: {
          vsTimeLeft,
          p1Score,
          p2Score,
          p1: packHero(player),
          p2: packHero(rival),
          obs: activeObstacles.map(o => ({ x: Math.round(o.x), y: Math.round(o.y) })),
          enemies: enemies.map(e => ({ x: Math.round(e.x), y: Math.round(e.y), r: e.radius, hp: e.hp, maxHp: e.maxHp, c: e.color, ar: e.armor, t: e.type, sk: e.spriteKey || "huggy", bv: e.bossVariant || "", lb: e.poppyLabel || "", wi: e.wId, wg: e.wIsGun, ang: Number((e.aimAngle || 0).toFixed(2)), sf: e.slowTimer > 0, hf: e.hitFlash > 0, w: e.wobble })),
          bullets: bullets.map(b => ({ x: Math.round(b.x), y: Math.round(b.y), r: b.radius, c: b.color, iw: !!b.isWave, a: b.angle || 0 })),
          eBullets: enemyBullets.map(eb => ({ x: Math.round(eb.x), y: Math.round(eb.y), r: eb.radius, c: eb.color })),
          pickups: pickups.map(p => ({ x: Math.round(p.x), y: Math.round(p.y), t: p.type, b: p.bob })),
          slashes: slashEffects.map(s => ({ x: Math.round(s.x), y: Math.round(s.y), a: s.angle, rg: s.range, arc: s.arc, c: s.color, al: s.life / s.maxLife }))
        }
      });
    }
  }
}

function packHero(h) {
  return {
    x: Math.round(h.x), y: Math.round(h.y), hp: Math.round(h.hp), maxHp: h.maxHp,
    angle: Number(h.angle.toFixed(2)), activeSlot: h.activeSlot,
    gunId: h.gunId, meleeId: h.meleeId, suitId: h.suitId || "classic", accId: h.accId || "none",
    inv: h.invulnTime > 0, star: h.starPowerTime > 0, resp: h.respawnTimer > 0, dashCd: h.dashCd
  };
}

// P2 套用房主傳來的即時快照
function applyWorldSnapshot(st) {
  vsTimeLeft = st.vsTimeLeft;
  p1Score = st.p1Score;
  p2Score = st.p2Score;

  if (rival && st.p1) {
    Object.assign(rival, {
      x: st.p1.x, y: st.p1.y, hp: st.p1.hp, maxHp: st.p1.maxHp,
      angle: st.p1.angle, activeSlot: st.p1.activeSlot, gunId: st.p1.gunId, meleeId: st.p1.meleeId,
      suitId: st.p1.suitId || "classic", accId: st.p1.accId || "none",
      invulnTime: st.p1.inv ? 0.2 : 0, starPowerTime: st.p1.star ? 1 : 0, respawnTimer: st.p1.resp ? 1 : 0
    });
  }
  if (player && st.p2) {
    Object.assign(player, {
      x: st.p2.x, y: st.p2.y, hp: st.p2.hp, maxHp: st.p2.maxHp,
      suitId: st.p2.suitId || "classic", accId: st.p2.accId || "none",
      invulnTime: st.p2.inv ? 0.2 : 0, starPowerTime: st.p2.star ? 1 : 0,
      respawnTimer: st.p2.resp ? 1 : 0, dashCd: st.p2.dashCd
    });
  }

  if (st.obs && st.obs.length === activeObstacles.length) {
    st.obs.forEach((o, idx) => { activeObstacles[idx].x = o.x; activeObstacles[idx].y = o.y; });
  }
  enemies = st.enemies.map(e => ({
    x: e.x, y: e.y, radius: e.r, hp: e.hp, maxHp: e.maxHp, color: e.c, armor: e.ar || "#2d3436",
    type: e.t, spriteKey: e.sk || "huggy", bossVariant: e.bv || "", poppyLabel: e.lb || "", wId: e.wi, wIsGun: e.wg, aimAngle: e.ang || 0,
    slowTimer: e.sf ? 1 : 0, hitFlash: e.hf ? 1 : 0, wobble: e.w
  }));
  bullets = st.bullets.map(b => ({ x: b.x, y: b.y, radius: b.r, color: b.c, isWave: b.iw, angle: b.a }));
  enemyBullets = st.eBullets.map(eb => ({ x: eb.x, y: eb.y, radius: eb.r, color: eb.c }));
  pickups = st.pickups.map(p => ({ x: p.x, y: p.y, type: p.t, bob: p.b }));
  slashEffects = st.slashes.map(s => ({ x: s.x, y: s.y, angle: s.a, range: s.rg, arc: s.arc, color: s.c, life: s.al, maxLife: 1 }));
}

function updateParticlesOnly(dt) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const pt = particles[i];
    pt.x += pt.vx * dt; pt.y += pt.vy * dt;
    pt.vx *= 0.94; pt.vy *= 0.94;
    pt.life -= dt;
    if (pt.life <= 0) particles.splice(i, 1);
  }
  for (let i = slashEffects.length - 1; i >= 0; i--) {
    slashEffects[i].life -= dt;
    if (slashEffects[i].life <= 0) slashEffects.splice(i, 1);
  }
  for (let i = floatingTexts.length - 1; i >= 0; i--) {
    const ft = floatingTexts[i];
    ft.y -= 42 * dt; ft.life -= dt;
    if (ft.life <= 0) floatingTexts.splice(i, 1);
  }
}

function updateCamera(dt) {
  if (!player) return;
  const targetCamX = Math.max(0, Math.min(WORLD_W - canvas.width, player.x - canvas.width / 2));
  const targetCamY = Math.max(0, Math.min(WORLD_H - canvas.height, player.y - canvas.height / 2));
  camera.x = canvas.width >= WORLD_W ? (WORLD_W - canvas.width) / 2 : camera.x + (targetCamX - camera.x) * Math.min(1, dt * 8);
  camera.y = canvas.height >= WORLD_H ? (WORLD_H - canvas.height) / 2 : camera.y + (targetCamY - camera.y) * Math.min(1, dt * 8);
}

function endSoloGame(isGrandVictory = false) {
  gameState = "gameover";
  PlayTimer.persist();
  if (score > saveData.bestScore) {
    saveData.bestScore = score;
  }
  if (isGrandVictory) {
    // 50 關＋50 題全制霸！進度重回第 1 關供下次再挑戰
    saveData.campaignWave = 1;
  }
  persistSave();

  document.getElementById("gameOverEmoji").textContent = isGrandVictory ? "🏆" : "🎉";
  document.getElementById("gameOverTitle").innerHTML = toZhuyinHTML(isGrandVictory ? "50 關宇宙冠軍！" : "辛苦囉！");
  document.getElementById("gameOverSubtitle").innerHTML = toZhuyinHTML(isGrandVictory
    ? "全部過關太厲害啦！"
    : `進度已存好！`);
  document.getElementById("resRow1Label").innerHTML = toZhuyinHTML("🌊 闖關");
  document.getElementById("resRow2Label").innerHTML = toZhuyinHTML("⚡ 充能");
  document.getElementById("resWave").innerHTML = toZhuyinHTML(isGrandVictory ? "50/50 關全破！" : `第 ${wave}/50 關`);
  document.getElementById("resScore").innerHTML = toZhuyinHTML(`${saveData.clearedStages.length * 5}/50 格`);
  document.getElementById("resKeys").textContent = `+${sessionKeys} 把`;
  touchControls.classList.add("hidden");
  gameOverOverlay.classList.remove("hidden");
  bossBarWrap.classList.add("hidden");
}

// -------------------- 15.8 每 5 關 5 題全對通關＋進化神槍控制器 --------------------
const QuizController = {
  stageNum: 1,
  previewMode: false,
  questions: [],
  queue: [],
  missedSet: new Set(),
  masteredSet: new Set(),
  isReviewPass: false,
  locked: false,

  // 啟動指定大關的 5 題闖關挑戰
  start(stageNum, previewMode = false) {
    const cfg = CAMPAIGN_STAGES[Math.max(0, Math.min(CAMPAIGN_STAGES.length - 1, stageNum - 1))];
    this.stageNum = cfg.stage;
    this.previewMode = previewMode;
    this.questions = cfg.questions;
    this.queue = [0, 1, 2, 3, 4];
    this.missedSet = new Set();
    this.masteredSet = new Set();
    this.isReviewPass = false;
    this.locked = false;

    gameState = "quiz";
    touchFiring = false;
    mouse.down = false;
    touchControls.classList.add("hidden");
    bossBarWrap.classList.add("hidden");
    lobbyOverlay.classList.add("hidden");
    parentOverlay.classList.add("hidden");

    // 答題時把背景音樂調輕，讓恩恩專心算題與聽朗讀！
    EnergyMusicPlayer.setDucking(true);
    SoundFX.buy();

    quizOverlay.classList.remove("hidden");
    this.renderCurrent();
  },

  // 語音朗讀目前題目（支援中文＋英文自然發音！）
  speakCurrent() {
    if (!("speechSynthesis" in window)) return;
    const qIdx = this.queue[0];
    const q = this.questions[qIdx];
    if (!q) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(q.speech || q.prompt);
      utter.lang = q.speechLang || "zh-TW";
      utter.rate = q.speechLang === "en-US" ? 0.85 : 0.92;
      window.speechSynthesis.speak(utter);
    } catch (e) {
      console.warn("語音朗讀略過", e);
    }
  },

  renderDots() {
    const dotsEl = document.getElementById("quizDots");
    dotsEl.innerHTML = "";
    const curIdx = this.queue[0];
    for (let i = 0; i < 5; i++) {
      const dot = document.createElement("span");
      const isDone = this.masteredSet.has(i);
      const isCur = i === curIdx;
      dot.className = `quiz-dot ${isDone ? "done" : ""} ${isCur ? "current" : ""}`;
      dot.textContent = isDone ? "✓" : String(i + 1);
      dotsEl.appendChild(dot);
    }
  },

  renderCurrent() {
    this.locked = false;
    const qIdx = this.queue[0];
    const q = this.questions[qIdx];
    if (!q) return;

    const titleEl = document.getElementById("quizStageTitle");
    titleEl.innerHTML = toZhuyinHTML(this.previewMode
      ? `🧪 預覽｜第 ${this.stageNum} 大關`
      : (this.isReviewPass ? "💪 再確認一次！" : `⚡ 第 ${this.stageNum} 大關密碼（${this.masteredSet.size}/5）`));

    const subIcon = q.subject === "數學" ? "📐" : (q.subject === "國語" ? "📖" : "🔤");
    setZyText("quizSubjectBadge", `${subIcon} ${q.subject}`);
    setZyText("quizUnitTag", q.tag);

    // 考「注音」的題目保護引號內關鍵字不破梗，其餘全加上國字旁注音讓恩恩輕鬆自己讀！
    const isZhuyinTest = q.prompt.includes("注音");
    const safePrompt = isZhuyinTest
      ? q.prompt.replace(/「([^」]+)」/g, "「{{$1}}」")
      : q.prompt;
    setZyText("quizPromptText", safePrompt);

    // 每題輪換高還原 Poppy Playtime 原版角色＆醜萌原創怪當考官！
    const quizMascots = [
      { spriteKey: "huggy",       type: "slime",   say: "哈吉瓦吉考考你！" },
      { spriteKey: "kissy",       type: "shooter", say: "親親蜜絲出題囉！" },
      { spriteKey: "mommy",       type: "boss",    say: "長腿媽咪來出題！" },
      { spriteKey: "catnap",      type: "shooter", say: "貓咪小睡出題囉！" },
      { spriteKey: "yarnaby",     type: "ufo",     say: "毛線獅雅納比考你！" },
      { spriteKey: "pianosaurus", type: "boss",    say: "鋼琴恐龍出題囉！" },
      { spriteKey: "doey",        type: "boss",    say: "黏土人多伊加油！" },
      { spriteKey: "prototype",   type: "boss",    say: "原型體 1006 考驗！" },
      { spriteKey: "jelly_octo",  type: "ufo",     say: "果凍章魚出題囉！" },
      { spriteKey: "burger_mon",  type: "tank",    say: "起司漢堡怪考你！" },
      { spriteKey: "cactus_mon",  type: "shooter", say: "墨鏡仙人掌加油！" },
      { spriteKey: "toaster_bot", type: "ufo",     say: "烤吐司怪出題囉！" }
    ];
    const mPick = quizMascots[(this.stageNum * 2 + qIdx) % quizMascots.length];
    const mNameEl = document.getElementById("quizMonsterName");
    if (mNameEl) mNameEl.innerHTML = `👾 ${toZhuyinHTML(mPick.say)}`;
    const mc = document.getElementById("quizMonsterCanvas");
    if (mc) {
      const mctx = mc.getContext("2d");
      mctx.clearRect(0, 0, mc.width, mc.height);
      const fakeEnemy = {
        type: mPick.type,
        spriteKey: mPick.spriteKey,
        bossVariant: mPick.spriteKey,
        poppyLabel: "",
        x: mc.width / 2,
        y: mc.height / 2 + 2,
        radius: 30,
        hp: 100,
        maxHp: 100,
        wId: "water_pistol",
        wIsGun: false,
        aimAngle: 0,
        slowTimer: 0,
        hitFlash: 0,
        wobble: 0.4
      };
      drawPoppyToyMonster(mctx, fakeEnemy, true);
    }

    const fb = document.getElementById("quizFeedbackBox");
    fb.classList.add("hidden");
    fb.className = "quiz-feedback-box hidden";

    this.renderDots();

    const grid = document.getElementById("quizOptionsGrid");
    grid.innerHTML = "";
    // 若這題是「聽音挑國字」或「挑注音」，選項本身不標注音避免破梗；其他（數學／生活題／筆順）幫選項加注音更好懂！
    const hideOptZy = q.subject === "英語" || q.mode === "listen" || q.prompt.includes("國字") || q.prompt.includes("注音");
    q.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.className = "quiz-opt-btn";
      if (hideOptZy) btn.textContent = optText;
      else btn.innerHTML = toZhuyinHTML(optText);
      btn.addEventListener("click", () => this.handleAnswer(idx, btn));
      grid.appendChild(btn);
    });

    // 聽音挑國字／挑注音／英文單字題目：進題自動朗讀一次，小朋友直接聽聲音答題！
    if (q.mode === "listen") {
      setTimeout(() => this.speakCurrent(), 260);
    }
  },

  handleAnswer(choiceIdx, btnEl) {
    if (this.locked) return;
    const qIdx = this.queue[0];
    const q = this.questions[qIdx];
    const fb = document.getElementById("quizFeedbackBox");

    if (choiceIdx === q.answer) {
      // 答對了！
      this.locked = true;
      btnEl.classList.add("correct");
      SoundFX.key();

      // 若本次沒先猜錯就直接答對，計為正式掌握！
      if (!this.missedSet.has(qIdx)) {
        this.masteredSet.add(qIdx);
        saveData.totalAnsweredCorrect = (saveData.totalAnsweredCorrect || 0) + 1;
        persistSave();
      }

      fb.innerHTML = toZhuyinHTML("🎉 答對了！超棒！");
      fb.className = "quiz-feedback-box ok";
      this.renderDots();

      setTimeout(() => {
        this.queue.shift();
        if (this.queue.length === 0) {
          // 檢查還有沒有剛剛答錯過需要再確認一次的題目，確保 5 題全部真正答對！
          const remaining = [0, 1, 2, 3, 4].filter(i => !this.masteredSet.has(i));
          if (remaining.length > 0) {
            this.isReviewPass = true;
            this.missedSet.clear();
            this.queue = remaining;
            this.renderCurrent();
            const fb2 = document.getElementById("quizFeedbackBox");
            fb2.innerHTML = toZhuyinHTML(`💪 再答對 ${remaining.length} 題就全過關拿神槍！`);
            fb2.className = "quiz-feedback-box hint";
          } else {
            this.finishStageQuiz();
          }
        } else {
          this.renderCurrent();
        }
      }, 650);
    } else {
      // 答錯時溫柔鼓勵＋給小提示（國字旁附注音方便自己讀！）
      SoundFX.hurt();
      btnEl.classList.add("wrong");
      btnEl.disabled = true;
      this.missedSet.add(qIdx);
      fb.innerHTML = toZhuyinHTML(`💡 ${q.hint}`);
      fb.className = "quiz-feedback-box hint";
    }
  },

  finishStageQuiz() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    quizOverlay.classList.add("hidden");

    if (this.previewMode) {
      EnergyMusicPlayer.setDucking(false);
      backToLobby();
      showBanner("✅ 家長預覽完成！5 題測驗流程正常！", 2.4);
      return;
    }

    // 記錄本大關已通關，獎勵 5 把金鑰匙＋50 經驗值！
    if (!saveData.clearedStages.includes(this.stageNum)) {
      saveData.clearedStages.push(this.stageNum);
    }
    saveData.keys += 5;
    sessionKeys += 5;
    gainXp(50);

    // 若已破完第 10 大關（第 50 關＋全部 50 題）→ 華麗全破大冠軍！
    if (this.stageNum >= CAMPAIGN_STAGES.length) {
      EnergyMusicPlayer.setDucking(false);
      SoundFX.buy();
      endSoloGame(true);
      return;
    }

    // 解鎖並自動裝備下一階段的超炫進化神槍與神刀！
    const nextStage = CAMPAIGN_STAGES[this.stageNum]; // stageNum 是 1-based，剛好對應下一階索引
    saveData.campaignWave = nextStage.waveStart;
    if (!saveData.unlockedGuns.includes(nextStage.gunId)) saveData.unlockedGuns.push(nextStage.gunId);
    if (!saveData.unlockedMelees.includes(nextStage.meleeId)) saveData.unlockedMelees.push(nextStage.meleeId);
    saveData.equippedGun = nextStage.gunId;
    saveData.equippedMelee = nextStage.meleeId;
    if (player) {
      player.gunId = nextStage.gunId;
      player.meleeId = nextStage.meleeId;
      player.activeSlot = "gun";
      player.hp = player.maxHp;
    }
    // 每過 5 關自動切換下一個新冒險場景（6 大場景輪流變換，畫面永遠新鮮！）
    const nextMap = MAPS[(nextStage.stage - 1) % MAPS.length];
    saveData.selectedMap = nextMap.id;
    activeMapId = nextMap.id;
    buildMapObstacles();
    persistSave();
    updateHudWeaponSlots();
    mapBadgeText.textContent = `${nextMap.icon} ${nextMap.name}`;

    // 顯示超酷炫武器進化、新場景與新歌慶祝面板（極簡大字＋國字旁注音！）
    const newGun = getGunById(nextStage.gunId);
    setZyText("evolveStageHeading", `第 ${nextStage.stage} 大關・${nextMap.icon} ${nextMap.name}`);
    setZyText("evolveGunName", `${newGun.icon} ${newGun.name}`);
    setZyText("evolveMusicBadge", `🎵 新歌：${nextStage.music.title}`);
    setZyText("evolveMonsterBadge", `👾 怪物變多囉，上吧！`);

    const c = document.getElementById("evolveGunCanvas");
    if (c) {
      const cctx = c.getContext("2d");
      cctx.clearRect(0, 0, c.width, c.height);
      cctx.save();
      cctx.translate(92, 46);
      drawWeaponShape(cctx, newGun, true, 2.5);
      cctx.restore();
    }

    SoundFX.buy();
    stageUnlockOverlay.classList.remove("hidden");
  },

  proceedToNextStage() {
    stageUnlockOverlay.classList.add("hidden");
    const nextStage = getStageByWave(saveData.campaignWave);
    EnergyMusicPlayer.setDucking(false);
    if (!EnergyMusicPlayer.userPaused) {
      EnergyMusicPlayer.playStageTrack(nextStage.stage, true);
    }
    touchControls.classList.toggle("hidden", !touchEnabled);
    gameState = "playing";
    startWave(nextStage.waveStart);
  }
};

// -------------------- 15.9 家長控制台（首次自訂 4 碼密碼＋觸控數字小鍵盤！） --------------------
const PARENT_PIN_KEY = "star_blaster_enen_pin_v1";

const ParentPanel = {
  mode: "verify", // "setup"（首次自訂） | "verify"（解鎖驗證） | "change"（修改密碼）
  buffer: "",

  getSavedPin() {
    try {
      return localStorage.getItem(PARENT_PIN_KEY) || "";
    } catch {
      return "";
    }
  },

  savePin(pin) {
    try {
      localStorage.setItem(PARENT_PIN_KEY, pin);
    } catch {}
  },

  open(forceMode = null) {
    const saved = this.getSavedPin();
    this.mode = forceMode || (saved ? "verify" : "setup");
    this.buffer = "";
    document.getElementById("parentPinView").classList.remove("hidden");
    document.getElementById("parentControlsView").classList.add("hidden");
    document.getElementById("parentPinErr").classList.add("hidden");

    const promptEl = document.getElementById("parentPinPrompt");
    if (this.mode === "setup") {
      promptEl.textContent = "🔑 首次使用：請點下方數字，設定 4 碼媽媽專屬密碼";
    } else if (this.mode === "change") {
      promptEl.textContent = "🔑 修改密碼：請點下方數字，輸入新的 4 碼密碼";
    } else {
      promptEl.textContent = "🔒 請點下方數字鍵，輸入 4 碼媽媽密碼";
    }
    this.renderDots();
    parentOverlay.classList.remove("hidden");
  },

  renderDots() {
    const dots = document.querySelectorAll("#parentPinDots .pin-dot");
    dots.forEach((dot, idx) => {
      dot.classList.toggle("filled", idx < this.buffer.length);
    });
  },

  pressDigit(d) {
    if (this.buffer.length >= 4) return;
    SoundFX.pop();
    this.buffer += String(d);
    document.getElementById("parentPinErr").classList.add("hidden");
    this.renderDots();

    if (this.buffer.length === 4) {
      setTimeout(() => this.submitBuffer(), 120);
    }
  },

  backspace() {
    if (!this.buffer.length) return;
    SoundFX.pop();
    this.buffer = this.buffer.slice(0, -1);
    this.renderDots();
  },

  clear() {
    this.buffer = "";
    document.getElementById("parentPinErr").classList.add("hidden");
    this.renderDots();
  },

  submitBuffer() {
    if (this.mode === "setup" || this.mode === "change") {
      this.savePin(this.buffer);
      SoundFX.buy();
      document.getElementById("parentPinView").classList.add("hidden");
      document.getElementById("parentControlsView").classList.remove("hidden");
      this.refreshStats();
      showBanner(this.mode === "setup" ? "✅ 媽媽專屬 4 碼密碼設定完成！" : "✅ 家長密碼已更新完成！", 2.4);
      return;
    }

    const saved = this.getSavedPin();
    if (this.buffer === saved) {
      SoundFX.buy();
      document.getElementById("parentPinView").classList.add("hidden");
      document.getElementById("parentControlsView").classList.remove("hidden");
      this.refreshStats();
    } else {
      SoundFX.hurt();
      this.buffer = "";
      this.renderDots();
      document.getElementById("parentPinErr").classList.remove("hidden");
    }
  },

  refreshStats() {
    document.getElementById("parentTermInfo").textContent = QUIZ_TERM_META.parentScopeLabel;
    document.getElementById("parentNextReview").textContent = QUIZ_TERM_META.nextReviewDate;
    document.getElementById("parentTimeRemain").textContent = PlayTimer.formatMMSS(PlayTimer.getRemainingSeconds());
    document.getElementById("parentProgressInfo").textContent = `第 ${saveData.campaignWave}/50 關｜${saveData.clearedStages.length * 5}/50 題`;
  },

  close() {
    parentOverlay.classList.add("hidden");
    if (PlayTimer.isTimeUp()) {
      timeUpOverlay.classList.remove("hidden");
    }
  }
};

function endVersusMatch() {
  gameState = "gameover";
  SoundFX.buy();
  // 雙人賽完賽獎勵經驗值！
  gainXp(65);
  let title = "🤝 勢均力敵！平手！";
  let emoji = "🤝";
  if (p1Score > p2Score) {
    title = myRole === "p1" ? "🏆 恭喜藍隊獲勝！" : "🎉 藍隊贏了，下次再拚！";
    emoji = myRole === "p1" ? "🏆" : "👏";
  } else if (p2Score > p1Score) {
    title = myRole === "p2" ? "🏆 恭喜粉紅隊獲勝！" : "🎉 粉紅隊贏了，下次再拚！";
    emoji = myRole === "p2" ? "🏆" : "👏";
  }
  document.getElementById("gameOverEmoji").textContent = emoji;
  document.getElementById("gameOverTitle").textContent = title;
  document.getElementById("gameOverSubtitle").textContent = "兩位小朋友都很棒！撿到的鑰匙都留著買新武器囉！";
  document.getElementById("resRow1Label").textContent = "🟦 藍隊得分";
  document.getElementById("resRow2Label").textContent = "🟥 粉紅隊得分";
  document.getElementById("resWave").textContent = `${p1Score} 分`;
  document.getElementById("resScore").textContent = `${p2Score} 分`;
  document.getElementById("resKeys").textContent = `+${sessionKeys} 把`;
  touchControls.classList.add("hidden");
  gameOverOverlay.classList.remove("hidden");
}

function updateHudNumbers() {
  if (!player) return;
  hpBarFill.style.width = `${Math.max(0, (player.hp / player.maxHp) * 100)}%`;
  hpText.textContent = `${Math.ceil(player.hp)}/${player.maxHp}`;
  hudLevel.textContent = `Lv.${saveData.level}`;
  const xpPct = Math.min(100, (saveData.xp / getXpToNextLevel(saveData.level)) * 100);
  hudXpFill.style.width = `${xpPct}%`;
  hudKeys.textContent = saveData.keys;
  hudScore.textContent = score;
  vsP1Score.textContent = p1Score;
  vsP2Score.textContent = p2Score;
  vsTimerEl.textContent = `${Math.ceil(vsTimeLeft)}s`;

  const dashRatio = player.dashCd <= 0 ? 1 : 1 - player.dashCd / player.dashMaxCd;
  dashBarFill.style.width = `${Math.max(0, Math.min(100, dashRatio * 100))}%`;
}

// -------------------- 16. 畫面繪製（Render） --------------------
function drawStar(cx, cy, spikes, outerR, innerR, color) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerR);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
    rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
    rot += step;
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function drawHero(hero, labelText) {
  if (!hero) return;
  // 衝刺殘影
  for (const tr of hero.dashTrail || []) {
    ctx.fillStyle = `rgba(77, 238, 234, ${tr.life * 2.2})`;
    ctx.beginPath();
    ctx.arc(tr.x, tr.y, hero.radius * 0.9, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.save();
  ctx.translate(hero.x, hero.y);

  // 泡泡重生保護罩（完全不血腥！）
  if (hero.respawnTimer > 0) {
    ctx.fillStyle = "rgba(120, 235, 255, 0.35)";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, hero.radius + 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.font = "14px Microsoft JhengHei";
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText("🫧 重生中", 0, -hero.radius - 20);
    ctx.restore();
    return;
  }

  if (hero.starPowerTime > 0) {
    ctx.strokeStyle = `hsl(${(Date.now() / 4) % 360}, 100%, 60%)`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(0, 0, hero.radius + 10, 0, Math.PI * 2);
    ctx.stroke();
  }

  if (hero.invulnTime > 0 && Math.floor(Date.now() / 60) % 2 === 0) ctx.globalAlpha = 0.5;

  // 英雄頭頂標籤（雙人模式清楚辨識藍隊／粉隊）
  if (labelText) {
    ctx.font = '800 13px "Microsoft JhengHei", sans-serif';
    ctx.textAlign = "center";
    ctx.fillStyle = hero.team === "p1" ? "#64d2ff" : "#ff85b3";
    ctx.fillText(labelText, 0, -hero.radius - 18);
  }

  // 使用共用「立體站姿小英雄拿著槍」模型繪製（可穿不同風格服裝＋戴棒球帽／魔法帽／皇冠／翅膀！）
  drawHeroModel(ctx, {
    team: hero.team,
    suitId: hero.suitId || "classic",
    accId: hero.accId || "none",
    gunId: hero.gunId,
    meleeId: hero.meleeId,
    activeSlot: hero.activeSlot,
    angle: hero.angle,
    walkAnim: hero.walkAnim || 0,
    muzzleFlash: hero.muzzleFlash || 0,
    scale: 1.12
  });
  ctx.restore();
}

// -------------------- 16.5 高還原 Poppy Playtime 原版角色＋原創醜萌怪物精靈圖繪製引擎 --------------------
function drawPoppyToyMonster(ctx, e, isMascot = false) {
  const r = e.radius;
  const bounce = isMascot ? 0 : Math.sin(e.wobble) * 3.5;
  const tilt = isMascot ? 0 : Math.sin(e.wobble * 1.1) * 0.08;
  const lookAng = e.aimAngle !== undefined ? e.aimAngle : (player ? Math.atan2(player.y - e.y, player.x - e.x) : 0);
  const spriteImg = MONSTER_SPRITES[e.spriteKey || "huggy"];

  ctx.save();
  ctx.translate(e.x, e.y + bounce);

  // 腳底立體陰影
  if (!isMascot) {
    ctx.fillStyle = "rgba(0,0,0,0.34)";
    ctx.beginPath();
    ctx.ellipse(0, r * 0.96, r * 0.92, r * 0.34, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // 優先使用高解析透明 PNG 精靈圖（原汁原味呈現 Poppy Playtime 角色與原創醜萌怪！）
  if (spriteImg && spriteImg.complete && spriteImg.naturalWidth > 0) {
    ctx.save();
    ctx.rotate(tilt);
    const faceLeft = !isMascot && Math.cos(lookAng) < 0;
    if (faceLeft) ctx.scale(-1, 1);

    const drawSize = isMascot ? r * 2.75 : r * 2.55;
    if (e.hitFlash > 0) {
      ctx.filter = "brightness(2.2)";
    } else if (e.slowTimer > 0) {
      ctx.filter = "hue-rotate(155deg) saturate(1.4)";
    }
    ctx.drawImage(spriteImg, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
    ctx.filter = "none";
    ctx.restore();

    // 魔王專屬發光皇冠與底部名牌
    if (!isMascot && e.type === "boss") {
      ctx.font = "30px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("👑", 0, -r * 1.25);
    }
    if (!isMascot && e.poppyLabel) {
      ctx.font = '800 12px "Microsoft JhengHei", sans-serif';
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(0,0,0,0.58)";
      const tw = ctx.measureText(e.poppyLabel).width + 12;
      ctx.beginPath(); ctx.roundRect(-tw / 2, r + 8, tw, 18, 9); ctx.fill();
      ctx.fillStyle = "#fff8d6";
      ctx.fillText(e.poppyLabel, 0, r + 21);
    }
    if (!isMascot && e.hp < e.maxHp && e.type !== "boss") {
      const bw = r * 2;
      ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.fillRect(-bw / 2, -r * 1.22, bw, 6);
      ctx.fillStyle = "#38ef7d"; ctx.fillRect(-bw / 2, -r * 1.22, bw * Math.max(0, e.hp / e.maxHp), 6);
    }
    ctx.restore();
    return;
  }

  // 若圖片仍在下載中的 0.1 秒備用向量外框
  const swing = Math.sin(e.wobble * 1.4) * 4;
  const hitCol = e.hitFlash > 0 ? "#ffffff" : (e.slowTimer > 0 ? "#7ee8ff" : null);

  // 手持武器（跟角色方向連動）
  ctx.save();
  ctx.rotate(lookAng);
  ctx.translate(r * 0.72, r * 0.36);
  const enemyWeapon = e.wIsGun ? getGunById(e.wId) : getMeleeById(e.wId);
  drawWeaponShape(ctx, enemyWeapon, !!e.wIsGun, e.type === "boss" ? 1.45 : 0.9);
  ctx.restore();

  const eyeOffX = Math.cos(lookAng) * r * 0.12;
  const eyeOffY = Math.sin(lookAng) * r * 0.08;

  // ====== 1. 哈吉瓦吉 Q 版（醜萌藍毛抱抱怪）& 巨無霸哈吉王 ======
  if (e.type === "slime" || (e.type === "boss" && e.bossVariant === "huggy_king")) {
    const furCol = hitCol || "#2b7de9";
    // 左右晃動的長長毛茸茸藍手臂＋大黃手套！
    ctx.strokeStyle = furCol;
    ctx.lineWidth = r * 0.28;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-r * 0.65, 0); ctx.lineTo(-r * 1.12, -r * 0.25 + swing);
    ctx.moveTo(r * 0.65, 0); ctx.lineTo(r * 1.12, -r * 0.25 - swing);
    ctx.stroke();
    ctx.fillStyle = hitCol || "#ffd54f";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(-r * 1.15, -r * 0.25 + swing, r * 0.24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(r * 1.15, -r * 0.25 - swing, r * 0.24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // 蓬鬆胖胖毛怪身體＋招牌寬寬愛心形大頭！
    ctx.fillStyle = furCol;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.58);
    ctx.bezierCurveTo(r * 0.88, -r * 1.18, r * 1.28, -r * 0.05, r * 0.62, r * 0.78);
    ctx.quadraticCurveTo(0, r * 1.02, -r * 0.62, r * 0.78);
    ctx.bezierCurveTo(-r * 1.28, -r * 0.05, -r * 0.88, -r * 1.18, 0, -r * 0.58);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 脖子可愛淺藍大蝴蝶結（魔王升級成彩虹領結）
    ctx.fillStyle = e.type === "boss" ? "#ff6b9d" : "#4deeea";
    ctx.beginPath();
    ctx.moveTo(0, r * 0.72); ctx.lineTo(-r * 0.42, r * 0.52); ctx.lineTo(-r * 0.42, r * 0.92); ctx.closePath();
    ctx.moveTo(0, r * 0.72); ctx.lineTo(r * 0.42, r * 0.52); ctx.lineTo(r * 0.42, r * 0.92); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#ffd54f";
    ctx.beginPath(); ctx.arc(0, r * 0.72, r * 0.13, 0, Math.PI * 2); ctx.fill();

    // 一大一小呆萌咕嚕嚕大眼睛（丑萌靈魂！）
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(-r * 0.34, -r * 0.22, r * 0.24, 0, Math.PI * 2);
    ctx.arc(r * 0.34, -r * 0.22, r * 0.19, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#111827";
    ctx.beginPath();
    ctx.arc(-r * 0.34 + eyeOffX, -r * 0.22 + eyeOffY, r * 0.11, 0, Math.PI * 2);
    ctx.arc(r * 0.34 + eyeOffX, -r * 0.22 + eyeOffY, r * 0.09, 0, Math.PI * 2);
    ctx.fill();
    // 眼裡閃亮亮高光
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(-r * 0.38, -r * 0.28, r * 0.05, 0, Math.PI * 2);
    ctx.arc(r * 0.31, -r * 0.27, r * 0.04, 0, Math.PI * 2);
    ctx.fill();

    // 可愛紅唇大憨笑＋2 顆圓圓兔門牙（零恐怖、超逗趣！）
    ctx.strokeStyle = "#ff4757";
    ctx.lineWidth = Math.max(4, r * 0.18);
    ctx.beginPath();
    ctx.arc(0, r * 0.04, r * 0.46, 0.18 * Math.PI, 0.82 * Math.PI);
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(-r * 0.15, r * 0.22, r * 0.13, r * 0.16);
    ctx.fillRect(r * 0.03, r * 0.22, r * 0.13, r * 0.16);
    if (e.type === "boss") {
      // 巨無霸哈吉王吐小紅舌頭超搞怪！
      ctx.fillStyle = "#ff85b3";
      ctx.beginPath(); ctx.ellipse(r * 0.2, r * 0.45, r * 0.14, r * 0.18, 0.2, 0, Math.PI * 2); ctx.fill();
    }
  }

  // ====== 2. 貓咪小睡 Q 版（CatNap・紫貓丑萌版） ======
  else if (e.type === "shooter") {
    const bodyCol = hitCol || "#9b59b6";
    // 翹起來搖擺的紫色貓尾巴
    ctx.strokeStyle = bodyCol;
    ctx.lineWidth = r * 0.22;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-r * 0.72, r * 0.32);
    ctx.quadraticCurveTo(-r * 1.25, -r * 0.15 + swing, -r * 0.98, -r * 0.62 + swing);
    ctx.stroke();

    // 大大尖尖貓耳朵（內耳粉紅）
    ctx.fillStyle = bodyCol;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-r * 0.75, -r * 0.25); ctx.lineTo(-r * 0.88, -r * 1.05); ctx.lineTo(-r * 0.18, -r * 0.72); ctx.closePath();
    ctx.moveTo(r * 0.75, -r * 0.25); ctx.lineTo(r * 0.88, -r * 1.05); ctx.lineTo(r * 0.18, -r * 0.72); ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.fillStyle = "#ff9ff3";
    ctx.beginPath();
    ctx.moveTo(-r * 0.65, -r * 0.38); ctx.lineTo(-r * 0.74, -r * 0.86); ctx.lineTo(-r * 0.30, -r * 0.66); ctx.closePath();
    ctx.moveTo(r * 0.65, -r * 0.38); ctx.lineTo(r * 0.74, -r * 0.86); ctx.lineTo(r * 0.30, -r * 0.66); ctx.closePath();
    ctx.fill();

    // 圓圓紫貓頭
    ctx.fillStyle = bodyCol;
    ctx.beginPath(); ctx.arc(0, 0, r * 0.88, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // 愛睏可愛斜笑大眼＋粉紅小貓鼻
    ctx.fillStyle = "#1e272e";
    ctx.beginPath();
    ctx.arc(-r * 0.30 + eyeOffX, -r * 0.18 + eyeOffY, r * 0.17, 0, Math.PI * 2);
    ctx.arc(r * 0.30 + eyeOffX, -r * 0.18 + eyeOffY, r * 0.17, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(-r * 0.34 + eyeOffX, -r * 0.23 + eyeOffY, r * 0.06, 0, Math.PI * 2);
    ctx.arc(r * 0.26 + eyeOffX, -r * 0.23 + eyeOffY, r * 0.06, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ff85b3";
    ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(4, 0); ctx.lineTo(0, 5); ctx.closePath(); ctx.fill();

    // 寬寬彎彎小貓微笑嘴
    ctx.strokeStyle = "#2d133b";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, r * 0.06, r * 0.42, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();

    // 胸前亮晶晶金色彎月小吊墜！
    ctx.fillStyle = "#ffd54f";
    ctx.beginPath(); ctx.arc(0, r * 0.80, r * 0.24, 0.3, Math.PI * 1.7); ctx.fill();
    ctx.fillStyle = bodyCol;
    ctx.beginPath(); ctx.arc(r * 0.08, r * 0.77, r * 0.18, 0, Math.PI * 2); ctx.fill();
  }

  // ====== 3. 彩虹毛線獅雅納比 Q 版（Yarnaby・七彩毛線丑萌獅！） ======
  else if (e.type === "ufo") {
    const yarnColors = ["#ff4757", "#ff9f43", "#ffd54f", "#2ecc71", "#18dcff", "#7158e2", "#ff6b9d", "#74ee15"];
    // 一圈隨走動晃動的 8 搓七彩毛線球鬃毛！
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.sin(e.wobble * 0.6) * 0.14;
      const mx = Math.cos(a) * r * 0.88;
      const my = Math.sin(a) * r * 0.88;
      ctx.fillStyle = hitCol || yarnColors[i % yarnColors.length];
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(mx, my, r * 0.34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // 亮橘色可愛小獅臉
    ctx.fillStyle = hitCol || "#ff9f43";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.arc(0, 0, r * 0.74, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // 招牌丑萌一大一小鈕扣豆豆眼＋粉紅腮紅
    ctx.fillStyle = "#1e272e";
    ctx.beginPath();
    ctx.arc(-r * 0.28 + eyeOffX, -r * 0.14 + eyeOffY, r * 0.17, 0, Math.PI * 2);
    ctx.arc(r * 0.28 + eyeOffX, -r * 0.14 + eyeOffY, r * 0.12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(-r * 0.31 + eyeOffX, -r * 0.18 + eyeOffY, r * 0.06, 0, Math.PI * 2);
    ctx.arc(r * 0.26 + eyeOffX, -r * 0.17 + eyeOffY, r * 0.04, 0, Math.PI * 2);
    ctx.fill();

    // 粉紅呆萌腮紅＋波浪開心嘴
    ctx.fillStyle = "rgba(255, 107, 157, 0.55)";
    ctx.beginPath();
    ctx.arc(-r * 0.44, r * 0.12, r * 0.14, 0, Math.PI * 2);
    ctx.arc(r * 0.44, r * 0.12, r * 0.14, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-r * 0.34, r * 0.22);
    ctx.quadraticCurveTo(-r * 0.15, r * 0.42, 0, r * 0.24);
    ctx.quadraticCurveTo(r * 0.15, r * 0.42, r * 0.34, r * 0.22);
    ctx.stroke();
  }

  // ====== 4. 鋼琴恐龍派諾龍 Q 版（Pianosaurus・恩恩歌單本命恐龍！） ======
  else if (e.type === "tank") {
    const dinoCol = hitCol || "#2ecc71";
    // 頭頂紅黃藍紫 4 根彩虹恐龍小背鰭！
    const spikeCols = ["#ff4757", "#ffd54f", "#18dcff", "#c56cf0"];
    for (let i = 0; i < 4; i++) {
      const sx = -r * 0.54 + i * r * 0.36;
      ctx.fillStyle = spikeCols[i];
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sx - 6, -r * 0.65);
      ctx.lineTo(sx, -r * 1.12);
      ctx.lineTo(sx + 6, -r * 0.65);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    }

    // 胖嘟嘟圓角翠綠恐龍身體
    ctx.fillStyle = dinoCol;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-r * 0.92, -r * 0.78, r * 1.84, r * 1.62, r * 0.46);
    ctx.fill(); ctx.stroke();

    // 招牌「黑白鋼琴琴鍵大微笑」！（派諾龍最具代表性的可愛造型！）
    const kbW = r * 1.32;
    const kbH = r * 0.44;
    const kbX = -kbW / 2;
    const kbY = r * 0.16;
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#1e272e";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(kbX, kbY, kbW, kbH, 7); ctx.fill(); ctx.stroke();
    // 白鍵分隔線
    const whiteCount = 6;
    const wStep = kbW / whiteCount;
    ctx.beginPath();
    for (let k = 1; k < whiteCount; k++) {
      ctx.moveTo(kbX + k * wStep, kbY);
      ctx.lineTo(kbX + k * wStep, kbY + kbH);
    }
    ctx.stroke();
    // 黑鍵
    ctx.fillStyle = "#1e272e";
    for (const bk of [0.7, 1.7, 3.7, 4.7]) {
      ctx.fillRect(kbX + bk * wStep, kbY, wStep * 0.56, kbH * 0.58);
    }

    // 兩顆呆萌微鬥雞大眼睛
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(-r * 0.36, -r * 0.24, r * 0.23, 0, Math.PI * 2);
    ctx.arc(r * 0.36, -r * 0.24, r * 0.23, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1e272e";
    ctx.beginPath();
    ctx.arc(-r * 0.28 + eyeOffX * 0.5, -r * 0.24 + eyeOffY, r * 0.11, 0, Math.PI * 2);
    ctx.arc(r * 0.28 + eyeOffX * 0.5, -r * 0.24 + eyeOffY, r * 0.11, 0, Math.PI * 2);
    ctx.fill();
  }

  // ====== 5. 大魔王 A：長腿媽咪 Q 版（Mommy Long Legs・粉紅雙馬尾蝴蝶結） ======
  else if (e.type === "boss" && e.bossVariant === "mommy") {
    const pinkCol = hitCol || "#ff7eb3";
    // 左右 Q 彈粉紅螺旋伸縮手臂！
    ctx.strokeStyle = pinkCol;
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-r * 0.72, 0); ctx.quadraticCurveTo(-r * 1.15, -r * 0.45 + swing, -r * 1.32, r * 0.15 + swing);
    ctx.moveTo(r * 0.72, 0); ctx.quadraticCurveTo(r * 1.15, -r * 0.45 - swing, r * 1.32, r * 0.15 - swing);
    ctx.stroke();

    // 左右可愛粉紅大捲髮雙馬尾＋亮藍蝴蝶結
    ctx.fillStyle = "#ff477e";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(-r * 0.85, -r * 0.55, r * 0.36, 0, Math.PI * 2);
    ctx.arc(r * 0.85, -r * 0.55, r * 0.36, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    // 粉紅圓臉
    ctx.fillStyle = pinkCol;
    ctx.beginPath(); ctx.arc(0, 0, r * 0.88, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // 頭頂大顆藍綠蝴蝶結
    ctx.fillStyle = "#4deeea";
    ctx.beginPath();
    ctx.ellipse(-r * 0.24, -r * 0.88, r * 0.22, r * 0.14, -0.3, 0, Math.PI * 2);
    ctx.ellipse(r * 0.24, -r * 0.88, r * 0.22, r * 0.14, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // 可愛綠色長睫毛大眼＋俏皮笑臉
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(-r * 0.32, -r * 0.16, r * 0.24, 0, Math.PI * 2);
    ctx.arc(r * 0.32, -r * 0.16, r * 0.24, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#2ecc71";
    ctx.beginPath();
    ctx.arc(-r * 0.32 + eyeOffX, -r * 0.16 + eyeOffY, r * 0.14, 0, Math.PI * 2);
    ctx.arc(r * 0.32 + eyeOffX, -r * 0.16 + eyeOffY, r * 0.14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1e272e";
    ctx.beginPath();
    ctx.arc(-r * 0.32 + eyeOffX, -r * 0.16 + eyeOffY, r * 0.07, 0, Math.PI * 2);
    ctx.arc(r * 0.32 + eyeOffX, -r * 0.16 + eyeOffY, r * 0.07, 0, Math.PI * 2);
    ctx.fill();
    // 笑嘻嘻大彎嘴
    ctx.strokeStyle = "#c44569";
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, r * 0.12, r * 0.38, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  }

  // ====== 6. 大魔王 B：黏土人多伊 Q 版（Doey the Doughman・三色軟 QQ 彩色黏土！） ======
  else {
    // 軟 QQ 藍＋黃＋紅三色融合黏土身體！
    ctx.fillStyle = hitCol || "#48dbfb";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, 0, r * 0.94, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    if (!hitCol) {
      // 胸腹三色黏土波浪色塊（黃＋紅＋橙）
      ctx.fillStyle = "#feca57";
      ctx.beginPath(); ctx.arc(-r * 0.36, r * 0.22, r * 0.42, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ff6b6b";
      ctx.beginPath(); ctx.arc(r * 0.36, r * 0.24, r * 0.38, 0, Math.PI * 2); ctx.fill();
    }

    // 頭頂經典黑色小圓紳士帽（多伊招牌！）
    ctx.fillStyle = "#1e272e";
    ctx.strokeStyle = "#ffd54f";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, -r * 0.86, r * 0.62, r * 0.14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -r * 0.90, r * 0.36, Math.PI, 0); ctx.fill(); ctx.stroke();

    // 超親切呆萌大眼睛＋大開朗笑臉
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(-r * 0.28, -r * 0.22, r * 0.22, 0, Math.PI * 2);
    ctx.arc(r * 0.28, -r * 0.22, r * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1e272e";
    ctx.beginPath();
    ctx.arc(-r * 0.28 + eyeOffX, -r * 0.22 + eyeOffY, r * 0.10, 0, Math.PI * 2);
    ctx.arc(r * 0.28 + eyeOffX, -r * 0.22 + eyeOffY, r * 0.10, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#1e272e";
    ctx.beginPath(); ctx.arc(0, r * 0.08, r * 0.38, 0, Math.PI); ctx.fill();
    ctx.fillStyle = "#ff85b3";
    ctx.beginPath(); ctx.ellipse(0, r * 0.32, r * 0.18, r * 0.10, 0, 0, Math.PI * 2); ctx.fill();
  }

  // 大魔王專屬皇冠＋頭頂小名牌
  if (e.type === "boss") {
    ctx.font = "30px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("👑", 0, -r - 20);
  }
  if (e.poppyLabel) {
    ctx.font = '800 12px "Microsoft JhengHei", sans-serif';
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(0,0,0,0.55)";
    const tw = ctx.measureText(e.poppyLabel).width + 12;
    ctx.beginPath(); ctx.roundRect(-tw / 2, r + 6, tw, 18, 9); ctx.fill();
    ctx.fillStyle = "#fff8d6";
    ctx.fillText(e.poppyLabel, 0, r + 19);
  }

  // 小怪血條
  if (e.hp < e.maxHp && e.type !== "boss") {
    const bw = r * 2;
    ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.fillRect(-bw / 2, -r - 16, bw, 6);
    ctx.fillStyle = "#38ef7d"; ctx.fillRect(-bw / 2, -r - 16, bw * Math.max(0, e.hp / e.maxHp), 6);
  }
  ctx.restore();
}

function renderGame() {
  const map = getSelectedMap();
  ctx.fillStyle = "#101526";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  const shakeX = screenShake > 0 ? (Math.random() - 0.5) * screenShake * 1.4 : 0;
  const shakeY = screenShake > 0 ? (Math.random() - 0.5) * screenShake * 1.4 : 0;
  ctx.translate(-camera.x + shakeX, -camera.y + shakeY);

  // 2.5D 立體景深地板（棋盤微光磚面＋中央聚光燈＋周圍景深暗角，徹底告別平面色塊！）
  ctx.fillStyle = map.floorColor;
  ctx.fillRect(0, 0, WORLD_W, WORLD_H);

  // 立體微光交錯地磚質感
  ctx.fillStyle = "rgba(255, 255, 255, 0.045)";
  for (let gx = 0; gx < WORLD_W; gx += 128) {
    for (let gy = 0; gy < WORLD_H; gy += 128) {
      if (((gx / 128) + (gy / 128)) % 2 === 0) ctx.fillRect(gx, gy, 128, 128);
    }
  }
  ctx.strokeStyle = map.gridColor;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let gx = 0; gx <= WORLD_W; gx += 64) { ctx.moveTo(gx, 0); ctx.lineTo(gx, WORLD_H); }
  for (let gy = 0; gy <= WORLD_H; gy += 64) { ctx.moveTo(0, gy); ctx.lineTo(WORLD_W, gy); }
  ctx.stroke();

  // 中央上方溫暖立體打光光暈
  const arenaLight = ctx.createRadialGradient(WORLD_W * 0.5, WORLD_H * 0.42, 60, WORLD_W * 0.5, WORLD_H * 0.5, WORLD_W * 0.68);
  arenaLight.addColorStop(0, "rgba(255, 255, 255, 0.14)");
  arenaLight.addColorStop(0.6, "rgba(255, 255, 255, 0.0)");
  arenaLight.addColorStop(1, "rgba(0, 0, 0, 0.30)");
  ctx.fillStyle = arenaLight;
  ctx.fillRect(0, 0, WORLD_W, WORLD_H);

  if (map.id === "space") {
    for (const s of starField) {
      ctx.fillStyle = `rgba(255,255,255,${s.a})`;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    }
  }
  if (map.hasLava) {
    const grad = ctx.createRadialGradient(WORLD_W / 2, WORLD_H / 2, 15, WORLD_W / 2, WORLD_H / 2, 125);
    grad.addColorStop(0, "rgba(255, 220, 70, 0.85)");
    grad.addColorStop(0.6, "rgba(255, 90, 20, 0.7)");
    grad.addColorStop(1, "rgba(255, 60, 0, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(WORLD_W / 2, WORLD_H / 2, 125, 0, Math.PI * 2); ctx.fill();
  }

  // 繪製各場地專屬豐富裝飾物（草地花朵、糖果珠、冰晶、太空光點）
  for (const d of mapDecor) {
    ctx.save();
    ctx.translate(d.x, d.y);
    ctx.rotate(d.rot);
    ctx.globalAlpha = 0.30;
    if (map.id === "meadow") {
      ctx.fillStyle = d.color;
      ctx.beginPath(); ctx.arc(0, 0, d.size * 0.45, 0, Math.PI * 2); ctx.fill();
    } else if (map.id === "ice") {
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2;
      ctx.strokeRect(-d.size / 2, -d.size / 2, d.size, d.size);
    } else if (map.id === "candy") {
      ctx.fillStyle = d.color;
      ctx.beginPath(); ctx.roundRect(-d.size / 2, -4, d.size, 8, 4); ctx.fill();
    } else {
      ctx.fillStyle = d.color;
      ctx.fillRect(-d.size / 2, -d.size / 2, d.size * 0.7, d.size * 0.7);
    }
    ctx.restore();
  }

  ctx.strokeStyle = "#ffd54f";
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, WORLD_W - 8, WORLD_H - 8);

  // 先繪製動態障礙物的滑行軌道提示線，讓畫面動態層次更豐富！
  for (const obs of activeObstacles) {
    if (obs.move === "horizontal") {
      ctx.strokeStyle = "rgba(255,255,255,0.22)"; ctx.lineWidth = 6; ctx.setLineDash([10, 8]);
      ctx.beginPath(); ctx.moveTo(obs.baseCx - obs.range, obs.baseCy); ctx.lineTo(obs.baseCx + obs.range, obs.baseCy); ctx.stroke();
      ctx.setLineDash([]);
    } else if (obs.move === "vertical") {
      ctx.strokeStyle = "rgba(255,255,255,0.22)"; ctx.lineWidth = 6; ctx.setLineDash([10, 8]);
      ctx.beginPath(); ctx.moveTo(obs.baseCx, obs.baseCy - obs.range); ctx.lineTo(obs.baseCx, obs.baseCy + obs.range); ctx.stroke();
      ctx.setLineDash([]);
    } else if (obs.move === "orbit") {
      ctx.strokeStyle = "rgba(255,255,255,0.16)"; ctx.lineWidth = 3; ctx.setLineDash([8, 8]);
      ctx.beginPath(); ctx.arc(obs.baseCx, obs.baseCy, obs.range, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  // 繪製「2.5D 厚實立體方塊掩體」（含落地深影＋立體厚度正面牆＋頂面斜光漸層！）
  for (const obs of activeObstacles) {
    const depth = 14; // 2.5D 立體高度厚度
    // 1. 落地斜陰影
    ctx.fillStyle = "rgba(0, 0, 0, 0.40)";
    ctx.beginPath(); ctx.roundRect(obs.x + 8, obs.y + 12, obs.w, obs.h, 12); ctx.fill();

    // 2. 厚實立體正面底座牆（深色暗面）
    ctx.fillStyle = map.obstacleColor;
    ctx.beginPath(); ctx.roundRect(obs.x, obs.y, obs.w, obs.h, 11); ctx.fill();
    ctx.fillStyle = "rgba(0, 0, 0, 0.34)";
    ctx.beginPath(); ctx.roundRect(obs.x, obs.y, obs.w, obs.h, 11); ctx.fill();

    // 3. 浮起的立體頂面（向上抬升 depth 像素，加上頂部高光漸層！）
    const topY = obs.y - depth;
    ctx.fillStyle = map.obstacleColor;
    ctx.beginPath(); ctx.roundRect(obs.x, topY, obs.w, obs.h, 11); ctx.fill();

    const topGrad = ctx.createLinearGradient(obs.x, topY, obs.x, topY + obs.h);
    topGrad.addColorStop(0, "rgba(255, 255, 255, 0.36)");
    topGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.06)");
    topGrad.addColorStop(1, "rgba(0, 0, 0, 0.16)");
    ctx.fillStyle = topGrad;
    ctx.beginPath(); ctx.roundRect(obs.x, topY, obs.w, obs.h, 11); ctx.fill();

    // 頂面高光邊框
    ctx.strokeStyle = map.obstacleBorder;
    ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.roundRect(obs.x, topY, obs.w, obs.h, 11); ctx.stroke();

    // 頂部反光條＋動態核心光點
    ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
    ctx.beginPath(); ctx.roundRect(obs.x + 9, topY + 6, obs.w - 18, 6, 3); ctx.fill();
    if (obs.move !== "static") {
      ctx.fillStyle = "#ffd54f";
      ctx.beginPath(); ctx.arc(obs.x + obs.w / 2, topY + obs.h / 2, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(obs.x + obs.w / 2 - 2, topY + obs.h / 2 - 2, 2.2, 0, Math.PI * 2); ctx.fill();
    }
  }

  if (!player) { ctx.restore(); return; }

  for (const p of pickups) {
    const oy = Math.sin(p.bob) * 5;
    ctx.fillStyle = p.type === "key" ? "rgba(255, 213, 79, 0.35)" : "rgba(255, 107, 157, 0.35)";
    ctx.beginPath(); ctx.arc(p.x, p.y + oy, 20, 0, Math.PI * 2); ctx.fill();
    ctx.font = "25px sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(p.type === "key" ? "🔑" : p.type === "heart" ? "❤️" : "⭐", p.x, p.y + oy);
  }

  for (const s of slashEffects) {
    const alpha = Math.max(0, s.life / (s.maxLife || 1));
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, s.range, s.angle - s.arc / 2, s.angle + s.arc / 2);
    ctx.closePath();
    ctx.fillStyle = s.color;
    ctx.globalAlpha = alpha * 0.42;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, s.range, s.angle - s.arc / 2, s.angle + s.arc / 2);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 6;
    ctx.globalAlpha = alpha * 0.9;
    ctx.stroke();
    ctx.restore();
  }

  // 依 Y 座標做真實 2.5D 前後遮擋深度排序（怪物與小英雄互相走位超有立體前後感！）
  const drawQueue = [];
  for (const e of enemies) drawQueue.push({ y: e.y, fn: () => drawPoppyToyMonster(ctx, e) });
  if (gameMode === "vs" && rival) {
    drawQueue.push({ y: rival.y, fn: () => drawHero(rival, rival.team === "p1" ? "🟦 藍隊對手" : "🟥 粉隊對手") });
    drawQueue.push({ y: player.y, fn: () => drawHero(player, player.team === "p1" ? "🟦 你（藍隊）" : "🟥 你（粉隊）") });
  } else {
    drawQueue.push({ y: player.y, fn: () => drawHero(player, "") });
  }
  drawQueue.sort((a, b) => a.y - b.y);
  for (const item of drawQueue) item.fn();

  // 發光立體能量子彈（帶霓虹外光暈＋晶瑩高光點！）
  for (const b of bullets) {
    if (b.isWave) {
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.angle);
      ctx.strokeStyle = b.color; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.arc(-8, 0, 22, -Math.PI * 0.42, Math.PI * 0.42); ctx.stroke();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(-8, 0, 22, -Math.PI * 0.36, Math.PI * 0.36); ctx.stroke();
      ctx.restore();
    } else {
      ctx.save();
      ctx.globalAlpha = 0.32;
      ctx.fillStyle = b.color;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.radius * 1.75, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = b.color;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(b.x - b.radius * 0.28, b.y - b.radius * 0.28, b.radius * 0.38, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  for (const eb of enemyBullets) {
    ctx.fillStyle = eb.color;
    ctx.beginPath(); ctx.arc(eb.x, eb.y, eb.radius, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2; ctx.stroke();
  }

  for (const pt of particles) {
    ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
    if (pt.isStar) drawStar(pt.x, pt.y, 5, pt.size * 1.4, pt.size * 0.6, pt.color);
    else { ctx.fillStyle = pt.color; ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2); ctx.fill(); }
  }
  ctx.globalAlpha = 1;

  for (const ft of floatingTexts) {
    ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
    ctx.font = `900 ${ft.size}px "Microsoft JhengHei", sans-serif`;
    ctx.textAlign = "center";
    ctx.fillStyle = "#000000"; ctx.fillText(ft.text, ft.x + 2, ft.y + 2);
    ctx.fillStyle = ft.color; ctx.fillText(ft.text, ft.x, ft.y);
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

// -------------------- 17. 鍵盤、滑鼠與手機虛擬搖桿事件 --------------------
function triggerDash() {
  if (gameState !== "playing" || !player) return;
  const { mx, my } = getLocalMoveInput();
  if (gameMode === "vs" && myRole === "p2") {
    SoundFX.dash();
    wsSend({ type: "p2_input", input: { dashReq: true, moveX: mx, moveY: my } });
  } else {
    executeDashForHero(player, mx, my);
  }
}

function switchWeapon(slot) {
  if (!player) return;
  player.activeSlot = slot;
  SoundFX.pop();
  updateHudWeaponSlots();
}

window.addEventListener("keydown", e => {
  keysPressed[e.code] = true;
  if (gameState === "playing") {
    if (e.code === "Digit1") switchWeapon("gun");
    if (e.code === "Digit2") switchWeapon("melee");
    if (e.code === "KeyQ") switchWeapon(player.activeSlot === "gun" ? "melee" : "gun");
    if (e.code === "Space") { e.preventDefault(); triggerDash(); }
    if (e.code === "Escape" && gameMode === "solo") togglePause();
  } else if (gameState === "paused" && e.code === "Escape") {
    togglePause();
  }
});

window.addEventListener("keyup", e => { keysPressed[e.code] = false; });
canvas.addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });
canvas.addEventListener("mousedown", e => {
  if (gameState !== "playing") return;
  SoundFX.init();
  if (e.button === 0) mouse.down = true;
  if (e.button === 2) switchWeapon(player.activeSlot === "gun" ? "melee" : "gun");
});
window.addEventListener("mouseup", e => { if (e.button === 0) mouse.down = false; });
canvas.addEventListener("contextmenu", e => e.preventDefault());

// ---- 手機／iPad 虛擬搖桿觸控處理 ----
const joystickZone = document.getElementById("joystickZone");
const joystickKnob = document.getElementById("joystickKnob");

function handleJoyMove(clientX, clientY) {
  const rect = joystickZone.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const maxR = 46;
  let dx = clientX - cx;
  let dy = clientY - cy;
  const dist = Math.hypot(dx, dy);
  if (dist > maxR) {
    dx = (dx / dist) * maxR;
    dy = (dy / dist) * maxR;
  }
  joystickKnob.style.transform = `translate(${dx}px, ${dy}px)`;
  joyState.dx = dx / maxR;
  joyState.dy = dy / maxR;
}

joystickZone.addEventListener("touchstart", e => {
  e.preventDefault();
  SoundFX.init();
  const t = e.changedTouches[0];
  joyState.active = true;
  joyState.id = t.identifier;
  handleJoyMove(t.clientX, t.clientY);
}, { passive: false });

joystickZone.addEventListener("touchmove", e => {
  e.preventDefault();
  for (const t of e.changedTouches) {
    if (t.identifier === joyState.id) handleJoyMove(t.clientX, t.clientY);
  }
}, { passive: false });

function endJoy(e) {
  for (const t of e.changedTouches) {
    if (t.identifier === joyState.id) {
      joyState.active = false;
      joyState.id = null;
      joyState.dx = 0;
      joyState.dy = 0;
      joystickKnob.style.transform = "translate(0px, 0px)";
    }
  }
}
joystickZone.addEventListener("touchend", endJoy);
joystickZone.addEventListener("touchcancel", endJoy);

// 右側觸控攻擊／換槍刀／衝刺大按鈕
const btnTouchFire = document.getElementById("btnTouchFire");
btnTouchFire.addEventListener("touchstart", e => { e.preventDefault(); SoundFX.init(); touchFiring = true; }, { passive: false });
btnTouchFire.addEventListener("touchend", e => { e.preventDefault(); touchFiring = false; }, { passive: false });
btnTouchFire.addEventListener("mousedown", () => { SoundFX.init(); touchFiring = true; });
window.addEventListener("mouseup", () => { touchFiring = false; });

document.getElementById("btnTouchSwitch").addEventListener("touchstart", e => {
  e.preventDefault();
  if (player) switchWeapon(player.activeSlot === "gun" ? "melee" : "gun");
}, { passive: false });
document.getElementById("btnTouchSwitch").addEventListener("click", () => {
  if (player) switchWeapon(player.activeSlot === "gun" ? "melee" : "gun");
});

document.getElementById("btnTouchDash").addEventListener("touchstart", e => {
  e.preventDefault();
  triggerDash();
}, { passive: false });
document.getElementById("btnTouchDash").addEventListener("click", triggerDash);

// ---- 面板切換按鈕 ----
slotGun.addEventListener("click", () => switchWeapon("gun"));
slotMelee.addEventListener("click", () => switchWeapon("melee"));

function openShop(returnTo) {
  shopReturnState = returnTo;
  if (gameState === "playing") gameState = "paused";
  pauseOverlay.classList.add("hidden");
  lobbyOverlay.classList.add("hidden");
  gameOverOverlay.classList.add("hidden");
  renderShop();
  shopOverlay.classList.remove("hidden");
}

function closeShop() {
  shopOverlay.classList.add("hidden");
  if (shopReturnState === "playing") gameState = "playing";
  else if (shopReturnState === "gameover") gameOverOverlay.classList.remove("hidden");
  else { renderLobby(); lobbyOverlay.classList.remove("hidden"); }
}

function togglePause() {
  if (gameState === "playing") { gameState = "paused"; pauseOverlay.classList.remove("hidden"); }
  else if (gameState === "paused") { gameState = "playing"; pauseOverlay.classList.add("hidden"); }
}

function backToLobby() {
  cleanupPeer();
  PlayTimer.persist();
  EnergyMusicPlayer.setDucking(false);
  gameState = "lobby";
  gameMode = "solo";
  player = null;
  rival = null;
  hudTop.classList.add("hidden");
  hudBottom.classList.add("hidden");
  touchControls.classList.add("hidden");
  bossBarWrap.classList.add("hidden");
  pauseOverlay.classList.add("hidden");
  gameOverOverlay.classList.add("hidden");
  shopOverlay.classList.add("hidden");
  mpOverlay.classList.add("hidden");
  quizOverlay.classList.add("hidden");
  stageUnlockOverlay.classList.add("hidden");
  parentOverlay.classList.add("hidden");
  if (PlayTimer.isTimeUp()) {
    triggerDailyTimeUp();
    return;
  }
  activeMapId = saveData.selectedMap;
  buildMapObstacles();
  renderLobby();
  lobbyOverlay.classList.remove("hidden");
}

document.getElementById("btnStartGame").addEventListener("click", startSoloGame);
document.getElementById("btnLobbyShop").addEventListener("click", () => openShop("lobby"));
document.getElementById("btnOpenShopInGame").addEventListener("click", () => openShop("playing"));
document.getElementById("btnPauseShop").addEventListener("click", () => openShop("playing"));
document.getElementById("btnOverShop").addEventListener("click", () => openShop("gameover"));
document.getElementById("btnCloseShop").addEventListener("click", closeShop);

// 打開雙人連線配對視窗（免開電腦伺服器，直接點對點連線！）
function openMultiplayerModal(prefillCode = "") {
  SoundFX.init();
  lobbyOverlay.classList.add("hidden");
  mpEntryView.classList.remove("hidden");
  mpWaitingView.classList.add("hidden");
  mpOverlay.classList.remove("hidden");
  if (prefillCode) {
    document.getElementById("inputRoomCode").value = prefillCode;
    setMpStatus(`🎉 已幫你填好房號 ${prefillCode}！點右下角「加入房間開戰」立刻開打！`);
  } else {
    setMpStatus("✅ 免開電腦伺服器！支援 Wi-Fi 與 4G／5G，輸入 4 碼房號馬上雙打！");
  }
}

document.getElementById("btnOpenMultiplayer").addEventListener("click", () => {
  openMultiplayerModal();
});

document.getElementById("btnCloseMp").addEventListener("click", () => {
  cleanupPeer();
  mpOverlay.classList.add("hidden");
  lobbyOverlay.classList.remove("hidden");
});

document.getElementById("btnCreateRoom").addEventListener("click", () => {
  SoundFX.pop();
  createP2PRoom();
});

document.getElementById("btnJoinRoom").addEventListener("click", () => {
  const code = document.getElementById("inputRoomCode").value.trim();
  if (code.length !== 4) {
    setMpStatus("⚠️ 請輸入 4 位數房間號碼喔！", true);
    return;
  }
  SoundFX.pop();
  joinP2PRoom(code);
});

document.getElementById("btnCancelRoom").addEventListener("click", () => {
  cleanupPeer();
  mpWaitingView.classList.add("hidden");
  mpEntryView.classList.remove("hidden");
  setMpStatus("✅ 已取消等待，可以重新開房或加入房間！");
});

document.getElementById("tabGuns").addEventListener("click", () => { currentShopTab = "guns"; renderShop(); });
document.getElementById("tabMelees").addEventListener("click", () => { currentShopTab = "melees"; renderShop(); });
document.getElementById("tabSuits").addEventListener("click", () => { currentShopTab = "suits"; renderShop(); });
document.getElementById("tabAccessories").addEventListener("click", () => { currentShopTab = "accessories"; renderShop(); });

document.getElementById("btnPause").addEventListener("click", togglePause);
document.getElementById("btnResume").addEventListener("click", togglePause);
document.getElementById("btnBackLobby").addEventListener("click", backToLobby);
document.getElementById("btnOverLobby").addEventListener("click", backToLobby);

document.getElementById("btnRestart").addEventListener("click", () => {
  if (gameMode === "vs") {
    cleanupPeer();
    gameOverOverlay.classList.add("hidden");
    openMultiplayerModal();
  } else {
    startSoloGame();
  }
});

document.getElementById("btnSound").addEventListener("click", () => {
  SoundFX.enabled = !SoundFX.enabled;
  document.getElementById("btnSound").textContent = SoundFX.enabled ? "🔊" : "🔇";
});

document.getElementById("btnToggleTouch").addEventListener("click", () => {
  touchEnabled = !touchEnabled;
  touchControls.classList.toggle("hidden", !touchEnabled || gameState !== "playing");
});

// ---- 恩恩專屬 10 首不重複歌單按鈕綁定 ----
document.getElementById("btnLobbyMusic").addEventListener("click", () => {
  SoundFX.init();
  EnergyMusicPlayer.toggle();
});
document.getElementById("btnMusicBox").addEventListener("click", () => {
  SoundFX.init();
  EnergyMusicPlayer.toggle();
});

// ---- 5 題答題、武器進化與家長管理面板按鈕綁定 ----
document.getElementById("btnSpeakQuiz").addEventListener("click", () => {
  QuizController.speakCurrent();
});

document.getElementById("btnNextStageGo").addEventListener("click", () => {
  QuizController.proceedToNextStage();
});

// 做題途中或進化畫面隨時可以按「🏠 回首頁」安全返回大廳（不卡死！）
document.getElementById("btnQuizHome").addEventListener("click", () => {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  SoundFX.pop();
  backToLobby();
});

document.getElementById("btnEvolveHome").addEventListener("click", () => {
  SoundFX.pop();
  backToLobby();
});

document.getElementById("btnParentPanel").addEventListener("click", () => {
  SoundFX.pop();
  ParentPanel.open();
});

document.getElementById("btnTimeUpParent").addEventListener("click", () => {
  SoundFX.pop();
  timeUpOverlay.classList.add("hidden");
  ParentPanel.open();
});

document.getElementById("btnCloseParent").addEventListener("click", () => {
  ParentPanel.close();
});

// 家長 4 碼觸控數字小鍵盤綁定（點 iPad／手機／電腦畫面數字就能直接設定與解鎖！）
document.querySelectorAll("#parentKeypad .pin-key[data-digit]").forEach(btn => {
  btn.addEventListener("click", () => ParentPanel.pressDigit(btn.getAttribute("data-digit")));
});
document.getElementById("btnPinClear").addEventListener("click", () => ParentPanel.clear());
document.getElementById("btnPinBack").addEventListener("click", () => ParentPanel.backspace());
document.getElementById("btnChangePin").addEventListener("click", () => {
  SoundFX.pop();
  ParentPanel.open("change");
});

// 電腦端也同時支援直接敲實體數字鍵盤輸入家長密碼！
window.addEventListener("keydown", e => {
  if (!parentOverlay.classList.contains("hidden") && !document.getElementById("parentPinView").classList.contains("hidden")) {
    if (/^[0-9]$/.test(e.key)) ParentPanel.pressDigit(e.key);
    else if (e.key === "Backspace") ParentPanel.backspace();
    else if (e.key === "Escape") ParentPanel.close();
  }
});

// 迷你 YouTube 原曲播放器控制鈕（切換下一首原曲、收折影片畫面同時音樂續播！）
document.getElementById("btnNextYtTrack").addEventListener("click", () => {
  SoundFX.pop();
  EnergyMusicPlayer.nextTrack();
});
document.getElementById("btnToggleYtDock").addEventListener("click", () => {
  const dock = document.getElementById("ytMiniDock");
  if (!dock) return;
  dock.classList.toggle("collapsed");
  document.getElementById("btnToggleYtDock").textContent = dock.classList.contains("collapsed") ? "➕" : "➖";
});

document.getElementById("btnAdd10Min").addEventListener("click", () => {
  PlayTimer.addBonusMinutes(10);
  SoundFX.buy();
  ParentPanel.refreshStats();
  timeUpOverlay.classList.add("hidden");
  parentOverlay.classList.add("hidden");
  backToLobby();
  showBanner("⏰ 媽媽已幫忙多加 10 分鐘囉！", 2.5);
});

document.getElementById("btnResetTodayTimer").addEventListener("click", () => {
  PlayTimer.resetToday();
  SoundFX.buy();
  ParentPanel.refreshStats();
  timeUpOverlay.classList.add("hidden");
  parentOverlay.classList.add("hidden");
  backToLobby();
  showBanner("🔄 今日 10 分鐘已重設完成！", 2.4);
});

document.getElementById("btnPreviewQuiz").addEventListener("click", () => {
  const curStage = getStageByWave(saveData.campaignWave).stage;
  QuizController.start(curStage, true);
});

document.getElementById("btnResetCampaign").addEventListener("click", () => {
  // 全部歸零：等級 Lv.1、0 把鑰匙、第 1 關、0/50 格、今日時間重滿 10 分鐘，乾乾淨淨重新開打！
  saveData = {
    termId: QUIZ_TERM_META.termId,
    level: 1,
    xp: 0,
    keys: 0,
    unlockedGuns: ["water_pistol"],
    unlockedMelees: ["wood_sword"],
    unlockedSuits: ["classic"],
    unlockedAccessories: ["none"],
    equippedGun: "water_pistol",
    equippedMelee: "wood_sword",
    equippedSuit: "classic",
    equippedAccessory: "none",
    selectedMap: "meadow",
    bestScore: 0,
    campaignWave: 1,
    clearedStages: [],
    totalAnsweredCorrect: 0
  };
  persistSave();
  PlayTimer.resetToday();
  SoundFX.buy();
  ParentPanel.refreshStats();
  timeUpOverlay.classList.add("hidden");
  parentOverlay.classList.add("hidden");
  backToLobby();
  showBanner("🔄 已全部歸零！從第 1 關全新開始闖關！", 2.6);
});

// -------------------- 18. 主迴圈啟動 --------------------
let lastTime = performance.now();
function gameLoop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  if (gameState === "playing") updateGame(dt);
  renderGame();
  requestAnimationFrame(gameLoop);
}

loadSave();
PlayTimer.load();
applyStaticZhuyin();
activeMapId = saveData.selectedMap;
buildMapObstacles();
renderLobby();
// 插畫版立體小英雄精靈圖載入完成後立刻重繪大廳預覽舞台！
Object.values(HERO_SPRITES).forEach(img => {
  if (!img.complete) img.addEventListener("load", () => { if (gameState === "lobby") renderLobby(); });
});
requestAnimationFrame(gameLoop);

// 開機即檢查今日 10 分鐘是否已用完（防止重新整理偷玩！）
if (PlayTimer.isTimeUp()) {
  triggerDailyTimeUp();
}

// 若對方是掃描 QR Code 帶著 ?room=XXXX 打開遊戲，自動打開加入畫面並填好 4 碼房號！
const urlRoom = new URLSearchParams(location.search).get("room");
if (urlRoom && /^\d{4}$/.test(urlRoom) && !PlayTimer.isTimeUp()) {
  openMultiplayerModal(urlRoom);
}
