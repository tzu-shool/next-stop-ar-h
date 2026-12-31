/* =====================================================================
   《下一站，記憶》劇本檔 story.js（橫式版）
   這裡放：每一章的台詞、旁白、選項、每句要配的動畫與音效、人物插畫。
   改完存檔 → 重新整理網頁就看得到。網址加 ?dev，左下角會顯示「第幾章・第幾句」。

   ── 每一句（beat）可以寫的欄位 ─────────────────────────────
   type     'dir' 旁白／舞台說明　'say' 角色對白　'sfx' 音效說明文字　'choice' 選項
   speaker  說話的人（type:'say' 才需要），例如 '老站員'、'陳復志'
   text     顯示的文字。換行打 \n
   ghostIn:true   這句出現時人物「現身」；ghostOut:true 人物「消散」
   flash:true     這句出現時畫面白光一閃（強度、秒數在 edit.js 改）
   anim           第三章廣場送行用：'arrive' 病人出現、'depart' 走遠、'ticket' 車票、'homefade' 「家」字淡出、'drop' 車票落下
   fx             這句要播的動畫（也可以寫在檔案最下面的 fxMap），可用名稱見下表
   sound          這句要播的音效：
                    sound:'train.mp3'
                    sound:{file:'train.mp3', volume:.6, delay:1.5}        ← 音量 0～1、延遲秒數
                    sound:[{file:'wind.mp3'},{file:'step.mp3', delay:2}] ← 同時播多個
   bgm            從這句開始換背景音（同 sound 的寫法，可加 loop:false 只播一次）；bgm:null 停掉背景音

   ── 每一章（act）可以寫的欄位 ─────────────────────────────
   id 章節代號（不要改，程式用）　eyebrow 小標　title 章名　time 看板上的時間
   theme 顏色主題（顏色在 edit.js 的 colors 改）　bgm 這一章的背景音

   ── fx 動畫名稱 ─────────────────────────────
   序章  static 雜訊｜trainlight 火車燈掃過＋震動｜timeslip 閃回 1933 照片
   一章  fragments 人群殘影｜flicker 畫面閃爍｜freeze 時間凝結｜flagfigure 遠處拿旗的人
   二章  flagscene 白旗隊伍｜road 往水上機場的路｜dark 畫面變暗｜flagfall 白旗落下
   四章  paint 筆觸畫出城市｜desat 褪成黑白｜crack 裂痕＋震動｜voice1/voice2/voice3 三人的聲音光暈｜blackout 全黑
   五章  lightbeam 光束｜rails3 三條鐵道｜stopall 全部靜止＋心跳｜year1947 大字 1947｜names 十六位受難者名單｜grow 長出藤蔓｜sitetitle 「不義遺址」大字
   六章  rewind 年代倒轉｜crowd 現代人群走動

   音檔放在 sounds 資料夾（mp3 或 m4a），檔名建議用英文或數字。
   ===================================================================== */
window.NSM_STORY = {

acts: [
{ id:'prologue', eyebrow:'序章', title:'現在的嘉義火車站', time:'00:00', theme:'modern', ghost:false,
  // bgm:{file:'prologue.mp3', volume:.5},   ← 這一章的背景音（把前面的 // 拿掉才會生效）
  beats:[
    {type:'dir', text:'體驗者站在嘉義火車站前廣場。四周是現代的車站、旅客、車輛與日常聲音。'},
    {type:'dir', text:'手機或 AR 裝置啟動。畫面中出現一些微弱的雜訊，現代空間開始出現短暫的「殘影」。'},
    {type:'sfx', text:'遠方傳來老式火車進站的聲音。火車聲・腳步聲・風吹過廣場的聲音。'},
    {type:'dir', text:'遠處，一名身穿舊式鐵路制服的老站員慢慢出現。他的身體有些透明，像是與現在的空間重疊。', ghostIn:true},
    {type:'say', speaker:'老站員', text:'你......也是來搭車的嗎？'},
    {type:'say', speaker:'老站員', text:'奇怪。'},
    {type:'say', speaker:'老站員', text:'過了這麼多年，這裡還是每天都有人來，也每天都有人離開。'},
    {type:'say', speaker:'老站員', text:'可是，你知道嗎？這座車站，記得的事情，比你想像得還多。'},
    {type:'dir', text:'車站外觀快速閃過不同年代的影像。1933年的車站、舊式列車、過去的旅客。畫面又迅速恢復現代。', flash:true},
    {type:'say', speaker:'老站員', text:'你想看看嗎？'},
    {type:'choice', prompt:'跟著老站員', options:[{label:'跟著老站員', next:0}]}
  ]},
{ id:'ch1', eyebrow:'第一章', title:'他們沒有離開', time:'02:00', theme:'crack', ghost:true,
  // bgm:{file:'ch1.mp3', volume:.5},   ← 這一章的背景音（把前面的 // 拿掉才會生效）
  beats:[
    {type:'dir', text:'體驗者跟隨老站員走向站前廣場。現代環境逐漸出現 1947 年的殘影。'},
    {type:'dir', text:'人群、軍車、舊式衣著、遠處的火車。但所有影像都不是完整重現，而像是「記憶片段」。畫面忽明忽暗，聲音開始重疊。'},
    {type:'sfx', text:'有人說話，有人呼喊，有火車經過——最後所有聲音突然停止。整座廣場變得安靜。'},
    {type:'say', speaker:'老站員', text:'別怕。'},
    {type:'say', speaker:'老站員', text:'他們不是來找你的。只是......他們一直沒有離開。'},
    {type:'dir', text:'遠處出現第一道人影。一名男子站在廣場另一端，手中舉著一面白旗。老站員沒有再說話，向後退一步。第一位幽靈走近。'}
  ]},
{ id:'ch2', eyebrow:'第二章', title:'白旗', time:'04:00', theme:'chenfz', ghost:true,
  // bgm:{file:'ch2.mp3', volume:.5},   ← 這一章的背景音（把前面的 // 拿掉才會生效）
  beats:[
    {type:'dir', text:'陳復志站在體驗者面前。周圍逐漸浮現當年的場景：一群人準備出發，車上插著白旗，白旗上寫著「和平使」。畫面定格，所有人都靜止，只有陳復志還在動。', ghostIn:true},
    {type:'say', speaker:'陳復志', text:'你知道我們那天要去哪裡嗎？'},
    {type:'say', speaker:'陳復志', text:'不是去打仗。不是去搶奪什麼。我們帶著白旗，只是想去談判。'},
    {type:'dir', text:'白旗慢慢飄動。遠處出現通往水上機場的道路。'},
    {type:'say', speaker:'陳復志', text:'那時候，我們相信，只要願意坐下來談......事情也許就能停下來。'},
    {type:'say', speaker:'陳復志', text:'可是，有些事情，不是你願意談，就一定能談成。'},
    {type:'dir', text:'畫面突然暗下。', flash:true},
    {type:'choice', prompt:'螢幕出現兩個選項', options:[
      {label:'我會去。', next:0},
      {label:'我不會去。', next:0}
    ]},
    {type:'say', speaker:'陳復志', text:'我那時候......也不知道結果。'},
    {type:'dir', text:'白旗慢慢落下，陳復志的身影開始變透明。他最後看向嘉義火車站。'},
    {type:'say', speaker:'陳復志', text:'你記得的話......就不要只記得，我是怎麼離開的。'},
    {type:'dir', text:'陳復志消失。廣場恢復原狀。老站員重新出現。', ghostOut:true},
    {type:'say', speaker:'老站員', text:'你還有一個人要見。'}
  ]},
{ id:'ch3', eyebrow:'第三章', title:'回家的車票', time:'06:00', theme:'panmz', ghost:true,
  // bgm:{file:'ch3.mp3', volume:.5},   ← 這一章的背景音（把前面的 // 拿掉才會生效）
  beats:[
    {type:'dir', text:'站前廣場。潘木枝提著醫師包，站在廣場一側。', ghostIn:true, anim:'plaza'},
    {type:'dir', text:'一位老人、一名孩子、一名普通市民依序走向他。他替老人拉好外套，摸摸孩子的頭，把藥包交給市民。空間裡充滿生活感。', anim:'arrive'},
    {type:'say', speaker:'潘木枝', text:'你知道我以前是做什麼的嗎？我是醫生。'},
    {type:'say', speaker:'潘木枝', text:'每天看病、救人。有人沒錢，我也照樣替他看。'},
    {type:'dir', text:'病人們向他道謝，一一轉身，穿過廣場走遠。有人回頭揮手，身影慢慢融進人群。廣場上只剩下他一個人。', anim:'depart'},
    {type:'say', speaker:'潘木枝', text:'以前，我常常在這裡送病人離開，也看過很多人趕著搭火車回家。'},
    {type:'say', speaker:'潘木枝', text:'所以我一直以為......車站，是送人回家的地方。'},
    {type:'sfx', text:'遠處傳來火車進站聲。'},
    {type:'dir', text:'潘木枝看著體驗者，從醫師包裡拿出一張車票。', anim:'ticket'},
    {type:'say', speaker:'潘木枝', text:'可是後來才知道......有些人從這裡出發，卻再也沒有回家。'},
    {type:'dir', text:'廣場與病人的身影逐漸消失，只剩下那張車票。車票慢慢漂浮到體驗者面前，目的地是「家」，然後兩個字慢慢消失。', anim:'homefade'},
    {type:'say', speaker:'潘木枝', text:'人走了。但是一座城市，不能假裝什麼都沒有發生。'},
    {type:'dir', text:'他的身影消失。車票落下。', ghostOut:true, anim:'drop'}
  ]},
{ id:'ch4', eyebrow:'第四章', title:'一座被畫下來的城市', time:'08:00', theme:'chencb', ghost:true,
  // bgm:{file:'ch4.mp3', volume:.5},   ← 這一章的背景音（把前面的 // 拿掉才會生效）
  beats:[
    {type:'dir', text:'廣場重新出現。一名男子站在遠方，手裡拿著畫筆。陳澄波慢慢走近。', ghostIn:true},
    {type:'say', speaker:'陳澄波', text:'你看。這是我熟悉的城市。'},
    {type:'dir', text:'眼前的嘉義逐漸轉變。街道、樹木、建築、車站，慢慢變成繪畫。城市被一筆一筆描繪出來。'},
    {type:'say', speaker:'陳澄波', text:'我畫過嘉義。畫過街道。畫過房子。也畫過每天經過這裡的人。'},
    {type:'say', speaker:'陳澄波', text:'我一直以為......只要把它畫下來，它就會一直存在。'},
    {type:'dir', text:'畫面開始失去顏色。城市逐漸變成灰白。街上的人消失，只剩下嘉義火車站。'},
    {type:'say', speaker:'陳澄波', text:'可是有些事情......比一幅畫，更難留下。也更不能忘記。'},
    {type:'dir', text:'陳澄波放下畫筆。畫面中的車站突然出現一道裂縫。三位幽靈的聲音，在空間裡同時響起。', flash:true},
    {type:'say', speaker:'陳復志的聲音', text:'我們帶著白旗。'},
    {type:'say', speaker:'潘木枝的聲音', text:'有些人，再也沒有回家。'},
    {type:'say', speaker:'陳澄波的聲音', text:'有些事情，不能被忘記。'},
    {type:'dir', text:'畫面完全黑暗。', ghostOut:true}
  ]},
{ id:'ch5a', eyebrow:'第五章 · 第一幕', title:'1933', time:'10:00', theme:'y1933', ghost:true,
  // bgm:{file:'ch5a.mp3', volume:.5},   ← 這一章的背景音（把前面的 // 拿掉才會生效）
  beats:[
    {type:'say', speaker:'老站員（畫外音）', text:'你現在看到的，真的只是過去嗎？', ghostIn:true},
    {type:'dir', text:'一束光出現。嘉義火車站重新出現，恢復成日治時期的樣貌。旅客進出，火車進站，車站前充滿人群。'},
    {type:'dir', text:'縱貫線的列車南來北往，阿里山林業鐵路的路線從車站延伸而出，糖業鐵路的路線也逐漸出現——三條不同方向的鐵路，最後匯聚於嘉義。'},
    {type:'say', speaker:'老站員（旁白）', text:'1933年。這座車站迎接了無數旅客。'},
    {type:'say', speaker:'老站員（旁白）', text:'有人往城市去，有人往山裡去。有人為了工作，有人為了生活，也有人只是想看看遠方。'},
    {type:'say', speaker:'老站員（旁白）', text:'那時候，誰也不知道......同一個地方，未來會留下另一種記憶。'}
  ]},
{ id:'ch5b', eyebrow:'第五章 · 第二幕', title:'1947', time:'11:00', theme:'y1947', ghost:true,
  // bgm:{file:'ch5b.mp3', volume:.5},   ← 這一章的背景音（把前面的 // 拿掉才會生效）
  beats:[
    {type:'dir', text:'畫面突然停止。色彩消失，所有旅客消失，只剩空曠的廣場。火車聲停止。'},
    {type:'dir', text:'三位幽靈再次出現，站在不同的位置——陳復志手中的白旗、潘木枝手中的車票、陳澄波手中的畫筆。三人彼此沒有說話，只是看向現在的體驗者。', ghostIn:true},
    {type:'say', speaker:'老站員（畫外音）', text:'1947。'},
    {type:'dir', text:'廣場上，十六個名字一一浮現。同一個地方，三個日子：3 月 18 日、3 月 23 日、3 月 25 日。', fx:'names'},
    {type:'say', speaker:'老站員（畫外音）', text:'這裡發生了一些事情。而有些人的生命，就停在了這裡。'}
  ]},
{ id:'ch5c', eyebrow:'第五章 · 第三幕', title:'紀念', time:'12:00', theme:'memorial', ghost:true,
  // bgm:{file:'ch5c.mp3', volume:.5},   ← 這一章的背景音（把前面的 // 拿掉才會生效）
  beats:[
    {type:'dir', text:'廣場開始出現植物。一株、兩株，慢慢延伸。空間從黑白逐漸恢復色彩。三位幽靈逐漸往後退，植物覆蓋過他們的身影。', ghostIn:true},
    {type:'say', speaker:'老站員', text:'時間沒有辦法把發生過的事情消除。所以人們開始想辦法記住。'},
    {type:'say', speaker:'老站員', text:'記住名字。記住地方。也記住，為什麼這裡值得被記住。'},
    {type:'dir', text:'畫面出現：「不義遺址」', flash:true, ghostOut:true}
  ]},
{ id:'ch6', eyebrow:'第六章', title:'現在', time:'13:00', theme:'present', ghost:true,
  // bgm:{file:'ch6.mp3', volume:.5},   ← 這一章的背景音（把前面的 // 拿掉才會生效）
  beats:[
    {type:'dir', text:'所有歷史影像快速倒退。1947 → 紀念 → 1990年代 → 現代。最後回到體驗者眼前的嘉義火車站。'},
    {type:'dir', text:'現代旅客重新出現，火車進站，人群走動。有人拖著行李，有人拍照，有人匆忙趕車。世界重新恢復日常。'},
    {type:'dir', text:'三位幽靈站在遠處。他們已經不再是黑白的，而是淡淡透明的身影。老站員站在體驗者身旁。', ghostIn:true},
    {type:'say', speaker:'老站員', text:'你看。車站還在。人也還在來。每天都有人離開，也每天都有人回來。'},
    {type:'say', speaker:'老站員', text:'只是現在的你......知道他們曾經在這裡。'}
  ]}
],

/* 終章「你希望下一代記住什麼？」的選項：label 顯示的詞、flavor 車票上的一句話 */
finalOptions: [
  {key:'A', label:'歷史', flavor:'地圖與檔案不會自己說話，是被記得的人替它們開口。'},
  {key:'B', label:'人物', flavor:'車站記得很多臉孔，但名字要靠人一代一代傳下去。'},
  {key:'C', label:'城市', flavor:'一座城市的樣子，是許多人走過、留下痕跡拼出來的。'},
  {key:'D', label:'記憶', flavor:'記憶，是我們仍然可以選擇背負的重量。'},
  {key:'E', label:'未來', flavor:'未來會是什麼樣子，取決於現在的你，記得什麼。'}
],

/* 每一章「第幾句」要播的動畫。數字從 0 開始算（0 = 該章第 1 句）。
   例如 ch2:{0:'flagscene'} = 第二章第 1 句播白旗隊伍。
   想換到別句，改數字就好；也可以直接在上面那句寫 fx:'名稱'。 */
fxMap: {
  prologue:{1:'static',2:'trainlight',8:'timeslip'},
  ch1:{0:'fragments',1:'flicker',2:'freeze',5:'flagfigure'},
  ch2:{0:'flagscene',3:'road',6:'dark',9:'flagfall'},
  ch4:{1:'paint',5:'desat',7:'crack',8:'voice1',9:'voice2',10:'voice3',11:'blackout'},
  ch5a:{1:'lightbeam',2:'rails3'},
  ch5b:{0:'stopall',2:'year1947'},
  ch5c:{0:'grow',3:'sitetitle'},
  ch6:{0:'rewind',1:'crowd'}
},

/* 人物插畫：src 圖檔路徑（放在 img 資料夾）、alt 名字（要和對白的 speaker 開頭一樣，說話時才會發亮）
   group:true = 三位一起出現；far:true = 站在遠處（較淡較小） */
people: {
  prologue: { src:'img/stationmaster.png', alt:'老站員', illustration:true },
  ch1:      { src:'img/stationmaster.png', alt:'老站員', illustration:true },
  ch5a:     { src:'img/stationmaster.png', alt:'老站員', illustration:true },
  ch5b:     { group:true },
  ch5c:     { group:true },
  ch6:      { group:true, far:true },
  ch2: { src:'img/chen-fuzhi.png', alt:'陳復志', illustration:true },
  ch3: { src:'img/pan-muzhi.png', alt:'潘木枝', illustration:true },
  ch4: { src:'img/chen-chengpo.png', alt:'陳澄波', illustration:true },
}

};
