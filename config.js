/* 《下一站，記憶》正式版設定檔
   建好 Google 表單後，只要改這個檔案、重新上傳到 GitHub 即可，不用動 index.html。
   取得方法：Google 表單編輯畫面 → 右上角「⋮」→「取得預先填入的連結」
   → 在「受測者編號」填 P00、「體驗紀錄」填 LOG → 按「取得連結」→ 複製。
   連結裡「entry.數字=P00」的 entry.數字 就是編號欄位代碼；「entry.數字=LOG」的就是紀錄欄位代碼。 */
window.NSM_CONFIG = {
  /* 前測問卷（體驗前填）：表單網址與「受測者編號」欄位代碼 */
  pretestUrl: '',
  pretestIdEntry: '',

  /* 後測問卷（體驗後填）：表單網址、「受測者編號」欄位代碼、「體驗紀錄」欄位代碼 */
  posttestUrl: '',
  posttestIdEntry: '',
  posttestLogEntry: ''
};
