/* =====================================================================
   《下一站，記憶》編輯設定 edit.js（橫式版）
   這裡放：畫面數值、動畫秒數、文字速度、顏色、音效總設定。
   改數字 → 存檔 → 重新整理網頁。改壞了就把數字改回 // 後面寫的「原本」值。
   台詞、每句的動畫與音效請改 story.js。
   注意：每一行最後的逗號不要刪；文字要用 '單引號' 包起來。
   ===================================================================== */
window.NSM_EDIT = {

  /* ── 音效總設定（每一句的音效寫在 story.js 的 sound / bgm） ── */
  sound: {
    enabled: true,          // false = 整個關掉音效功能
    showButton: true,       // 左上角「聲音：開／關」按鈕
    folder: 'sounds/',      // 音檔資料夾
    masterVolume: 1,        // 總音量 0～1
    bgmVolume: .5,          // 背景音預設音量（story.js 沒寫 volume 時用這個）
    sfxVolume: .9,          // 單句音效預設音量
    fadeSeconds: 1.2,       // 背景音淡入淡出秒數
    finaleBgm: null,        // 終章車票畫面的背景音，例如 'ending.mp3'；null = 不播
  },

  /* ── GPS 到站提示（站點卡上顯示「距離第 N 站約 X 公尺・方向」，不會擋住體驗）
     座標取得：現場手機開網址加 ?dev → 站到該站位置 → 站點卡上按「把目前位置記為第 N 站」→ 把顯示的那行抄到下面。
     也可以用 Google 地圖：在站點位置長按 → 上方出現「23.47…, 120.44…」，前面是 lat、後面是 lng。 ── */
  gps: {
    enabled: true,          // false = 不用 GPS
    radius: 12,             // 離站點幾公尺內算「已到站」　原本 12
    accuracyAllowance: 8,   // GPS 不準時最多再放寬幾公尺　原本 8
    weakAccuracy: 30,       // 誤差超過幾公尺就提醒「訊號不穩」　原本 30
    showAccuracy: false,    // true = 一直顯示 GPS 誤差
    useCompass: true,       // true = 用手機指南針顯示「右前方」這類相對方向（iPhone 會多問一次權限）；false = 只顯示「往東北方」
    stations: {             // 六個站點的座標（null = 還沒設定，站點卡就不顯示 GPS）
      1: {lat: null, lng: null},   // 正立面西側前（站外）
      2: {lat: null, lng: null},   // 正立面西側前，往東幾步
      3: {lat: null, lng: null},   // 正門入口前
      4: {lat: null, lng: null},   // 東北區域西側
      5: {lat: null, lng: null},   // 東北區域北側（近站體）
      6: {lat: null, lng: null},   // 東北區域南側
    },
  },

  /* ── 文字 ── */
  text: {
    saySpeed: 42,           // 對白打字速度：每個字幾毫秒（越小越快；0 幾乎瞬間）　原本 42
    dirSpeed: 20,           // 旁白打字速度　原本 20
    sfxSpeed: 24,           // 音效說明打字速度　原本 24
  },

  /* ── 畫面 ── */
  look: {
    textScale: 1,               // 文字框整體縮放（1.1 = 放大 10%）　原本 1
    textPanelDarkness: 1,       // 文字底下的深色漸層 0～1（0 = 沒有）　原本 1
    stationOpacity: .6,         // 車站線稿不透明度（沒開相機）　原本 .6
    stationOpacityCamera: .35,  // 車站線稿不透明度（開相機）　原本 .35
    skyOpacityCamera: .5,       // 開相機時，疊在相機畫面上的色調 0～1（越大越看不清相機）　原本 .5
    photoOpacityCamera: .55,    // 開相機時，1933 老照片的不透明度　原本 .55
    ghostHeightVh: 70,          // 人物高度（螢幕高度的 %）　原本 70
    ghostMaxHeightPx: 560,      // 人物最大高度（像素）　原本 560
    ghostOpacity: .92,          // 人物不透明度　原本 .92
    ghostGlowPx: 14,            // 開相機時人物外光暈大小　原本 14
    ghostGlowStrength: .3,      // 光暈亮度 0～1　原本 .3
    particles: 1,               // 漂浮粒子數量倍率（0 = 不要粒子、2 = 兩倍）　原本 1
    fog: true,                  // 地面霧氣
    grain: .05,                 // 底片顆粒感 0～1　原本 .05
    vignette: 1,                // 四周暗角 0～1　原本 1
  },

  /* ── 動畫 ── */
  anim: {
    ghostAppearSeconds: 2.1,    // 人物現身花幾秒　原本 2.1
    ghostVanishSeconds: 1.8,    // 人物消散花幾秒　原本 1.8
    ghostBreatheSeconds: 6,     // 人物呼吸起伏一次幾秒　原本 6
    ghostSwaySeconds: 11,       // 人物左右輕晃一次幾秒　原本 11
    ghostGlitchSeconds: 9,      // 人物殘影跳動間隔秒數（0 = 不跳動）　原本 9
    flashStrength: .9,          // flash:true 白光強度 0～1　原本 .9
    flashSeconds: .6,           // 白光退掉的秒數　原本 .6
    boardLetterMs: 70,          // 章節看板每個字翻牌間隔（毫秒）　原本 70
    namesDateGap: 1.6,          // 受難者名單：每個日期之間隔幾秒　原本 1.6
    namesNameGap: .32,          // 受難者名單：每個名字之間隔幾秒　原本 .32
    rewindStepMs: 800,          // 第六章年代倒轉每格幾毫秒　原本 800
  },

  /* ── 各章顏色主題（story.js 每章的 theme 對應這裡）
     sky：天空上、下兩個顏色；station：車站線稿顏色；ghostColor：無插畫時的人影顏色 ── */
  colors: {
    modern:  {sky:['#1b2027','#0b0d10'], station:'#c9c2ac', ghostColor:'#c9c2ac'},
    crack:   {sky:['#20222a','#0b0d10'], station:'#8f8a78', ghostColor:'#8f8a78'},
    chenfz:  {sky:['#241a16','#0b0d10'], station:'#efe6d3', ghostColor:'#e8ccb8'},
    panmz:   {sky:['#161c1c','#0b0d10'], station:'#efe6d3', ghostColor:'#c8d6cf'},
    chencb:  {sky:['#231d10','#0b0d10'], station:'#efe6d3', ghostColor:'#d9c98a'},
    y1933:   {sky:['#2a2114','#0b0d10'], station:'#efe6d3', ghostColor:'#efe6d3'},
    y1947:   {sky:['#141416','#0b0d10'], station:'#7f7a72', ghostColor:'#7f7a72'},
    memorial:{sky:['#141d18','#0b0d10'], station:'#e9e2d2', ghostColor:'#e9e2d2'},
    present: {sky:['#1c222c','#0b0d10'], station:'#c9c2ac', ghostColor:'#c9c2ac'},
    final:   {sky:['#12161b','#0b0d10'], station:'#efe6d3', ghostColor:'#efe6d3'}
  },

  /* ── 進階：直接加 CSS（不懂可以不理）── 例：'.speaker{color:#fff;}' */
  extraCSS: '',
};
