/**
 * 網站內容設定檔
 * --------------------------------------------------------------------------
 * 之後要新增網頁時，只需要：
 * 1. 在根目錄建立新資料夾（例如 `life-map/index.html`）
 * 2. 在下方的 `PAGES` 陣列中新增一筆物件即可自動顯示於對應分類！
 *
 * 若想暫時隱藏某個尚未公開的頁面，將 `hidden: true` 即可。
 */

window.PORTAL_CONFIG = {
  // 網站基本資訊
  site: {
    eyebrow: 'COUNSELING STUDIO',
    title: '輔導課百寶箱',
    subtitle: '',
    footer: '新化高中輔導室',
    // 每個分類頁籤每頁最多顯示幾筆，超過會自動出現分頁按鈕（1 / 2 / 下一頁）
    pageSize: 6,
  },

  // 分類定義（會依序顯示為頂部頁籤，tone 可選：'sage' | 'terracotta' | 'ochre' | 'slate'）
  categories: [
    { id: 'life', label: '生命教育', tone: 'sage' },
    { id: 'career', label: '生涯規劃', tone: 'terracotta' },
    { id: 'mental', label: '心理健康', tone: 'slate' },
  ],

  // 網頁清單
  pages: [
    {
      title: '四道人生Podcast-\n\t沒說出口的那些話',
      category: 'life',
      url: './life-podcast/',
      hidden: false,
    },
    {
      title: '學習歷程檔案說明會',
      category: 'career',
      url: './activity-sheet/',
      hidden: false,
    },

    /* === 新增網頁範本（取消註解並修改內容即可啟用） ===
    {
      title: '新網頁名稱',
      category: 'life', // 可填：'life'（生命教育）| 'career'（生涯規劃）| 'mental'（心理健康）
      url: './new-page/',
      hidden: false,
    },
    */
  ],
};
