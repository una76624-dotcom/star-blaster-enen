// =========================================================================
// 🌟 星際特攻隊：雙人鑰匙武器大亂鬥（單人闖關 ＋ 雙手機/iPad 即時競技）
// 武器資料（25 種槍 ＋ 25 種刀）與造型繪製引擎定義於 weapons.js
// =========================================================================

// -------------------- 2. 六大主題開闊割草戰場（已全面移除擋路方塊，100% 爽快走位割草！） --------------------
const MAPS = [
  {
    id: "meadow",
    name: "陽光大草原",
    icon: "🌳",
    desc: "開闊綠草花地，自由走位割草超順暢！",
    cardBg: "linear-gradient(135deg, #2ecc71, #1e8449)",
    floorColor: "#388e3c",
    gridColor: "rgba(255, 255, 255, 0.08)",
    obstacleColor: "#a0683c",
    obstacleBorder: "#ffe082",
    slippery: false,
    hasLava: false,
    obstacles: []
  },
  {
    id: "castle",
    name: "積木城堡",
    icon: "🏰",
    desc: "寬敞彩色積木廣場，迎戰大怪潮超刺激！",
    cardBg: "linear-gradient(135deg, #f39c12, #d35400)",
    floorColor: "#5c4d7d",
    gridColor: "rgba(255, 230, 180, 0.08)",
    obstacleColor: "#e67e22",
    obstacleBorder: "#ffd54f",
    slippery: false,
    hasLava: false,
    obstacles: []
  },
  {
    id: "ice",
    name: "冰雪滑冰場",
    icon: "❄️",
    desc: "寬闊冰雪競技場，絲滑飄移閃怪超爽！",
    cardBg: "linear-gradient(135deg, #3498db, #1b4f72)",
    floorColor: "#2471a3",
    gridColor: "rgba(210, 245, 255, 0.14)",
    obstacleColor: "#85c1e9",
    obstacleBorder: "#ffffff",
    slippery: true,
    hasLava: false,
    obstacles: []
  },
  {
    id: "volcano",
    name: "熔岩火山口",
    icon: "🌋",
    desc: "開闊黑曜石大戰場，六武齊發超熱血！",
    cardBg: "linear-gradient(135deg, #e74c3c, #7b241c)",
    floorColor: "#2c2228",
    gridColor: "rgba(255, 110, 64, 0.10)",
    obstacleColor: "#54414e",
    obstacleBorder: "#ff7043",
    slippery: false,
    hasLava: false,
    obstacles: []
  },
  {
    id: "space",
    name: "星際太空站",
    icon: "🚀",
    desc: "無障礙星際甲板，滿屏雷射流星割草無雙！",
    cardBg: "linear-gradient(135deg, #6c5ce7, #192a56)",
    floorColor: "#141a33",
    gridColor: "rgba(77, 238, 234, 0.12)",
    obstacleColor: "#2d3a6e",
    obstacleBorder: "#4deeea",
    slippery: false,
    hasLava: false,
    obstacles: []
  },
  {
    id: "candy",
    name: "糖果樂園",
    icon: "🍬",
    desc: "大片甜甜餅乾廣場，輕鬆繞圈收割怪海！",
    cardBg: "linear-gradient(135deg, #ff7eb3, #8e44ad)",
    floorColor: "#6c3461",
    gridColor: "rgba(255, 215, 240, 0.12)",
    obstacleColor: "#ff85b3",
    obstacleBorder: "#fff0f6",
    slippery: false,
    hasLava: false,
    obstacles: []
  }
];

// -------------------- 3. 立體多層電玩音效合成器（依關卡與武器等級自動升級震撼聽感！） --------------------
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

  playTone(freqStart, freqEnd, duration, type = "sine", volume = 0.12, delay = 0) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(40, freqStart), now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  },

  // 合成清脆風切／爆破噪音（讓劍氣與火箭爆炸更有立體衝擊感！）
  playNoise(duration, filterFreq = 1800, volume = 0.09) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const sampleRate = this.ctx.sampleRate;
    const len = Math.max(1, Math.floor(sampleRate * duration));
    const buf = this.ctx.createBuffer(1, len, sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;

    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(filterFreq, this.ctx.currentTime);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(volume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start();
  },

  shoot(tier = 1) {
    this.playTone(620 + tier * 35, 220, 0.09, "triangle", 0.11);
    if (tier >= 3) this.playTone(1040 + tier * 50, 480, 0.08, "sine", 0.07, 0.015);
  },
  shotgun() {
    this.playTone(320, 82, 0.17, "sawtooth", 0.12);
    this.playNoise(0.11, 1100, 0.09);
  },
  laser(tier = 2) {
    // 科幻雙重掃頻高能雷射「嗞——咻！」＋低音能量核
    this.playTone(1350 + tier * 70, 320, 0.15, "sawtooth", 0.085);
    this.playTone(900 + tier * 60, 1680, 0.11, "sine", 0.08, 0.02);
    this.playTone(160, 75, 0.13, "triangle", 0.10);
  },
  lightning() {
    this.playTone(1800, 620, 0.07, "square", 0.06);
    this.playTone(2200, 900, 0.06, "sawtooth", 0.055, 0.035);
    this.playNoise(0.08, 3200, 0.07);
  },
  rocket() {
    this.playTone(240, 52, 0.28, "sawtooth", 0.15);
    this.playNoise(0.24, 650, 0.12);
    this.playTone(680, 1280, 0.14, "triangle", 0.07, 0.06);
  },
  slash(tier = 1) {
    // 依劍的等級與關卡自動升級揮斬音效（初級風切 → 光劍嗡鳴 → 終極和弦巨斬！）
    this.playNoise(0.11, 1400 + tier * 240, 0.085);
    this.playTone(480 + tier * 45, 160, 0.12, "sine", 0.12);
    if (tier >= 3) {
      // 光劍雷射共鳴嗡唰音！
      this.playTone(260, 780 + tier * 45, 0.14, "sawtooth", 0.065, 0.01);
      this.playTone(980, 1520, 0.10, "triangle", 0.075, 0.03);
    }
    if (tier >= 6) {
      // 傳說級星芒清脆劍鳴！
      this.playTone(1318, 1760, 0.14, "sine", 0.08, 0.04);
    }
  },
  deflect() {
    this.playTone(980, 1680, 0.10, "triangle", 0.14);
    this.playTone(1480, 2100, 0.09, "sine", 0.09, 0.03);
  },
  boostPad() {
    this.playTone(440, 880, 0.11, "triangle", 0.11);
    this.playTone(660, 1320, 0.14, "sine", 0.10, 0.06);
  },
  teleport() {
    this.playTone(520, 1560, 0.16, "sine", 0.12);
    this.playTone(1040, 480, 0.16, "triangle", 0.09, 0.06);
  },
  hit() { this.playTone(300, 160, 0.06, "triangle", 0.08); },
  pop() {
    this.playTone(460, 920, 0.12, "sine", 0.13);
    this.playTone(690, 1180, 0.09, "triangle", 0.07, 0.03);
  },
  key() {
    this.playTone(880, 1320, 0.09, "sine", 0.14);
    this.playTone(1320, 1760, 0.12, "sine", 0.12, 0.07);
  },
  buy() {
    this.playTone(523, 659, 0.09, "triangle", 0.13, 0);
    this.playTone(659, 784, 0.09, "triangle", 0.13, 0.07);
    this.playTone(784, 1046, 0.16, "triangle", 0.14, 0.14);
  },
  dash() {
    this.playTone(320, 780, 0.12, "sine", 0.10);
    this.playNoise(0.08, 2200, 0.05);
  },
  hurt() { this.playTone(180, 88, 0.18, "sawtooth", 0.12); }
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

// -------------------- 3.45 方案 A：本機離線完整歌曲倉庫（IndexedDB，只存在這台平板／手機裡，絕不上傳公開網路！） --------------------
const EXT_MUSIC_KEY = "star_blaster_enen_extmusic_v1";

const LocalMusicVault = {
  dbName: "StarBlasterEnenMusicDB",
  storeName: "tracks",
  db: null,
  urls: {},   // stage (1..10) -> ObjectURL（開機預載，點播零延遲！）
  names: {},  // stage (1..10) -> 檔名

  open() {
    if (this.db) return Promise.resolve(this.db);
    return new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) return reject(new Error("no idb"));
      const req = indexedDB.open(this.dbName, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(this.storeName)) {
          db.createObjectStore(this.storeName, { keyPath: "stage" });
        }
      };
      req.onsuccess = () => { this.db = req.result; resolve(this.db); };
      req.onerror = () => reject(req.error);
    });
  },

  async init() {
    try {
      const db = await this.open();
      await new Promise(resolve => {
        const tx = db.transaction(this.storeName, "readonly");
        const req = tx.objectStore(this.storeName).getAll();
        req.onsuccess = () => {
          (req.result || []).forEach(rec => {
            if (rec && rec.stage && rec.blob) {
              if (this.urls[rec.stage]) URL.revokeObjectURL(this.urls[rec.stage]);
              this.urls[rec.stage] = URL.createObjectURL(rec.blob);
              this.names[rec.stage] = rec.name || `第 ${rec.stage} 關完整曲`;
            }
          });
          resolve();
        };
        req.onerror = () => resolve();
      });
      EnergyMusicPlayer.updateUI();
    } catch {}
  },

  async saveTrack(stage, file) {
    const db = await this.open();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(this.storeName, "readwrite");
      tx.objectStore(this.storeName).put({ stage, name: file.name, blob: file });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    if (this.urls[stage]) URL.revokeObjectURL(this.urls[stage]);
    this.urls[stage] = URL.createObjectURL(file);
    this.names[stage] = file.name;
  },

  async removeTrack(stage) {
    const db = await this.open();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(this.storeName, "readwrite");
      tx.objectStore(this.storeName).delete(stage);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    if (this.urls[stage]) {
      URL.revokeObjectURL(this.urls[stage]);
      delete this.urls[stage];
    }
    delete this.names[stage];
  },

  async clearAll() {
    const db = await this.open();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(this.storeName, "readwrite");
      tx.objectStore(this.storeName).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    Object.values(this.urls).forEach(u => URL.revokeObjectURL(u));
    this.urls = {};
    this.names = {};
  }
};

// -------------------- 3.5 恩恩清單專屬無廣告原唱引擎（10 首原唱無縫連續串播絕不跳回重覆 ＋ 家長匯入完整 MP3 ＋ YT Music 背景播，iPad 一按秒出聲、絕不跳外部 App！） --------------------
const EnergyMusicPlayer = {
  audio: null,
  isPlaying: false,
  userPaused: false,
  isDucked: false,
  pausedForQuiz: false, // 記錄是否因進入答題而暫停，答完題後無縫恢復原本音樂！
  externalMode: false, // true 代表交給平板 YT Music 背景播整張清單，遊戲絕不搶音軌！
  currentStageNum: 1,
  currentTrack: CAMPAIGN_STAGES[0].music,
  refreshedCache: {},

  loadExternalPref() {
    try {
      this.externalMode = localStorage.getItem(EXT_MUSIC_KEY) === "1";
    } catch {
      this.externalMode = false;
    }
    this.updateUI();
  },

  setExternalMode(enabled) {
    this.externalMode = !!enabled;
    try { localStorage.setItem(EXT_MUSIC_KEY, this.externalMode ? "1" : "0"); } catch {}
    if (this.externalMode) {
      this.isPlaying = false;
      if (this.audio) {
        this.audio.pause();
        this.audio.removeAttribute("src");
        this.audio.load();
      }
    } else {
      this.userPaused = false;
      this.playStageTrack(this.currentStageNum, true);
    }
    this.updateUI();
  },

  ensureAudio() {
    if (!this.audio) {
      this.audio = document.getElementById("bgmAudio") || new Audio();
      this.audio.volume = 0.62;
      // 播完這首副歌精華立刻無縫接播恩恩清單的下一首原唱（10 首熱血原唱連續串燒，不會一直跳回同一句！）
      this.audio.addEventListener("ended", () => {
        if (!this.userPaused && !this.isDucked && !this.externalMode && !LocalMusicVault.urls[this.currentStageNum]) {
          this.nextTrack();
        }
      });
      this.audio.addEventListener("error", () => this.tryRefreshUrl());
    }
    return this.audio;
  },

  async tryRefreshUrl() {
    if (this.externalMode || LocalMusicVault.urls[this.currentStageNum]) return;
    const tr = this.currentTrack;
    if (!tr || !tr.itunesQuery || this.refreshedCache[tr.title]) return;
    this.refreshedCache[tr.title] = true;
    try {
      const q = encodeURIComponent(tr.itunesQuery);
      const c = tr.itunesCountry || "TW";
      const r = await fetch(`https://itunes.apple.com/search?term=${q}&entity=song&limit=1&country=${c}`);
      const d = await r.json();
      const fresh = d.results && d.results[0] && d.results[0].previewUrl;
      if (fresh && this.audio && !this.userPaused && !this.isDucked && !this.externalMode) {
        tr.audioUrl = fresh;
        this.audio.src = fresh;
        this.audio.play().catch(() => {});
      }
    } catch {}
  },

  // 切換並直接播放指定大關階段（1～10）的恩恩清單原唱（已匯入完整 MP3 則完整循環；未匯入則自動 10 首原唱無縫串播不跳回同一句！）
  playStageTrack(stageNum, forcePlay = false) {
    const idx = Math.max(0, Math.min(CAMPAIGN_STAGES.length - 1, stageNum - 1));
    const nextTrack = CAMPAIGN_STAGES[idx].music;
    this.currentStageNum = stageNum;
    this.currentTrack = nextTrack;

    if (this.externalMode) {
      this.isPlaying = false;
      this.updateUI();
      return;
    }

    if (forcePlay) this.userPaused = false;
    this.updateUI();
    if (this.userPaused || this.isDucked) return;

    const hasLocalFull = !!LocalMusicVault.urls[stageNum];
    const targetSrc = LocalMusicVault.urls[stageNum] || nextTrack.audioUrl;
    const a = this.ensureAudio();
    a.loop = hasLocalFull; // 本機完整 3～4 分鐘檔單曲循環；原唱精華段播完自動順接恩恩清單下一首！
    a.volume = 0.62;
    const currentAttr = a.getAttribute("src") || "";
    if (currentAttr !== targetSrc) {
      a.setAttribute("src", targetSrc);
      a.load();
    }
    const p = a.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        this.isPlaying = true;
        this.updateUI();
      }).catch(() => {
        this.isPlaying = false;
        this.updateUI();
      });
    } else {
      this.isPlaying = true;
      this.updateUI();
    }
  },

  nextTrack() {
    if (this.externalMode) {
      showBanner("🎧 目前為 YT Music 背景播模式，請直接在 YT Music 切歌！", 2.4);
      return;
    }
    const nextStage = (this.currentStageNum % CAMPAIGN_STAGES.length) + 1;
    this.playStageTrack(nextStage, true);
  },

  // 做題時自動暫停背景音樂（完全不干擾思考與聽題朗讀），做完題目再無縫恢復播放！
  setDucking(ducked) {
    const wantPause = !!ducked;
    this.isDucked = wantPause;
    if (this.externalMode) return;

    if (wantPause) {
      const currentlyPlaying = this.isPlaying || !!(this.audio && !this.audio.paused);
      if (currentlyPlaying) {
        this.pausedForQuiz = true;
      }
      if (this.audio) {
        this.audio.pause();
      }
      this.isPlaying = false;
      this.updateUI();
    } else {
      if (this.audio) {
        this.audio.volume = 0.62;
      }
      if (this.pausedForQuiz && !this.userPaused) {
        this.pausedForQuiz = false;
        const a = this.ensureAudio();
        if (a && a.getAttribute("src")) {
          const p = a.play();
          if (p && typeof p.then === "function") {
            p.then(() => {
              this.isPlaying = true;
              this.updateUI();
            }).catch(() => {
              this.isPlaying = false;
              this.updateUI();
            });
          } else {
            this.isPlaying = true;
            this.updateUI();
          }
        } else {
          this.playStageTrack(this.currentStageNum, false);
        }
      }
    }
  },

  play() {
    if (this.externalMode) {
      this.setExternalMode(false);
      return;
    }
    this.userPaused = false;
    this.playStageTrack(this.currentStageNum, true);
  },

  pause() {
    this.userPaused = true;
    this.isPlaying = false;
    if (this.audio) this.audio.pause();
    this.updateUI();
  },

  toggle() {
    if (this.externalMode) {
      this.setExternalMode(false);
      showBanner("🎵 已切回恩恩清單 10 首原唱無縫串播！", 2.2);
      return;
    }
    if (this.isPlaying) this.pause();
    else this.play();
  },

  updateUI() {
    const title = this.currentTrack ? this.currentTrack.title : "星期五晚上";
    const shortTitle = title.length > 9 ? title.slice(0, 9) + "…" : title;
    const btnLobby = document.getElementById("btnLobbyMusic");
    const btnHud = document.getElementById("btnMusicBox");
    const btnPauseMusic = document.getElementById("btnPauseMusic");
    const btnPauseExt = document.getElementById("btnPauseExtMusic");
    const btnParentExt = document.getElementById("btnToggleExtMusic");

    if (btnLobby) {
      btnLobby.classList.toggle("playing", this.isPlaying || this.externalMode);
      if (this.externalMode) btnLobby.innerHTML = toZhuyinHTML("🎧 背景聽歌");
      else btnLobby.innerHTML = this.isPlaying ? toZhuyinHTML("⏸️ 停音樂") : toZhuyinHTML("🎵 放音樂");
    }
    if (btnHud) {
      btnHud.classList.toggle("playing", this.isPlaying || this.externalMode);
      if (this.externalMode) btnHud.textContent = "🎧 YT 背景播";
      else btnHud.textContent = this.isPlaying ? `⏸️ ${shortTitle}` : `🎵 ${shortTitle}`;
    }
    if (btnPauseMusic) {
      if (this.externalMode) btnPauseMusic.textContent = "🎧 YT 背景中";
      else btnPauseMusic.textContent = this.isPlaying ? `⏸️ ${shortTitle}` : `🎵 ${shortTitle}`;
    }
    if (btnPauseExt) {
      btnPauseExt.textContent = this.externalMode ? "🎧 改用 YT Music 背景播：開 ✅" : "🎧 改用 YT Music 背景播：關";
    }
    if (btnParentExt) {
      btnParentExt.textContent = this.externalMode ? "🎧 YT Music 背景播：開 ✅" : "🎧 YT Music 背景播：關";
    }
  }
};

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
  const lvUpEl = document.getElementById("levelUpOverlay");
  if (lvUpEl) lvUpEl.classList.add("hidden");
  if (typeof LevelUpController !== "undefined") LevelUpController.active = false;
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
  totalAnsweredCorrect: 0,       // 累計答對題數
  mistakeByQ: {},                // 錯題記憶本（紀錄曾經答錯的題號與次數，供後續關卡捲土重來加強練習！）
  mistakeByCat: {},              // 弱點題型雷達（紀錄常錯的國／數／英細分題型，自動往弱點多出衍生題！）
  drillMastery: {},              // 恩恩實戰錯題庫攻克紀錄（每題一次答對累積滿 2 次即標記已攻克！）
  adaptiveTier: 0,               // 動態難度檔位（0=正常暖身、1=輕度延伸、2=進階延伸、3=高階挑戰；目標維持每輪首答 3～4 題）
  recentRoundScores: [],         // 紀錄最近 6 輪 5 題測驗的「首次答對題數」（0～5），作為動態升／降檔依據
  waveMiniBuffer: [],            // 累積每小關單題測驗的首答結果（滿 5 題自動併入 recentRoundScores 調整難度！）
  recentAskedIds: [],            // 紀錄最近出過的題目 ID（最多 25 題），確保同題型延伸換新內容不重覆
  // 《吸血鬼倖存者》式 6 把常駐進化武器等級（0 = 未解鎖，1 以上同時並存自動齊發並持續進化！）
  evoWeapons: { marble: 1, orbs: 0, lightning: 0, missile: 0, meteor: 0, laser: 0 },
  heroBonusSpd: 0                // 升級額外加速加成
};

// -------------------- 4.2 《吸血鬼倖存者》6 把常駐進化武器定義與「升級 3 選 1」系統 --------------------
const SURVIVOR_WEAPON_DEFS = [
  {
    id: "marble",
    icon: "🔫",
    name: "彈珠神槍",
    maxLv: 10,
    unlockStage: 1,
    // Lv.1(1發慢射) → Lv.9(10發超高速) → Lv.10(12發360°發一圈彩虹割草！)
    pellets: [1, 2, 3, 4, 5, 6, 7, 8, 10, 12],
    cooldowns: [0.62, 0.54, 0.47, 0.41, 0.36, 0.32, 0.28, 0.24, 0.21, 0.18],
    pierce: [0, 0, 0, 1, 1, 1, 2, 2, 2, 3],
    describeNext(nextLv) {
      if (nextLv >= 10) return "終極覺醒：發一圈 12 顆彩虹彈珠！";
      const p = this.pellets[nextLv - 1];
      const pi = this.pierce[nextLv - 1];
      return `進化成 ${p} 發彈珠＋射速加快${pi > 0 ? `＋穿透 ${pi}` : ""}！`;
    }
  },
  {
    id: "orbs",
    icon: "🌀",
    name: "旋風電球",
    maxLv: 8,
    unlockStage: 2,
    describeNext(nextLv) {
      return nextLv === 1
        ? "新增武器：1 顆發光電球繞身自動打怪！"
        : `變成 ${nextLv} 顆高速電球繞身清怪！`;
    }
  },
  {
    id: "lightning",
    icon: "⚡",
    name: "天雷閃電",
    maxLv: 8,
    unlockStage: 3,
    describeNext(nextLv) {
      return nextLv === 1
        ? "新增武器：自動落雷轟擊附近怪群！"
        : `一次連劈 ${nextLv} 道天雷＋更快速！`;
    }
  },
  {
    id: "missile",
    icon: "🐉",
    name: "龍炎飛彈",
    maxLv: 8,
    unlockStage: 5,
    describeNext(nextLv) {
      return nextLv === 1
        ? "新增武器：自動發射追蹤爆炸飛彈！"
        : `一次齊射 ${nextLv} 枚追蹤爆炸飛彈！`;
    }
  },
  {
    id: "meteor",
    icon: "🌠",
    name: "星空流星雨",
    maxLv: 8,
    unlockStage: 7,
    describeNext(nextLv) {
      return nextLv === 1
        ? "新增武器：天空狂砸彩虹範圍流星！"
        : `每次狂砸 ${nextLv} 顆範圍大流星！`;
    }
  },
  {
    id: "laser",
    icon: "🌈",
    name: "極光雷射",
    maxLv: 8,
    unlockStage: 9,
    describeNext(nextLv) {
      return nextLv === 1
        ? "新增武器：自動掃射貫穿全螢幕雷射！"
        : `朝四面掃射 ${nextLv + 1} 道極光雷射！`;
    }
  }
];

function ensureEvoWeaponsDefaults() {
  if (!saveData.evoWeapons || typeof saveData.evoWeapons !== "object") {
    saveData.evoWeapons = { marble: 1, orbs: 0, lightning: 0, missile: 0, meteor: 0, laser: 0 };
  }
  if (!saveData.evoWeapons.marble || saveData.evoWeapons.marble < 1) saveData.evoWeapons.marble = 1;
  // 依目前闖關進度自動確保應解鎖的常駐武器至少為 Lv.1
  const curStage = Math.floor((Math.max(1, saveData.campaignWave || 1) - 1) / 5) + 1;
  for (const w of SURVIVOR_WEAPON_DEFS) {
    if (curStage >= w.unlockStage && (saveData.evoWeapons[w.id] || 0) < 1) {
      saveData.evoWeapons[w.id] = 1;
    }
  }
}

const LevelUpController = {
  active: false,

  // 升級時不彈出「武器 3 選 1」視窗，直接自動幫恩恩進化／解鎖武器，不打斷戰鬥節奏！
  autoUpgrade(levelsGained = 1) {
    ensureEvoWeaponsDefaults();
    const curStage = Math.floor((Math.max(1, wave) - 1) / 5) + 1;
    let lastMsg = "";

    for (let step = 0; step < Math.max(1, levelsGained); step++) {
      // 1. 優先自動解鎖本大關已可開啟的新常駐武器
      const nextLocked = SURVIVOR_WEAPON_DEFS.find(
        def => (saveData.evoWeapons[def.id] || 0) === 0 && curStage >= def.unlockStage
      );
      if (nextLocked) {
        saveData.evoWeapons[nextLocked.id] = 1;
        lastMsg = `🆕 ${nextLocked.icon} ${nextLocked.name} 自動解鎖 Lv.1！`;
        continue;
      }

      // 2. 否則自動挑已解鎖且未滿級的常駐武器升級（優先把等級最低的武器拉上去，火力均衡超爽！）
      const upgradable = SURVIVOR_WEAPON_DEFS
        .filter(def => {
          const lv = saveData.evoWeapons[def.id] || 0;
          return lv > 0 && lv < def.maxLv;
        })
        .sort((a, b) => (saveData.evoWeapons[a.id] || 0) - (saveData.evoWeapons[b.id] || 0));

      if (upgradable.length > 0) {
        const picked = upgradable[0];
        const nextLv = Math.min(picked.maxLv, (saveData.evoWeapons[picked.id] || 0) + 1);
        saveData.evoWeapons[picked.id] = nextLv;
        lastMsg = `${picked.icon} ${picked.name} 自動升級 Lv.${nextLv}！`;
        continue;
      }

      // 3. 若 6 把常駐武器全都已滿級，則自動提升跑速並贈送金鑰匙！
      saveData.heroBonusSpd = Math.min(110, (saveData.heroBonusSpd || 0) + 12);
      saveData.keys += 5;
      sessionKeys += 5;
      if (player) player.speed = 295 + saveData.heroBonusSpd;
      lastMsg = "⚡ 全武器滿級！自動加速＋送 5 把金鑰匙！";
    }

    persistSave();
    updateHudWeaponSlots();
    const bannerText = lastMsg
      ? `🎉 升級 Lv.${saveData.level}！${lastMsg}`
      : `🎉 升級啦！達到 Lv.${saveData.level}！`;
    showBanner(bannerText, 2.4);
    if (player && gameState === "playing") {
      spawnFloatingText(player.x, player.y - 54, `⬆️ Lv.${saveData.level} 自動強化！`, "#ffe066", 20);
    }
  },

  // 保留相容介面：若有外部呼叫 open() 亦直接走自動升級，不再彈出 3 選 1 選擇框！
  open() {
    this.autoUpgrade(1);
  }
};

// 計算升到下一級所需的經驗值（打怪與答題順順自動升級強化武器！）
function getXpToNextLevel(lv) {
  return 85 + (lv - 1) * 50;
}

// 獲得經驗值並自動檢查升級（直接自動升級武器＋補滿血，不跳武器 3 選 1 選擇畫面！）
function gainXp(amount) {
  saveData.xp += amount;
  let levelsGained = 0;
  while (saveData.xp >= getXpToNextLevel(saveData.level)) {
    saveData.xp -= getXpToNextLevel(saveData.level);
    saveData.level += 1;
    levelsGained += 1;
  }
  persistSave();
  if (levelsGained > 0) {
    SoundFX.buy();
    if (player) {
      player.maxHp = 100 + (saveData.level - 1) * 10;
      player.hp = player.maxHp; // 升級貼心自動補滿血！
      spawnBurst(player.x, player.y, "#e0aaff", 18, 220);
    }
    if (gameMode === "solo") {
      LevelUpController.autoUpgrade(levelsGained);
    } else {
      showBanner(`🎉 升級啦！達到 Lv.${saveData.level}！`, 2.4);
    }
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
      if (!saveData.mistakeByQ || typeof saveData.mistakeByQ !== "object") saveData.mistakeByQ = {};
      if (!saveData.mistakeByCat || typeof saveData.mistakeByCat !== "object") saveData.mistakeByCat = {};
      if (!saveData.drillMastery || typeof saveData.drillMastery !== "object") saveData.drillMastery = {};
      if (typeof saveData.adaptiveTier !== "number" || saveData.adaptiveTier < 0 || saveData.adaptiveTier > 3) saveData.adaptiveTier = 0;
      if (!Array.isArray(saveData.recentRoundScores)) saveData.recentRoundScores = [];
      if (!Array.isArray(saveData.waveMiniBuffer)) saveData.waveMiniBuffer = [];
      if (!Array.isArray(saveData.recentAskedIds)) saveData.recentAskedIds = [];
      if (typeof saveData.heroBonusSpd !== "number") saveData.heroBonusSpd = 0;
      ensureEvoWeaponsDefaults();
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

// 提前宣告狀態快取變數（避免 resizeCanvas 初次執行時觸發 let TDZ 暫時性死區報錯！）
let joyCenterCache = null;
let _renderedIdleOnce = false;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  joyCenterCache = null;
  _renderedIdleOnce = false;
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
let laserBeams = [];     // 第 5 關起＆高階槍／劍專屬發光雷射光束！
let shockwaves = [];     // 華麗發光圓形擴散衝擊波環！
let lightningArcs = [];  // 連鎖閃電電弧！
let floorPlates = [];    // 隨關卡升級解鎖的發光地板板塊（加速光板／能量金磚／傳送陣／治療陣／漂移光板！）
let meteors = [];        // 第 5 大關起專屬：天空墜落彩虹流星雨援護！
let homingMissiles = []; // 第 9 大關起專屬：龍炎追蹤星彈！
let stagePerkState = { meteorCd: 3.0, orbAngle: 0, orbHitCd: 0, lightningCd: 2.2, missileCd: 2.5, laserCd: 3.2, shieldReady: false, shieldCd: 0, attackCount: 0 };
let soloKillKeyAccum = 0; // 單人割草累計擊殺計數（每清 7 隻小怪凝結 1 顆閃亮金球，零掉幀！）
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

// 鍵盤、滑鼠與跨裝置虛擬搖桿輸入狀態（預設全裝置開啟搖桿與一鍵換武器大按鈕，手機／iPad／電腦都超好操控！）
const keysPressed = {};
const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, down: false };
const isTouchDevice = ("ontouchstart" in window) || (navigator.maxTouchPoints > 0);
let touchEnabled = true;
const joyState = { active: false, id: null, mouseActive: false, dx: 0, dy: 0 };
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
  ensureEvoWeaponsDefaults();
  const marbleLv = saveData.evoWeapons.marble || 1;
  slotGunIcon.textContent = gun.icon;
  slotGunName.textContent = gameMode === "solo" ? `彈珠神槍 Lv.${marbleLv}` : gun.name;
  slotMeleeIcon.textContent = melee.icon;
  slotMeleeName.textContent = melee.name;
  const isGun = !player || player.activeSlot === "gun";
  if (player) {
    slotGun.classList.toggle("active", isGun);
    slotMelee.classList.toggle("active", !isGun);
  }
  // 同步更新右下角超大按鈕（單人自動開火模式：右手專職「⚔️ 旋風斬」，左手搖桿專心跑位割草！）
  const switchBtn = document.getElementById("btnTouchSwitch");
  const fireBtn = document.getElementById("btnTouchFire");
  if (switchBtn) {
    switchBtn.innerHTML = toZhuyinHTML(isGun ? "⚔️ 換劍" : "🔫 換槍");
    switchBtn.classList.toggle("mode-gun", !isGun);
    if (!isGun) switchBtn.classList.remove("near-enemy-pulse");
  }
  if (fireBtn) {
    fireBtn.innerHTML = toZhuyinHTML(gameMode === "solo" ? "⚔️ 旋風斬" : (isGun ? "🔫 射擊" : "⚔️ 揮劍"));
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
    speed: Math.round(315 * (suit.speedMult || 1)) + (saveData.heroBonusSpd || 0),
    meleeCd: 0,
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

// 離屏靜態地板快取：每個場地只畫一次，避免每秒 60 次重複繪製 1440x960 格線與漸層造成平板掉幀卡頓！
let floorCacheCanvas = null;
let floorCacheMapId = null;

function ensureFloorCache(map) {
  if (floorCacheCanvas && floorCacheMapId === map.id) return floorCacheCanvas;
  if (!floorCacheCanvas) {
    floorCacheCanvas = document.createElement("canvas");
    floorCacheCanvas.width = WORLD_W;
    floorCacheCanvas.height = WORLD_H;
  }
  const fctx = floorCacheCanvas.getContext("2d");
  fctx.clearRect(0, 0, WORLD_W, WORLD_H);

  // 1. 基礎地板顏色與立體微光交錯地磚
  fctx.fillStyle = map.floorColor;
  fctx.fillRect(0, 0, WORLD_W, WORLD_H);

  fctx.fillStyle = "rgba(255, 255, 255, 0.045)";
  for (let gx = 0; gx < WORLD_W; gx += 128) {
    for (let gy = 0; gy < WORLD_H; gy += 128) {
      if (((gx / 128) + (gy / 128)) % 2 === 0) fctx.fillRect(gx, gy, 128, 128);
    }
  }

  // 2. 場地格線
  fctx.strokeStyle = map.gridColor;
  fctx.lineWidth = 1.5;
  fctx.beginPath();
  for (let gx = 0; gx <= WORLD_W; gx += 64) { fctx.moveTo(gx, 0); fctx.lineTo(gx, WORLD_H); }
  for (let gy = 0; gy <= WORLD_H; gy += 64) { fctx.moveTo(0, gy); fctx.lineTo(WORLD_W, gy); }
  fctx.stroke();

  // 3. 中央溫暖立體聚光燈光暈
  const arenaLight = fctx.createRadialGradient(WORLD_W * 0.5, WORLD_H * 0.42, 60, WORLD_W * 0.5, WORLD_H * 0.5, WORLD_W * 0.68);
  arenaLight.addColorStop(0, "rgba(255, 255, 255, 0.14)");
  arenaLight.addColorStop(0.6, "rgba(255, 255, 255, 0.0)");
  arenaLight.addColorStop(1, "rgba(0, 0, 0, 0.30)");
  fctx.fillStyle = arenaLight;
  fctx.fillRect(0, 0, WORLD_W, WORLD_H);

  // 4. 星空或岩漿中心
  if (map.id === "space") {
    for (const s of starField) {
      fctx.fillStyle = `rgba(255,255,255,${s.a})`;
      fctx.beginPath(); fctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); fctx.fill();
    }
  }
  if (map.hasLava) {
    const grad = fctx.createRadialGradient(WORLD_W / 2, WORLD_H / 2, 15, WORLD_W / 2, WORLD_H / 2, 125);
    grad.addColorStop(0, "rgba(255, 220, 70, 0.85)");
    grad.addColorStop(0.6, "rgba(255, 90, 20, 0.7)");
    grad.addColorStop(1, "rgba(255, 60, 0, 0)");
    fctx.fillStyle = grad;
    fctx.beginPath(); fctx.arc(WORLD_W / 2, WORLD_H / 2, 125, 0, Math.PI * 2); fctx.fill();
  }

  // 5. 場地主題靜態裝飾物
  for (const d of mapDecor) {
    fctx.save();
    fctx.translate(d.x, d.y);
    fctx.rotate(d.rot);
    fctx.globalAlpha = 0.30;
    if (map.id === "meadow") {
      fctx.fillStyle = d.color;
      fctx.beginPath(); fctx.arc(0, 0, d.size * 0.45, 0, Math.PI * 2); fctx.fill();
    } else if (map.id === "ice") {
      fctx.strokeStyle = "#ffffff"; fctx.lineWidth = 2;
      fctx.strokeRect(-d.size / 2, -d.size / 2, d.size, d.size);
    } else if (map.id === "candy") {
      fctx.fillStyle = d.color;
      fctx.beginPath(); fctx.roundRect(-d.size / 2, -4, d.size, 8, 4); fctx.fill();
    } else {
      fctx.fillStyle = d.color;
      fctx.fillRect(-d.size / 2, -d.size / 2, d.size * 0.7, d.size * 0.7);
    }
    fctx.restore();
  }

  // 6. 場地外框金邊
  fctx.strokeStyle = "#ffd54f";
  fctx.lineWidth = 8;
  fctx.strokeRect(4, 4, WORLD_W - 8, WORLD_H - 8);

  floorCacheMapId = map.id;
  return floorCacheCanvas;
}

function buildMapObstacles() {
  const map = getSelectedMap();
  mapClock = 0;
  floorCacheMapId = null; // 切換場地時自動重建離屏地板快取
  _renderedIdleOnce = false;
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
  laserBeams = [];
  shockwaves = [];
  lightningArcs = [];
  meteors = [];
  homingMissiles = [];
  stagePerkState = { meteorCd: 3.0, orbAngle: 0, orbHitCd: 0, lightningCd: 2.2, missileCd: 2.5, laserCd: 3.2, shieldReady: false, shieldCd: 0, attackCount: 0 };
  soloKillKeyAccum = 0;
  floatingTexts = [];
  screenShake = 0;
}

// -------------------- 9.5 隨關卡升級解鎖的動態發光地板板塊系統 --------------------
function buildDynamicFloorPlates(waveNum) {
  floorPlates = [];
  const w = Math.max(1, waveNum || 1);

  // 第 3 關起：出現「⚡ 發光加速光板」（踩上去極速衝刺＋噴彩虹星光！）
  if (w >= 3) {
    floorPlates.push(
      { type: "boost", x: WORLD_W * 0.28, y: WORLD_H * 0.50, baseX: WORLD_W * 0.28, baseY: WORLD_H * 0.50, r: 44, phase: 0, move: w >= 11 ? "vertical" : "static", range: 110, speed: 0.9 },
      { type: "boost", x: WORLD_W * 0.72, y: WORLD_H * 0.50, baseX: WORLD_W * 0.72, baseY: WORLD_H * 0.50, r: 44, phase: Math.PI, move: w >= 11 ? "vertical" : "static", range: 110, speed: 0.9 }
    );
  }

  // 第 5 關起：出現「✨ 霓虹律動能量發光磚塊」（踩在上面攻擊更威猛＋地板隨節拍閃耀！）
  if (w >= 5) {
    const tileCount = Math.min(8, 3 + Math.floor(w / 5));
    for (let i = 0; i < tileCount; i++) {
      const ang = (i / tileCount) * Math.PI * 2;
      const dist = 210 + (i % 2) * 140;
      const bx = Math.max(130, Math.min(WORLD_W - 130, WORLD_W / 2 + Math.cos(ang) * dist));
      const by = Math.max(120, Math.min(WORLD_H - 120, WORLD_H / 2 + Math.sin(ang) * (dist * 0.65)));
      floorPlates.push({
        type: "glow",
        x: bx, y: by, baseX: bx, baseY: by,
        w: 96, h: 96,
        phase: i * 0.9,
        hue: (i * 55 + w * 25) % 360,
        move: w >= 12 ? (i % 2 === 0 ? "horizontal" : "vertical") : "static",
        range: 85 + Math.min(90, w * 2),
        speed: 0.8 + Math.min(0.8, w * 0.02)
      });
    }
  }

  // 第 8 關起：出現「🌀 星際雙向傳送光門」（踩上去瞬間飛越戰場躲怪物！）
  if (w >= 8) {
    floorPlates.push(
      { type: "portal", pairId: 1, x: 170, y: 185, baseX: 170, baseY: 185, r: 42, phase: 0, move: "static", color: "#4deeea" },
      { type: "portal", pairId: 1, x: WORLD_W - 170, y: WORLD_H - 185, baseX: WORLD_W - 170, baseY: WORLD_H - 185, r: 42, phase: Math.PI, move: "static", color: "#c56cf0" }
    );
  }

  // 第 11 關起：出現「💚 發光治療光圈」（站上去慢慢回血冒愛心！）
  if (w >= 11) {
    floorPlates.push({
      type: "heal",
      x: WORLD_W * 0.50, y: WORLD_H * 0.22,
      baseX: WORLD_W * 0.50, baseY: WORLD_H * 0.22,
      r: 46, phase: 0, move: "horizontal", range: 170, speed: 0.75
    });
  }
}

function updateFloorPlates(dt) {
  for (const fp of floorPlates) {
    fp.phase += dt * 3.2;
    if (fp.move === "horizontal") {
      fp.x = fp.baseX + Math.sin(mapClock * (fp.speed || 1) + fp.phase * 0.25) * (fp.range || 90);
    } else if (fp.move === "vertical") {
      fp.y = fp.baseY + Math.sin(mapClock * (fp.speed || 1) + fp.phase * 0.25) * (fp.range || 90);
    }
  }

  if (!player || player.respawnTimer > 0) return;
  if (player.boostTimer > 0) player.boostTimer -= dt;
  if (player.portalCd > 0) player.portalCd -= dt;
  if (player.healTickCd > 0) player.healTickCd -= dt;
  player.onPowerPlate = false;

  for (const fp of floorPlates) {
    if (fp.type === "boost") {
      if (Math.hypot(player.x - fp.x, player.y - fp.y) < fp.r + player.radius * 0.6) {
        if (!player.boostTimer || player.boostTimer < 0.4) {
          SoundFX.boostPad();
          spawnFloatingText(player.x, player.y - 34, "⚡ 極速加速！", "#4deeea", 18);
          shockwaves.push({ x: fp.x, y: fp.y, r: 14, maxR: 75, color: "#4deeea", life: 0.28, maxLife: 0.28 });
        }
        player.boostTimer = 2.6;
      }
    } else if (fp.type === "glow") {
      if (Math.abs(player.x - fp.x) < fp.w / 2 && Math.abs(player.y - fp.y) < fp.h / 2) {
        player.onPowerPlate = true;
      }
    } else if (fp.type === "portal" && (!player.portalCd || player.portalCd <= 0)) {
      if (Math.hypot(player.x - fp.x, player.y - fp.y) < fp.r * 0.85) {
        const dest = floorPlates.find(p => p.type === "portal" && p.pairId === fp.pairId && p !== fp);
        if (dest) {
          player.x = dest.x;
          player.y = dest.y;
          player.portalCd = 3.0;
          SoundFX.teleport();
          shockwaves.push({ x: fp.x, y: fp.y, r: 12, maxR: 88, color: "#4deeea", life: 0.32, maxLife: 0.32 });
          shockwaves.push({ x: dest.x, y: dest.y, r: 12, maxR: 96, color: "#c56cf0", life: 0.35, maxLife: 0.35 });
          spawnBurst(dest.x, dest.y, "#e0aaff", 20, 220);
          spawnFloatingText(dest.x, dest.y - 36, "🌀 星際瞬移！", "#e0aaff", 19);
          break;
        }
      }
    } else if (fp.type === "heal" && (!player.healTickCd || player.healTickCd <= 0)) {
      if (Math.hypot(player.x - fp.x, player.y - fp.y) < fp.r + player.radius * 0.5 && player.hp < player.maxHp) {
        player.hp = Math.min(player.maxHp, player.hp + 8);
        player.healTickCd = 0.85;
        SoundFX.pop();
        spawnFloatingText(player.x, player.y - 32, "+8 ❤️", "#38ef7d", 17);
      }
    }
  }
}

// -------------------- 9.6 《吸血鬼倖存者》2～6 號常駐進化武器自動運作引擎（零 lag 硬上限防護！） --------------------
function updateStagePerks(dt) {
  if (gameMode !== "solo" || !player || player.respawnTimer > 0) return;
  ensureEvoWeaponsDefaults();
  const evo = saveData.evoWeapons;
  const stageNum = Math.max(1, Math.floor((Math.max(1, wave) - 1) / 5) + 1);

  // 【武器 2：🌀 旋風守護電球（Lv.1～8）】1～8 顆高速電球繞身公轉，碰到怪物直接絞碎！
  const orbLv = evo.orbs || 0;
  if (orbLv > 0) {
    const orbCount = Math.min(8, orbLv);
    const orbitR = 72 + Math.min(26, orbLv * 3);
    stagePerkState.orbAngle += dt * (2.6 + orbLv * 0.35);
    stagePerkState.orbHitCd = (stagePerkState.orbHitCd || 0) - dt;
    if (stagePerkState.orbHitCd <= 0 && enemies.length > 0) {
      stagePerkState.orbHitCd = 0.22; // 每 0.22 秒判定一次電球碰撞，高頻割草又不傷效能
      const orbDmg = 22 + orbLv * 7;
      for (let k = 0; k < orbCount; k++) {
        const ang = stagePerkState.orbAngle + (Math.PI * 2 / orbCount) * k;
        const ox = player.x + Math.cos(ang) * orbitR;
        const oy = player.y + Math.sin(ang) * orbitR;
        for (let j = enemies.length - 1; j >= 0; j--) {
          const e = enemies[j];
          const dx = e.x - ox;
          const dy = e.y - oy;
          const hitR = e.radius + 20;
          if (dx * dx + dy * dy <= hitR * hitR) {
            damageEnemy(e, orbDmg, "#4deeea", "p1");
          }
        }
      }
    }
  }

  // 【武器 3：⚡ 天雷連鎖閃電（Lv.1～8）】自動從天劈下 1～8 道天雷轟擊附近怪物！
  const lightLv = evo.lightning || 0;
  if (lightLv > 0) {
    stagePerkState.lightningCd = (stagePerkState.lightningCd || 1.8) - dt;
    if (stagePerkState.lightningCd <= 0 && enemies.length > 0) {
      stagePerkState.lightningCd = Math.max(0.75, 2.2 - lightLv * 0.18);
      const strikes = Math.min(lightLv, enemies.length);
      const strikeDmg = 34 + lightLv * 9;
      let struck = false;
      for (let s = 0; s < strikes; s++) {
        const target = enemies[Math.floor(Math.random() * enemies.length)];
        if (!target) continue;
        if (lightningArcs.length < 10) {
          lightningArcs.push({ x1: target.x + (Math.random() - 0.5) * 30, y1: target.y - 260, x2: target.x, y2: target.y, color: "#4deeea", life: 0.18, maxLife: 0.18 });
        }
        damageEnemy(target, strikeDmg, "#4deeea", "p1");
        struck = true;
      }
      if (struck) SoundFX.lightning();
    }
  }

  // 【武器 4：🐉 龍炎追蹤飛彈（Lv.1～8）】自動連發 1～8 枚範圍爆炸追蹤飛彈！
  const misLv = evo.missile || 0;
  if (misLv > 0) {
    stagePerkState.missileCd = (stagePerkState.missileCd || 2.0) - dt;
    if (stagePerkState.missileCd <= 0 && enemies.length > 0 && homingMissiles.length < 14) {
      stagePerkState.missileCd = Math.max(0.95, 2.5 - misLv * 0.19);
      const fireCnt = Math.min(misLv, 14 - homingMissiles.length);
      for (let m = 0; m < fireCnt; m++) {
        const ang = (Math.PI * 2 / fireCnt) * m + Math.random() * 0.4;
        homingMissiles.push({
          x: player.x + Math.cos(ang) * 18,
          y: player.y + Math.sin(ang) * 18,
          angle: ang,
          speed: 440 + misLv * 18,
          dmg: 46 + misLv * 10,
          life: 2.5
        });
      }
    }
  }

  // 【武器 5：🌠 星空彩虹流星雨（Lv.1～8）】自動從天狂砸 1～8 顆範圍大流星！
  const metLv = evo.meteor || 0;
  if (metLv > 0) {
    stagePerkState.meteorCd -= dt;
    if (stagePerkState.meteorCd <= 0 && enemies.length > 0 && meteors.length < 10) {
      stagePerkState.meteorCd = Math.max(1.4, 3.6 - metLv * 0.26);
      const dropCount = Math.min(metLv, 10 - meteors.length);
      const cols = ["#ffd54f", "#ff6b9d", "#4deeea", "#c56cf0"];
      for (let i = 0; i < dropCount; i++) {
        const target = enemies[Math.floor(Math.random() * enemies.length)];
        if (!target) continue;
        meteors.push({
          sx: target.x + 210 + Math.random() * 110,
          sy: target.y - 320 - Math.random() * 100,
          tx: target.x,
          ty: target.y,
          progress: 0,
          speed: 1.85 + Math.random() * 0.35,
          color: cols[i % cols.length],
          dmg: 52 + metLv * 11
        });
      }
    }
  }

  // 更新墜落中的流星雨
  for (let i = meteors.length - 1; i >= 0; i--) {
    const m = meteors[i];
    m.progress += dt * m.speed;
    const cx = m.sx + (m.tx - m.sx) * Math.min(1, m.progress);
    const cy = m.sy + (m.ty - m.sy) * Math.min(1, m.progress);
    if (particles.length < 75 && Math.random() < 0.35) {
      particles.push({ x: cx, y: cy, vx: (Math.random() - 0.5) * 35, vy: -25, size: 4, color: m.color, life: 0.22, maxLife: 0.22, isStar: true });
    }
    if (m.progress >= 1) {
      SoundFX.rocket();
      if (shockwaves.length < 8) {
        shockwaves.push({ x: m.tx, y: m.ty, r: 16, maxR: 132, color: m.color, life: 0.34, maxLife: 0.34 });
      }
      spawnBurst(m.tx, m.ty, m.color, 10, 210);
      for (let j = enemies.length - 1; j >= 0; j--) {
        const e = enemies[j];
        const dx = e.x - m.tx;
        const dy = e.y - m.ty;
        const hitR = 132 + e.radius;
        if (dx * dx + dy * dy <= hitR * hitR) {
          damageEnemy(e, m.dmg, m.color, "p1");
        }
      }
      meteors.splice(i, 1);
    }
  }

  // 【武器 6：🌈 360° 極光掃射雷射（Lv.1～8）】自動朝四面八方掃射 2～9 道貫穿全螢幕雷射光柱！
  const lasLv = evo.laser || 0;
  if (lasLv > 0) {
    stagePerkState.laserCd = (stagePerkState.laserCd || 2.8) - dt;
    if (stagePerkState.laserCd <= 0 && enemies.length > 0) {
      stagePerkState.laserCd = Math.max(1.15, 3.2 - lasLv * 0.25);
      const beamCnt = Math.min(10, lasLv + 1);
      const baseAng = player.angle;
      const beamDmg = 42 + lasLv * 10;
      const cols = ["#4deeea", "#ff6b9d", "#ffd54f", "#c56cf0"];
      SoundFX.laser(8);
      for (let b = 0; b < beamCnt; b++) {
        const ang = baseAng + (Math.PI * 2 / beamCnt) * b;
        fireLaserBeamEffect(player, ang, 520, cols[b % cols.length], 8, beamDmg);
      }
    }
  }

  // 【第 8 大關起（W36+）】🛡️ 星際能量護盾：每 7.5 秒自動充能透明雷射盾，完全擋下一次傷害！
  if (stageNum >= 8 && !stagePerkState.shieldReady) {
    stagePerkState.shieldCd -= dt;
    if (stagePerkState.shieldCd <= 0) {
      stagePerkState.shieldReady = true;
      SoundFX.buy();
      if (shockwaves.length < 8) {
        shockwaves.push({ x: player.x, y: player.y, r: 16, maxR: 84, color: "#4deeea", life: 0.3, maxLife: 0.3 });
      }
      spawnFloatingText(player.x, player.y - 42, "🛡️ 護盾充能！", "#4deeea", 18);
    }
  }

  // 更新飛行中的追蹤飛彈（距離平方極速鎖敵＋爆炸）
  for (let i = homingMissiles.length - 1; i >= 0; i--) {
    const hm = homingMissiles[i];
    hm.life -= dt;
    let target = null;
    let bestDSq = 540 * 540;
    for (const e of enemies) {
      const dx = e.x - hm.x;
      const dy = e.y - hm.y;
      const dSq = dx * dx + dy * dy;
      if (dSq < bestDSq) { bestDSq = dSq; target = e; }
    }
    if (target) {
      const wantAng = Math.atan2(target.y - hm.y, target.x - hm.x);
      let diff = wantAng - hm.angle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      hm.angle += Math.max(-dt * 8, Math.min(dt * 8, diff));
    }
    hm.x += Math.cos(hm.angle) * hm.speed * dt;
    hm.y += Math.sin(hm.angle) * hm.speed * dt;
    if (particles.length < 75 && Math.random() < 0.35) {
      particles.push({ x: hm.x, y: hm.y, vx: -Math.cos(hm.angle) * 40, vy: -Math.sin(hm.angle) * 40, size: 3.8, color: "#ff9f43", life: 0.2, maxLife: 0.2, isStar: true });
    }
    let exploded = hm.life <= 0 || hm.x < 10 || hm.x > WORLD_W - 10 || hm.y < 10 || hm.y > WORLD_H - 10;
    if (!exploded) {
      for (let j = enemies.length - 1; j >= 0; j--) {
        const e = enemies[j];
        const dx = e.x - hm.x;
        const dy = e.y - hm.y;
        const hitR = e.radius + 18;
        if (dx * dx + dy * dy <= hitR * hitR) {
          exploded = true;
          break;
        }
      }
    }
    if (exploded) {
      SoundFX.rocket();
      if (shockwaves.length < 8) {
        shockwaves.push({ x: hm.x, y: hm.y, r: 12, maxR: 98, color: "#ff9f43", life: 0.26, maxLife: 0.26 });
      }
      spawnBurst(hm.x, hm.y, "#ffd54f", 10, 190);
      for (let j = enemies.length - 1; j >= 0; j--) {
        const e = enemies[j];
        const dx = e.x - hm.x;
        const dy = e.y - hm.y;
        const hitR = 98 + e.radius;
        if (dx * dx + dy * dy <= hitR * hitR) {
          damageEnemy(e, hm.dmg, "#ff9f43", "p1");
        }
      }
      homingMissiles.splice(i, 1);
    }
  }

  // 【第 10 大關】👑 宇宙王者彩虹星塵
  if (stageNum >= 10 && particles.length < 75 && Math.hypot(player.vx || 0, player.vy || 0) > 20 && Math.random() < 0.25) {
    particles.push({
      x: player.x + (Math.random() - 0.5) * 18,
      y: player.y + 14,
      vx: (Math.random() - 0.5) * 35, vy: -18,
      size: 4.2,
      color: `hsl(${(Date.now() / 3 + Math.random() * 90) % 360}, 95%, 65%)`,
      life: 0.30, maxLife: 0.30, isStar: true
    });
  }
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

  // 隨關卡數動態升級發光地板板塊（第 3 關加速板、第 5 關發光能量板、第 8 關傳送陣、第 11 關移動光板＋治療陣！）
  buildDynamicFloorPlates(wave);
  if (stageCfg.stage >= 8) {
    stagePerkState.shieldReady = true;
    stagePerkState.shieldCd = 0;
  }

  waveText.textContent = `第 ${wave}/50 關`;

  // 《吸血鬼倖存者》割草節奏：起步 12 隻慢打 → 中後期一路暴衝到 105～120 隻怪海潮湧！
  enemiesToSpawn = isBossWave
    ? stageCfg.baseEnemyCount + 8
    : stageCfg.baseEnemyCount + (waveInStage - 1) * 3;
  spawnTimer = 0.35;

  // 若剛進入新階段第 1 關，確保背景音樂已自動切換到該階段專屬歌曲
  if (waveInStage === 1 && !EnergyMusicPlayer.userPaused) {
    EnergyMusicPlayer.playStageTrack(stageCfg.stage);
  }

  if (isBossWave) {
    spawnEnemy("boss");
    showBanner(`👑 第 ${wave} 關魔王戰！打贏挑戰 5 題進化神槍！`, 2.8);
  } else if (waveInStage === 1) {
    const perkLabel = stageCfg.stagePerk ? `｜新能力【${stageCfg.stagePerk}】` : "";
    showBanner(`🌟 ${stageCfg.title}${perkLabel}｜🎵《${stageCfg.music.title}》`, 3.0);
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
  // 嚴格控制同畫面粒子上限（最多 80 顆），確保 30 隻大怪海＋6 把武器齊發依然 60fps 不掉幀！
  const maxParticles = 80;
  const allow = Math.max(0, Math.min(count, maxParticles - particles.length));
  if (allow <= 0) return;
  const palette = [color, "#ffd54f", "#ffffff", "#4deeea", "#ff6b9d"];
  for (let i = 0; i < allow; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = speed * (0.35 + Math.random() * 0.85);
    particles.push({
      x, y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      size: 3 + Math.random() * 4.5,
      color: palette[Math.floor(Math.random() * palette.length)],
      life: 0.30 + Math.random() * 0.30,
      maxLife: 0.6,
      isStar: Math.random() < 0.5
    });
  }
}

function spawnFloatingText(x, y, text, color = "#ffd54f", size = 18) {
  // 浮動文字硬上限 14 則，避免大片怪海同時秒殺時塞爆畫面拖慢渲染！
  if (floatingTexts.length >= 14) floatingTexts.shift();
  floatingTexts.push({ x, y, text, color, size, life: 0.85, maxLife: 0.85 });
}

function spawnPickup(x, y, type, amount = 1) {
  pickups.push({
    x: Math.max(50, Math.min(WORLD_W - 50, x)),
    y: Math.max(50, Math.min(WORLD_H - 50, y)),
    type,
    amount: Math.max(1, amount), // 多把鑰匙凝聚成一顆閃亮呼吸大金球，徹底消除散落多顆導致的平板 lag！
    bob: Math.random() * Math.PI * 2,
    life: amount >= 5 ? 30 : 20  // 大金球停留更久（30 秒），小朋友慢慢撿都來得及！
  });
}

// -------------------- 12. 英雄攻擊（分級華麗雷射光束、神劍等級進化特效＆震撼音效！） --------------------
function fireLaserBeamEffect(hero, angle, maxLen, color, beamWidth, dmg) {
  // 計算雷射直達點（貫穿整條路徑上的怪物！）
  let endX = hero.x + Math.cos(angle) * maxLen;
  let endY = hero.y + Math.sin(angle) * maxLen;
  endX = Math.max(12, Math.min(WORLD_W - 12, endX));
  endY = Math.max(12, Math.min(WORLD_H - 12, endY));

  laserBeams.push({
    x1: hero.x + Math.cos(angle) * 18,
    y1: hero.y + Math.sin(angle) * 18,
    x2: endX,
    y2: endY,
    color,
    width: beamWidth,
    life: 0.16,
    maxLife: 0.16
  });

  // 雷射路徑貫穿判定（打中整排怪物並炸出電弧星火！）
  const lx = endX - hero.x;
  const ly = endY - hero.y;
  const lenSq = lx * lx + ly * ly || 1;
  for (let j = enemies.length - 1; j >= 0; j--) {
    const e = enemies[j];
    const t = Math.max(0, Math.min(1, ((e.x - hero.x) * lx + (e.y - hero.y) * ly) / lenSq));
    const px = hero.x + lx * t;
    const py = hero.y + ly * t;
    if (Math.hypot(e.x - px, e.y - py) <= e.radius + beamWidth + 8) {
      damageEnemy(e, dmg, color, hero.team);
      shockwaves.push({ x: e.x, y: e.y, r: 8, maxR: 46, color, life: 0.22, maxLife: 0.22 });
    }
  }
}

function triggerChainLightning(originEnemy, dmg, color, ownerTeam) {
  let nearest = null;
  let bestD = 260;
  for (const other of enemies) {
    if (other === originEnemy) continue;
    const d = Math.hypot(other.x - originEnemy.x, other.y - originEnemy.y);
    if (d < bestD) { bestD = d; nearest = other; }
  }
  if (nearest) {
    lightningArcs.push({
      x1: originEnemy.x, y1: originEnemy.y,
      x2: nearest.x, y2: nearest.y,
      color: color || "#00f2fe",
      life: 0.18, maxLife: 0.18
    });
    SoundFX.lightning();
    damageEnemy(nearest, Math.max(10, Math.round(dmg * 0.55)), "#4deeea", ownerTeam);
  }
}

function performHeroAttack(hero, forceSlot = null) {
  if (!hero || hero.respawnTimer > 0) return;
  const slot = forceSlot || hero.activeSlot;
  if (slot === "gun" && hero.attackCd > 0) return;
  if (slot === "melee" && (hero.meleeCd || 0) > 0) return;

  const isLocal = hero === player;
  const powerBoost = hero.onPowerPlate ? 1.25 : 1.0; // 站在發光能量地板板塊上火力 +25%！
  const stageTier = Math.max(1, Math.floor((Math.max(1, wave) - 1) / 5) + 1);

  if (slot === "gun") {
    const gun = getGunById(hero.gunId);
    const gunIdx = Math.max(0, GUN_WEAPONS.findIndex(w => w.id === gun.id));
    const gunTier = Math.max(stageTier, Math.floor(gunIdx / 2.5) + 1);

    // 單人模式採用《吸血鬼倖存者》彈珠神槍進化曲線：Lv.1(1發慢射) → Lv.9(10發極速) → Lv.10(12發360°發一圈！)
    let pelletCount = gun.pellets;
    let cooldown = gun.cooldown;
    let pierceVal = gun.pierce;
    let isFullRing = false;
    let bulletDmg = Math.round(gun.damage * 1.15 * (hero.dmgMult || 1) * powerBoost);
    let bulletSpeed = gun.speed;

    if (isLocal && gameMode === "solo") {
      ensureEvoWeaponsDefaults();
      const def = SURVIVOR_WEAPON_DEFS[0]; // marble 彈珠神槍
      const mLv = Math.max(1, Math.min(10, saveData.evoWeapons.marble || 1));
      pelletCount = def.pellets[mLv - 1];
      cooldown = def.cooldowns[mLv - 1];
      pierceVal = def.pierce[mLv - 1];
      isFullRing = mLv >= 10;
      // 商店買的更強槍枝外觀照樣提供額外傷害加成，讓鑰匙商店更有價值！
      const shopBonus = Math.min(18, Math.floor(gunIdx * 0.8));
      bulletDmg = Math.round((20 + mLv * 4 + shopBonus) * (hero.dmgMult || 1) * powerBoost);
      bulletSpeed = 520 + mLv * 24;
    }

    hero.attackCd = cooldown;
    hero.muzzleFlash = 0.09;

    if (isLocal) {
      if (isFullRing) SoundFX.shotgun();
      else if (pelletCount >= 5) SoundFX.shotgun();
      else SoundFX.shoot(Math.min(5, Math.max(1, Math.ceil(pelletCount / 2))));
    }

    const rainbowColors = ["#ff6b9d", "#ffd54f", "#74ee15", "#4deeea", "#a29bfe"];
    const spreadSpan = isFullRing ? Math.PI * 2 : Math.min(1.45, 0.14 * (pelletCount - 1));
    const maxBullets = 160;
    for (let i = 0; i < pelletCount; i++) {
      if (bullets.length >= maxBullets) break;
      const offset = isFullRing
        ? (Math.PI * 2 / pelletCount) * i
        : (pelletCount === 1 ? 0 : -spreadSpan / 2 + (spreadSpan / (pelletCount - 1)) * i);
      const ang = hero.angle + offset;
      const bColor = (pelletCount >= 4 || isFullRing)
        ? rainbowColors[(i + Math.floor(Date.now() / 120)) % rainbowColors.length]
        : (gun.color || "#4deeea");

      bullets.push({
        owner: hero.team,
        x: hero.x + Math.cos(ang) * 10,
        y: hero.y + Math.sin(ang) * 10,
        vx: Math.cos(ang) * bulletSpeed,
        vy: Math.sin(ang) * bulletSpeed,
        radius: isFullRing ? 9 : 7.5,
        damage: bulletDmg,
        color: bColor,
        pierceLeft: pierceVal,
        splash: (isLocal && gameMode === "solo") ? 0 : gun.splash,
        slow: !!gun.slow,
        hasTrail: false, // 關閉多彈拖尾粒子，確保滿屏 12 發齊射依然 60fps 零掉幀！
        chainLightning: false,
        hitIds: new Set(),
        life: 1.45
      });
    }
  } else {
    const melee = getMeleeById(hero.meleeId);
    const meleeIdx = Math.max(0, MELEE_WEAPONS.findIndex(w => w.id === melee.id));
    const swordTier = Math.max(stageTier, Math.floor(meleeIdx / 2.5) + 1);
    const visualTier = Math.max(swordTier, wave >= 5 ? 3 : (wave >= 3 ? 2 : 1));
    hero.meleeCd = Math.max(0.32, melee.cooldown);
    if (gameMode !== "solo") hero.attackCd = melee.cooldown;
    if (isLocal) {
      SoundFX.slash(visualTier);
    }

    slashEffects.push({
      x: hero.x,
      y: hero.y,
      angle: hero.angle,
      range: melee.range + Math.min(34, (visualTier - 1) * 4),
      arc: melee.arc,
      color: visualTier >= 7 ? `hsl(${(Date.now() / 4) % 360}, 95%, 65%)` : melee.color,
      tier: visualTier,
      life: 0.22,
      maxLife: 0.22
    });

    // 第 3 關起：揮劍噴出炫彩星光粒子！
    if (visualTier >= 2) {
      spawnBurst(hero.x + Math.cos(hero.angle) * (melee.range * 0.6), hero.y + Math.sin(hero.angle) * (melee.range * 0.6), melee.color, 6 + visualTier, 190);
    }

    // 第 5 關起（或高階光劍）：拿劍揮斬瞬間同時劈出「雷射光劍光柱＋地面震盪衝擊波環」！
    if (visualTier >= 3) {
      const swordLaserCol = visualTier >= 7 ? `hsl(${(Date.now() / 3) % 360}, 95%, 64%)` : (melee.color || "#00f2fe");
      fireLaserBeamEffect(hero, hero.angle, 290 + visualTier * 34, swordLaserCol, 6 + Math.min(8, visualTier), Math.round(melee.damage * 0.55 * powerBoost));
      shockwaves.push({
        x: hero.x,
        y: hero.y,
        r: 18,
        maxR: melee.range + 26 + visualTier * 6,
        color: swordLaserCol,
        life: 0.26,
        maxLife: 0.26
      });
    }

    // 1. 砍中場上怪物
    for (let j = enemies.length - 1; j >= 0; j--) {
      const e = enemies[j];
      const dx = e.x - hero.x;
      const dy = e.y - hero.y;
      const dist = Math.hypot(dx, dy);
      if (dist <= melee.range + 16 + e.radius) {
        let diff = Math.atan2(dy, dx) - hero.angle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        if (Math.abs(diff) <= melee.arc / 2 + 0.30) {
          const hitDmg = Math.round(melee.damage * (hero.dmgMult || 1) * powerBoost);
          damageEnemy(e, hitDmg, melee.color, hero.team);
          if (visualTier >= 4) triggerChainLightning(e, hitDmg, melee.color, hero.team);
          const push = e.type === "boss" ? 12 : 42;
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
      if (Math.hypot(eb.x - hero.x, eb.y - hero.y) <= melee.range + 20) {
        spawnBurst(eb.x, eb.y, "#4deeea", 8, 160);
        enemyBullets.splice(i, 1);
        deflected++;
      }
    }
    for (let i = bullets.length - 1; i >= 0; i--) {
      const b = bullets[i];
      if (b.owner !== hero.team && Math.hypot(b.x - hero.x, b.y - hero.y) <= melee.range + 20) {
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

    // 4. 分級神劍雷射劍氣波（第 5 關起保底自動發射 1 道，越高級最多 5 道彩虹劍氣齊發！）
    const effectiveWaves = Math.max(melee.waveCount || 0, wave >= 5 ? Math.min(4, Math.floor(wave / 5)) : 0);
    if (effectiveWaves > 0) {
      const count = Math.min(5, effectiveWaves);
      const spread = 0.26 + count * 0.06;
      const rainbowCols = ["#4deeea", "#ff6b9d", "#ffd54f", "#74ee15", "#c56cf0"];
      for (let w = 0; w < count; w++) {
        const ang = count === 1 ? hero.angle : hero.angle - spread + (spread * 2 / (count - 1)) * w;
        bullets.push({
          owner: hero.team,
          x: hero.x + Math.cos(ang) * 28,
          y: hero.y + Math.sin(ang) * 28,
          vx: Math.cos(ang) * 680,
          vy: Math.sin(ang) * 680,
          radius: 17 + Math.min(8, visualTier),
          damage: Math.round((36 + visualTier * 4) * powerBoost),
          color: count >= 3 ? rainbowCols[w % rainbowCols.length] : melee.color,
          pierceLeft: 4,
          splash: 0,
          isWave: true,
          hasTrail: true,
          angle: ang,
          hitIds: new Set(),
          life: 0.72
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
    // 【第 10 大關】👑 王者彩虹覺醒：打敗怪物綻放華麗彩色煙火衝擊波！
    if (gameMode === "solo" && wave >= 46) {
      shockwaves.push({ x: enemy.x, y: enemy.y, r: 10, maxR: 92, color: `hsl(${(Date.now() / 3) % 360}, 95%, 65%)`, life: 0.32, maxLife: 0.32 });
    }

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

    // 單人割草節奏：每累殺 7 隻小怪才凝結 1 顆閃亮金球（×2～×4 把）零 lag！大魔王必掉「超級閃亮煙火大金球（×10～×12 把）」！
    const dropCount = enemy.keyDrop || 1;
    if (gameMode === "solo") {
      if (enemy.type === "boss") {
        spawnPickup(enemy.x, enemy.y, "key", dropCount);
        spawnPickup(enemy.x + 58, enemy.y, "heart", 1);
        showBanner(`🎉 太神啦！打敗機甲王掉出超級大金球（🔑 ×${dropCount}）！`, 2.6);
      } else {
        soloKillKeyAccum += 1;
        if (soloKillKeyAccum >= 7) {
          soloKillKeyAccum = 0;
          const orbKeys = wave >= 25 ? 4 : (wave >= 10 ? 3 : 2);
          spawnPickup(enemy.x, enemy.y, "key", orbKeys);
        }
      }
    } else {
      spawnPickup(enemy.x, enemy.y, "key", dropCount);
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

  // 【第 8 大關起（W36+）】🛡️ 星際能量護盾：完整擋下一次傷害並將貼身怪物彈飛！
  if (hero === player && gameMode === "solo" && wave >= 36 && stagePerkState.shieldReady) {
    stagePerkState.shieldReady = false;
    stagePerkState.shieldCd = 7.5;
    hero.invulnTime = 0.9;
    SoundFX.deflect();
    shockwaves.push({ x: hero.x, y: hero.y, r: 18, maxR: 135, color: "#4deeea", life: 0.35, maxLife: 0.35 });
    spawnBurst(hero.x, hero.y, "#4deeea", 22, 260);
    spawnFloatingText(hero.x, hero.y - 42, "🛡️ 護盾擋下！", "#4deeea", 20);
    for (const e of enemies) {
      const d = Math.hypot(e.x - hero.x, e.y - hero.y);
      if (d < e.radius + hero.radius + 140) {
        const ang = Math.atan2(e.y - hero.y, e.x - hero.x) || 0;
        e.x = Math.max(e.radius + 10, Math.min(WORLD_W - e.radius - 10, e.x + Math.cos(ang) * 150));
        e.y = Math.max(e.radius + 10, Math.min(WORLD_H - e.radius - 10, e.y + Math.sin(ang) * 150));
      }
    }
    return;
  }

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
  spawnBurst(b.x, b.y, "#ff9f43", 20, 240);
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

  // 如果是電腦滑鼠操作且沒有拖曳搖桿或按觸控開火：保留滑鼠方向，並對準心附近的怪物微幅吸附超好打！
  if (!isTouchDevice && !joyState.active && !touchFiring) {
    const sc = getArenaViewScale();
    const rawAng = Math.atan2(mouse.y / sc + camera.y - hero.y, mouse.x / sc + camera.x - hero.x);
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
  if (hero.meleeCd > 0) hero.meleeCd -= dt;
  if (hero.dashCd > 0) hero.dashCd -= dt;
  if (hero.dashTime > 0) hero.dashTime -= dt;
  if (hero.invulnTime > 0) hero.invulnTime -= dt;
  if (hero.starPowerTime > 0) hero.starPowerTime -= dt;
  if (hero.slowTimer > 0) hero.slowTimer -= dt;
  if (hero.muzzleFlash > 0) hero.muzzleFlash -= dt;

  // 跑動時累計輕快腳步動畫，粒子數量低於上限才噴星光避免拖慢幀率
  const moveMag = Math.hypot(moveX, moveY);
  if (moveMag > 0.08) {
    hero.walkAnim = (hero.walkAnim || 0) + dt * 11.5;
    if (particles.length < 95 && Math.random() < 0.16) {
      particles.push({
        x: hero.x - moveX * 14 + (Math.random() - 0.5) * 6,
        y: hero.y - moveY * 14 + 10,
        vx: -moveX * 36, vy: -moveY * 36,
        size: 2.4 + Math.random() * 1.8,
        color: hero.team === "p1" ? "#4deeea" : "#ff85b3",
        life: 0.20, maxLife: 0.20, isStar: true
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
  if (hero.boostTimer > 0) spd *= 1.42; // 踩到發光加速板塊極速飆升！
  if (hero.starPowerTime > 0) spd *= 1.38;
  if (hero.slowTimer > 0) spd *= 0.52;
  if (map.hasLava && Math.hypot(hero.x - WORLD_W / 2, hero.y - WORLD_H / 2) < 120) spd *= 0.72;

  if (hero.dashTime > 0) {
    hero.dashTrail.push({ x: hero.x, y: hero.y, life: 0.18 });
    hero.x += hero.vx * dt;
    hero.y += hero.vy * dt;
  } else if (map.slippery) {
    const iceLerp = 1 - Math.exp(-9.5 * dt);
    hero.vx += (moveX * spd - hero.vx) * iceLerp;
    hero.vy += (moveY * spd - hero.vy) * iceLerp;
    hero.x += hero.vx * dt;
    hero.y += hero.vy * dt;
  } else {
    // 幀率無關高響應平滑加速度：起步與轉彎絲滑順手，徹底消除「一頓一頓卡卡的」手感！
    const smoothLerp = 1 - Math.exp(-24 * dt);
    hero.vx += (moveX * spd - hero.vx) * smoothLerp;
    hero.vy += (moveY * spd - hero.vy) * smoothLerp;
    if (Math.abs(moveX) < 0.01 && Math.abs(hero.vx) < 2) hero.vx = 0;
    if (Math.abs(moveY) < 0.01 && Math.abs(hero.vy) < 2) hero.vy = 0;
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
  // 每幀驅動會移動的動態障礙物＋發光互動地板板塊＋第 5～10 大關專屬炫酷能力！
  updateDynamicObstacles(dt);
  updateFloorPlates(dt);
  updateStagePerks(dt);

  player.gunId = saveData.equippedGun;
  player.meleeId = saveData.equippedMelee;
  player.angle = computeSmartAimAngle(player, mx, my);
  stepHeroMovement(player, mx, my, dt, map);
  if (gameMode === "solo") {
    // 方案 A（《吸血鬼倖存者》自動開火！）：只要場上有怪就自動鎖定連發彈珠神槍；按右鍵或觸控鈕隨時發動「⚔️ 旋風斬」清身旁怪！
    if (enemies.length > 0) performHeroAttack(player, "gun");
    if (isFiringNow) performHeroAttack(player, "melee");
  } else {
    if (isFiringNow) performHeroAttack(player);
  }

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

  // 單人模式 50 關波次潮湧刷怪（同場 7 → 30 隻怪海，打完第 5/10/.../50 關跳出 5 題測驗解鎖新常駐武器！）
  if (gameMode === "solo") {
    const stageCfg = getStageByWave(wave);
    const maxConcurrent = stageCfg.maxConcurrent || Math.min(30, 7 + stageCfg.stage * 2);
    if (enemiesToSpawn > 0) {
      if (enemies.length < maxConcurrent) {
        spawnTimer -= dt;
        if (spawnTimer <= 0) {
          // 中後期每次成群湧出 1～2 隻怪，更有《吸血鬼倖存者》大怪潮爽感！
          const batch = stageCfg.stage >= 5 && enemiesToSpawn >= 2 && enemies.length + 2 <= maxConcurrent ? 2 : 1;
          for (let sp = 0; sp < batch; sp++) {
            spawnEnemy();
            enemiesToSpawn--;
          }
          spawnTimer = Math.max(0.22, 0.72 - stageCfg.stage * 0.05);
        }
      }
    } else if (enemies.length === 0) {
      SoundFX.buy();
      player.hp = Math.min(player.maxHp, player.hp + 45);
      if (wave % 5 === 0) {
        // 每過 5 關立刻跳出 5 題國／英／數大挑戰，全部答對才解鎖下 5 關＋進化酷炫神槍＋換新歌！
        QuizController.start(stageCfg.stage, false);
        return;
      } else {
        // 每一小關（第 1～4 關）過關立刻跳出 1 題國／英／數選擇題，答對過關進下一關（答錯強制換位複習！）
        QuizController.startSingleWave(wave);
        return;
      }
    }
  }

  // 更新玩家／雙方子彈
  for (let i = bullets.length - 1; i >= 0; i--) {
    const b = bullets[i];
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.life -= dt;

    // 第 3 關起子彈與劍氣附帶炫彩彗星光尾粒子！
    if (b.hasTrail && Math.random() < 0.45) {
      particles.push({
        x: b.x + (Math.random() - 0.5) * 6,
        y: b.y + (Math.random() - 0.5) * 6,
        vx: -b.vx * 0.08, vy: -b.vy * 0.08,
        size: b.isWave ? 4.5 : 3.2,
        color: b.color,
        life: 0.22, maxLife: 0.22, isStar: true
      });
    }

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

    // 子彈打中怪物（改用距離平方避免大量開根號，30 隻怪＋160 顆子彈依然 60fps 絲滑！）
    for (let j = enemies.length - 1; j >= 0; j--) {
      const e = enemies[j];
      if (b.hitIds.has(e)) continue;
      const bdx = b.x - e.x;
      const bdy = b.y - e.y;
      const hitR = b.radius + e.radius + 10;
      if (bdx * bdx + bdy * bdy <= hitR * hitR) {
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
          if (b.chainLightning && Math.random() < 0.45) {
            triggerChainLightning(e, b.damage, b.color, b.owner);
          }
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

    // 《吸血鬼倖存者》割草手感：普通怪以潮湧追擊為主，僅魔王與少量怪放慢速子彈（全場敵彈硬上限 10 顆，爽快好閃又不卡！）
    e.shootCd -= dt;
    if (e.shootCd <= 0) {
      if (e.type === "boss") {
        // 大魔王發射 5 發扇形彩虹光彈（慢速好閃！）
        for (let k = -2; k <= 2; k++) {
          if (enemyBullets.length >= 14) break;
          const ang = aim + k * 0.26;
          enemyBullets.push({ x: e.x + Math.cos(ang) * 34, y: e.y + Math.sin(ang) * 34, vx: Math.cos(ang) * 185, vy: Math.sin(ang) * 185, radius: 9, color: "#ff9f43", life: 3.4 });
        }
        e.shootCd = 3.0;
      } else if ((e.type === "shooter" || e.type === "ufo") && enemyBullets.length < 10 && Math.random() < 0.35) {
        enemyBullets.push({ x: e.x + Math.cos(aim) * 24, y: e.y + Math.sin(aim) * 24, vx: Math.cos(aim) * 180, vy: Math.sin(aim) * 180, radius: 7, color: "#ffe600", life: 2.8 });
        e.shootCd = 3.4 + Math.random() * 1.2;
      } else if (e.type === "slime" && dist < 80) {
        if (dist < 68 && target.starPowerTime <= 0) hurtHero(target, 5);
        e.shootCd = 2.0;
      } else {
        e.shootCd = 2.4;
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
      if (dist < h.radius + (p.amount >= 5 ? 28 : 16)) {
        if (p.type === "key") {
          const gainAmt = p.amount || 1;
          if (h === player) {
            saveData.keys += gainAmt;
            sessionKeys += gainAmt;
            persistSave();
            SoundFX.key();
            if (gainAmt >= 5) SoundFX.buy();
          } else if (gameMode === "vs") {
            wsSend({ type: "p2_got_key", amount: gainAmt });
          }
          if (gameMode === "vs") {
            if (h.team === "p1") p1Score += gainAmt * 2;
            else p2Score += gainAmt * 2;
          }
          spawnFloatingText(
            p.x,
            p.y - 16,
            gainAmt >= 5 ? `🎆 +${gainAmt} 🔑 超級大獎！` : `+${gainAmt} 🔑`,
            "#ffd54f",
            gainAmt >= 5 ? 26 : 20
          );
          spawnBurst(p.x, p.y, "#ffd54f", gainAmt >= 5 ? 18 : 8, gainAmt >= 5 ? 210 : 135);
          if (gainAmt >= 5) {
            shockwaves.push({ x: p.x, y: p.y, r: 18, maxR: 120, color: "#ffd54f", life: 0.38, maxLife: 0.38 });
          }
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
          pickups: pickups.map(p => ({ x: Math.round(p.x), y: Math.round(p.y), t: p.type, b: p.bob, a: p.amount || 1 })),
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
  pickups = st.pickups.map(p => ({ x: p.x, y: p.y, type: p.t, bob: p.b, amount: p.a || 1 }));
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
  for (let i = laserBeams.length - 1; i >= 0; i--) {
    laserBeams[i].life -= dt;
    if (laserBeams[i].life <= 0) laserBeams.splice(i, 1);
  }
  for (let i = shockwaves.length - 1; i >= 0; i--) {
    const sw = shockwaves[i];
    sw.life -= dt;
    sw.r = sw.maxR * (1 - Math.max(0, sw.life / sw.maxLife));
    if (sw.life <= 0) shockwaves.splice(i, 1);
  }
  for (let i = lightningArcs.length - 1; i >= 0; i--) {
    lightningArcs[i].life -= dt;
    if (lightningArcs[i].life <= 0) lightningArcs.splice(i, 1);
  }
  for (let i = floatingTexts.length - 1; i >= 0; i--) {
    const ft = floatingTexts[i];
    ft.y -= 42 * dt; ft.life -= dt;
    if (ft.life <= 0) floatingTexts.splice(i, 1);
  }
}

// 智慧鏡頭縮放：不論手機「直拿」或「橫拿」，窄邊小於 520px 都自動拉遠視野（多看 40% 戰場空間！）
function getArenaViewScale() {
  const shortSide = Math.min(canvas.width, canvas.height);
  if (shortSide < 520) return 0.72;
  if (shortSide < 760) return 0.84;
  return 1.0;
}

function updateCamera(dt) {
  if (!player) return;
  const sc = getArenaViewScale();
  const viewW = canvas.width / sc;
  const viewH = canvas.height / sc;
  const targetCamX = Math.max(0, Math.min(WORLD_W - viewW, player.x - viewW / 2));
  const targetCamY = Math.max(0, Math.min(WORLD_H - viewH, player.y - viewH / 2));
  // 採用幀率無關指數平滑追蹤：不管 60Hz 或 120Hz 螢幕都像絲綢一樣平順不抖動！
  const camAlpha = 1 - Math.exp(-10 * dt);
  camera.x = viewW >= WORLD_W ? (WORLD_W - viewW) / 2 : camera.x + (targetCamX - camera.x) * camAlpha;
  camera.y = viewH >= WORLD_H ? (WORLD_H - viewH) / 2 : camera.y + (targetCamY - camera.y) * camAlpha;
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

// -------------------- 15.75 錯題追蹤與弱點智慧加強出題引擎（結合恩恩真實作業＋考卷錯題庫！） --------------------
const WEAKNESS_CAT_LABELS = {
  math_add: "數學・10以內加法合成",
  math_sub: "數學・10以內減法剩餘",
  math_num30: "數學・30以內數與比大小",
  math_clock: "數學・時鐘整點半點與順序",
  zh_zhuyin: "國語・紅圈易錯注音辨識",
  zh_stroke: "國語・筆順與相反詞",
  zh_char: "國語・聽寫紅圈國字語詞",
  zh_exam: "國語・考卷觀念與閱讀",
  en_vocab: "英語・SKOWT字母與單字句型"
};

const WeaknessEngine = {
  // 取得恩恩專屬實戰錯題特訓庫（安全防呆）
  getDrillBank() {
    return (typeof ENEN_WEAKNESS_DRILL_BANK !== "undefined" && Array.isArray(ENEN_WEAKNESS_DRILL_BANK))
      ? ENEN_WEAKNESS_DRILL_BANK
      : [];
  },

  // 取得同題型延伸類似題庫（當答對率偏高時，依現有題型提供全新類似內容！）
  getExtendedSimilarBank() {
    return (typeof ENEN_EXTENDED_SIMILAR_BANK !== "undefined" && Array.isArray(ENEN_EXTENDED_SIMILAR_BANK))
      ? ENEN_EXTENDED_SIMILAR_BANK
      : [];
  },

  // 自動辨識每一題所屬的一年級細分能力類別
  classify(q) {
    if (!q) return "math_add";
    if (q.cat && WEAKNESS_CAT_LABELS[q.cat]) return q.cat;
    const p = q.prompt || "";
    if (q.subject === "數學") {
      if (/時鐘|短針|長針|幾點|上午|中午|下午|最早|最後|小時/.test(p) || q.clock) return "math_clock";
      if (/十|順序|往後|最大|最小|一數|倒著/.test(p)) return "math_num30";
      if (/-|還剩|吃掉|花掉|送|多幾|前面有/.test(p)) return "math_sub";
      return "math_add";
    }
    if (q.subject === "國語") {
      if (/注音/.test(p)) return "zh_zhuyin";
      if (/改錯字|疑問|不應該|不能|故事|照樣|順序|動作|課文|讚美|括號/.test(p)) return "zh_exam";
      if (/幾筆|最後一筆|橫畫|相反詞/.test(p)) return "zh_stroke";
      return "zh_char";
    }
    return "en_vocab";
  },

  // 將選項隨機洗牌（避免小朋友死背按鈕位置，真正學會題目！）
  shuffleOptions(q) {
    const pairs = q.options.map((text, idx) => ({ text, isAns: idx === q.answer }));
    for (let i = pairs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = pairs[i]; pairs[i] = pairs[j]; pairs[j] = tmp;
    }
    return {
      ...q,
      options: pairs.map(p => p.text),
      answer: pairs.findIndex(p => p.isAns)
    };
  },

  // 同輪答錯複習專用洗牌：100% 強制將正確答案切換到與 avoidIdx 不同的按鈕位置！
  // 例如原本答案在第 2 個（index 1），複習重出時必定換到第 1、3 或 4 個（index 0/2/3），徹底杜絕背位置！
  shuffleOptionsAvoidIndex(q, avoidIdx) {
    if (!q || !Array.isArray(q.options) || q.options.length <= 1) return { ...q };
    const pairs = q.options.map((text, idx) => ({ text, isAns: idx === q.answer }));
    // 先把全部選項完整洗牌，連干擾項的排列也一併更新
    for (let i = pairs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = pairs[i]; pairs[i] = pairs[j]; pairs[j] = tmp;
    }
    // 檢查新的正確答案是否碰巧又落在原位置 avoidIdx；若是，強制與其他隨機位置交換！
    const newAnsIdx = pairs.findIndex(p => p.isAns);
    if (typeof avoidIdx === "number" && avoidIdx >= 0 && avoidIdx < pairs.length && newAnsIdx === avoidIdx) {
      const otherIndices = [];
      for (let i = 0; i < pairs.length; i++) {
        if (i !== avoidIdx) otherIndices.push(i);
      }
      const swapTarget = otherIndices[Math.floor(Math.random() * otherIndices.length)];
      const tmp = pairs[newAnsIdx];
      pairs[newAnsIdx] = pairs[swapTarget];
      pairs[swapTarget] = tmp;
    }
    return {
      ...q,
      options: pairs.map(p => p.text),
      answer: pairs.findIndex(p => p.isAns)
    };
  },

  // 取得全體題庫（主線 50 題 ＋ 恩恩實戰錯題特訓庫 ＋ 同題型延伸類似題庫）
  getAllQuestions() {
    const out = [];
    for (const st of CAMPAIGN_STAGES) {
      for (const q of st.questions) out.push(q);
    }
    for (const dq of this.getDrillBank()) out.push(dq);
    for (const sq of this.getExtendedSimilarBank()) out.push(sq);
    return out;
  },

  // 記錄答錯：累積錯題次數、弱點分類權重，並將實戰錯題攻克次數歸零以再次特訓！
  recordMistake(q) {
    if (!q) return;
    const originId = q.originId || q.id;
    const cat = this.classify(q);
    if (!saveData.mistakeByQ) saveData.mistakeByQ = {};
    if (!saveData.mistakeByCat) saveData.mistakeByCat = {};
    if (!saveData.drillMastery) saveData.drillMastery = {};
    if (originId && !String(originId).startsWith("twin_")) {
      saveData.mistakeByQ[originId] = (saveData.mistakeByQ[originId] || 0) + 1;
      if (String(originId).startsWith("d_")) {
        saveData.drillMastery[originId] = 0; // 答錯代表還沒完全穩，下次繼續加強！
      }
    }
    saveData.mistakeByCat[cat] = (saveData.mistakeByCat[cat] || 0) + 1;
    persistSave();
  },

  // 記錄一次就答對：逐步消減錯題權重，並推進實戰錯題庫的攻克次數（滿 2 次即完全攻克！）
  recordMastery(q) {
    if (!q) return;
    const originId = q.originId || q.id;
    const cat = this.classify(q);
    let changed = false;
    if (!saveData.drillMastery) saveData.drillMastery = {};
    if (originId && String(originId).startsWith("d_")) {
      saveData.drillMastery[originId] = Math.min(2, (saveData.drillMastery[originId] || 0) + 1);
      changed = true;
    }
    if (saveData.mistakeByQ && saveData.mistakeByQ[originId] > 0) {
      saveData.mistakeByQ[originId] -= 1;
      if (saveData.mistakeByQ[originId] <= 0) delete saveData.mistakeByQ[originId];
      changed = true;
    }
    if (q.isReinforce && saveData.mistakeByCat && saveData.mistakeByCat[cat] > 0) {
      saveData.mistakeByCat[cat] = Math.max(0, saveData.mistakeByCat[cat] - 1);
      if (saveData.mistakeByCat[cat] <= 0) delete saveData.mistakeByCat[cat];
      changed = true;
    }
    if (changed) persistSave();
  },

  // 記錄每一輪（5 題）的「首次答對題數」並動態調整難度檔位（目標維持每輪首答 3～4 題、避免一直全對！）
  recordRoundPerformance(firstTryCorrect, roundQuestions = []) {
    if (!Array.isArray(saveData.recentRoundScores)) saveData.recentRoundScores = [];
    if (!Array.isArray(saveData.recentAskedIds)) saveData.recentAskedIds = [];
    if (typeof saveData.adaptiveTier !== "number") saveData.adaptiveTier = 0;

    // 1. 記錄本輪出過的題目 ID（保留最新 25 筆），下一輪優先避開、換全新類似內容！
    for (const q of roundQuestions) {
      const qid = q && (q.originId || q.id);
      if (qid && !String(qid).startsWith("twin_")) {
        saveData.recentAskedIds = saveData.recentAskedIds.filter(id => id !== qid);
        saveData.recentAskedIds.push(qid);
      }
    }
    if (saveData.recentAskedIds.length > 25) {
      saveData.recentAskedIds = saveData.recentAskedIds.slice(-25);
    }

    // 2. 依「本輪首次答對題數（0～5）」自動升／降動態挑戰檔位
    const clampedScore = Math.max(0, Math.min(5, Number(firstTryCorrect) || 0));
    const prevScore = saveData.recentRoundScores.length > 0
      ? saveData.recentRoundScores[saveData.recentRoundScores.length - 1]
      : null;

    saveData.recentRoundScores.push(clampedScore);
    if (saveData.recentRoundScores.length > 6) {
      saveData.recentRoundScores = saveData.recentRoundScores.slice(-6);
    }

    let tier = saveData.adaptiveTier;
    if (clampedScore >= 5) {
      // 本輪 5/5 全對 → 立刻升檔換更多同題型全新進階類似題；若連兩輪全對則直接跳升至少 Lv.2！
      tier = Math.min(3, tier + 1);
      if (prevScore !== null && prevScore >= 5) {
        tier = Math.max(2, tier);
      }
    } else if (clampedScore === 4) {
      // 本輪答對 4 題：若上一輪也 >= 4 題（持續高於 4 題區間）就微升一檔；否則落在 3～4 題黃金區維持不變！
      if (prevScore !== null && prevScore >= 4) {
        tier = Math.min(3, tier + 1);
      }
    } else if (clampedScore <= 2) {
      // 本輪答對 <= 2 題偏難 → 立刻降檔補回暖身信心題，拉回 3～4 題成就感區間！
      tier = Math.max(0, tier - 1);
    }
    // clampedScore === 3 為黃金甜蜜區，維持當前 tier！

    saveData.adaptiveTier = tier;
    persistSave();
  },

  // 記錄每一小關（1 題模式）的作答紀錄：寫入防重覆清單，並每集滿 5 小關自動併入動態答對率評估！
  recordSingleWaveQuestion(firstTryRight, q) {
    if (!Array.isArray(saveData.recentAskedIds)) saveData.recentAskedIds = [];
    if (!Array.isArray(saveData.waveMiniBuffer)) saveData.waveMiniBuffer = [];
    const qid = q && (q.originId || q.id);
    if (qid && !String(qid).startsWith("twin_")) {
      saveData.recentAskedIds = saveData.recentAskedIds.filter(id => id !== qid);
      saveData.recentAskedIds.push(qid);
      if (saveData.recentAskedIds.length > 25) {
        saveData.recentAskedIds = saveData.recentAskedIds.slice(-25);
      }
    }
    saveData.waveMiniBuffer.push(firstTryRight ? 1 : 0);
    if (saveData.waveMiniBuffer.length >= 5) {
      const sum5 = saveData.waveMiniBuffer.slice(0, 5).reduce((a, b) => a + b, 0);
      saveData.waveMiniBuffer = saveData.waveMiniBuffer.slice(5);
      this.recordRoundPerformance(sum5, []);
    } else {
      persistSave();
    }
  },

  // 為每一小關（第 1～4、6～9…關）挑選 1 題國語／數學／英語選擇題（自動依動態難度輪換新內容不重覆！）
  buildSingleWaveQuestion(waveNum) {
    const tier = Math.max(0, Math.min(3, Number(saveData.adaptiveTier) || 0));
    const recentSet = new Set(saveData.recentAskedIds || []);
    const mistakes = saveData.mistakeByQ || {};
    const waveInStage = ((Math.max(1, waveNum) - 1) % 5) + 1; // 1, 2, 3, 4

    // 依小關順序輪流覆蓋三大科，讓 1～4 關國、數、英均衡練到！
    // 第 1 關：數學（時鐘／加減／數序）；第 2 關：國語（聽寫詞語／注音）；第 3 關：英語；第 4 關：國語考卷觀念或最弱題型
    const slotCatPools = {
      1: ["math_clock", "math_add", "math_sub", "math_num30"],
      2: ["zh_char", "zh_zhuyin"],
      3: ["en_vocab"],
      4: ["zh_exam", "zh_char", "math_clock", "en_vocab"]
    };
    const catPool = slotCatPools[waveInStage] || ["zh_char", "math_clock", "en_vocab"];
    let targetCat = catPool[Math.floor(Math.random() * catPool.length)];

    // 第 4 小關若有歷史弱點分類，優先對準最常錯的那一類！
    if (waveInStage === 4) {
      const topWeak = Object.entries(saveData.mistakeByCat || {})
        .filter(([, cnt]) => cnt > 0)
        .sort((a, b) => b[1] - a[1])[0];
      if (topWeak && Math.random() < 0.65) {
        targetCat = topWeak[0];
      }
    }

    // 1. 優先檢查有沒有「同題型曾答錯且近期沒剛出過」的錯題先複習
    const allQs = this.getAllQuestions();
    const comeback = allQs.find(q => this.classify(q) === targetCat && (mistakes[q.id] || 0) > 0 && !recentSet.has(q.id));
    if (comeback) {
      return {
        ...this.shuffleOptions(comeback),
        originId: comeback.id,
        cat: targetCat,
        tag: "🔥 錯題特訓",
        isReinforce: true
      };
    }

    // 2. 若動態檔位 >= 1（答對率高）或 55% 機率：直接抽一題「同題型全新延伸類似題」！
    if (tier >= 1 || Math.random() < 0.55) {
      const simQ = this.pickSimilarNewQuestion(targetCat, new Set(), Math.max(1, tier));
      if (simQ) return simQ;
    }

    // 3. 否則從實戰錯題庫／全題庫抽同題型且近期未出過的題目
    const freshSameCat = allQs.filter(q => this.classify(q) === targetCat && !recentSet.has(q.id));
    const pool = freshSameCat.length > 0 ? freshSameCat : allQs.filter(q => this.classify(q) === targetCat);
    if (pool.length > 0) {
      const pick = pool[Math.floor(Math.random() * pool.length)];
      return {
        ...this.shuffleOptions(pick),
        originId: pick.id,
        cat: targetCat,
        isReinforce: String(pick.id).startsWith("d_") || String(pick.id).startsWith("sim_")
      };
    }
    return this.buildAdaptiveSet(getStageByWave(waveNum).stage)[0];
  },

  // 依照指定題型 cat 挑選一題「全新不同內容的類似延伸題」（依動態檔位 tier 調整深度！）
  pickSimilarNewQuestion(cat, usedIds = new Set(), tier = 1) {
    const recentSet = new Set(saveData.recentAskedIds || []);
    const simBank = this.getExtendedSimilarBank();
    const isMathCat = cat === "math_add" || cat === "math_sub" || cat === "math_num30" || cat === "math_clock";

    // 篩選同題型的延伸類似題（優先沒重複、且近期 25 題內沒出過的新內容！）
    const freshSim = simBank.filter(q => this.classify(q) === cat && !usedIds.has(q.id) && !recentSet.has(q.id));
    const fallbackSim = simBank.filter(q => this.classify(q) === cat && !usedIds.has(q.id));

    // 數學四類：動態生成器與精選延伸應用題 50/50 搭配，確保題目永遠有新鮮感且符合當前難度！
    if (isMathCat && (freshSim.length === 0 || Math.random() < 0.55)) {
      const twin = this.generateMathTwin(cat, tier);
      if (twin) return twin;
    }

    if (freshSim.length > 0) {
      const pick = freshSim[Math.floor(Math.random() * freshSim.length)];
      return {
        ...this.shuffleOptions(pick),
        originId: pick.id,
        cat: this.classify(pick),
        isReinforce: true,
        isExtendedSimilar: true
      };
    }

    if (fallbackSim.length > 0) {
      // 優先挑距離上次出題最久的那一題
      const recentList = saveData.recentAskedIds || [];
      const sorted = fallbackSim.slice().sort((a, b) => {
        const ia = recentList.indexOf(a.id);
        const ib = recentList.indexOf(b.id);
        return (ia === -1 ? -1 : ia) - (ib === -1 ? -1 : ib);
      });
      const pick = sorted[Math.floor(Math.random() * Math.min(3, sorted.length))];
      return {
        ...this.shuffleOptions(pick),
        originId: pick.id,
        cat: this.classify(pick),
        isReinforce: true,
        isExtendedSimilar: true
      };
    }

    // 保底：若該題型無專屬延伸庫，從全題庫找同題型但近期未出過的題目
    const allSameCat = this.getAllQuestions().filter(q => this.classify(q) === cat && !usedIds.has(q.id));
    const freshOther = allSameCat.filter(q => !recentSet.has(q.id));
    const pool = freshOther.length > 0 ? freshOther : allSameCat;
    if (pool.length > 0) {
      const pick = pool[Math.floor(Math.random() * pool.length)];
      return {
        ...this.shuffleOptions(pick),
        originId: pick.id,
        cat: this.classify(pick),
        isReinforce: true,
        isExtendedSimilar: true
      };
    }
    return null;
  },

  // 針對數學細項即時生出「一年級新變化衍生題」，依動態檔位 tier 自動微調思考深度，舉一反三不背答案！
  generateMathTwin(cat, tier = 0) {
    const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    const makeUniqueOpts = (ans, minVal, maxVal, suffix = "") => {
      let lo = Math.min(minVal, ans);
      let hi = Math.max(maxVal, ans);
      while (hi - lo < 4) {
        if (lo > 1) lo--;
        else hi++;
      }
      const set = new Set([ans]);
      let guard = 0;
      while (set.size < 4 && guard < 60) {
        guard++;
        const cand = rand(lo, hi);
        if (cand !== ans) set.add(cand);
      }
      for (let v = lo; set.size < 4 && v <= hi + 4; v++) set.add(v);
      const arr = Array.from(set).slice(0, 4);
      return this.shuffleOptions({
        options: arr.map(v => `${v}${suffix}`),
        answer: arr.indexOf(ans)
      });
    };

    if (cat === "math_add") {
      // 當動態檔位 tier >= 1 時，引入「11～18 進位加法」與「缺項填空」讓恩恩多動一步腦！
      if (tier >= 1) {
        const roll = Math.random();
        if (roll < 0.5) {
          // 進位加法（例如 7 + 6 = 13、8 + 5 = 13、9 + 6 = 15）
          const a = rand(6, 9);
          const b = rand(Math.max(3, 11 - a), 9);
          const ans = a + b;
          const opt = makeUniqueOpts(ans, Math.max(10, ans - 2), ans + 2);
          return {
            id: `twin_add_adv_${Date.now()}_${rand(1, 999)}`,
            subject: "數學", cat: "math_add", tag: "🚀 進位挑戰", mode: "text", isReinforce: true, isExtendedSimilar: true,
            prompt: `算算看：${a} + ${b} = ？`,
            speech: `算算看，${a} 加 ${b} 等於多少？`,
            options: opt.options, answer: opt.answer,
            hint: `先把 ${a} 湊成 10（需要 ${10 - a}），剩下的 ${b - (10 - a)} 再加上去就是 ${ans} 喔！`
          };
        }
        // 缺項填空（例如 5 + （　） = 12）
        const total = rand(tier >= 2 ? 11 : 8, tier >= 2 ? 16 : 12);
        const partA = rand(3, total - 3);
        const ans = total - partA;
        const opt = makeUniqueOpts(ans, Math.max(1, ans - 2), ans + 2);
        return {
          id: `twin_fill_${Date.now()}_${rand(1, 999)}`,
          subject: "數學", cat: "math_add", tag: "🚀 填空挑戰", mode: "text", isReinforce: true, isExtendedSimilar: true,
          prompt: `動動腦：${partA} + （　） = ${total}，括號裡要填多少？`,
          speech: `動動腦，${partA} 加多少等於 ${total}？`,
          options: opt.options, answer: opt.answer,
          hint: `從 ${partA} 往後數到 ${total}，一共要多加 ${ans} 喔！`
        };
      }

      if (Math.random() < 0.5) {
        const a = rand(2, 6);
        const b = rand(2, 10 - a);
        const ans = a + b;
        const opt = makeUniqueOpts(ans, Math.max(3, ans - 2), Math.min(10, ans + 2));
        return {
          id: `twin_add_${Date.now()}_${rand(1, 999)}`,
          subject: "數學", cat: "math_add", tag: "🔥 特訓加強", mode: "text", isReinforce: true,
          prompt: `算算看：${a} + ${b} = ？`,
          speech: `算算看，${a} 加 ${b} 等於多少？`,
          options: opt.options, answer: opt.answer,
          hint: `從 ${a} 往後數 ${b} 下，合起來就是 ${ans} 喔！`
        };
      }
      const total = rand(6, 10);
      const partA = rand(2, total - 2);
      const ans = total - partA;
      const opt = makeUniqueOpts(ans, 1, Math.min(9, total - 1));
      return {
        id: `twin_split_${Date.now()}_${rand(1, 999)}`,
        subject: "數學", cat: "math_add", tag: "🔥 特訓加強", mode: "text", isReinforce: true,
        prompt: `${total} 可以分成 ${partA} 和幾？`,
        speech: `${total} 可以分成 ${partA} 和幾？`,
        options: opt.options, answer: opt.answer,
        hint: `想一想，${partA} 再加上幾會變成 ${total} 呢？`
      };
    }

    if (cat === "math_sub") {
      // 當 tier >= 1 時，引入「11～17 退位減法」與「比多比少應用題」！
      if (tier >= 1) {
        const a = rand(11, tier >= 2 ? 17 : 15);
        const b = rand(Math.max(3, a - 9), Math.min(9, a - 2));
        const ans = a - b;
        const isCompare = Math.random() < 0.5;
        const opt = makeUniqueOpts(ans, Math.max(1, ans - 2), ans + 2, isCompare ? " 顆" : "");
        return {
          id: `twin_sub_adv_${Date.now()}_${rand(1, 999)}`,
          subject: "數學", cat: "math_sub", tag: "🚀 減法挑戰", mode: "text", isReinforce: true, isExtendedSimilar: true,
          prompt: isCompare
            ? `小英雄有 ${a} 顆星星糖，夥伴有 ${b} 顆，小英雄比夥伴多幾顆？`
            : `算算看：${a} - ${b} = ？`,
          speech: isCompare
            ? `小英雄有 ${a} 顆星星糖，夥伴有 ${b} 顆，請問小英雄比夥伴多幾顆？`
            : `算算看，${a} 減 ${b} 等於多少？`,
          options: opt.options, answer: opt.answer,
          hint: `先用 10 減 ${b} 剩 ${10 - b}，再加上原本的 ${a - 10} 就是 ${ans} 喔！`
        };
      }

      const a = rand(6, 10);
      const b = rand(2, a - 1);
      const ans = a - b;
      const isWord = Math.random() < 0.5;
      const opt = makeUniqueOpts(ans, Math.max(1, ans - 2), Math.min(9, ans + 3), isWord ? " 顆" : "");
      return {
        id: `twin_sub_${Date.now()}_${rand(1, 999)}`,
        subject: "數學", cat: "math_sub", tag: "🔥 特訓加強", mode: "text", isReinforce: true,
        prompt: isWord ? `小英雄有 ${a} 顆星星糖，送夥伴 ${b} 顆，還剩幾顆？` : `算算看：${a} - ${b} = ？`,
        speech: isWord ? `小英雄有 ${a} 顆星星糖，送給夥伴 ${b} 顆，還剩下幾顆？` : `算算看，${a} 減 ${b} 等於多少？`,
        options: opt.options, answer: opt.answer,
        hint: `伸出 ${a} 根手指，收起 ${b} 根，還剩下 ${ans} 喔！`
      };
    }

    if (cat === "math_num30") {
      // 當 tier >= 1 時，引入「2 個一數跳數」與「倒著數」變化題！
      if (tier >= 1 && Math.random() < 0.6) {
        if (Math.random() < 0.5) {
          const start = rand(4, 11) * 2;
          const ans = start + 4;
          const opt = makeUniqueOpts(ans, ans - 2, ans + 3);
          return {
            id: `twin_skip2_${Date.now()}_${rand(1, 999)}`,
            subject: "數學", cat: "math_num30", tag: "🚀 跳數挑戰", mode: "text", isReinforce: true, isExtendedSimilar: true,
            prompt: `2 個一數填填看：${start}、${start + 2}、（　）、${start + 6}`,
            speech: `2 個一數填填看，${start}、${start + 2}、多少、${start + 6}？`,
            options: opt.options, answer: opt.answer,
            hint: `每次多加 2：${start + 2} 再加 2 就是 ${ans} 喔！`
          };
        }
        const top = rand(18, 30);
        const ans = top - 2;
        const opt = makeUniqueOpts(ans, Math.max(10, ans - 2), top + 1);
        return {
          id: `twin_back_${Date.now()}_${rand(1, 999)}`,
          subject: "數學", cat: "math_num30", tag: "🚀 倒數挑戰", mode: "text", isReinforce: true, isExtendedSimilar: true,
          prompt: `倒著數填填看：${top}、${top - 1}、（　）、${top - 3}`,
          speech: `倒著數填填看，${top}、${top - 1}、多少、${top - 3}？`,
          options: opt.options, answer: opt.answer,
          hint: `倒著往回數每次少 1：${top - 1} 少 1 就是 ${ans}！`
        };
      }

      if (Math.random() < 0.5) {
        const tens = rand(1, tier >= 2 ? 4 : 2);
        const ones = rand(1, 9);
        const ans = tens * 10 + ones;
        const swap = ones * 10 + tens;
        const raw = Array.from(new Set([ans, swap <= 99 ? swap : ans + 1, ans - 1, ans + 1, ans + 2])).slice(0, 4);
        const opt = this.shuffleOptions({ options: raw.map(String), answer: raw.indexOf(ans) });
        return {
          id: `twin_num_${Date.now()}_${rand(1, 999)}`,
          subject: "數學", cat: "math_num30", tag: "🔥 特訓加強", mode: "text", isReinforce: true,
          prompt: `${tens} 個「十」和 ${ones} 個「一」合起來是多少？`,
          speech: `${tens} 個十和 ${ones} 個一合起來是多少？`,
          options: opt.options, answer: opt.answer,
          hint: `${tens} 個十是 ${tens * 10}，再加上 ${ones} 個一就是 ${ans}！`
        };
      }
      const start = rand(14, 26);
      const ans = start + 2;
      const opt = makeUniqueOpts(ans, start - 1, Math.min(30, start + 4));
      return {
        id: `twin_seq_${Date.now()}_${rand(1, 999)}`,
        subject: "數學", cat: "math_num30", tag: "🔥 特訓加強", mode: "text", isReinforce: true,
        prompt: `照順序填：${start}、${start + 1}、（　）、${start + 3}`,
        speech: `照順序填填看，${start}、${start + 1}、多少、${start + 3}？`,
        options: opt.options, answer: opt.answer,
        hint: `${start + 1} 接著往下多數 1 個就是 ${ans} 喔！`
      };
    }

    if (cat === "math_clock") {
      // 當 tier >= 1 時，改成「純看 SVG 時鐘不文字破梗」或「經過 1 小時推理」，真正考出讀鐘能力！
      if (tier >= 1 && Math.random() < 0.45) {
        const h = rand(2, 11);
        const addOne = Math.random() < 0.5;
        const ansH = addOne ? (h === 12 ? 1 : h + 1) : (h === 1 ? 12 : h - 1);
        const ansText = `${ansH} 點鐘`;
        const raw = [`${ansH} 點鐘`, `${h} 點半`, `${addOne ? (h === 1 ? 12 : h - 1) : (h === 12 ? 1 : h + 1)} 點鐘`, `${ansH} 點半`];
        const uniq = Array.from(new Set(raw)).slice(0, 4);
        const opt = this.shuffleOptions({ options: uniq, answer: uniq.indexOf(ansText) });
        return {
          id: `twin_clk_adv_${Date.now()}_${rand(1, 999)}`,
          subject: "數學", cat: "math_clock", tag: "⏰ 時間推理", mode: "text", isReinforce: true, isExtendedSimilar: true,
          clock: { h, m: 0 },
          prompt: addOne
            ? `看時鐘現在是 ${h} 點鐘，再過 1 小時會是幾點？`
            : `看時鐘現在是 ${h} 點鐘，1 小時以前是幾點？`,
          speech: addOne
            ? `看時鐘現在是 ${h} 點鐘，再過 1 小時會是幾點？`
            : `看時鐘現在是 ${h} 點鐘，1 小時以前是幾點？`,
          options: opt.options, answer: opt.answer,
          hint: addOne
            ? `${h} 點鐘往後走 1 小時就是 ${ansH} 點鐘喔！`
            : `${h} 點鐘往前倒退 1 小時就是 ${ansH} 點鐘喔！`
        };
      }

      const h = rand(1, 11);
      const isHalf = tier >= 1 ? (Math.random() < 0.7) : (Math.random() < 0.5);
      const ansText = isHalf ? `${h} 點半` : `${h} 點鐘`;
      const raw = isHalf
        ? [`${h} 點半`, `${h + 1} 點半`, `${h} 點鐘`, `6 點半`]
        : [`${h} 點鐘`, `${h} 點半`, `12 點鐘`, `${h === 1 ? 2 : h - 1} 點鐘`];
      const uniqSet = new Set(raw);
      for (let fallbackH = 1; uniqSet.size < 4 && fallbackH <= 12; fallbackH++) {
        uniqSet.add(`${fallbackH} 點鐘`);
      }
      const uniq = Array.from(uniqSet).slice(0, 4);
      const opt = this.shuffleOptions({ options: uniq, answer: uniq.indexOf(ansText) });
      // tier >= 1 時隱藏文字提示，讓恩恩真正看 SVG 鐘面判斷！
      const pureVisual = tier >= 1;
      return {
        id: `twin_clk_${Date.now()}_${rand(1, 999)}`,
        subject: "數學", cat: "math_clock", tag: pureVisual ? "⏰ 看鐘挑戰" : "🔥 特訓加強", mode: "text", isReinforce: true, isExtendedSimilar: pureVisual,
        clock: { h, m: isHalf ? 30 : 0 },
        prompt: pureVisual
          ? "仔細看時鐘！現在是幾點呢？"
          : (isHalf
            ? `看看時鐘：短針在 ${h} 和 ${h + 1} 中間，長針指著 6，是幾點？`
            : `看看時鐘：短針指著 ${h}，長針指著 12，現在是幾點？`),
        speech: pureVisual
          ? "仔細看時鐘上的短針和長針，現在是幾點呢？"
          : (isHalf
            ? `看看時鐘，短針在 ${h} 和 ${h + 1} 中間，長針指著 6，現在是幾點？`
            : `看看時鐘，短針指著 ${h}，長針指著 12，現在是幾點鐘？`),
        options: opt.options, answer: opt.answer,
        hint: isHalf
          ? `長針指著 6 是「半」，短針剛過 ${h} 還沒到 ${h + 1}，所以是 ${h} 點半！`
          : `長針指著 12 就是整點，看短針指著 ${h} 就是 ${h} 點鐘！`
      };
    }
    return null;
  },

  // 判斷某題對恩恩目前而言屬於「簡單暖身信心題」還是「困難弱點／延伸挑戰題」
  isHardForEnen(q) {
    if (!q) return false;
    if (q.isExtendedSimilar) return true;
    const id = q.originId || q.id || "";
    const mistakes = saveData.mistakeByQ || {};
    const mastery = saveData.drillMastery || {};
    // 1. 遊戲裡曾經答錯過且尚未消除 → 一律算困難弱點題
    if (mistakes[id] > 0) return true;
    // 2. 延伸類似題庫一律算挑戰題
    if (String(id).startsWith("sim_")) return true;
    // 3. 實戰錯題庫裡的題目：除了數學時鐘（他原本全對當信心題）與已攻克(>=2)的題外，皆屬困難加強題！
    if (String(id).startsWith("d_")) {
      if ((mastery[id] || 0) >= 2) return false;
      if (q.cat === "math_clock") return false;
      return true;
    }
    // 4. 主線題庫中：國語考卷錯題／聽寫紅圈字／注音／L9 英語算偏難；基礎數學加減／比大小／整點時鐘算簡單暖身！
    const cat = this.classify(q);
    if (cat === "zh_exam" || cat === "zh_zhuyin") return true;
    if (q.tag && (q.tag.includes("L9") || q.tag.includes("特訓") || q.tag.includes("突破") || q.tag.includes("錯字") || q.tag.includes("進階") || q.tag.includes("挑戰"))) return true;
    if (q.subject === "國語" && q.mode === "listen") return true;
    return false;
  },

  // 取得簡單信心暖身題池（恩恩最拿手的基礎加減、比大小、整點／半點看時鐘，以及已攻克的熟練題！）
  getEasyConfidencePool(excludeIds = new Set()) {
    const mastery = saveData.drillMastery || {};
    const mistakes = saveData.mistakeByQ || {};
    const recentSet = new Set(saveData.recentAskedIds || []);
    const pool = [];
    for (const q of this.getAllQuestions()) {
      if (excludeIds.has(q.id)) continue;
      if (String(q.id).startsWith("sim_")) continue; // 延伸進階題保留給挑戰位
      if (mistakes[q.id] > 0) continue;
      const cat = this.classify(q);
      const isMasteredDrill = String(q.id).startsWith("d_") && (mastery[q.id] || 0) >= 2;
      const isStrongMath = q.subject === "數學" && (cat === "math_add" || cat === "math_sub" || cat === "math_num30" || cat === "math_clock");
      const isEasyEn = q.id === "q50" || q.id === "d_en_S" || q.id === "d_en_K";
      if (isMasteredDrill || isStrongMath || isEasyEn) {
        pool.push(q);
      }
    }
    // 先把近期未出過的暖身題排在前面，各自隨機打散讓每次暖身題都新鮮有趣
    const fresh = pool.filter(q => !recentSet.has(q.id));
    const old = pool.filter(q => recentSet.has(q.id));
    const shuffleArr = arr => {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
      }
      return arr;
    };
    return [...shuffleArr(fresh), ...shuffleArr(old)];
  },

  // 依簡單題數量動態交錯排隊（2簡單+3難 → E H E H H；1簡單+4難 → E H H H H；0簡單+5難 → H H H H H）
  interleaveEasyAndHard(easyList, hardList) {
    const out = [];
    const e = easyList.slice();
    const h = hardList.slice();
    const pattern = e.length >= 2
      ? ["E", "H", "E", "H", "H"]
      : (e.length === 1 ? ["E", "H", "H", "H", "H"] : ["H", "H", "H", "H", "H"]);
    for (const slot of pattern) {
      if (slot === "E" && e.length > 0) out.push(e.shift());
      else if (slot === "H" && h.length > 0) out.push(h.shift());
      else if (h.length > 0) out.push(h.shift());
      else if (e.length > 0) out.push(e.shift());
    }
    return out;
  },

  // 專為「⚡ 密碼特訓」組裝 5 題：依動態難度檔位（adaptiveTier）自動調整「暖身：弱點：同題型延伸新內容」配比！
  // 目標：維持每輪首次答對約 3～4 題；若答對率超過 4 題或常全對，自動換入同題型全新類似內容！
  buildDrillSet(count = 5) {
    const bank = this.getDrillBank();
    if (!bank.length) return this.buildAdaptiveSet(1);
    const mastery = saveData.drillMastery || {};
    const mistakes = saveData.mistakeByQ || {};
    const recentSet = new Set(saveData.recentAskedIds || []);
    const tier = Math.max(0, Math.min(3, Number(saveData.adaptiveTier) || 0));

    // 依動態檔位決定各槽位配比（總計 5 題）：
    // tier 0: 2 暖身 + 3 弱點 + 0 延伸（正常／剛答錯較多時穩信心）
    // tier 1: 1 暖身 + 2 弱點 + 2 延伸（答對率開始偏高，加入 2 題同題型全新類似內容）
    // tier 2: 1 暖身 + 1 弱點 + 3 延伸（持續高答對率／剛全對，大比例換上全新類似延伸題）
    // tier 3: 0 暖身 + 1 弱點 + 4 延伸（連續全對王者，幾乎全換同題型進階延伸題維持 3～4 題區間）
    const targetEasy = tier === 0 ? 2 : (tier <= 2 ? 1 : 0);
    const targetSimilar = tier === 0 ? 0 : (tier === 1 ? 2 : (tier === 2 ? 3 : 4));
    const targetWeak = Math.max(0, count - targetEasy - targetSimilar);

    const usedIds = new Set();
    const hardPicked = [];

    // 1. 先挑 targetWeak 題原本實戰弱點題（優先曾錯＞未練過＞僅對 1 次，且盡量避開剛考過的題）
    const hardScored = bank
      .filter(q => q.cat !== "math_clock")
      .map(q => {
        const mCnt = mastery[q.id] || 0;
        const wCnt = mistakes[q.id] || 0;
        const recentPenalty = recentSet.has(q.id) ? -35 : 0;
        const basePriority = (wCnt > 0 ? 100 + wCnt * 10 : 0) + (mCnt === 0 ? 50 : (mCnt === 1 ? 25 : 0)) + recentPenalty;
        return { q, score: basePriority + Math.random() * 20 };
      })
      .sort((a, b) => b.score - a.score);

    const hardBuckets = [
      item => item.q.cat === "zh_char" || item.q.cat === "zh_zhuyin",
      item => item.q.cat === "zh_exam",
      item => item.q.cat === "en_vocab"
    ];
    for (const matchFn of hardBuckets) {
      if (hardPicked.length >= targetWeak) break;
      const found = hardScored.find(item => !usedIds.has(item.q.id) && matchFn(item));
      if (found) {
        usedIds.add(found.q.id);
        hardPicked.push({
          ...this.shuffleOptions(found.q),
          originId: found.q.id,
          cat: this.classify(found.q),
          isReinforce: true
        });
      }
    }
    for (const item of hardScored) {
      if (hardPicked.length >= targetWeak) break;
      if (!usedIds.has(item.q.id)) {
        usedIds.add(item.q.id);
        hardPicked.push({
          ...this.shuffleOptions(item.q),
          originId: item.q.id,
          cat: this.classify(item.q),
          isReinforce: true
        });
      }
    }

    // 2. 依現有多元題型抽出 targetSimilar 題「同題型全新不同內容類似延伸題」！
    if (targetSimilar > 0) {
      const catRotation = ["zh_char", "zh_zhuyin", "zh_exam", "math_clock", "en_vocab", "math_add", "math_sub", "math_num30"];
      // 洗散題型輪盤，並把最近錯過的題型優先排前面，確保每輪多元又精準！
      for (let i = catRotation.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = catRotation[i]; catRotation[i] = catRotation[j]; catRotation[j] = tmp;
      }
      const weakCats = Object.entries(mistakes).length > 0
        ? Object.entries(saveData.mistakeByCat || {}).filter(([, c]) => c > 0).sort((a, b) => b[1] - a[1]).map(([k]) => k)
        : [];
      const orderedCats = Array.from(new Set([...weakCats, ...catRotation]));

      let simAdded = 0;
      for (const cat of orderedCats) {
        if (simAdded >= targetSimilar) break;
        const simQ = this.pickSimilarNewQuestion(cat, usedIds, tier);
        if (simQ) {
          usedIds.add(simQ.originId || simQ.id);
          hardPicked.push(simQ);
          simAdded++;
        }
      }
    }

    // 3. 若挑戰題不足則從弱點庫補齊
    for (const item of hardScored) {
      if (hardPicked.length >= count - targetEasy) break;
      if (!usedIds.has(item.q.id)) {
        usedIds.add(item.q.id);
        hardPicked.push({
          ...this.shuffleOptions(item.q),
          originId: item.q.id,
          cat: this.classify(item.q),
          isReinforce: true
        });
      }
    }

    // 4. 依 targetEasy 挑 0～2 題簡單信心暖身題
    const easyPicked = [];
    if (targetEasy > 0) {
      const easyPool = this.getEasyConfidencePool(usedIds);
      const clockEasy = easyPool.find(q => this.classify(q) === "math_clock");
      if (clockEasy && easyPicked.length < targetEasy) {
        usedIds.add(clockEasy.id);
        easyPicked.push({
          ...this.shuffleOptions(clockEasy),
          originId: clockEasy.id,
          cat: this.classify(clockEasy),
          tag: "🌟 暖身暖手",
          isReinforce: false
        });
      }
      for (const eq of easyPool) {
        if (easyPicked.length >= targetEasy) break;
        if (!usedIds.has(eq.id)) {
          usedIds.add(eq.id);
          easyPicked.push({
            ...this.shuffleOptions(eq),
            originId: eq.id,
            cat: this.classify(eq),
            tag: "🌟 暖身暖手",
            isReinforce: false
          });
        }
      }
    }

    return this.interleaveEasyAndHard(easyPicked, hardPicked);
  },

  // 依據歷史錯題、恩恩真實作業弱點庫與「動態答對率檔位」，智慧組裝本大關 5 題！
  // 當答對率超過 4 題或一直全對時，會依據本大關現有題型自動抽換成全新類似內容，維持約答對 3～4 題！
  buildAdaptiveSet(stageNum) {
    const cfg = CAMPAIGN_STAGES[Math.max(0, Math.min(CAMPAIGN_STAGES.length - 1, stageNum - 1))];
    const baseQs = cfg.questions.map(q => ({ ...this.shuffleOptions(q), originId: q.id, cat: this.classify(q), isReinforce: false }));
    const tier = Math.max(0, Math.min(3, Number(saveData.adaptiveTier) || 0));
    const recentSet = new Set(saveData.recentAskedIds || []);

    const wrongQEntries = Object.entries(saveData.mistakeByQ || {})
      .filter(([, cnt]) => cnt > 0)
      .sort((a, b) => b[1] - a[1]);
    const wrongCatEntries = Object.entries(saveData.mistakeByCat || {})
      .filter(([, cnt]) => cnt > 0)
      .sort((a, b) => b[1] - a[1]);

    const allQs = this.getAllQuestions();
    const drillBank = this.getDrillBank();
    const mastery = saveData.drillMastery || {};
    const unmasteredDrills = drillBank.filter(dq => (mastery[dq.id] || 0) < 2 && dq.cat !== "math_clock");

    const usedIds = new Set(baseQs.slice(0, 3).map(q => q.id));
    const result = baseQs.slice();

    // 加強位 1（索引 3）：優先派出「遊戲曾答錯的題」；否則派 1 題恩恩真實作業／考卷／L9 尚未攻克的弱點題！
    const comebackEntry = wrongQEntries.find(([qid]) => !usedIds.has(qid));
    if (comebackEntry) {
      const orig = allQs.find(q => q.id === comebackEntry[0]);
      if (orig) {
        const cat = this.classify(orig);
        const twin = (orig.subject === "數學" && Math.random() < 0.5) ? this.generateMathTwin(cat, tier) : null;
        const chosen = twin
          ? { ...twin, originId: orig.id, tag: "🔥 特訓加強", isReinforce: true }
          : { ...this.shuffleOptions(orig), originId: orig.id, cat, tag: "🔥 特訓加強", isReinforce: true };
        result[3] = chosen;
        usedIds.add(orig.id);
      }
    } else if (unmasteredDrills.length > 0) {
      const freshPool = unmasteredDrills.filter(dq => !usedIds.has(dq.id) && !recentSet.has(dq.id));
      const pool = freshPool.length > 0 ? freshPool : unmasteredDrills.filter(dq => !usedIds.has(dq.id));
      if (pool.length > 0) {
        const pick = pool[Math.floor(Math.random() * pool.length)];
        result[3] = { ...this.shuffleOptions(pick), originId: pick.id, cat: this.classify(pick), tag: "🔥 實戰特訓", isReinforce: true };
        usedIds.add(pick.id);
      }
    }

    // 加強位 2（索引 4）：若某弱點累計錯 >= 2 次就派同類特訓；否則偶數大關補 1 題實戰弱點、奇數大關保留本關英語
    const topCatEntry = wrongCatEntries[0];
    if (topCatEntry && (topCatEntry[1] >= 2 || wrongQEntries.length >= 2)) {
      const weakCat = topCatEntry[0];
      let drillQ = this.generateMathTwin(weakCat, tier);
      if (!drillQ) {
        const sameCatPool = allQs.filter(q => this.classify(q) === weakCat && !usedIds.has(q.id));
        const freshSame = sameCatPool.filter(q => !recentSet.has(q.id));
        const usePool = freshSame.length > 0 ? freshSame : sameCatPool;
        if (usePool.length > 0) {
          const picked = usePool[Math.floor(Math.random() * usePool.length)];
          drillQ = { ...this.shuffleOptions(picked), originId: picked.id, cat: weakCat, tag: "⚡ 弱點突破", isReinforce: true };
        }
      } else {
        drillQ.tag = "⚡ 弱點突破";
      }
      if (drillQ) {
        result[4] = drillQ;
        usedIds.add(drillQ.originId || drillQ.id);
      }
    } else if (unmasteredDrills.length > 0 && stageNum % 2 === 0) {
      const freshPool = unmasteredDrills.filter(dq => !usedIds.has(dq.id) && !recentSet.has(dq.id));
      const pool = freshPool.length > 0 ? freshPool : unmasteredDrills.filter(dq => !usedIds.has(dq.id));
      if (pool.length > 0) {
        const pick = pool[Math.floor(Math.random() * pool.length)];
        result[4] = { ...this.shuffleOptions(pick), originId: pick.id, cat: this.classify(pick), tag: "⚡ 弱點突破", isReinforce: true };
        usedIds.add(pick.id);
      }
    }

    // 🚀 動態難度延伸替換：當 tier >= 1（答對率超過 4 題或一直全對）時，
    // 依照本大關現有題型，自動把指定數量的題目升級換成「同題型全新不同內容的類似延伸題」！
    if (tier >= 1) {
      // tier 1 換 2 題類似新內容、tier 2 換 3 題、tier 3 換 4 題（優先替換原本偏簡單的題位！）
      const replaceCount = tier === 1 ? 2 : (tier === 2 ? 3 : 4);
      const replaceOrder = [0, 2, 1, 4, 3].sort((a, b) => {
        const hardA = this.isHardForEnen(result[a]) ? 1 : 0;
        const hardB = this.isHardForEnen(result[b]) ? 1 : 0;
        return hardA - hardB; // 先把最容易秒殺的題位換成同題型延伸新內容！
      });
      let replaced = 0;
      for (const slotIdx of replaceOrder) {
        if (replaced >= replaceCount) break;
        const targetCat = this.classify(result[slotIdx]);
        const simQ = this.pickSimilarNewQuestion(targetCat, usedIds, tier);
        if (simQ) {
          usedIds.add(simQ.originId || simQ.id);
          result[slotIdx] = simQ;
          replaced++;
        }
      }
    }

    // 依動態檔位決定最少保留幾題暖身信心題：tier 0 保留 2 題、tier 1～2 保留 1 題、tier 3 可 0 題全進階！
    const minEasy = tier === 0 ? 2 : (tier <= 2 ? 1 : 0);
    let easyGroup = result.filter(q => !this.isHardForEnen(q));
    let hardGroup = result.filter(q => this.isHardForEnen(q));

    // 若暖身題少於 minEasy，從暖身池補回，避免恩恩過度挫敗（優先換掉非延伸的舊題，保留剛抽好的延伸類似新題！）
    if (easyGroup.length < minEasy) {
      const curIds = new Set(result.map(q => q.originId || q.id));
      const extras = this.getEasyConfidencePool(curIds);
      while (easyGroup.length < minEasy && hardGroup.length > (5 - minEasy) && extras.length > 0) {
        const nonExtIdx = hardGroup.findIndex(q => !q.isExtendedSimilar);
        if (nonExtIdx !== -1) hardGroup.splice(nonExtIdx, 1);
        else hardGroup.pop();
        const eq = extras.shift();
        easyGroup.push({ ...this.shuffleOptions(eq), originId: eq.id, cat: this.classify(eq), tag: "🌟 暖身暖手", isReinforce: false });
      }
    }
    // 反之若 tier >= 1 且簡單題還是太多（超過 minEasy），把多出來的簡單題直接換成同題型全新類似延伸題！
    if (tier >= 1 && easyGroup.length > minEasy) {
      const curIds = new Set(result.map(q => q.originId || q.id));
      while (easyGroup.length > minEasy) {
        const dropped = easyGroup.pop();
        const simQ = this.pickSimilarNewQuestion(this.classify(dropped), curIds, tier);
        if (simQ) {
          curIds.add(simQ.originId || simQ.id);
          hardGroup.push(simQ);
        } else {
          easyGroup.push(dropped);
          break;
        }
      }
    }

    return this.interleaveEasyAndHard(easyGroup, hardGroup);
  },

  // 給家長控制台顯示的動態難度自適應狀態與近期首答平均
  getAdaptiveStatusText() {
    const tier = Math.max(0, Math.min(3, Number(saveData.adaptiveTier) || 0));
    const labels = ["Lv.0 標準暖身（2簡3挑）", "Lv.1 輕度延伸（1簡4挑）", "Lv.2 進階延伸（多換新題）", "Lv.3 挑戰模式（全延伸新題）"];
    const scores = Array.isArray(saveData.recentRoundScores) ? saveData.recentRoundScores : [];
    if (!scores.length) return `${labels[tier]}｜尚無完賽紀錄`;
    const avg = (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1);
    return `${labels[tier]}｜近${scores.length}輪首答平均 ${avg}/5 題`;
  },

  // 給家長控制台顯示的實戰錯題特訓攻克進度
  getDrillProgressText() {
    const bank = this.getDrillBank();
    if (!bank.length) return "尚未載入特訓題庫";
    const mastery = saveData.drillMastery || {};
    const done = bank.filter(q => (mastery[q.id] || 0) >= 2).length;
    const practicing = bank.filter(q => (mastery[q.id] || 0) === 1).length;
    return `已攻克 ${done} / ${bank.length} 題（熟悉中 ${practicing} 題）`;
  },

  // 給家長控制台顯示的常錯弱點排行榜摘要
  getParentSummaryText() {
    const entries = Object.entries(saveData.mistakeByCat || {})
      .filter(([, cnt]) => cnt > 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);
    if (!entries.length) return "🌟 目前全對超棒，尚無常錯弱點";
    return entries
      .map(([cat, cnt]) => `${WEAKNESS_CAT_LABELS[cat] || cat}（錯${cnt}次）`)
      .join("｜");
  }
};

// -------------------- 15.8 每 5 關 5 題全對通關＋進化神槍控制器（含「⚡ 密碼特訓」與 SVG 時鐘圖解） --------------------
const QuizController = {
  stageNum: 1,
  completedWave: 1,
  previewMode: false,
  drillMode: false,
  waveQuizMode: false,          // true 代表「每過 1 小關」的單題國／英／數過關挑戰！
  questions: [],
  queue: [],
  missedSet: new Set(),
  firstPassWrongSet: new Set(), // 紀錄本輪第一趟裡曾經答錯的題號，用來計算「首次答對率」做動態調難！
  recordedWrongInPass: new Set(),
  masteredSet: new Set(),
  isReviewPass: false,
  locked: false,

  // 繪製超清晰可愛的 SVG 類比時鐘（短紅針看幾點、長藍針看幾分，半點自動落在兩數字正中間！）
  renderClockSVG(h, m) {
    const hour12 = ((h % 12) + 12) % 12;
    const minAngle = (m / 60) * 360;
    const hourAngle = (hour12 + m / 60) * 30;
    let ticks = "";
    let nums = "";
    for (let i = 1; i <= 12; i++) {
      const rad = ((i * 30) - 90) * Math.PI / 180;
      const x1 = 100 + Math.cos(rad) * 76;
      const y1 = 100 + Math.sin(rad) * 76;
      const x2 = 100 + Math.cos(rad) * 84;
      const y2 = 100 + Math.sin(rad) * 84;
      const nx = 100 + Math.cos(rad) * 62;
      const ny = 100 + Math.sin(rad) * 62 + 6;
      ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#3b4d7a" stroke-width="${i % 3 === 0 ? 3.5 : 2}" stroke-linecap="round"/>`;
      nums += `<text x="${nx.toFixed(1)}" y="${ny.toFixed(1)}" text-anchor="middle" font-size="${i % 3 === 0 ? 17 : 14}" font-weight="900" fill="${i === 12 || i === 6 ? "#d9480f" : "#1f2b56"}">${i}</text>`;
    }
    return `
      <svg class="quiz-clock-svg" viewBox="0 0 200 200" aria-label="時鐘圖示">
        <circle cx="100" cy="100" r="92" fill="#ffd54f" stroke="#ff9f1c" stroke-width="6"/>
        <circle cx="100" cy="100" r="84" fill="#fffdf6"/>
        ${ticks}
        ${nums}
        <!-- 長針（藍色分針：指 12 是整點、指 6 是半點） -->
        <g transform="rotate(${minAngle} 100 100)">
          <line x1="100" y1="106" x2="100" y2="30" stroke="#1c7ed6" stroke-width="6" stroke-linecap="round"/>
          <polygon points="100,20 93,34 107,34" fill="#1c7ed6"/>
        </g>
        <!-- 短針（紅色時針：指幾就是幾點） -->
        <g transform="rotate(${hourAngle} 100 100)">
          <line x1="100" y1="106" x2="100" y2="52" stroke="#e03131" stroke-width="9" stroke-linecap="round"/>
          <polygon points="100,42 91,58 109,58" fill="#e03131"/>
        </g>
        <circle cx="100" cy="100" r="8" fill="#1f2b56" stroke="#ffd54f" stroke-width="3"/>
      </svg>
    `;
  },

  // 啟動首頁「⚡ 密碼特訓」5 題實戰錯題挑戰（全對立刻送 +8 把金鑰匙＋40 經驗值！）
  startDrill() {
    if (PlayTimer.isTimeUp()) {
      triggerDailyTimeUp();
      return;
    }
    this.stageNum = getStageByWave(saveData.campaignWave).stage;
    this.previewMode = false;
    this.drillMode = true;
    this.waveQuizMode = false;
    this.questions = WeaknessEngine.buildDrillSet(5);
    this.queue = [0, 1, 2, 3, 4];
    this.missedSet = new Set();
    this.firstPassWrongSet = new Set();
    this.recordedWrongInPass = new Set();
    this.masteredSet = new Set();
    this.isReviewPass = false;
    this.locked = false;

    gameState = "quiz";
    touchFiring = false;
    mouse.down = false;
    resetJoyVisual();
    Object.keys(keysPressed).forEach(k => { keysPressed[k] = false; });
    touchControls.classList.add("hidden");
    bossBarWrap.classList.add("hidden");
    lobbyOverlay.classList.add("hidden");
    parentOverlay.classList.add("hidden");

    EnergyMusicPlayer.setDucking(true);
    SoundFX.buy();

    quizOverlay.classList.remove("hidden");
    this.renderCurrent();
  },

  // 啟動每一小關（第 1～4、6～9…關）的 1 題國／英／數選擇題（答對就過關進下一關，答錯強制換位複習！）
  startSingleWave(waveNum) {
    const cfg = getStageByWave(waveNum);
    this.stageNum = cfg.stage;
    this.completedWave = waveNum;
    this.previewMode = false;
    this.drillMode = false;
    this.waveQuizMode = true;
    this.questions = [WeaknessEngine.buildSingleWaveQuestion(waveNum)];
    this.queue = [0];
    this.missedSet = new Set();
    this.firstPassWrongSet = new Set();
    this.recordedWrongInPass = new Set();
    this.masteredSet = new Set();
    this.isReviewPass = false;
    this.locked = false;

    gameState = "quiz";
    touchFiring = false;
    mouse.down = false;
    resetJoyVisual();
    Object.keys(keysPressed).forEach(k => { keysPressed[k] = false; });
    touchControls.classList.add("hidden");
    bossBarWrap.classList.add("hidden");
    lobbyOverlay.classList.add("hidden");
    parentOverlay.classList.add("hidden");

    // 答題時自動暫停背景音樂，讓恩恩專心看題與聽朗讀！
    EnergyMusicPlayer.setDucking(true);
    SoundFX.buy();

    quizOverlay.classList.remove("hidden");
    this.renderCurrent();
  },

  // 啟動指定大關的 5 題闖關挑戰（自動結合恩恩常錯弱點智慧組題！）
  start(stageNum, previewMode = false) {
    const cfg = CAMPAIGN_STAGES[Math.max(0, Math.min(CAMPAIGN_STAGES.length - 1, stageNum - 1))];
    this.stageNum = cfg.stage;
    this.previewMode = previewMode;
    this.drillMode = false;
    this.waveQuizMode = false;
    this.questions = previewMode ? cfg.questions.map(q => ({ ...WeaknessEngine.shuffleOptions(q) })) : WeaknessEngine.buildAdaptiveSet(cfg.stage);
    this.queue = [0, 1, 2, 3, 4];
    this.missedSet = new Set();
    this.firstPassWrongSet = new Set();
    this.recordedWrongInPass = new Set();
    this.masteredSet = new Set();
    this.isReviewPass = false;
    this.locked = false;

    gameState = "quiz";
    touchFiring = false;
    mouse.down = false;
    resetJoyVisual();
    Object.keys(keysPressed).forEach(k => { keysPressed[k] = false; });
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
    const total = this.questions.length || 5;
    for (let i = 0; i < total; i++) {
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

    const total = this.questions.length || 5;
    const titleEl = document.getElementById("quizStageTitle");
    titleEl.innerHTML = toZhuyinHTML(this.previewMode
      ? `🧪 預覽｜第 ${this.stageNum} 大關`
      : (this.waveQuizMode
        ? (this.isReviewPass ? `💪 第 ${this.completedWave} 關再確認！` : `⚡ 第 ${this.completedWave} 關過關題`)
        : (this.drillMode
          ? (this.isReviewPass ? "💪 特訓再確認！" : `⚡ 密碼特訓（${this.masteredSet.size}/${total}）`)
          : (this.isReviewPass ? "💪 再確認一次！" : `⚡ 第 ${this.stageNum} 大關密碼（${this.masteredSet.size}/${total}）`))));

    const subIcon = q.subject === "數學" ? "📐" : (q.subject === "國語" ? "📖" : "🔤");
    setZyText("quizSubjectBadge", `${subIcon} ${q.subject}`);
    setZyText("quizUnitTag", q.tag);

    // 底部提示語依模式切換（小關強調答對進下一關、特訓強調賺金鑰匙、每 5 關大關強調進化神槍！）
    const footerNote = document.querySelector(".quiz-footer-note");
    if (footerNote) {
      footerNote.innerHTML = toZhuyinHTML(this.waveQuizMode
        ? "⚡ 答對立刻進下一關＋送 2 把金鑰匙！"
        : (this.drillMode
          ? "🔑 全對立刻拿 +8 把金鑰匙！"
          : "⚡ 全對就進化神槍＋換新歌！"));
    }

    // 數學時鐘題自動顯示可愛 SVG 類比時鐘圖示！
    const clkWrap = document.getElementById("quizClockWrap");
    if (clkWrap) {
      if (q.clock && typeof q.clock.h === "number") {
        clkWrap.innerHTML = this.renderClockSVG(q.clock.h, q.clock.m || 0);
        clkWrap.classList.remove("hidden");
      } else {
        clkWrap.innerHTML = "";
        clkWrap.classList.add("hidden");
      }
    }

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
    // 若這題是「聽音挑國字／挑詞語」「改錯字」「挑注音」或「英語」，選項不標注音避免破梗；其他觀念／閱讀／數學題加注音更好懂！
    const hideOptZy = q.subject === "英語" || q.mode === "listen" || q.prompt.includes("國字") || q.prompt.includes("注音") || q.prompt.includes("改錯字");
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

      // 若本次沒先猜錯就直接答對，計為正式掌握並消減錯題紀錄！
      if (!this.missedSet.has(qIdx)) {
        this.masteredSet.add(qIdx);
        if (!this.previewMode) {
          WeaknessEngine.recordMastery(q);
          saveData.totalAnsweredCorrect = (saveData.totalAnsweredCorrect || 0) + 1;
          persistSave();
        }
      }

      fb.innerHTML = toZhuyinHTML(q.isReinforce && !this.missedSet.has(qIdx)
        ? "🌟 特訓突破成功！你變強啦！"
        : "🎉 答對了！超棒！");
      fb.className = "quiz-feedback-box ok";
      this.renderDots();

      setTimeout(() => {
        this.queue.shift();
        if (this.queue.length === 0) {
          // 檢查還有沒有剛剛答錯過需要再確認一次的題目，確保每題全部真正答對！
          const remaining = this.questions.map((_, i) => i).filter(i => !this.masteredSet.has(i));
          if (remaining.length > 0) {
            this.isReviewPass = true;
            this.missedSet.clear();
            // 🔁 同輪答錯複習強化：100% 強制將每一題複習題的正確答案切換到與上次不同的按鈕位置！
            // 例如原本答案在第 2 個，複習時一定會換到第 1、3 或 4 個，徹底避免小朋友背位置過關！
            remaining.forEach(idx => {
              const prevQ = this.questions[idx];
              if (prevQ) {
                this.questions[idx] = WeaknessEngine.shuffleOptionsAvoidIndex(prevQ, prevQ.answer);
              }
            });
            // 若待複習題目 >= 2 題，順手洗散複習順序，讓孩子真正看題思考！
            for (let i = remaining.length - 1; i > 0; i--) {
              const j = Math.floor(Math.random() * (i + 1));
              const tmp = remaining[i]; remaining[i] = remaining[j]; remaining[j] = tmp;
            }
            this.queue = remaining;
            this.renderCurrent();
            const fb2 = document.getElementById("quizFeedbackBox");
            fb2.innerHTML = toZhuyinHTML(this.waveQuizMode
              ? "💪 換個位置再確認一次就過關！"
              : `💪 再答對 ${remaining.length} 題就全過關拿神槍！`);
            fb2.className = "quiz-feedback-box hint";
          } else {
            this.finishStageQuiz();
          }
        } else {
          this.renderCurrent();
        }
      }, 650);
    } else {
      // 答錯時溫柔鼓勵＋記錄到弱點錯題本，後面關卡自動加強出題！
      SoundFX.hurt();
      btnEl.classList.add("wrong");
      btnEl.disabled = true;
      this.missedSet.add(qIdx);
      // 記錄本輪第一趟是否答錯過（計算該輪首次答對率，供動態調控難度使用）
      if (!this.isReviewPass) {
        this.firstPassWrongSet.add(qIdx);
      }
      if (!this.previewMode && !this.recordedWrongInPass.has(qIdx)) {
        this.recordedWrongInPass.add(qIdx);
        WeaknessEngine.recordMistake(q);
      }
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

    // 每一小關（1 題模式）答對過關：獎勵 +2 把金鑰匙＋15 經驗值，直接無縫恢復音樂進入下一關！
    if (this.waveQuizMode) {
      this.waveQuizMode = false;
      const firstTryRight = this.firstPassWrongSet.size === 0;
      WeaknessEngine.recordSingleWaveQuestion(firstTryRight, this.questions[0]);
      saveData.keys += 2;
      sessionKeys += 2;
      const nextWave = Math.min(50, this.completedWave + 1);
      saveData.campaignWave = nextWave;
      persistSave();
      EnergyMusicPlayer.setDucking(false);
      SoundFX.buy();
      resetJoyVisual();
      touchFiring = false;
      mouse.down = false;
      touchControls.classList.toggle("hidden", !touchEnabled);
      gameState = "playing";
      _renderedIdleOnce = false;
      if (player) {
        spawnFloatingText(player.x, player.y - 45, "🎉 答對過關 +2 🔑！", "#38ef7d", 22);
      }
      startWave(nextWave);
      gainXp(15);
      return;
    }

    // 🎯 紀錄本輪 5 題的「首次答對題數」，自動依答對率升／降後續題目動態難度與同題型換新內容！
    const totalCount = this.questions.length || 5;
    const firstTryCorrect = Math.max(0, totalCount - this.firstPassWrongSet.size);
    WeaknessEngine.recordRoundPerformance(firstTryCorrect, this.questions);

    // 首頁「⚡ 密碼特訓」全對完賽：直接獎勵 +8 把金鑰匙 ＋ 40 經驗值並回首頁！
    if (this.drillMode) {
      this.drillMode = false;
      saveData.keys += 8;
      gainXp(40);
      persistSave();
      EnergyMusicPlayer.setDucking(false);
      SoundFX.buy();
      backToLobby();
      showBanner("🔥 密碼特訓全對！獲得 +8 把金鑰匙！", 3.0);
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

    // 解鎖下一大關新常駐進化武器（若已擁有或本關無新武器，則自動幫目前最需要強化的常駐武器免費 ＋1 級超進化！）
    const newGun = getGunById(nextStage.gunId);
    ensureEvoWeaponsDefaults();
    let evoHeadline = `${newGun.icon} ${newGun.name}`;
    if (nextStage.unlockWeapon) {
      const def = SURVIVOR_WEAPON_DEFS.find(d => d.id === nextStage.unlockWeapon);
      if (def) {
        const curLv = saveData.evoWeapons[def.id] || 0;
        const nextLv = Math.min(def.maxLv, curLv + 1);
        saveData.evoWeapons[def.id] = nextLv;
        evoHeadline = curLv === 0 ? `🆕 ${def.icon} ${def.name} Lv.1` : `${def.icon} ${def.name} 進化 Lv.${nextLv}`;
      }
    } else {
      const upTarget = SURVIVOR_WEAPON_DEFS.find(d => (saveData.evoWeapons[d.id] || 0) > 0 && (saveData.evoWeapons[d.id] || 0) < d.maxLv);
      if (upTarget) {
        const nextLv = (saveData.evoWeapons[upTarget.id] || 0) + 1;
        saveData.evoWeapons[upTarget.id] = nextLv;
        evoHeadline = `${upTarget.icon} ${upTarget.name} 進化 Lv.${nextLv}`;
      }
    }
    persistSave();
    setZyText("evolveStageHeading", `第 ${nextStage.stage} 大關・${nextMap.icon} ${nextMap.name}`);
    setZyText("evolveGunName", evoHeadline);
    setZyText("evolvePerkBadge", `✨ ${nextStage.stagePerk || "⚡ 全武器火力升級"}`);
    setZyText("evolveMusicBadge", `🎵 新歌：${nextStage.music.title}`);
    setZyText("evolveMonsterBadge", `👾 大怪潮來囉，開割！`);

    const c = document.getElementById("evolveGunCanvas");
    if (c) {
      const cctx = c.getContext("2d");
      cctx.clearRect(0, 0, c.width, c.height);
      cctx.save();
      cctx.translate(92, 46);
      drawWeaponShape(cctx, newGun, true, 2.5);
      cctx.restore();
    }

    // 答題全對完成：在進入武器進化慶祝畫面時先恢復音樂！
    EnergyMusicPlayer.setDucking(false);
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
    resetJoyVisual();
    touchFiring = false;
    mouse.down = false;
    Object.keys(keysPressed).forEach(k => { keysPressed[k] = false; });
    touchControls.classList.toggle("hidden", !touchEnabled);
    gameState = "playing";
    _renderedIdleOnce = false;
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
    const weakEl = document.getElementById("parentWeaknessInfo");
    if (weakEl) weakEl.textContent = WeaknessEngine.getParentSummaryText();
    const adaptiveEl = document.getElementById("parentAdaptiveInfo");
    if (adaptiveEl) adaptiveEl.textContent = WeaknessEngine.getAdaptiveStatusText();
    const drillEl = document.getElementById("parentDrillInfo");
    if (drillEl) drillEl.textContent = WeaknessEngine.getDrillProgressText();
    EnergyMusicPlayer.updateUI();
    this.renderMusicList();
  },

  // 渲染 10 大關本機完整歌檔狀態（讓媽媽一目了然哪幾關已匯入完整 MP3／M4A！）
  renderMusicList() {
    const listEl = document.getElementById("parentMusicList");
    if (!listEl) return;
    listEl.innerHTML = "";
    CAMPAIGN_STAGES.forEach(st => {
      const localName = LocalMusicVault.names[st.stage];
      const row = document.createElement("div");
      row.className = `pm-row ${localName ? "has-local" : ""}`;
      row.innerHTML = `
        <div class="pm-info">
          <div class="pm-stage">第 ${st.stage} 大關・${st.music.title}</div>
          <div class="pm-status">${localName ? `✅ 已匯入完整原曲：${localName}` : "🎵 恩恩清單原唱無縫串播中"}</div>
        </div>
        <div class="pm-btns">
          <button type="button" class="pm-mini-btn pm-pick" data-stage="${st.stage}">📂 選檔</button>
          ${localName ? `<button type="button" class="pm-mini-btn pm-del" data-stage="${st.stage}">🗑️</button>` : ""}
        </div>
      `;
      row.querySelector(".pm-pick").addEventListener("click", () => {
        pendingSingleStage = st.stage;
        const inp = document.getElementById("inputSingleMusic");
        if (inp) { inp.value = ""; inp.click(); }
      });
      const delBtn = row.querySelector(".pm-del");
      if (delBtn) {
        delBtn.addEventListener("click", async () => {
          await LocalMusicVault.removeTrack(st.stage);
          SoundFX.pop();
          this.renderMusicList();
          EnergyMusicPlayer.updateUI();
        });
      }
      listEl.appendChild(row);
    });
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

// HUD 數值變更快取：只在數值真的改變時才更新 DOM，消除每秒 60 次無謂重排卡頓！
const _lastHudState = {
  hpPct: -1, hpText: "", level: -1, xpPct: -1, keys: -1, score: -1,
  p1Score: -1, p2Score: -1, vsSec: -1, dashPct: -1, hasNearEnemy: null
};

function updateHudNumbers() {
  if (!player) return;
  const hpPct = Math.round(Math.max(0, (player.hp / player.maxHp) * 100));
  if (_lastHudState.hpPct !== hpPct) {
    _lastHudState.hpPct = hpPct;
    hpBarFill.style.width = `${hpPct}%`;
  }
  const hpStr = `${Math.ceil(player.hp)}/${player.maxHp}`;
  if (_lastHudState.hpText !== hpStr) {
    _lastHudState.hpText = hpStr;
    hpText.textContent = hpStr;
  }
  if (_lastHudState.level !== saveData.level) {
    _lastHudState.level = saveData.level;
    hudLevel.textContent = `Lv.${saveData.level}`;
  }
  const xpPct = Math.round(Math.min(100, (saveData.xp / getXpToNextLevel(saveData.level)) * 100));
  if (_lastHudState.xpPct !== xpPct) {
    _lastHudState.xpPct = xpPct;
    hudXpFill.style.width = `${xpPct}%`;
  }
  if (_lastHudState.keys !== saveData.keys) {
    _lastHudState.keys = saveData.keys;
    hudKeys.textContent = saveData.keys;
  }
  if (_lastHudState.score !== score) {
    _lastHudState.score = score;
    hudScore.textContent = score;
  }
  if (gameMode === "vs") {
    if (_lastHudState.p1Score !== p1Score) {
      _lastHudState.p1Score = p1Score;
      vsP1Score.textContent = p1Score;
    }
    if (_lastHudState.p2Score !== p2Score) {
      _lastHudState.p2Score = p2Score;
      vsP2Score.textContent = p2Score;
    }
    const vsSec = Math.ceil(vsTimeLeft);
    if (_lastHudState.vsSec !== vsSec) {
      _lastHudState.vsSec = vsSec;
      vsTimerEl.textContent = `${vsSec}s`;
    }
  }

  const dashRatio = player.dashCd <= 0 ? 1 : 1 - player.dashCd / player.dashMaxCd;
  const dashPct = Math.round(Math.max(0, Math.min(100, dashRatio * 100)));
  if (_lastHudState.dashPct !== dashPct) {
    _lastHudState.dashPct = dashPct;
    dashBarFill.style.width = `${dashPct}%`;
  }

  // 近怪閃光提醒：僅在狀態切換時才更新 classList，避免每幀觸發樣式重算
  const hasNearEnemy = player.activeSlot === "gun" && enemies.some(e => Math.hypot(e.x - player.x, e.y - player.y) < 165);
  if (_lastHudState.hasNearEnemy !== hasNearEnemy) {
    _lastHudState.hasNearEnemy = hasNearEnemy;
    const switchBtn = document.getElementById("btnTouchSwitch");
    if (switchBtn) switchBtn.classList.toggle("near-enemy-pulse", hasNearEnemy);
    slotMelee.classList.toggle("near-enemy-pulse", hasNearEnemy);
  }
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

  // 【第 10 大關】👑 王者彩虹光環（環繞小英雄閃閃發光！）
  if (hero === player && gameMode === "solo" && wave >= 46) {
    const hue = (Date.now() / 5) % 360;
    ctx.save();
    ctx.strokeStyle = `hsl(${hue}, 95%, 65%)`;
    ctx.lineWidth = 4;
    ctx.setLineDash([12, 8]);
    ctx.rotate(Date.now() * 0.003);
    ctx.beginPath(); ctx.arc(0, 0, hero.radius + 24, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  // 【第 8 大關起】🛡️ 星際能量透明護盾光罩！
  if (hero === player && gameMode === "solo" && wave >= 36 && stagePerkState.shieldReady) {
    const p = 0.65 + 0.35 * Math.sin(Date.now() * 0.008);
    ctx.save();
    ctx.fillStyle = `rgba(77, 238, 234, ${0.14 + p * 0.1})`;
    ctx.strokeStyle = `rgba(140, 250, 255, ${0.65 + p * 0.35})`;
    ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(0, 0, hero.radius + 17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  // 【武器 2：🌀 旋風守護電球】依進化等級 Lv.1～8 畫出真實 1～8 顆高速公轉電漿球！
  const orbLvDraw = (hero === player && gameMode === "solo" && saveData.evoWeapons) ? (saveData.evoWeapons.orbs || 0) : 0;
  if (orbLvDraw > 0) {
    const orbCnt = Math.min(8, orbLvDraw);
    const orbitR = 72 + Math.min(26, orbLvDraw * 3);
    for (let k = 0; k < orbCnt; k++) {
      const ang = stagePerkState.orbAngle + (Math.PI * 2 / orbCnt) * k;
      const ox = Math.cos(ang) * orbitR;
      const oy = Math.sin(ang) * orbitR;
      ctx.fillStyle = k % 2 === 0 ? "rgba(77, 238, 234, 0.34)" : "rgba(255, 213, 79, 0.34)";
      ctx.beginPath(); ctx.arc(ox, oy, 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = k % 2 === 0 ? "#4deeea" : "#ffd54f";
      ctx.beginPath(); ctx.arc(ox, oy, 9.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(ox - 2, oy - 2, 3.5, 0, Math.PI * 2); ctx.fill();
    }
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

  // 優先使用高解析透明 PNG 精靈圖（徹底拔除耗死平板 CPU 的 ctx.filter，改用純 GPU 高速閃光環，30 隻怪海照樣 60fps！）
  if (spriteImg && spriteImg.complete && spriteImg.naturalWidth > 0) {
    ctx.save();
    ctx.rotate(tilt);
    const faceLeft = !isMascot && Math.cos(lookAng) < 0;
    if (faceLeft) ctx.scale(-1, 1);

    const drawSize = isMascot ? r * 2.75 : r * 2.55;
    ctx.drawImage(spriteImg, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
    ctx.restore();

    // 命中閃白／冰凍緩速改用超輕量半透明亮環（比 ctx.filter 快 20 倍！）
    if (!isMascot && e.hitFlash > 0) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
      ctx.beginPath(); ctx.arc(0, 0, r * 0.95, 0, Math.PI * 2); ctx.fill();
    } else if (!isMascot && e.slowTimer > 0) {
      ctx.strokeStyle = "#7ee8ff";
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 0, r * 1.02, 0, Math.PI * 2); ctx.stroke();
    }

    // 魔王專屬發光皇冠與底部名牌（小怪不每幀跑 measureText 畫文字名牌，省下大量排版效能！）
    if (!isMascot && e.type === "boss") {
      ctx.font = "30px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("👑", 0, -r * 1.25);
      if (e.poppyLabel) {
        ctx.font = '800 13px "Microsoft JhengHei", sans-serif';
        ctx.fillStyle = "rgba(0,0,0,0.65)";
        ctx.fillRect(-52, r + 8, 104, 20);
        ctx.fillStyle = "#fff8d6";
        ctx.fillText(e.poppyLabel, 0, r + 22);
      }
    }
    if (!isMascot && e.hp < e.maxHp && e.type !== "boss") {
      const bw = r * 1.9;
      ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.fillRect(-bw / 2, -r * 1.18, bw, 5);
      ctx.fillStyle = "#38ef7d"; ctx.fillRect(-bw / 2, -r * 1.18, bw * Math.max(0, e.hp / e.maxHp), 5);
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
  // 護眼零震動穩定鏡頭：移除隨機晃動，並將鏡頭座標對齊半像素消除棋盤格線微閃！
  const viewSc = getArenaViewScale();
  const camX = Math.round(camera.x * 2) / 2;
  const camY = Math.round(camera.y * 2) / 2;
  ctx.scale(viewSc, viewSc);
  ctx.translate(-camX, -camY);

  // 直接貼上預先渲染好的離屏靜態地板快取（1 行搞定，省下 90% 背景重繪耗能！）
  ctx.drawImage(ensureFloorCache(map), 0, 0);

  // 繪製隨關卡進化的「動態發光地板板塊」（高對比超顯眼霓虹標記，一眼就看出要去踩／吃補給！）
  for (const fp of floorPlates) {
    const pulse = 0.55 + 0.45 * Math.sin(fp.phase);
    ctx.save();
    ctx.translate(fp.x, fp.y);
    if (fp.type === "glow") {
      // 高亮霓虹律動發光能量磚（站上去加攻！）
      ctx.fillStyle = `hsla(${fp.hue}, 98%, 58%, ${0.26 + pulse * 0.26})`;
      ctx.strokeStyle = `hsla(${fp.hue}, 100%, 78%, ${0.75 + pulse * 0.25})`;
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.roundRect(-fp.w / 2, -fp.h / 2, fp.w, fp.h, 16); ctx.fill(); ctx.stroke();
      ctx.fillStyle = `hsla(${fp.hue}, 100%, 92%, ${0.38 + pulse * 0.35})`;
      ctx.beginPath(); ctx.roundRect(-fp.w / 4, -fp.h / 4, fp.w / 2, fp.h / 2, 8); ctx.fill();
      ctx.font = '900 13px "Microsoft JhengHei", sans-serif'; ctx.textAlign = "center";
      ctx.fillStyle = "#ffffff"; ctx.fillText("✨ 加攻", 0, fp.h / 2 - 10);
    } else if (fp.type === "boost") {
      // 超顯眼發光極速加速板塊（雙層螢光外環＋清晰標記！）
      ctx.strokeStyle = `rgba(0, 245, 255, ${0.45 + pulse * 0.45})`;
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(0, 0, fp.r + 6 + pulse * 5, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = `rgba(0, 229, 255, ${0.36 + pulse * 0.26})`;
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(0, 0, fp.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.font = "26px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("⚡", 0, -5);
      ctx.font = '900 12px "Microsoft JhengHei", sans-serif'; ctx.fillStyle = "#ffffff";
      ctx.fillText("加速", 0, 19);
    } else if (fp.type === "portal") {
      // 旋轉發光星際傳送光門
      ctx.save();
      ctx.rotate(fp.phase * 0.8);
      ctx.fillStyle = "rgba(197, 108, 240, 0.42)";
      ctx.strokeStyle = fp.color || "#00f5ff";
      ctx.lineWidth = 5;
      ctx.setLineDash([12, 8]);
      ctx.beginPath(); ctx.arc(0, 0, fp.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(0, 0, 11 + pulse * 5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.font = '900 12px "Microsoft JhengHei", sans-serif'; ctx.textAlign = "center";
      ctx.fillStyle = "#ffffff"; ctx.fillText("🌀 傳送", 0, fp.r + 14);
    } else if (fp.type === "heal") {
      // 超顯眼螢光翠綠「補血補給區」（雙重呼吸光圈＋白色高亮描邊！）
      ctx.strokeStyle = `rgba(0, 255, 136, ${0.5 + pulse * 0.5})`;
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(0, 0, fp.r + 7 + pulse * 6, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = `rgba(0, 255, 136, ${0.42 + pulse * 0.28})`;
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(0, 0, fp.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.font = "28px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("💚", 0, -6);
      ctx.font = '900 13px "Microsoft JhengHei", sans-serif'; ctx.fillStyle = "#ffffff";
      ctx.fillText("補血", 0, 19);
    }
    ctx.restore();
  }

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

  // 高對比超顯眼補給道具（零漸層高速繪製！多把鑰匙會變身「大小呼吸閃亮大金球＋圍繞煙火星芒」，完全不 lag！）
  for (const p of pickups) {
    const amt = p.amount || 1;
    const isMegaKey = p.type === "key" && amt >= 2;
    const isBossOrb = p.type === "key" && amt >= 5;
    const oy = Math.sin(p.bob) * 5;
    const pulse = 0.5 + 0.5 * Math.sin(p.bob * 1.45);
    // 大金球會「大小、大小」一呼一吸閃亮縮放，一眼超吸睛！
    const breathScale = isBossOrb
      ? (1 + Math.sin(p.bob * 1.6) * 0.14)
      : (isMegaKey ? (1 + Math.sin(p.bob * 1.4) * 0.09) : 1);
    const baseR = isBossOrb ? 36 : (isMegaKey ? 30 : 24);
    const r = baseR * breathScale;
    const py = p.y + oy;

    const cfg = p.type === "key"
      ? {
          bg: isBossOrb ? "#ffb703" : "#ffd166",
          core: "#fff3b0",
          ring: "#fff176",
          glow: "rgba(255, 215, 0, 0.34)",
          icon: "🔑",
          tag: amt > 1 ? `×${amt} 把` : "鑰匙",
          tagBg: isBossOrb ? "#d90429" : "#b87400"
        }
      : p.type === "heart"
        ? { bg: "#ff2e63", core: "#ff9ebb", ring: "#ff9ebb", glow: "rgba(255, 46, 99, 0.34)", icon: "❤️", tag: "補血!", tagBg: "#c70039" }
        : { bg: "#00d4ff", core: "#d0f4ff", ring: "#fff59d", glow: "rgba(0, 230, 255, 0.34)", icon: "⭐", tag: "無敵!", tagBg: "#0077b6" };

    ctx.save();
    // 1. 地面投影陰影
    ctx.fillStyle = "rgba(0, 0, 0, 0.34)";
    ctx.beginPath(); ctx.ellipse(p.x, p.y + baseR * 0.8, baseR * 0.88, 8, 0, 0, Math.PI * 2); ctx.fill();

    // 2. 多把鑰匙大金球專屬：外圍旋轉「繽紛小煙火光芒＋閃亮星點」（純向量高速繪製，0 卡頓！）
    if (isMegaKey) {
      const fwColors = ["#ffd54f", "#ff6b9d", "#4deeea", "#ffffff", "#74ee15", "#ff9f43"];
      const rayCount = isBossOrb ? 8 : 6;
      const rotBase = p.bob * 0.45;
      for (let ri = 0; ri < rayCount; ri++) {
        const ang = rotBase + (Math.PI * 2 / rayCount) * ri;
        // 每一束小煙火錯開節奏向外綻放，營造閃亮亮煙火感！
        const burstCycle = ((p.bob * 0.55 + ri * 0.31) % 1);
        const innerDist = r + 5 + burstCycle * 10;
        const outerDist = r + 13 + burstCycle * (isBossOrb ? 22 : 14);
        const sparkAlpha = Math.sin(burstCycle * Math.PI);
        if (sparkAlpha > 0.08) {
          ctx.strokeStyle = fwColors[ri % fwColors.length];
          ctx.lineWidth = isBossOrb ? 3.5 : 2.5;
          ctx.lineCap = "round";
          ctx.globalAlpha = sparkAlpha * 0.92;
          ctx.beginPath();
          ctx.moveTo(p.x + Math.cos(ang) * innerDist, py + Math.sin(ang) * innerDist);
          ctx.lineTo(p.x + Math.cos(ang) * outerDist, py + Math.sin(ang) * outerDist);
          ctx.stroke();

          // 煙火尾端閃亮亮小星點
          const sx = p.x + Math.cos(ang) * (outerDist + 3);
          const sy = py + Math.sin(ang) * (outerDist + 3);
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(sx, sy, isBossOrb ? 3.2 : 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }

    // 3. 呼吸擴散亮色外光環
    ctx.strokeStyle = cfg.ring;
    ctx.lineWidth = isBossOrb ? 4.5 : 3;
    ctx.globalAlpha = 0.42 + pulse * 0.55;
    ctx.beginPath(); ctx.arc(p.x, py, r + 4 + pulse * (isBossOrb ? 11 : 7), 0, Math.PI * 2); ctx.stroke();

    // 4. 柔和外暈＋立體寶石球體（不使用耗能的 createRadialGradient，速度提升 85%！）
    ctx.globalAlpha = 1;
    ctx.fillStyle = cfg.glow;
    ctx.beginPath(); ctx.arc(p.x, py, r + 6, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = cfg.bg;
    ctx.beginPath(); ctx.arc(p.x, py, r, 0, Math.PI * 2); ctx.fill();

    // 內層亮光心與晶瑩反光點（營造閃亮大金球立體光澤）
    ctx.fillStyle = cfg.core;
    ctx.globalAlpha = 0.45 + pulse * 0.25;
    ctx.beginPath(); ctx.arc(p.x, py, r * 0.72, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.ellipse(p.x - r * 0.30, py - r * 0.32, r * 0.24, r * 0.14, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;

    // 亮白外框
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = isBossOrb ? 4 : 3;
    ctx.beginPath(); ctx.arc(p.x, py, r - 1, 0, Math.PI * 2); ctx.stroke();

    // 5. 球心超大補給圖示
    ctx.font = `${Math.round(r * 1.05)}px sans-serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(cfg.icon, p.x, py + 1);

    // 6. 底部高對比醒目膠囊標籤（例如：×10 把／×4 把／鑰匙／補血!／無敵!）
    const tagFontSize = isBossOrb ? 15 : 12;
    ctx.font = `900 ${tagFontSize}px "Microsoft JhengHei", sans-serif`;
    const tw = isBossOrb ? 66 : (isMegaKey ? 54 : 46);
    const th = isBossOrb ? 22 : 18;
    const tagY = py + r - 4;
    ctx.fillStyle = cfg.tagBg;
    ctx.beginPath(); ctx.roundRect(p.x - tw / 2, tagY, tw, th, th / 2); ctx.fill();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.fillText(cfg.tag, p.x, tagY + th / 2 + 1);
    ctx.restore();
  }

  for (const s of slashEffects) {
    const alpha = Math.max(0, s.life / (s.maxLife || 1));
    const tier = s.tier || 1;
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, s.range, s.angle - s.arc / 2, s.angle + s.arc / 2);
    ctx.closePath();
    ctx.fillStyle = s.color;
    ctx.globalAlpha = alpha * (0.38 + Math.min(0.24, tier * 0.03));
    ctx.fill();
    // 外層華麗霓虹刀光（高級劍雙層發光刀刃！）
    ctx.beginPath();
    ctx.arc(0, 0, s.range, s.angle - s.arc / 2, s.angle + s.arc / 2);
    ctx.strokeStyle = s.color;
    ctx.lineWidth = 10 + Math.min(10, tier * 1.4);
    ctx.globalAlpha = alpha * 0.55;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, s.range, s.angle - s.arc / 2, s.angle + s.arc / 2);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 5;
    ctx.globalAlpha = alpha * 0.95;
    ctx.stroke();
    if (tier >= 3) {
      ctx.beginPath();
      ctx.arc(0, 0, s.range * 0.72, s.angle - s.arc / 2.2, s.angle + s.arc / 2.2);
      ctx.strokeStyle = "#ffd54f";
      ctx.lineWidth = 3.5;
      ctx.globalAlpha = alpha * 0.75;
      ctx.stroke();
    }
    ctx.restore();
  }

  // 繪製華麗擴散衝擊波環（雷射命中／神劍重斬／加速板觸發！）
  for (const sw of shockwaves) {
    const alpha = Math.max(0, sw.life / (sw.maxLife || 1));
    ctx.save();
    ctx.strokeStyle = sw.color;
    ctx.lineWidth = 5 * alpha + 1.5;
    ctx.globalAlpha = alpha * 0.85;
    ctx.beginPath(); ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  // 繪製貫穿螢幕的高能霓虹雷射光柱（槍枝＆神劍第 5 關起超炫登場！）
  for (const lb of laserBeams) {
    const alpha = Math.max(0, lb.life / (lb.maxLife || 1));
    ctx.save();
    ctx.lineCap = "round";
    ctx.strokeStyle = lb.color;
    ctx.lineWidth = lb.width * 2.5 * alpha;
    ctx.globalAlpha = alpha * 0.42;
    ctx.beginPath(); ctx.moveTo(lb.x1, lb.y1); ctx.lineTo(lb.x2, lb.y2); ctx.stroke();
    ctx.strokeStyle = lb.color;
    ctx.lineWidth = lb.width * 1.25 * alpha;
    ctx.globalAlpha = alpha * 0.85;
    ctx.beginPath(); ctx.moveTo(lb.x1, lb.y1); ctx.lineTo(lb.x2, lb.y2); ctx.stroke();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = Math.max(2, lb.width * 0.55 * alpha);
    ctx.globalAlpha = alpha;
    ctx.beginPath(); ctx.moveTo(lb.x1, lb.y1); ctx.lineTo(lb.x2, lb.y2); ctx.stroke();
    ctx.restore();
  }

  // 繪製噼哩啪啦鋸齒連鎖閃電電弧！
  for (const arc of lightningArcs) {
    const alpha = Math.max(0, arc.life / (arc.maxLife || 1));
    ctx.save();
    ctx.strokeStyle = arc.color;
    ctx.lineWidth = 5;
    ctx.globalAlpha = alpha * 0.7;
    ctx.beginPath();
    ctx.moveTo(arc.x1, arc.y1);
    for (let s = 1; s <= 4; s++) {
      const t = s / 5;
      const mx = arc.x1 + (arc.x2 - arc.x1) * t + (Math.random() - 0.5) * 28;
      const my = arc.y1 + (arc.y2 - arc.y1) * t + (Math.random() - 0.5) * 28;
      ctx.lineTo(mx, my);
    }
    ctx.lineTo(arc.x2, arc.y2);
    ctx.stroke();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.globalAlpha = alpha;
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

  // 繪製【第 5 大關起】🌠 天空墜落彩虹流星雨＋地面落點警示光圈！
  for (const m of meteors) {
    const p = Math.min(1, m.progress);
    const cx = m.sx + (m.tx - m.sx) * p;
    const cy = m.sy + (m.ty - m.sy) * p;
    ctx.save();
    // 地面預告光圈
    ctx.strokeStyle = m.color;
    ctx.lineWidth = 3;
    ctx.globalAlpha = 0.55;
    ctx.beginPath(); ctx.arc(m.tx, m.ty, 36 * (1 - p * 0.45), 0, Math.PI * 2); ctx.stroke();
    // 流星發光尾巴＋星核
    ctx.globalAlpha = 0.92;
    ctx.strokeStyle = m.color;
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - (m.tx - m.sx) * 0.18, cy - (m.ty - m.sy) * 0.18); ctx.stroke();
    drawStar(cx, cy, 5, 16, 7, "#ffffff");
    ctx.restore();
  }

  // 繪製【第 9 大關起】🐉 龍炎追蹤星彈！
  for (const hm of homingMissiles) {
    ctx.save();
    ctx.translate(hm.x, hm.y);
    ctx.rotate(hm.angle);
    ctx.fillStyle = "rgba(255, 159, 67, 0.4)";
    ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ff4757";
    ctx.beginPath();
    ctx.moveTo(16, 0); ctx.lineTo(-10, -9); ctx.lineTo(-5, 0); ctx.lineTo(-10, 9); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#ffd54f";
    ctx.beginPath(); ctx.arc(4, 0, 5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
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
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) e.preventDefault();
    if (e.code === "Digit1") switchWeapon("gun");
    if (e.code === "Digit2") switchWeapon("melee");
    if (e.code === "KeyQ") switchWeapon(player.activeSlot === "gun" ? "melee" : "gun");
    if (e.code === "Space") triggerDash();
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

// ---- 跨裝置 360° 虛擬搖桿（快取中心座標零重排＋GPU translate3d＋死區防抽動，iPad 拖曳超絲滑！） ----
const joystickZone = document.getElementById("joystickZone");
const joystickKnob = document.getElementById("joystickKnob");

function refreshJoyCenter() {
  const base = joystickZone.querySelector(".joystick-base") || joystickZone;
  const rect = base.getBoundingClientRect();
  joyCenterCache = { cx: rect.left + rect.width / 2, cy: rect.top + rect.height / 2 };
}

function handleJoyMove(clientX, clientY) {
  if (!joyCenterCache) refreshJoyCenter();
  const maxR = 46;
  let dx = clientX - joyCenterCache.cx;
  let dy = clientY - joyCenterCache.cy;
  const dist = Math.hypot(dx, dy);
  if (dist > maxR) {
    dx = (dx / dist) * maxR;
    dy = (dy / dist) * maxR;
  }
  joystickKnob.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  // 加入微小死區（<8% 忽略微震），手指輕觸不會讓人物亂抖
  const ratio = dist / maxR;
  if (ratio < 0.08) {
    joyState.dx = 0;
    joyState.dy = 0;
  } else {
    joyState.dx = dx / maxR;
    joyState.dy = dy / maxR;
  }
}

function resetJoyVisual() {
  joyState.active = false;
  joyState.id = null;
  joyState.mouseActive = false;
  joyState.dx = 0;
  joyState.dy = 0;
  joyCenterCache = null;
  joystickKnob.style.transform = "translate3d(0px, 0px, 0)";
}

joystickZone.addEventListener("touchstart", e => {
  e.preventDefault();
  e.stopPropagation();
  SoundFX.init();
  refreshJoyCenter();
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
    if (t.identifier === joyState.id) resetJoyVisual();
  }
}
joystickZone.addEventListener("touchend", endJoy);
joystickZone.addEventListener("touchcancel", endJoy);

// 電腦滑鼠按住左下角搖桿也能 360° 自由拖曳上下左右移動！
joystickZone.addEventListener("mousedown", e => {
  e.preventDefault();
  e.stopPropagation();
  SoundFX.init();
  refreshJoyCenter();
  joyState.active = true;
  joyState.mouseActive = true;
  handleJoyMove(e.clientX, e.clientY);
});
window.addEventListener("mousemove", e => {
  if (joyState.mouseActive) handleJoyMove(e.clientX, e.clientY);
});
window.addEventListener("mouseup", () => {
  if (joyState.mouseActive) resetJoyVisual();
});

// 右側觸控攻擊／一鍵換槍換劍／衝刺大按鈕（同時支援手機觸控與電腦點擊！）
const btnTouchFire = document.getElementById("btnTouchFire");
btnTouchFire.addEventListener("touchstart", e => { e.preventDefault(); e.stopPropagation(); SoundFX.init(); touchFiring = true; }, { passive: false });
btnTouchFire.addEventListener("touchend", e => { e.preventDefault(); touchFiring = false; }, { passive: false });
btnTouchFire.addEventListener("touchcancel", () => { touchFiring = false; });
btnTouchFire.addEventListener("mousedown", e => { e.stopPropagation(); SoundFX.init(); touchFiring = true; });
window.addEventListener("mouseup", () => { touchFiring = false; });

const btnTouchSwitchEl = document.getElementById("btnTouchSwitch");
btnTouchSwitchEl.addEventListener("touchstart", e => {
  e.preventDefault();
  e.stopPropagation();
  if (player) switchWeapon(player.activeSlot === "gun" ? "melee" : "gun");
}, { passive: false });
btnTouchSwitchEl.addEventListener("click", e => {
  e.stopPropagation();
  if (player) switchWeapon(player.activeSlot === "gun" ? "melee" : "gun");
});

const btnTouchDashEl = document.getElementById("btnTouchDash");
btnTouchDashEl.addEventListener("touchstart", e => {
  e.preventDefault();
  e.stopPropagation();
  triggerDash();
}, { passive: false });
btnTouchDashEl.addEventListener("click", e => {
  e.stopPropagation();
  triggerDash();
});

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
  const lvUpEl2 = document.getElementById("levelUpOverlay");
  if (lvUpEl2) lvUpEl2.classList.add("hidden");
  if (typeof LevelUpController !== "undefined") LevelUpController.active = false;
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
const btnLobbyDrill = document.getElementById("btnLobbyDrill");
if (btnLobbyDrill) btnLobbyDrill.addEventListener("click", () => QuizController.startDrill());
document.getElementById("btnLobbyShop").addEventListener("click", () => openShop("lobby"));
document.getElementById("btnOpenShopInGame").addEventListener("click", () => openShop("playing"));
document.getElementById("btnPauseShop").addEventListener("click", () => openShop("playing"));
document.getElementById("btnOverShop").addEventListener("click", () => openShop("gameover"));
document.getElementById("btnCloseShop").addEventListener("click", closeShop);
document.getElementById("btnShopHome").addEventListener("click", () => { SoundFX.pop(); backToLobby(); });
document.getElementById("btnShopTopHome").addEventListener("click", () => { SoundFX.pop(); backToLobby(); });
document.getElementById("btnHudHome").addEventListener("click", () => { SoundFX.pop(); backToLobby(); });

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

// 暫停選單內的音樂開關／換歌／音效按鈕（讓手機頂部超乾淨，進暫停即可隨手調！）
const btnPauseMusic = document.getElementById("btnPauseMusic");
if (btnPauseMusic) {
  btnPauseMusic.addEventListener("click", () => {
    SoundFX.init();
    EnergyMusicPlayer.toggle();
  });
}
const btnPauseNextTrack = document.getElementById("btnPauseNextTrack");
if (btnPauseNextTrack) {
  btnPauseNextTrack.addEventListener("click", () => {
    SoundFX.pop();
    EnergyMusicPlayer.nextTrack();
  });
}
const btnPauseSound = document.getElementById("btnPauseSound");
if (btnPauseSound) {
  btnPauseSound.addEventListener("click", () => {
    SoundFX.enabled = !SoundFX.enabled;
    document.getElementById("btnSound").textContent = SoundFX.enabled ? "🔊" : "🔇";
    btnPauseSound.textContent = SoundFX.enabled ? "🔊 音效" : "🔇 靜音";
  });
}

// 暫停選單與家長控制台：一鍵切換「YT Music 背景播模式」
const btnPauseExtMusic = document.getElementById("btnPauseExtMusic");
if (btnPauseExtMusic) {
  btnPauseExtMusic.addEventListener("click", () => {
    SoundFX.pop();
    EnergyMusicPlayer.setExternalMode(!EnergyMusicPlayer.externalMode);
    showBanner(EnergyMusicPlayer.externalMode
      ? "🎧 已開 YT Music 背景播！遊戲不再搶音樂囉！"
      : "🎵 已切回內建 10 首完整版超嗨配樂！", 2.4);
  });
}

const btnToggleExtMusic = document.getElementById("btnToggleExtMusic");
if (btnToggleExtMusic) {
  btnToggleExtMusic.addEventListener("click", () => {
    SoundFX.pop();
    EnergyMusicPlayer.setExternalMode(!EnergyMusicPlayer.externalMode);
    showBanner(EnergyMusicPlayer.externalMode
      ? "🎧 已開啟 YT Music 背景播模式！"
      : "🎵 已切回內建 10 首完整版超嗨配樂！", 2.4);
  });
}

// 方案 A：家長控制台批次＆單首匯入完整版 MP3／M4A 歌曲（純存本機 IndexedDB！）
let pendingSingleStage = 1;

const btnBatchImportMusic = document.getElementById("btnBatchImportMusic");
const inputBatchMusic = document.getElementById("inputBatchMusic");
const inputSingleMusic = document.getElementById("inputSingleMusic");
const btnClearLocalMusic = document.getElementById("btnClearLocalMusic");

if (btnBatchImportMusic && inputBatchMusic) {
  btnBatchImportMusic.addEventListener("click", () => {
    SoundFX.pop();
    inputBatchMusic.value = "";
    inputBatchMusic.click();
  });
  inputBatchMusic.addEventListener("change", async e => {
    const files = Array.from(e.target.files || []).slice(0, 10);
    if (!files.length) return;
    // 優先填入尚未匯入完整版的關卡槽位；若已滿則從第 1 大關依序更新
    const emptyStages = CAMPAIGN_STAGES.map(s => s.stage).filter(st => !LocalMusicVault.names[st]);
    let saved = 0;
    for (let i = 0; i < files.length; i++) {
      const targetStage = emptyStages[i] || (i + 1);
      if (targetStage <= 10) {
        await LocalMusicVault.saveTrack(targetStage, files[i]);
        saved++;
      }
    }
    SoundFX.buy();
    ParentPanel.renderMusicList();
    EnergyMusicPlayer.updateUI();
    showBanner(`✅ 已匯入 ${saved} 首完整歌曲到這台平板！`, 2.6);
  });
}

if (inputSingleMusic) {
  inputSingleMusic.addEventListener("change", async e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    await LocalMusicVault.saveTrack(pendingSingleStage, file);
    SoundFX.buy();
    ParentPanel.renderMusicList();
    EnergyMusicPlayer.updateUI();
    showBanner(`✅ 第 ${pendingSingleStage} 大關已換成完整版歌曲！`, 2.4);
  });
}

if (btnClearLocalMusic) {
  btnClearLocalMusic.addEventListener("click", async () => {
    await LocalMusicVault.clearAll();
    SoundFX.pop();
    ParentPanel.renderMusicList();
    EnergyMusicPlayer.updateUI();
    showBanner("🗑️ 已清空本機匯入歌檔！", 2.2);
  });
}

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

const btnParentStartDrill = document.getElementById("btnParentStartDrill");
if (btnParentStartDrill) {
  btnParentStartDrill.addEventListener("click", () => {
    QuizController.startDrill();
  });
}

document.getElementById("btnPreviewQuiz").addEventListener("click", () => {
  const curStage = getStageByWave(saveData.campaignWave).stage;
  QuizController.start(curStage, true);
});

const btnForceRefreshApp = document.getElementById("btnForceRefreshApp");
if (btnForceRefreshApp) {
  btnForceRefreshApp.addEventListener("click", () => {
    const u = new URL(location.href);
    u.searchParams.set("v", String(Date.now()));
    location.replace(u.toString());
  });
}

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
    totalAnsweredCorrect: 0,
    mistakeByQ: {},
    mistakeByCat: {},
    drillMastery: {},
    adaptiveTier: 0,
    recentRoundScores: [],
    waveMiniBuffer: [],
    recentAskedIds: [],
    evoWeapons: { marble: 1, orbs: 0, lightning: 0, missile: 0, meteor: 0, laser: 0 },
    heroBonusSpd: 0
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
  const dt = Math.min(0.033, Math.max(0.001, (now - lastTime) / 1000));
  lastTime = now;
  if (gameState === "playing") {
    _renderedIdleOnce = false;
    updateGame(dt);
    renderGame();
  } else if (!_renderedIdleOnce) {
    // 非戰鬥畫面（大廳／答題／商店）只靜態繪製 1 幀背景，釋放平板 GPU 不發燙不卡頓！
    _renderedIdleOnce = true;
    renderGame();
  }
  requestAnimationFrame(gameLoop);
}

loadSave();
PlayTimer.load();
EnergyMusicPlayer.loadExternalPref();
LocalMusicVault.init();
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
