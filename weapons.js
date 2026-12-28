// =========================================================================
// 🌟 星際特攻隊：50 把專屬武器庫（25 種獨特造型槍 ＋ 25 種獨特造型刀）
// 每把武器皆有專屬外觀形狀、等級解鎖門檻、鑰匙價格與零血腥炫彩特效
// =========================================================================

// -------------------- 1. 25 種槍類武器 --------------------
const GUN_WEAPONS = [
  { id: "water_pistol", name: "泡泡水槍", icon: "🔫", reqLevel: 1, cost: 0, role: "入門速射", desc: "透明水箱造型，發射輕快彩色高壓水球！", shape: "water", primary: "#4deeea", accent: "#ffffff", damage: 20, cooldown: 0.23, speed: 680, pellets: 1, spread: 0.04, bulletRadius: 7, color: "#4deeea", pierce: 0, splash: 0, slow: false, powerBar: 18, speedBar: 68 },
  { id: "marble_blaster", name: "彈珠連發槍", icon: "🫧", reqLevel: 1, cost: 5, role: "快速連彈", desc: "圓滾滾彈珠砲管，射速比水槍更快更穩！", shape: "blaster", primary: "#55efc4", accent: "#ffeaa7", damage: 22, cooldown: 0.19, speed: 720, pellets: 1, spread: 0.05, bulletRadius: 7, color: "#55efc4", pierce: 0, splash: 0, slow: false, powerBar: 22, speedBar: 76 },
  { id: "rainbow_shotgun", name: "彩虹散彈槍", icon: "🌈", reqLevel: 1, cost: 8, role: "五連散射", desc: "雙管寬口散彈槍，一次射出 5 顆彩虹星彈！", shape: "shotgun", primary: "#ff6b9d", accent: "#ffd54f", damage: 15, cooldown: 0.54, speed: 620, pellets: 5, spread: 0.36, bulletRadius: 6, color: "#ff6b9d", pierce: 0, splash: 0, slow: false, powerBar: 34, speedBar: 46 },
  { id: "twin_revolver", name: "雙子星左輪", icon: "⭐", reqLevel: 2, cost: 12, role: "雙彈齊發", desc: "酷炫星輪轉軸造型，每次扣扳機連射 2 發金星！", shape: "revolver", primary: "#fdcb6e", accent: "#e17055", damage: 23, cooldown: 0.30, speed: 760, pellets: 2, spread: 0.10, bulletRadius: 7, color: "#ffd54f", pierce: 0, splash: 0, slow: false, powerBar: 38, speedBar: 66 },
  { id: "honey_gun", name: "蜂蜜泡泡槍", icon: "🍯", reqLevel: 2, cost: 15, role: "減速控場", desc: "六角蜂巢槍口，打中怪物會黏呼呼變超慢！", shape: "hive", primary: "#f9ca24", accent: "#f0932b", damage: 25, cooldown: 0.25, speed: 660, pellets: 1, spread: 0.04, bulletRadius: 9, color: "#f9ca24", pierce: 0, splash: 0, slow: true, powerBar: 40, speedBar: 68 },
  { id: "lightning_laser", name: "閃電雷射槍", icon: "⚡", reqLevel: 2, cost: 18, role: "三體穿透", desc: "發光高壓雷射管，閃電光彈一次穿透 3 隻怪物！", shape: "laser", primary: "#ffe600", accent: "#00d2d3", damage: 32, cooldown: 0.32, speed: 960, pellets: 1, spread: 0.01, bulletRadius: 8, color: "#ffe600", pierce: 3, splash: 0, slow: false, powerBar: 46, speedBar: 64 },
  { id: "sonic_blaster", name: "音浪擴音炮", icon: "📢", reqLevel: 3, cost: 22, role: "寬幅音波", desc: "大喇叭音樂造型，射出超大顆穿透音樂泡泡！", shape: "horn", primary: "#a29bfe", accent: "#fd79a8", damage: 34, cooldown: 0.36, speed: 640, pellets: 2, spread: 0.18, bulletRadius: 11, color: "#a29bfe", pierce: 2, splash: 0, slow: false, powerBar: 50, speedBar: 60 },
  { id: "emerald_sniper", name: "翡翠狙擊槍", icon: "🎯", reqLevel: 3, cost: 26, role: "超速穿透", desc: "超長狙擊管加瞄準鏡，一發穿透整排超痛！", shape: "sniper", primary: "#00b894", accent: "#dfe6e9", damage: 64, cooldown: 0.56, speed: 1180, pellets: 1, spread: 0.005, bulletRadius: 7, color: "#00cec9", pierce: 4, splash: 0, slow: false, powerBar: 60, speedBar: 44 },
  { id: "frost_rifle", name: "冰晶冷凍槍", icon: "❄️", reqLevel: 3, cost: 30, role: "三連急凍", desc: "冰柱水晶步槍，連射三發冰晶把怪物凍成冰塊！", shape: "crystal", primary: "#74b9ff", accent: "#ffffff", damage: 22, cooldown: 0.34, speed: 740, pellets: 3, spread: 0.22, bulletRadius: 7, color: "#7ee8ff", pierce: 1, splash: 0, slow: true, powerBar: 56, speedBar: 64 },
  { id: "candy_bazooka", name: "糖果火箭筒", icon: "🚀", reqLevel: 4, cost: 35, role: "煙火轟炸", desc: "紅白條紋火箭炮，炸開超華麗彩虹煙火範圍傷！", shape: "bazooka", primary: "#ff9f43", accent: "#ff6b9d", damage: 56, cooldown: 0.70, speed: 520, pellets: 1, spread: 0.02, bulletRadius: 13, color: "#ff9f43", pierce: 0, splash: 112, slow: false, powerBar: 66, speedBar: 38 },
  { id: "neon_smg", name: "霓虹衝鋒槍", icon: "👾", reqLevel: 4, cost: 40, role: "超快連發", desc: "酷炫霓虹短槍身，子彈像雨點一樣狂噴！", shape: "smg", primary: "#ff477e", accent: "#00f2fe", damage: 17, cooldown: 0.11, speed: 790, pellets: 1, spread: 0.10, bulletRadius: 6, color: "#ff477e", pierce: 0, splash: 0, slow: false, powerBar: 58, speedBar: 94 },
  { id: "plasma_crossbow", name: "光能十字弓", icon: "🏹", reqLevel: 4, cost: 46, role: "三矢貫穿", desc: "未來科技發光弓弩，一次射出 3 支穿透光箭！", shape: "crossbow", primary: "#00f2fe", accent: "#feca57", damage: 30, cooldown: 0.38, speed: 880, pellets: 3, spread: 0.20, bulletRadius: 7, color: "#00f2fe", pierce: 3, splash: 0, slow: false, powerBar: 64, speedBar: 62 },
  { id: "flame_cannon", name: "火焰噴射星炮", icon: "🔥", reqLevel: 5, cost: 52, role: "烈焰扇彈", desc: "雙槽噴火口造型，噴出滾燙星星火球海！", shape: "flamer", primary: "#ff5e57", accent: "#ffdd59", damage: 19, cooldown: 0.15, speed: 600, pellets: 2, spread: 0.24, bulletRadius: 9, color: "#ff5e57", pierce: 1, splash: 0, slow: false, powerBar: 68, speedBar: 86 },
  { id: "unicorn_blaster", name: "獨角獸彩虹槍", icon: "🦄", reqLevel: 5, cost: 58, role: "七彩爆發", desc: "螺旋彩虹角造型，一次轟出 6 顆炫彩星星彈！", shape: "unicorn", primary: "#ff9ff3", accent: "#48dbfb", damage: 22, cooldown: 0.44, speed: 700, pellets: 6, spread: 0.38, bulletRadius: 7, color: "#ff9ff3", pierce: 1, splash: 0, slow: false, powerBar: 72, speedBar: 56 },
  { id: "star_minigun", name: "星辰加特林", icon: "🌟", reqLevel: 6, cost: 65, role: "六管彈幕", desc: "霸氣多管旋轉加特林，超狂極速掃射全場！", shape: "minigun", primary: "#74ee15", accent: "#ffe600", damage: 21, cooldown: 0.08, speed: 840, pellets: 1, spread: 0.11, bulletRadius: 6, color: "#74ee15", pierce: 1, splash: 0, slow: false, powerBar: 76, speedBar: 100 },
  { id: "tesla_coil", name: "特斯拉電弧槍", icon: "🔋", reqLevel: 6, cost: 72, role: "閃電麻痺", desc: "雙線圈閃電槍，射出穿透電球還能讓敵人減速！", shape: "tesla", primary: "#18dcff", accent: "#fff200", damage: 38, cooldown: 0.26, speed: 940, pellets: 2, spread: 0.12, bulletRadius: 8, color: "#18dcff", pierce: 4, splash: 0, slow: true, powerBar: 78, speedBar: 74 },
  { id: "sakura_rifle", name: "櫻花風暴步槍", icon: "🌸", reqLevel: 7, cost: 80, role: "花瓣連射", desc: "優雅櫻花粉長槍，高速射出 4 枚旋轉花瓣星彈！", shape: "rifle", primary: "#ffb8b8", accent: "#ff3838", damage: 25, cooldown: 0.28, speed: 820, pellets: 4, spread: 0.26, bulletRadius: 7, color: "#ffb8b8", pierce: 2, splash: 0, slow: false, powerBar: 80, speedBar: 74 },
  { id: "gold_double_cannon", name: "黃金雙管重炮", icon: "🏆", reqLevel: 7, cost: 90, role: "雙發煙火", desc: "閃耀純金雙砲管，一次發射 2 顆爆炸煙火炮彈！", shape: "double_cannon", primary: "#ffd54f", accent: "#ff9f43", damage: 48, cooldown: 0.56, speed: 620, pellets: 2, spread: 0.14, bulletRadius: 11, color: "#ffd54f", pierce: 0, splash: 95, slow: false, powerBar: 84, speedBar: 48 },
  { id: "railgun", name: "軌道磁能炮", icon: "🛰️", reqLevel: 8, cost: 100, role: "極速光柱", desc: "科幻雙軌電磁砲，超巨貫穿光彈一砲清一條路！", shape: "railgun", primary: "#00d2d3", accent: "#ffffff", damage: 92, cooldown: 0.48, speed: 1280, pellets: 1, spread: 0.005, bulletRadius: 12, color: "#4deeea", pierce: 8, splash: 60, slow: false, powerBar: 88, speedBar: 54 },
  { id: "ocean_cannon", name: "深海鯨魚巨炮", icon: "🐳", reqLevel: 8, cost: 110, role: "冰浪巨爆", desc: "可愛藍鯨造型大砲，轟出超大水柱炸彈＋減速！", shape: "whale", primary: "#0984e3", accent: "#74b9ff", damage: 64, cooldown: 0.50, speed: 600, pellets: 2, spread: 0.18, bulletRadius: 13, color: "#74b9ff", pierce: 0, splash: 120, slow: true, powerBar: 88, speedBar: 52 },
  { id: "dragon_cannon", name: "烈焰龍首神炮", icon: "🐲", reqLevel: 9, cost: 125, role: "五炎龍息", desc: "霸氣金紅龍頭造型，一口噴出 5 發爆炸龍炎彈！", shape: "dragon_gun", primary: "#ff4757", accent: "#ffd54f", damage: 34, cooldown: 0.38, speed: 740, pellets: 5, spread: 0.30, bulletRadius: 10, color: "#ff6348", pierce: 1, splash: 68, slow: false, powerBar: 92, speedBar: 64 },
  { id: "phoenix_rifle", name: "鳳凰光翼步槍", icon: "🦅", reqLevel: 10, cost: 140, role: "極速金羽", desc: "金色展翅光翼槍身，超高射速 3 連穿透光彈！", shape: "winged_gun", primary: "#ffa502", accent: "#ff6b81", damage: 32, cooldown: 0.18, speed: 940, pellets: 3, spread: 0.16, bulletRadius: 8, color: "#ffa502", pierce: 3, splash: 0, slow: false, powerBar: 94, speedBar: 88 },
  { id: "aurora_prism", name: "極光棱鏡光炮", icon: "💎", reqLevel: 11, cost: 160, role: "七彩極光", desc: "鑽石棱鏡折射造型，同時發射 7 道穿透極光彈！", shape: "prism", primary: "#7bed9f", accent: "#70a1ff", damage: 30, cooldown: 0.30, speed: 920, pellets: 7, spread: 0.42, bulletRadius: 8, color: "#7bed9f", pierce: 3, splash: 0, slow: true, powerBar: 96, speedBar: 76 },
  { id: "galaxy_cannon", name: "銀河星雲巨炮", icon: "🌌", reqLevel: 12, cost: 185, role: "星雲三爆", desc: "旋轉土星環能量炮，三連發超巨穿透星雲煙火！", shape: "galaxy", primary: "#c56cf0", accent: "#4deeea", damage: 56, cooldown: 0.34, speed: 780, pellets: 3, spread: 0.22, bulletRadius: 13, color: "#e0aaff", pierce: 2, splash: 100, slow: false, powerBar: 98, speedBar: 74 },
  { id: "cosmic_king_cannon", name: "宇宙王者神炮", icon: "👑", reqLevel: 15, cost: 220, role: "終極第25號神槍", desc: "最高殿堂皇冠雙翼神炮！五連極速穿透彩虹大煙火！", shape: "king_cannon", primary: "#ffd54f", accent: "#ff6b9d", damage: 52, cooldown: 0.22, speed: 900, pellets: 5, spread: 0.28, bulletRadius: 12, color: "#ffd54f", pierce: 3, splash: 96, slow: true, powerBar: 100, speedBar: 92 }
];

// -------------------- 2. 25 種刀類武器（全部皆可劈開子彈！） --------------------
const MELEE_WEAPONS = [
  { id: "wood_sword", name: "木頭冒險劍", icon: "🗡️", reqLevel: 1, cost: 0, role: "勇者起點", desc: "經典木頭寬劍，揮舞即可輕鬆劈開敵人子彈！", shape: "broad", primary: "#e0a96d", accent: "#8d5524", damage: 36, cooldown: 0.36, range: 92, arc: Math.PI * 0.72, color: "#f7c57b", slowEffect: false, waveCount: 0, powerBar: 18, speedBar: 65 },
  { id: "candy_blade", name: "拐杖糖果劍", icon: "🍭", reqLevel: 1, cost: 5, role: "甜蜜快斬", desc: "紅白條紋拐杖糖造型，揮得超快又可愛！", shape: "cane", primary: "#ff6b9d", accent: "#ffffff", damage: 40, cooldown: 0.28, range: 98, arc: Math.PI * 0.78, color: "#ff85b3", slowEffect: false, waveCount: 0, powerBar: 24, speedBar: 78 },
  { id: "bamboo_blade", name: "翡翠竹葉刀", icon: "🎋", reqLevel: 1, cost: 8, role: "輕盈連擊", desc: "修長翠綠竹劍造型，極輕超快連砍不停！", shape: "katana", primary: "#2ecc71", accent: "#a3e4d7", damage: 42, cooldown: 0.23, range: 108, arc: Math.PI * 0.80, color: "#55efc4", slowEffect: false, waveCount: 0, powerBar: 28, speedBar: 86 },
  { id: "light_saber", name: "光速藍光劍", icon: "⚔️", reqLevel: 2, cost: 12, role: "星際光刃", desc: "發光能量電漿光劍！超帥藍光極速連斬！", shape: "saber", primary: "#00f2fe", accent: "#ffffff", damage: 48, cooldown: 0.21, range: 118, arc: Math.PI * 0.86, color: "#00f2fe", slowEffect: false, waveCount: 0, powerBar: 36, speedBar: 92 },
  { id: "pixel_sword", name: "像素方塊大劍", icon: "🧱", reqLevel: 2, cost: 15, role: "方塊重擊", desc: "經典鑽石方塊積木劍，打擊感扎實威力大！", shape: "pixel", primary: "#00d2d3", accent: "#54a0ff", damage: 58, cooldown: 0.32, range: 114, arc: Math.PI * 0.88, color: "#48dbfb", slowEffect: false, waveCount: 0, powerBar: 42, speedBar: 68 },
  { id: "pirate_cutlass", name: "海盜彎月刀", icon: "🏴‍☠️", reqLevel: 2, cost: 18, role: "弧形大斬", desc: "黃金護手弧形海盜彎刀，斬擊角度超廣！", shape: "cutlass", primary: "#dfe6e9", accent: "#ffd54f", damage: 56, cooldown: 0.28, range: 120, arc: Math.PI * 1.05, color: "#ffeaa7", slowEffect: false, waveCount: 0, powerBar: 45, speedBar: 74 },
  { id: "frost_cleaver", name: "冰霜大砍刀", icon: "❄️", reqLevel: 3, cost: 22, role: "寒冰減速", desc: "超寬冰晶巨刃，被砍到的怪物通通結冰變慢！", shape: "cleaver", primary: "#74b9ff", accent: "#ffffff", damage: 64, cooldown: 0.36, range: 128, arc: Math.PI * 1.12, color: "#7ee8ff", slowEffect: true, waveCount: 0, powerBar: 50, speedBar: 62 },
  { id: "thunder_spear", name: "閃電長矛刃", icon: "⚡", reqLevel: 3, cost: 26, role: "超遠突刺", desc: "超長金色閃電長矛，離怪物遠遠就能輕鬆戳到！", shape: "spear", primary: "#ffe600", accent: "#00f2fe", damage: 62, cooldown: 0.26, range: 152, arc: Math.PI * 0.65, color: "#ffe600", slowEffect: false, waveCount: 0, powerBar: 54, speedBar: 78 },
  { id: "sakura_katana", name: "櫻花武士刀", icon: "🌸", reqLevel: 3, cost: 30, role: "瞬影連斬", desc: "粉紅細長武士刀，攻速全場最快之一！", shape: "katana", primary: "#ff9ff3", accent: "#ff6b9d", damage: 56, cooldown: 0.17, range: 122, arc: Math.PI * 0.90, color: "#ff9ff3", slowEffect: false, waveCount: 0, powerBar: 56, speedBar: 98 },
  { id: "knight_sword", name: "黃金騎士聖劍", icon: "🛡️", reqLevel: 4, cost: 35, role: "王者巨斬", desc: "鑲嵌紅寶石的騎士寬劍，攻守兼備超威風！", shape: "knight", primary: "#ffd54f", accent: "#ff4757", damage: 72, cooldown: 0.30, range: 128, arc: Math.PI * 1.05, color: "#ffd54f", slowEffect: false, waveCount: 0, powerBar: 60, speedBar: 72 },
  { id: "twin_saber", name: "雙頭能量光刃", icon: "💫", reqLevel: 4, cost: 40, role: "360度旋風", desc: "前後雙刃發光光劍，一揮直接 360 度全周保護！", shape: "twinsaber", primary: "#ff477e", accent: "#4deeea", damage: 66, cooldown: 0.26, range: 124, arc: Math.PI * 2, color: "#ff6b9d", slowEffect: false, waveCount: 0, powerBar: 64, speedBar: 80 },
  { id: "star_hammer", name: "雷神星光戰鎚", icon: "🔨", reqLevel: 4, cost: 46, role: "重鎚震波", desc: "發光巨星戰鎚，超猛擊退加上衝擊星波！", shape: "hammer", primary: "#a29bfe", accent: "#ffd54f", damage: 84, cooldown: 0.40, range: 132, arc: Math.PI * 1.25, color: "#c56cf0", slowEffect: true, waveCount: 1, powerBar: 68, speedBar: 54 },
  { id: "dragon_katana", name: "烈焰龍紋太刀", icon: "🐉", reqLevel: 5, cost: 52, role: "火焰劍氣", desc: "赤紅龍紋長太刀，揮刀同時飛出穿透火焰劍氣波！", shape: "katana", primary: "#ff5e57", accent: "#ffd54f", damage: 76, cooldown: 0.28, range: 132, arc: Math.PI * 0.96, color: "#ff5e57", slowEffect: false, waveCount: 1, powerBar: 72, speedBar: 78 },
  { id: "trident_blade", name: "海王三叉戟", icon: "🔱", reqLevel: 5, cost: 58, role: "雙浪水波", desc: "黃金三尖海神叉，揮舞飛出 2 道冰涼水浪波！", shape: "trident", primary: "#00d2d3", accent: "#ffd54f", damage: 74, cooldown: 0.29, range: 148, arc: Math.PI * 0.90, color: "#00d2d3", slowEffect: true, waveCount: 2, powerBar: 74, speedBar: 76 },
  { id: "star_scythe", name: "星辰月牙鐮刀", icon: "🌙", reqLevel: 6, cost: 65, role: "巨月收割", desc: "超帥彎月長鐮刀，超大扇形範圍加月牙光波！", shape: "scythe", primary: "#c56cf0", accent: "#ffe600", damage: 86, cooldown: 0.30, range: 146, arc: Math.PI * 1.30, color: "#e0aaff", slowEffect: false, waveCount: 2, powerBar: 78, speedBar: 74 },
  { id: "mecha_sawblade", name: "機甲光能電鋸", icon: "⚙️", reqLevel: 6, cost: 72, role: "極速鋸斬", desc: "發光齒輪機甲光刃，連砍速度無人能擋！", shape: "saw", primary: "#74ee15", accent: "#ff9f43", damage: 64, cooldown: 0.15, range: 126, arc: Math.PI * 0.95, color: "#74ee15", slowEffect: false, waveCount: 1, powerBar: 80, speedBar: 100 },
  { id: "blizzard_axe", name: "暴風雪晶巨斧", icon: "🪓", reqLevel: 7, cost: 80, role: "雙斧寒流", desc: "霸氣雙面冰雪戰斧，冰凍全場並飛出雙道冰浪！", shape: "axe", primary: "#18dcff", accent: "#ffffff", damage: 94, cooldown: 0.34, range: 140, arc: Math.PI * 1.35, color: "#7ee8ff", slowEffect: true, waveCount: 2, powerBar: 84, speedBar: 68 },
  { id: "crescent_blade", name: "暗夜星月雙刃", icon: "✨", reqLevel: 7, cost: 90, role: "雙月飛斬", desc: "紫金星月彎刃，極速雙斬加 2 道月牙光波！", shape: "crescent", primary: "#7158e2", accent: "#ffd54f", damage: 82, cooldown: 0.22, range: 136, arc: Math.PI * 1.15, color: "#a29bfe", slowEffect: false, waveCount: 2, powerBar: 86, speedBar: 88 },
  { id: "dragon_greatsword", name: "巨龍烈焰重劍", icon: "🔥", reqLevel: 8, cost: 100, role: "三道火浪", desc: "超寬巨龍炎劍，揮下去直接飛出 3 道火焰巨浪！", shape: "greatsword", primary: "#ff3838", accent: "#ffaf40", damage: 106, cooldown: 0.32, range: 148, arc: Math.PI * 1.25, color: "#ff6348", slowEffect: false, waveCount: 3, powerBar: 90, speedBar: 72 },
  { id: "crystal_excalibur", name: "水晶菱形聖劍", icon: "💎", reqLevel: 8, cost: 110, role: "鑽石星芒", desc: "閃耀鑽石結晶巨劍，3 道冰晶穿透劍氣超華麗！", shape: "crystal_sword", primary: "#48dbfb", accent: "#ff9ff3", damage: 98, cooldown: 0.26, range: 144, arc: Math.PI * 1.25, color: "#4deeea", slowEffect: true, waveCount: 3, powerBar: 90, speedBar: 82 },
  { id: "neon_odachi", name: "霓虹超長大太刀", icon: "🌈", reqLevel: 9, cost: 125, role: "超遠大刀", desc: "超長霓虹發光大太刀，攻擊半徑極大＋3 道光波！", shape: "odachi", primary: "#00f2fe", accent: "#ff477e", damage: 104, cooldown: 0.24, range: 168, arc: Math.PI * 1.15, color: "#00f2fe", slowEffect: false, waveCount: 3, powerBar: 92, speedBar: 86 },
  { id: "phoenix_sword", name: "鳳凰金翼神劍", icon: "🦅", reqLevel: 10, cost: 140, role: "全周金翼", desc: "火焰羽翼護手神劍，360 度全周斬＋3 道金羽波！", shape: "winged_sword", primary: "#ffa502", accent: "#ff4757", damage: 112, cooldown: 0.25, range: 152, arc: Math.PI * 2, color: "#ffa502", slowEffect: false, waveCount: 3, powerBar: 94, speedBar: 86 },
  { id: "aurora_blade", name: "極光星輝長刃", icon: "🌠", reqLevel: 11, cost: 160, role: "極光四連", desc: "七彩極光流轉巨劍，冰凍減速＋4 道極光劍氣！", shape: "crystal_sword", primary: "#7bed9f", accent: "#70a1ff", damage: 118, cooldown: 0.24, range: 158, arc: Math.PI * 1.5, color: "#7bed9f", slowEffect: true, waveCount: 4, powerBar: 96, speedBar: 88 },
  { id: "starlight_excalibur", name: "銀河星河神劍", icon: "🌌", reqLevel: 12, cost: 185, role: "星河守護", desc: "星河寶石神劍，360 度星河斬＋4 道彩虹劍氣波！", shape: "king_sword", primary: "#c56cf0", accent: "#ffd54f", damage: 126, cooldown: 0.23, range: 164, arc: Math.PI * 2, color: "#e0aaff", slowEffect: true, waveCount: 4, powerBar: 98, speedBar: 90 },
  { id: "rainbow_genesis_sword", name: "創世彩虹神劍", icon: "👑", reqLevel: 15, cost: 220, role: "終極第25號神刀", desc: "最高殿堂彩虹皇冠巨劍！360 度全周斬＋5 道創世彩虹劍氣！", shape: "genesis_sword", primary: "#ffd54f", accent: "#ff6b9d", damage: 145, cooldown: 0.20, range: 175, arc: Math.PI * 2, color: "#ffd54f", slowEffect: true, waveCount: 5, powerBar: 100, speedBar: 96 }
];

// -------------------- 3. 超酷炫立體武器造型繪製引擎（角色手持 & 商店預覽共用！） --------------------
// 座標原點 (0, 0) 為握把處，朝向右方 (+X) 延伸；附帶金屬邊框、能量核心與細節層次
function drawWeaponShape(ctx, weapon, isGun, scale = 1) {
  ctx.save();
  ctx.scale(scale, scale);

  const p = weapon.primary || weapon.color || "#4deeea";
  const a = weapon.accent || "#ffffff";
  const sh = weapon.shape || (isGun ? "blaster" : "broad");

  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  if (isGun) {
    // 先畫統一的酷炫握把＋板機護弓，讓每把槍都像真正的科幻酷炫名槍（絕不圓圓一坨！）
    ctx.fillStyle = "#1e272e";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-4, 2); ctx.lineTo(3, 2); ctx.lineTo(0, 12); ctx.lineTo(-7, 11);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // 槍托尾部細節
    ctx.fillStyle = "#2f3640";
    ctx.beginPath(); ctx.roundRect(-12, -5, 11, 9, 2); ctx.fill(); ctx.stroke();

    // ============ 各種不同超酷炫槍械造型 ============
    if (sh === "water") {
      // 超帥透明能量水箱水槍（頂部發光水瓶＋雙管噴嘴＋水壓表）
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.roundRect(-2, -6, 25, 11, 3); ctx.fill(); ctx.stroke();
      // 頂部透明發光水箱
      ctx.fillStyle = "rgba(130, 245, 255, 0.85)";
      ctx.beginPath(); ctx.roundRect(1, -14, 15, 8, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffffff"; ctx.fillRect(4, -12, 9, 2);
      // 亮橘高壓噴嘴
      ctx.fillStyle = "#ff9f43";
      ctx.beginPath(); ctx.moveTo(23, -5); ctx.lineTo(31, -7); ctx.lineTo(31, 6); ctx.lineTo(23, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (sh === "shotgun") {
      // 霸氣雙管散彈炮（上置彈匣＋寬大雙砲管＋散熱孔）
      ctx.fillStyle = "#2f3640"; ctx.fillRect(-3, -6, 13, 12); ctx.strokeRect(-3, -6, 13, 12);
      ctx.fillStyle = p;
      ctx.fillRect(9, -7, 23, 5.5); ctx.strokeRect(9, -7, 23, 5.5);
      ctx.fillRect(9, 1, 23, 5.5); ctx.strokeRect(9, 1, 23, 5.5);
      ctx.fillStyle = a;
      ctx.fillRect(14, -2, 12, 4); // 泵動護木
      ctx.fillStyle = "#ffffff"; ctx.fillRect(30, -8, 4, 16);
    } else if (sh === "revolver") {
      // 雙子星黃金左輪（立體六孔轉輪＋長槍管＋星型準星）
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.roundRect(0, -6, 31, 8, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = a;
      ctx.beginPath(); ctx.arc(9, 0, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(9, 0, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffd54f";
      ctx.fillRect(27, -10, 4, 4); // 尖銳準星
    } else if (sh === "hive") {
      // 六角蜂巢能量泡槍（發光蜂巢罐＋六邊形發射口）
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.roundRect(-2, -7, 20, 14, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = a;
      ctx.beginPath(); ctx.moveTo(18, -10); ctx.lineTo(31, -6); ctx.lineTo(31, 6); ctx.lineTo(18, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fff9c4"; ctx.fillRect(4, -3, 10, 6);
    } else if (sh === "laser" || sh === "tesla") {
      // 閃電線圈高能雷射步槍（三道發光電弧線圈＋尖端電球）
      ctx.fillStyle = "#222f3e";
      ctx.beginPath(); ctx.roundRect(-2, -6, 26, 12, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = p;
      ctx.fillRect(7, -9, 4, 18); ctx.fillRect(14, -9, 4, 18); ctx.fillRect(21, -8, 4, 16);
      ctx.fillStyle = a;
      ctx.beginPath(); ctx.arc(31, 0, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(31, 0, 2.2, 0, Math.PI * 2); ctx.fill();
    } else if (sh === "horn") {
      // 未來音浪擴音炮（能量管＋巨型聲波大喇叭）
      ctx.fillStyle = "#2f3640"; ctx.fillRect(-2, -5, 14, 10); ctx.strokeRect(-2, -5, 14, 10);
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.moveTo(11, -6); ctx.lineTo(31, -14); ctx.lineTo(31, 14); ctx.lineTo(11, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = a; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(31, 0, 6, -Math.PI * 0.4, Math.PI * 0.4); ctx.stroke();
    } else if (sh === "sniper" || sh === "rifle") {
      // 超帥科技狙擊長槍（頂部雙支架瞄準鏡＋超長槍管＋槍口制退器＋下掛彈匣）
      ctx.fillStyle = a; ctx.fillRect(5, 4, 6, 8); ctx.strokeRect(5, 4, 6, 8); // 彈匣
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.roundRect(-4, -5, 39, 9, 2); ctx.fill(); ctx.stroke();
      // 頂部狙擊瞄準鏡
      ctx.fillStyle = "#1e272e"; ctx.fillRect(3, -12, 16, 5); ctx.strokeRect(3, -12, 16, 5);
      ctx.fillStyle = "#00f2fe"; ctx.fillRect(17, -11, 3, 3);
      // 槍口制退器
      ctx.fillStyle = a; ctx.fillRect(34, -7, 6, 13); ctx.strokeRect(34, -7, 6, 13);
    } else if (sh === "bazooka" || sh === "whale") {
      // 超霸氣肩扛式火箭巨炮（巨型砲管＋雙條紋塗裝＋寬大發射口）
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.roundRect(-10, -9, 40, 18, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = a;
      ctx.fillRect(0, -9, 6, 18); ctx.fillRect(13, -9, 6, 18);
      ctx.fillStyle = "#2f3640"; ctx.fillRect(28, -11, 7, 22); ctx.strokeRect(28, -11, 7, 22);
      ctx.fillStyle = "#ffd54f"; ctx.fillRect(-13, -10, 4, 20); // 尾部噴焰口
    } else if (sh === "crossbow") {
      // 科幻光能十字弓（雙翼能量弓臂＋發光雷射弓弦＋能量箭頭）
      ctx.strokeStyle = a; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(15, -17); ctx.quadraticCurveTo(26, 0, 15, 17); ctx.stroke();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(15, -16); ctx.lineTo(3, 0); ctx.lineTo(15, 16); ctx.stroke();
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.roundRect(-4, -4, 34, 8, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.moveTo(29, -5); ctx.lineTo(38, 0); ctx.lineTo(29, 5); ctx.closePath(); ctx.fill();
    } else if (sh === "minigun") {
      // 霸氣六管旋轉加特林機槍（厚實彈鼓＋三層發光高速槍管）
      ctx.fillStyle = "#2f3640";
      ctx.beginPath(); ctx.roundRect(-4, -9, 16, 18, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = p;
      ctx.fillRect(11, -8, 24, 4); ctx.strokeRect(11, -8, 24, 4);
      ctx.fillRect(11, -2, 24, 4); ctx.strokeRect(11, -2, 24, 4);
      ctx.fillRect(11, 4, 24, 4); ctx.strokeRect(11, 4, 24, 4);
      ctx.fillStyle = a;
      ctx.fillRect(19, -9, 4, 18); ctx.fillRect(30, -9, 4, 18);
    } else if (sh === "unicorn") {
      // 夢幻獨角獸彩虹角神槍（彩色機身＋螺旋尖角砲管）
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.roundRect(-3, -7, 19, 14, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = a;
      ctx.beginPath(); ctx.moveTo(15, -7); ctx.lineTo(38, 0); ctx.lineTo(15, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#ffd54f"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(20, -5); ctx.lineTo(22, 5); ctx.moveTo(26, -3); ctx.lineTo(28, 3); ctx.stroke();
    } else if (sh === "double_cannon" || sh === "railgun") {
      // 科幻雙軌電磁軌道炮（上下發光軌道＋中間超導藍光核心）
      ctx.fillStyle = p;
      ctx.fillRect(-2, -9, 36, 6); ctx.strokeRect(-2, -9, 36, 6);
      ctx.fillRect(-2, 3, 36, 6); ctx.strokeRect(-2, 3, 36, 6);
      ctx.fillStyle = a;
      ctx.fillRect(2, -2.5, 29, 5);
      ctx.fillStyle = "#ffffff"; ctx.fillRect(6, -1, 22, 2);
    } else if (sh === "dragon_gun" || sh === "winged_gun" || sh === "king_cannon") {
      // 終極傳說級雙翼／龍首／皇冠巨炮（展開光翼＋發光能量炮口）
      ctx.fillStyle = a;
      ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(12, -18); ctx.lineTo(22, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(12, 18); ctx.lineTo(22, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.roundRect(-4, -8, 36, 16, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(31, 0, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = a; ctx.beginPath(); ctx.arc(12, 0, 4, 0, Math.PI * 2); ctx.fill();
    } else if (sh === "galaxy" || sh === "prism") {
      // 銀河星雲／極光鑽石棱鏡炮（多面體發光砲身＋旋轉星環）
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.moveTo(-2, -8); ctx.lineTo(18, -13); ctx.lineTo(36, 0); ctx.lineTo(18, 13); ctx.lineTo(-2, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = a; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.ellipse(17, 0, 7, 15, 0.3, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(17, 0, 4, 0, Math.PI * 2); ctx.fill();
    } else {
      // 未來衝鋒槍／彈珠槍／火焰星炮（斜切機身＋下掛彈匣＋發光導軌）
      ctx.fillStyle = a; ctx.fillRect(6, 4, 6, 7); ctx.strokeRect(6, 4, 6, 7);
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.moveTo(-3, -7); ctx.lineTo(24, -7); ctx.lineTo(29, -3); ctx.lineTo(29, 4); ctx.lineTo(-3, 5); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffffff"; ctx.fillRect(3, -4, 16, 2.5);
      ctx.fillStyle = a; ctx.fillRect(28, -4, 6, 7); ctx.strokeRect(28, -4, 6, 7);
    }
  } else {
    // ============ 各種不同造型刀劍繪製 ============
    // 先畫統一握把
    ctx.fillStyle = "#6c5ce7";
    ctx.fillRect(-5, -2.5, 9, 5);

    if (sh === "cane") {
      // 拐杖糖果劍（前端圓弧彎鉤）
      ctx.strokeStyle = p; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(4, 0); ctx.lineTo(24, 0); ctx.arc(24, -6, 6, Math.PI / 2, -Math.PI * 0.7, true); ctx.stroke();
      ctx.strokeStyle = a; ctx.lineWidth = 2; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
    } else if (sh === "saber") {
      // 發光星際光劍（內白外彩光暈）
      ctx.fillStyle = "#636e72"; ctx.fillRect(0, -4, 7, 8);
      ctx.strokeStyle = p; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(36, 0); ctx.stroke();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(36, 0); ctx.stroke();
    } else if (sh === "twinsaber") {
      // 雙頭能量光刃（前後兩端皆發光！）
      ctx.strokeStyle = p; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(28, 0); ctx.stroke();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-19, 0); ctx.lineTo(27, 0); ctx.stroke();
      ctx.fillStyle = a; ctx.fillRect(-3, -4, 10, 8);
    } else if (sh === "katana" || sh === "odachi") {
      // 弧形武士太刀／超長大太刀
      const len = sh === "odachi" ? 42 : 34;
      ctx.fillStyle = a; ctx.fillRect(3, -7, 3, 14);
      ctx.fillStyle = p;
      ctx.beginPath();
      ctx.moveTo(6, -3); ctx.quadraticCurveTo(len * 0.6, -6, len, -2);
      ctx.lineTo(len - 3, 2); ctx.quadraticCurveTo(len * 0.6, -1, 6, 2);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.2; ctx.stroke();
    } else if (sh === "pixel") {
      // 階梯方塊像素劍
      ctx.fillStyle = a; ctx.fillRect(3, -8, 4, 16);
      ctx.fillStyle = p;
      for (let i = 0; i < 5; i++) {
        ctx.fillRect(7 + i * 5, -4, 5, 8);
      }
      ctx.fillRect(32, -2, 4, 4);
    } else if (sh === "cutlass" || sh === "crescent") {
      // 弧形大彎刀／星月彎刃
      ctx.fillStyle = a; ctx.beginPath(); ctx.arc(4, 0, 7, -Math.PI / 2, Math.PI / 2); ctx.fill();
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.moveTo(6, -4); ctx.quadraticCurveTo(22, -12, 34, -2); ctx.quadraticCurveTo(22, 5, 6, 4); ctx.closePath(); ctx.fill();
    } else if (sh === "cleaver") {
      // 超寬冰霜大砍刀
      ctx.fillStyle = a; ctx.fillRect(3, -8, 4, 16);
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.moveTo(7, -6); ctx.lineTo(32, -10); ctx.lineTo(35, 3); ctx.lineTo(7, 5); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.8; ctx.stroke();
    } else if (sh === "spear") {
      // 閃電長矛（細長柄＋尖銳菱形槍頭）
      ctx.fillStyle = a; ctx.fillRect(-4, -2, 30, 4);
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.moveTo(22, -7); ctx.lineTo(42, 0); ctx.lineTo(22, 7); ctx.lineTo(26, 0); ctx.closePath(); ctx.fill();
    } else if (sh === "hammer") {
      // 星光大戰鎚
      ctx.fillStyle = "#dfe6e9"; ctx.fillRect(0, -2.5, 24, 5);
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.roundRect(18, -12, 13, 24, 4); ctx.fill();
      ctx.strokeStyle = a; ctx.lineWidth = 2.5; ctx.stroke();
    } else if (sh === "trident") {
      // 海王三叉戟（三支尖叉）
      ctx.fillStyle = a; ctx.fillRect(-2, -2, 24, 4);
      ctx.strokeStyle = p; ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(20, 0); ctx.lineTo(38, 0);
      ctx.moveTo(20, 0); ctx.quadraticCurveTo(24, -10, 35, -9);
      ctx.moveTo(20, 0); ctx.quadraticCurveTo(24, 10, 35, 9);
      ctx.stroke();
    } else if (sh === "scythe") {
      // 星辰月牙鐮刀
      ctx.fillStyle = a; ctx.fillRect(-4, -2, 32, 4);
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.moveTo(24, -2); ctx.quadraticCurveTo(36, 4, 24, 19); ctx.quadraticCurveTo(29, 7, 20, 2); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.5; ctx.stroke();
    } else if (sh === "axe") {
      // 雙面冰雪巨斧
      ctx.fillStyle = "#dfe6e9"; ctx.fillRect(-2, -2.5, 30, 5);
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.moveTo(16, -2); ctx.quadraticCurveTo(24, -16, 33, -10); ctx.lineTo(27, -2); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(16, 2); ctx.quadraticCurveTo(24, 16, 33, 10); ctx.lineTo(27, 2); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = a; ctx.lineWidth = 1.5; ctx.stroke();
    } else if (sh === "saw") {
      // 機甲發光電鋸刀（鋸齒邊緣）
      ctx.fillStyle = a; ctx.fillRect(2, -7, 5, 14);
      ctx.fillStyle = p;
      ctx.beginPath();
      ctx.moveTo(7, -5);
      for (let x = 10; x <= 32; x += 4) { ctx.lineTo(x, -8); ctx.lineTo(x + 2, -5); }
      ctx.lineTo(35, 0); ctx.lineTo(32, 5); ctx.lineTo(7, 5);
      ctx.closePath(); ctx.fill();
    } else if (sh === "winged_sword" || sh === "king_sword" || sh === "genesis_sword") {
      // 傳說級羽翼／皇冠／創世彩虹巨劍
      ctx.fillStyle = a;
      ctx.beginPath(); ctx.moveTo(2, -4); ctx.lineTo(9, -15); ctx.lineTo(14, -4); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(2, 4); ctx.lineTo(9, 15); ctx.lineTo(14, 4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.moveTo(7, -6); ctx.lineTo(33, -5); ctx.lineTo(42, 0); ctx.lineTo(33, 5); ctx.lineTo(7, 6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(10, -1.8, 24, 3.6);
      ctx.beginPath(); ctx.arc(6, 0, 3.5, 0, Math.PI * 2); ctx.fill();
    } else {
      // 經典寬劍／騎士劍／巨龍重劍／水晶聖劍
      const len = (sh === "greatsword" || sh === "crystal_sword") ? 38 : 30;
      const w = (sh === "greatsword") ? 6.5 : 4.5;
      ctx.fillStyle = a; ctx.fillRect(3, -9, 4, 18);
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.moveTo(7, -w); ctx.lineTo(len - 6, -w); ctx.lineTo(len, 0); ctx.lineTo(len - 6, w); ctx.lineTo(7, w); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.4; ctx.stroke();
    }
  }

  ctx.restore();
}

// -------------------- 4. 8 套超帥英雄不同風格服裝（金鑰匙兌換，穿在站姿小英雄身上＋實戰加成！） --------------------
const HERO_SUITS = [
  {
    id: "classic",
    name: "星際夾克裝",
    icon: "🧥",
    cost: 0,
    role: "經典入門服",
    desc: "帥氣藍白星際小夾克配亮橘圍巾！",
    main: "#2e86de",
    light: "#54a0ff",
    cape: "#00d2d3",
    pants: "#1e3799",
    shoe: "#ff6b6b",
    style: "jacket",
    bonusHp: 0,
    speedMult: 1.0,
    rainbow: false
  },
  {
    id: "fire_knight",
    name: "烈焰騎士甲",
    icon: "🔥",
    cost: 8,
    role: "血量 +15 ❤️",
    desc: "火紅金邊騎士盔甲搭黃金披風！",
    main: "#e74c3c",
    light: "#ffd54f",
    cape: "#ff9f43",
    pants: "#7b241c",
    shoe: "#ffd54f",
    style: "armor",
    bonusHp: 15,
    speedMult: 1.02,
    rainbow: false
  },
  {
    id: "cyber_ninja",
    name: "疾風忍者服",
    icon: "⚡",
    cost: 15,
    role: "移速 +10% ⚡",
    desc: "酷黑紫光忍者勁裝配帥氣紅面罩！",
    main: "#2c2c54",
    light: "#c56cf0",
    cape: "#ff477e",
    pants: "#191933",
    shoe: "#00f2fe",
    style: "ninja",
    bonusHp: 10,
    speedMult: 1.10,
    rainbow: false
  },
  {
    id: "ice_prince",
    name: "冰雪王子裝",
    icon: "❄️",
    cost: 22,
    role: "血量 +25 ❤️",
    desc: "冰藍白毛領大衣搭雪白披風！",
    main: "#0abde3",
    light: "#ffffff",
    cape: "#dff9fb",
    pants: "#130f40",
    shoe: "#74b9ff",
    style: "coat",
    bonusHp: 25,
    speedMult: 1.04,
    rainbow: false
  },
  {
    id: "dino_suit",
    name: "恐龍連身裝",
    icon: "🦖",
    cost: 30,
    role: "血量 +35 ❤️",
    desc: "翠綠恐龍連身衣配彩虹恐龍尾巴！",
    main: "#27ae60",
    light: "#ffeaa7",
    cape: "#feca57",
    pants: "#1e8449",
    shoe: "#ff9f43",
    style: "dino",
    bonusHp: 35,
    speedMult: 1.05,
    rainbow: false
  },
  {
    id: "gold_emperor",
    name: "黃金帝王袍",
    icon: "🏆",
    cost: 45,
    role: "血量 +45｜移速 +8%",
    desc: "耀眼純金聖甲搭深紅王者大披風！",
    main: "#f39c12",
    light: "#fff2a6",
    cape: "#d63031",
    pants: "#8e5800",
    shoe: "#ffeaa7",
    style: "armor",
    bonusHp: 45,
    speedMult: 1.08,
    rainbow: false
  },
  {
    id: "galaxy_mage",
    name: "星空魔法袍",
    icon: "🌌",
    cost: 60,
    role: "血量 +55｜移速 +10%",
    desc: "夢幻紫藍星空法師袍閃耀星芒！",
    main: "#6c5ce7",
    light: "#ffd54f",
    cape: "#4deeea",
    pants: "#341f97",
    shoe: "#a29bfe",
    style: "robe",
    bonusHp: 55,
    speedMult: 1.10,
    rainbow: false
  },
  {
    id: "rainbow_legend",
    name: "彩虹傳說裝",
    icon: "🌈",
    cost: 85,
    role: "血量 +75｜移速 +12%",
    desc: "會變換七彩流光的終極傳說戰袍！",
    main: "#ff6b9d",
    light: "#ffd54f",
    cape: "#4deeea",
    pants: "#5f27cd",
    shoe: "#74ee15",
    style: "armor",
    bonusHp: 75,
    speedMult: 1.12,
    rainbow: true
  }
];

// -------------------- 5. 9 款超帥帽子與酷炫配件（戴在頭上或背後，視覺超鮮明！） --------------------
const HERO_ACCESSORIES = [
  {
    id: "none",
    name: "衝天帥氣髮",
    icon: "👦",
    cost: 0,
    role: "經典造型",
    desc: "精神滿滿的小英雄招牌髮型！",
    dashBonus: 0,
    dmgMult: 1.0
  },
  {
    id: "baseball_cap",
    name: "熱血棒球帽",
    icon: "🧢",
    cost: 5,
    role: "攻擊 +5%",
    desc: "紅白撞色潮酷棒球帽，帥氣度滿分！",
    dashBonus: 0.08,
    dmgMult: 1.05
  },
  {
    id: "cat_ears",
    name: "發光貓耳帽",
    icon: "🐱",
    cost: 8,
    role: "攻擊 +7%",
    desc: "頭頂戴上超萌粉藍發光貓耳朵！",
    dashBonus: 0.10,
    dmgMult: 1.07
  },
  {
    id: "wizard_hat",
    name: "星星魔法帽",
    icon: "🎩",
    cost: 14,
    role: "攻擊 +10%",
    desc: "深藍鑲金星大魔法尖帽，超有魔力！",
    dashBonus: 0.15,
    dmgMult: 1.10
  },
  {
    id: "rocket_pack",
    name: "噴射推進包",
    icon: "🚀",
    cost: 20,
    role: "衝刺超快",
    desc: "背後雙管火焰噴射背包，邊跑邊噴火！",
    dashBonus: 0.32,
    dmgMult: 1.10
  },
  {
    id: "royal_crown",
    name: "黃金大皇冠",
    icon: "👑",
    cost: 28,
    role: "傷害 +14%",
    desc: "頭頂閃耀寶石純金皇冠，霸氣登場！",
    dashBonus: 0.18,
    dmgMult: 1.14
  },
  {
    id: "angel_wings",
    name: "光能天使翼",
    icon: "🪽",
    cost: 36,
    role: "衝刺加快＋傷害 +16%",
    desc: "背後展開會拍動的發光能量雙翼！",
    dashBonus: 0.28,
    dmgMult: 1.16
  },
  {
    id: "dragon_wings",
    name: "巨龍雙翼角",
    icon: "🐉",
    cost: 50,
    role: "衝刺極快＋傷害 +20%",
    desc: "霸氣火紅巨龍翅膀加黃金小龍角！",
    dashBonus: 0.42,
    dmgMult: 1.20
  },
  {
    id: "mini_drone",
    name: "太空帽＋機器人",
    icon: "🤖",
    cost: 70,
    role: "終極配件・傷害 +25%",
    desc: "透明太空頭盔加星際浮游小機器人！",
    dashBonus: 0.38,
    dmgMult: 1.25
  }
];

function getSuitById(id) {
  return HERO_SUITS.find(s => s.id === id) || HERO_SUITS[0];
}

function getAccessoryById(id) {
  return HERO_ACCESSORIES.find(a => a.id === id) || HERO_ACCESSORIES[0];
}

// 共用「立體站姿小英雄拿著槍／劍」繪製引擎（大廳、裝備試穿、戰場全部統一，人物超生動！）
function drawHeroModel(ctx, opts) {
  const {
    team = "p1",
    suitId = "classic",
    accId = "none",
    gunId = "water_pistol",
    meleeId = "wood_sword",
    activeSlot = "gun",
    angle = 0,
    walkAnim = 0,
    muzzleFlash = 0,
    scale = 1
  } = opts;

  const suit = getSuitById(suitId);
  const nowSec = Date.now() / 1000;
  const hue = Math.floor((nowSec * 110) % 360);

  let mainCol = suit.id === "classic" ? (team === "p1" ? "#2e86de" : "#ff477e") : suit.main;
  let lightCol = suit.id === "classic" ? (team === "p1" ? "#54a0ff" : "#ff85b3") : suit.light;
  let capeCol = suit.id === "classic" ? (team === "p1" ? "#00d2d3" : "#ffd54f") : suit.cape;
  const pantsCol = suit.pants || "#1e3799";
  const shoeCol = suit.shoe || "#ff6b6b";

  if (suit.rainbow) {
    mainCol = `hsl(${hue}, 90%, 56%)`;
    lightCol = `hsl(${(hue + 65) % 360}, 95%, 72%)`;
    capeCol = `hsl(${(hue + 150) % 360}, 95%, 62%)`;
  }

  // 角色永遠端正站立！只依瞄準方向平滑左右翻轉，只有手臂與武器跟著瞄準轉動！
  const facingLeft = Math.cos(angle) < 0;
  const bounce = Math.abs(Math.sin(walkAnim)) * 3.5;
  const legSwing = Math.sin(walkAnim) * 5.5;
  const wingFlap = Math.sin(nowSec * 7) * 5;

  ctx.save();
  ctx.scale(scale, scale);

  // 1. 腳底立體陰影
  ctx.fillStyle = "rgba(0,0,0,0.34)";
  ctx.beginPath();
  ctx.ellipse(0, 26, 17, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // 2. 繪製站姿小英雄本體（左右翻轉朝向瞄準側）
  ctx.save();
  ctx.translate(0, -bounce);
  if (facingLeft) ctx.scale(-1, 1);

  // ---- 背後大配件（翅膀／噴射背包／恐龍尾巴） ----
  if (accId === "angel_wings") {
    ctx.fillStyle = "rgba(220, 250, 255, 0.94)";
    ctx.strokeStyle = "#4deeea";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-8, -2); ctx.quadraticCurveTo(-30, -24 - wingFlap, -22, 4 - wingFlap * 0.4); ctx.closePath();
    ctx.moveTo(4, -2); ctx.quadraticCurveTo(22, -22 - wingFlap, 14, 2 - wingFlap * 0.4); ctx.closePath();
    ctx.fill(); ctx.stroke();
  } else if (accId === "dragon_wings") {
    ctx.fillStyle = "#ff4757";
    ctx.strokeStyle = "#ffd54f";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-7, 0); ctx.lineTo(-32, -22 - wingFlap); ctx.lineTo(-22, -4); ctx.lineTo(-28, 6); ctx.lineTo(-6, 8); ctx.closePath();
    ctx.fill(); ctx.stroke();
  } else if (accId === "rocket_pack") {
    ctx.fillStyle = "#dfe6e9";
    ctx.strokeStyle = "#2d3436";
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(-19, -5, 11, 18, 4); ctx.fill(); ctx.stroke();
    const fl = 7 + Math.abs(Math.sin(nowSec * 22)) * 8;
    ctx.fillStyle = "#00f2fe";
    ctx.beginPath(); ctx.moveTo(-17, 13); ctx.lineTo(-13.5, 13 + fl); ctx.lineTo(-10, 13); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#ffd54f";
    ctx.beginPath(); ctx.moveTo(-15.5, 13); ctx.lineTo(-13.5, 13 + fl * 0.6); ctx.lineTo(-11.5, 13); ctx.closePath(); ctx.fill();
  }

  if (suit.style === "dino") {
    // 恐龍連身裝可愛擺動小尾巴！
    ctx.fillStyle = mainCol;
    ctx.strokeStyle = "#1e272e";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-8, 10); ctx.quadraticCurveTo(-24, 14 + legSwing * 0.4, -22, 4); ctx.lineTo(-8, 4); ctx.closePath();
    ctx.fill(); ctx.stroke();
  }

  // 隨風飄動的英雄披風
  ctx.fillStyle = capeCol;
  ctx.strokeStyle = "rgba(0,0,0,0.35)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-6, -4);
  ctx.quadraticCurveTo(-22 - Math.abs(legSwing) * 0.4, 6, -20, 19);
  ctx.lineTo(-4, 15);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  // ---- 左右交替踏步的雙腿與球鞋 ----
  ctx.fillStyle = pantsCol;
  ctx.strokeStyle = "#1e272e";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(-9, 10 + legSwing * 0.4, 8, 12, 3); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(1, 10 - legSwing * 0.4, 8, 12, 3); ctx.fill(); ctx.stroke();

  ctx.fillStyle = shoeCol;
  ctx.beginPath(); ctx.roundRect(-10, 19 + legSwing * 0.4, 11, 6, 3); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(1, 19 - legSwing * 0.4, 11, 6, 3); ctx.fill(); ctx.stroke();

  // ---- 英雄身體服裝（依不同服裝風格變換細節！） ----
  ctx.fillStyle = mainCol;
  ctx.strokeStyle = "#1e272e";
  ctx.lineWidth = 2.2;
  if (suit.style === "robe") {
    // 魔法師長袍下擺
    ctx.beginPath();
    ctx.moveTo(-10, -5); ctx.lineTo(10, -5); ctx.lineTo(14, 18); ctx.lineTo(-14, 18); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = lightCol;
    ctx.fillRect(-3, -4, 6, 21);
  } else {
    ctx.beginPath();
    ctx.roundRect(-11, -5, 22, 19, 6);
    ctx.fill(); ctx.stroke();
    // 胸前服裝專屬裝飾
    if (suit.style === "armor") {
      ctx.fillStyle = lightCol;
      ctx.beginPath(); ctx.moveTo(0, -3); ctx.lineTo(7, 3); ctx.lineTo(0, 10); ctx.lineTo(-7, 3); ctx.closePath(); ctx.fill();
    } else if (suit.style === "coat") {
      // 冰雪白毛領
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.roundRect(-12, -7, 24, 6, 3); ctx.fill(); ctx.stroke();
    } else if (suit.style === "dino") {
      ctx.fillStyle = lightCol;
      ctx.beginPath(); ctx.ellipse(1, 5, 6, 7, 0, 0, Math.PI * 2); ctx.fill();
    } else {
      // 夾克內搭與帥氣圍巾
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(-3, -4, 6, 17);
      ctx.fillStyle = suit.style === "ninja" ? "#ff477e" : "#ff9f43";
      ctx.beginPath(); ctx.roundRect(-11, -7, 22, 5, 2.5); ctx.fill();
    }
  }

  // ---- 立體卡通小英雄頭像（帥氣大眼＋開朗微笑＋頭髮） ----
  ctx.fillStyle = "#ffe0bd";
  ctx.strokeStyle = "#1e272e";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, -16, 13, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();

  // 帥氣棕黑衝天短髮
  ctx.fillStyle = "#2f241d";
  ctx.beginPath();
  ctx.arc(0, -19, 13.2, Math.PI * 1.02, Math.PI * 1.98);
  ctx.lineTo(10, -25); ctx.lineTo(4, -22); ctx.lineTo(-1, -30); ctx.lineTo(-6, -23); ctx.lineTo(-12, -25);
  ctx.closePath();
  ctx.fill();

  // 可愛腮紅
  ctx.fillStyle = "rgba(255, 107, 157, 0.35)";
  ctx.beginPath(); ctx.arc(8, -12, 3, 0, Math.PI * 2); ctx.arc(-4, -12, 2.5, 0, Math.PI * 2); ctx.fill();

  // 炯炯有神發光雙眼
  ctx.fillStyle = "#1e272e";
  ctx.beginPath();
  ctx.ellipse(6, -15, 2.3, 3.1, 0, 0, Math.PI * 2);
  ctx.ellipse(-2, -15, 2.3, 3.1, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(6.8, -16.2, 1.0, 0, Math.PI * 2);
  ctx.arc(-1.2, -16.2, 1.0, 0, Math.PI * 2);
  ctx.fill();

  // 忍者面罩 或 自信開朗笑容
  if (suit.style === "ninja") {
    ctx.fillStyle = "#2c2c54";
    ctx.beginPath(); ctx.roundRect(-10, -12, 21, 8, 4); ctx.fill();
  } else {
    ctx.strokeStyle = "#c0392b";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(2.5, -11.5, 4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  }

  // ---- 頭頂超顯眼帽子＆頭飾配件！ ----
  if (accId === "baseball_cap") {
    // 紅白撞色熱血棒球帽！
    ctx.fillStyle = "#ff4757";
    ctx.strokeStyle = "#1e272e";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, -20, 13.5, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(4, -23, 3.2, 0, Math.PI * 2); ctx.fill();
    // 帥氣帽簷
    ctx.fillStyle = "#ffd54f";
    ctx.beginPath(); ctx.roundRect(2, -22, 16, 4.5, 2.5); ctx.fill(); ctx.stroke();
  } else if (accId === "cat_ears") {
    // 發光粉藍貓耳髮箍帽
    ctx.fillStyle = "#ff6b9d";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-11, -24); ctx.lineTo(-13, -36); ctx.lineTo(-2, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(11, -24); ctx.lineTo(13, -36); ctx.lineTo(2, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (accId === "wizard_hat") {
    // 星星魔法大尖帽！
    ctx.fillStyle = "#3742fa";
    ctx.strokeStyle = "#ffd54f";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, -25, 19, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-12, -25); ctx.lineTo(-2, -46); ctx.lineTo(12, -25); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffd54f";
    ctx.beginPath(); ctx.arc(1, -33, 3.2, 0, Math.PI * 2); ctx.fill();
  } else if (accId === "royal_crown") {
    // 閃耀寶石黃金皇冠！
    ctx.fillStyle = "#ffd54f";
    ctx.strokeStyle = "#1e272e";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-10, -26); ctx.lineTo(-12, -37); ctx.lineTo(-5, -31); ctx.lineTo(0, -40);
    ctx.lineTo(5, -31); ctx.lineTo(12, -37); ctx.lineTo(10, -26); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ff4757";
    ctx.beginPath(); ctx.arc(0, -30, 2.5, 0, Math.PI * 2); ctx.fill();
  } else if (accId === "dragon_wings") {
    // 霸氣黃金小龍角！
    ctx.fillStyle = "#ffd54f";
    ctx.strokeStyle = "#1e272e";
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-9, -25); ctx.lineTo(-15, -38); ctx.lineTo(-3, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(9, -25); ctx.lineTo(15, -38); ctx.lineTo(3, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (accId === "mini_drone") {
    // 透明科幻太空頭盔玻璃罩！
    ctx.fillStyle = "rgba(130, 245, 255, 0.24)";
    ctx.strokeStyle = "#4deeea";
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(0, -16, 16.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
    ctx.beginPath(); ctx.ellipse(-6, -23, 4.5, 2.2, -0.5, 0, Math.PI * 2); ctx.fill();
  }

  ctx.restore(); // 結束人物站姿翻轉

  // 3. 英雄雙手穩穩端著酷炫大槍／神劍，跟著瞄準角度靈活指向敵人！
  ctx.save();
  ctx.translate(facingLeft ? -4 : 4, 3 - bounce);
  ctx.rotate(angle);
  if (facingLeft) ctx.scale(1, -1); // 朝左瞄準時槍身不倒立！

  // 握槍的小手套
  ctx.fillStyle = "#ffe0bd";
  ctx.strokeStyle = "#1e272e";
  ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(4, 3, 4.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.save();
  ctx.translate(6, 1);
  if (activeSlot === "gun") {
    const gun = GUN_WEAPONS.find(w => w.id === gunId) || GUN_WEAPONS[0];
    drawWeaponShape(ctx, gun, true, 1.05);
    if (muzzleFlash > 0) {
      ctx.fillStyle = "#ffe600";
      ctx.beginPath(); ctx.arc(36, 0, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(36, 0, 5.5, 0, Math.PI * 2); ctx.fill();
    }
  } else {
    const melee = MELEE_WEAPONS.find(w => w.id === meleeId) || MELEE_WEAPONS[0];
    drawWeaponShape(ctx, melee, false, 1.05);
  }
  ctx.restore();
  ctx.restore();

  // 4. 終極配件：星際浮游小機器人繞著英雄飛！
  if (accId === "mini_drone") {
    const da = nowSec * 2.8;
    const dx = Math.cos(da) * 34;
    const dy = -12 + Math.sin(da) * 16;
    ctx.fillStyle = "#4deeea";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(dx, dy, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffd54f";
    ctx.beginPath(); ctx.arc(dx + 2, dy, 3.2, 0, Math.PI * 2); ctx.fill();
  }

  ctx.restore();
}
