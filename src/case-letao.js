import { IMG, BACK_WORK, header, footer, initLayout } from './shared/layout.js'
import { text, lead, caseHero, caseBody, caseLabel, caseMedia, caseScroll, caseCompare, casePager, initCaseToc } from './cases/case.js'
import { pagerFor } from './shared/works.js'
import { initLightbox } from './cases/lightbox.js'
import './case-letao.css'

const img = `${IMG}/letao`

// SKELETON (2026-12-23): structure and real images in place; copy marked 〔待補〕 waits for the user.
// The design-QA screens were drawn by the team's designers — the user's part is the code that makes
// the live pages match them, so never word section 07 as "I designed / I redesigned".

// Same box language as 巨匠: dark tab label over an outlined (or grey) box
const tabBox = (label, body, { fill = false } = {}) => `
  <div class="gt-tabbox">
    ${label ? `<p class="gt-tab">${label}</p>` : ''}
    <div class="gt-box${fill ? ' gt-box--fill' : ''}">${body}</div>
  </div>
`
const fig = (src, alt, caption) => `<figure class="gt-fig"><img src="${src}" alt="${alt}" loading="lazy" />${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`
const todo = (t) => `<p class="case-note lt-todo">〔待補〕${t}</p>`

const stats = [
  ['5–6 檔', '每月電商活動'],
  ['30+', '單檔素材尺寸'],
  ['4 個', '服務市場'],
  ['3 站', '商品 GDN 模板'],
]
const phases = [
  ['Campaign Visual', '2021.01 – 2025.11', '活動視覺：KV、活動頁與全套廣告'],
  ['Product GDN System', '2023.12 – 2026.07', '商品型 GDN 統整為三站模板'],
  ['Web & Front-end', '2026.03 – 至今', '修改 Vue 模板與 CSS，做設計還原'],
]

const sections = [
  {
    id: 'overview', num: '01', zh: '專案背景', en: 'OVERVIEW',
    content: `
      ${lead('樂淘是海外代標、代購平台，服務台灣、香港、馬來西亞、新加坡 4 個市場。我負責網站活動與數位廣告的視覺，2026 年起也直接修改程式，讓線上頁面對齊設計稿。')}
      <ul class="lt-stats">${stats.map(([n, l]) => `<li><b>${n}</b><span>${l}</span></li>`).join('')}</ul>
      ${caseLabel('三個階段 PHASES')}
      <ol class="lt-phases">${phases.map(([en, when, what]) => `<li><b>${en}</b><span>${when}</span><p>${what}</p></li>`).join('')}</ol>
      ${todo('一段話說明你在樂淘的角色：與誰合作（行銷、前端、主管）、一檔活動從需求到上線的流程。')}
    `,
  },
  {
    id: 'campaign', num: '02', zh: '一檔活動的完整產出', toc: '活動視覺', en: 'ONE CAMPAIGN', long: true,
    content: `
      ${lead('以 2024 年 9 月的樂天 Rakuma 合作活動為例：從一張主視覺，延伸到活動頁與各平台的廣告尺寸。')}
      ${tabBox('主視覺 KEY VISUAL', `
        <div class="case-grid lt-kv">
          ${fig(`${img}/campaign-rakuma09-web.jpg`, 'Rakuma 9 月活動主視覺（網頁版）', '網頁版主視覺 913×420')}
          ${fig(`${img}/campaign-rakuma09-mobile.jpg`, 'Rakuma 9 月活動主視覺（手機版）', '手機版主視覺 600×276')}
        </div>
      `, { fill: true })}
      ${tabBox('活動頁 LANDING PAGE', `
        <div class="case-grid lt-page">
          ${caseScroll({ src: `${img}/campaign-rakuma09-page.jpg`, alt: 'Rakuma 9 月活動頁（網頁版）', caption: '活動頁（可在框內捲動）' })}
          <div class="lt-page-note">
            <p class="gt-box-text">活動頁沿用主視覺的配色與字體，往下依序是回饋級距、合作賣家與運費優惠，最後是注意事項。</p>
            ${todo('活動頁的設計重點，例如：回饋級距怎麼排才一眼看懂、手機版怎麼調整。')}
          </div>
        </div>
      `)}
      ${tabBox('廣告延伸 AD SIZES', `
        <div class="lt-ads">
          ${fig(`${img}/campaign-rakuma09-gdn-1200x628.jpg`, 'Rakuma 9 月 GDN 1200×628', 'GDN 1200×628')}
          ${fig(`${img}/campaign-rakuma09-gdn-900x900.jpg`, 'Rakuma 9 月 GDN 900×900', 'GDN 900×900')}
          ${fig(`${img}/campaign-rakuma09-story.jpg`, 'Rakuma 9 月 IG 限時動態 1080×1920', '限時動態 1080×1920')}
        </div>
      `, { fill: true })}
      ${todo('這檔總共做了幾個尺寸、出現在哪些平台（樂淘站內、Rakuma、Google、FB、IG…）；還有其他尺寸的圖可以再補。')}
    `,
  },
  {
    id: 'system', num: '03', zh: 'Figma 元件化：換一檔活動', toc: 'Figma 元件化', en: 'COMPONENT SYSTEM', long: true,
    content: `
      ${lead('活動頁與 Banner 共用同一組 Figma 元件：換一檔活動時，換的是主題色、標題與商品，版面與各尺寸的規則不用重做。')}
      ${caseCompare({
        before: { src: `${img}/campaign-rakuma09-web.jpg`, alt: '9 月初秋特惠主視覺', label: '9 月' },
        after: { src: `${img}/system-rakuma11-web.jpg`, alt: '11 月迎冬暖購節主視覺', label: '11 月' },
        caption: '左右拖動比較：同一組版型，9 月與 11 月只換主題色、標題與商品',
      })}
      <div class="case-grid case-grid--2 lt-system-pages">
        ${caseScroll({ src: `${img}/campaign-rakuma09-page.jpg`, alt: '9 月活動頁', caption: '9 月活動頁' })}
        ${caseScroll({ src: `${img}/system-rakuma11-page.jpg`, alt: '11 月活動頁', caption: '11 月活動頁' })}
      </div>
      <div class="lt-ads lt-ads--4">
        ${fig(`${img}/system-rakuma11-gdn-1200x628.jpg`, '11 月 GDN 1200×628', '11 月 GDN 1200×628')}
        ${fig(`${img}/system-rakuma11-gdn-900x900.jpg`, '11 月 GDN 900×900', '11 月 GDN 900×900')}
        ${fig(`${img}/system-rakuma11-story.jpg`, '11 月限時動態', '11 月限時動態')}
        ${fig(`${img}/system-rakuma11-mobile.jpg`, '11 月手機版主視覺', '11 月手機版主視覺')}
      </div>
      ${caseMedia({ alt: 'Figma 元件截圖：母版與各尺寸的關係', ratio: '16 / 7', caption: 'Figma 元件（母版改了，各尺寸同步更新）' })}
      ${todo('Figma 元件的截圖（母版 → 各尺寸），以及用元件前後的差別：一檔從幾天縮短成幾天，沒有數字就寫做法。11 月這檔是「備選」，要確認是否上線過。')}
    `,
  },
  {
    id: 'collab', num: '04', zh: '品牌聯名', en: 'COLLABORATION',
    content: `
      ${lead('合作內容由行銷部洽談，我負責活動頁與全套廣告素材。合作品牌包含樂天（Rakuma 等）、中租銀角零卡與 minne。')}
      ${tabBox('minne 合作專頁 MINNE', `
        <div class="case-grid lt-collab">
          ${caseScroll({ src: `${img}/collab-minne-page.jpg`, alt: 'minne 合作商店專頁', caption: '合作商店專頁（可在框內捲動）' })}
          ${fig(`${img}/collab-minne-fb.jpg`, 'minne 合作臉書廣告', '臉書廣告 800×800')}
        </div>
      `)}
      ${caseMedia({ alt: '中租銀角零卡合作活動', ratio: '913 / 420', caption: '中租銀角零卡' })}
      ${todo('中租銀角零卡的活動圖；樂天其他平台的名稱與素材。')}
    `,
  },
  {
    id: 'revise', num: '05', zh: '視覺調整：母親節活動', toc: '視覺調整', en: 'REVISION',
    content: `
      ${lead('母親節抽獎活動的視覺，從紫綠色調改成粉紅色調並加上康乃馨，版面與資訊不變。')}
      ${caseCompare({
        before: { src: `${img}/revise-mothers-day-before.jpg`, alt: '母親節活動主視覺（調整前）', label: '調整前' },
        after: { src: `${img}/revise-mothers-day-after.jpg`, alt: '母親節活動主視覺（調整後）', label: '調整後' },
        caption: '左右拖動比較主視覺',
      })}
      <div class="case-grid case-grid--2">
        ${caseScroll({ src: `${img}/revise-mothers-day-page-before.jpg`, alt: '母親節活動頁（調整前）', caption: '活動頁 調整前' })}
        ${caseScroll({ src: `${img}/revise-mothers-day-page-after.jpg`, alt: '母親節活動頁（調整後）', caption: '活動頁 調整後' })}
      </div>
      ${todo('為什麼要改：是誰的回饋、原本哪裡不夠像母親節、改了之後的效果。')}
    `,
  },
  {
    id: 'app-page', num: '06', zh: 'APP 下載頁', en: 'APP LANDING PAGE', long: true,
    content: `
      ${lead('2024 年樂淘 APP 的下載活動頁，同一套版面延伸到台灣樂淘、香港樂淘與馬來西亞 Letao 三個站，再依各站微調畫面與物流說明。我負責整頁的版面與 RWD：從主視覺、服務特色、「日本拍賣／日本購物」兩大功能，到熱門網站與人氣商品，最後帶到下載按鈕。')}
      ${tabBox('', `
        <div class="case-grid lt-app">
          ${caseScroll({ src: `${img}/app-download-desktop.jpg`, alt: '樂淘 APP 下載頁（網頁版）', caption: '網頁版（可在框內捲動）' })}
          ${caseScroll({ src: `${img}/app-download-mobile.jpg`, alt: '樂淘 APP 下載頁（手機版）', caption: '手機版', phone: true })}
        </div>
      `)}
      ${caseLabel('手機版怎麼調整 RWD')}
      <ul class="lt-diff">
        <li>主視覺：網頁版文字在左、手機畫面在右；手機版改成上下排，下載按鈕緊接在標題下方</li>
        <li>服務特色：3 欄 × 2 排，手機版改成 2 欄 × 3 排</li>
        <li>日本拍賣／日本購物：網頁版左右並排，手機版上下堆疊</li>
        <li>熱門網站與人氣商品：一排 4 個，手機版改成一排 2 個</li>
      </ul>
      ${caseLabel('三站版本 THREE SITES')}
      <div class="case-grid case-grid--3">
        ${['台灣樂淘', '香港樂淘', '馬來西亞 Letao'].map((s) => caseMedia({ alt: `${s} APP 下載頁`, ratio: '390 / 844', caption: s })).join('')}
      </div>
      ${todo('三站的手機版各一張（或差異處的截圖），以及物流說明哪裡不同；這頁的成效（例如 APP 下載數），沒有就不寫。')}
    `,
  },
  {
    id: 'gdn', num: '07', zh: '商品 GDN 模板', toc: '商品 GDN', en: 'PRODUCT GDN',
    content: `
      ${lead('與主管討論後，把商品型 GDN 統整為台灣、香港、新馬 3 站的模板系統：以 Figma 元件把「活動背景 × 按鈕色 × 商品價目」模組化組合，依市場統整交付。')}
      <div class="case-grid case-grid--3">
        ${['台灣站', '香港站', '新馬站'].map((s) => caseMedia({ alt: `${s}商品 GDN`, ratio: '1 / 1', caption: s })).join('')}
      </div>
      ${caseMedia({ alt: 'GDN 模板元件：活動背景 × 按鈕色 × 商品價目', ratio: '16 / 7', caption: '模板的組合方式' })}
      ${todo('三站各 1–2 張 GDN，以及模板元件的截圖；每月大約產出幾張（沒有就不寫）。')}
    `,
  },
  {
    id: 'qa', num: '08', zh: '設計還原', en: 'DESIGN QA', long: true,
    content: `
      ${lead('2026 年起，我直接修改 Vue 模板與 CSS，讓線上頁面對齊團隊的設計稿：逐項比對間距、圓角、遮罩、陰影與字級，用實測數值記錄落差，再改到一致。')}
      ${tabBox('手機側邊欄 SIDE MENU', `
        <div class="lt-phones">
          ${fig(`${img}/qa-sidebar-guest-before.jpg`, '手機側邊欄（未登入）改前', '未登入・改前')}
          ${fig(`${img}/qa-sidebar-guest-after.jpg`, '手機側邊欄（未登入）改後', '未登入・改後')}
          ${fig(`${img}/qa-sidebar-member-before.jpg`, '手機側邊欄（登入後）改前', '登入後・改前')}
          ${fig(`${img}/qa-sidebar-member-after.jpg`, '手機側邊欄（登入後）改後', '登入後・改後')}
        </div>
        <p class="gt-box-text">側邊欄照設計稿重做：寬度 285px、背景遮罩 40%，關閉鈕移到側邊欄外；登入｜註冊移到底部的橘色列。會員服務改成 3×2 的照片卡，幫助中心改成純文字連結，最下方放社群與下載 APP。</p>
        <p class="gt-box-text">也一起修了連結：不再跳出網站、「壓縮紙箱體積」連到說明頁、iPad 改導向 App Store。</p>
      `)}
      ${tabBox('代標商品列表 PRODUCT LIST', `
        <div class="case-grid case-grid--3 lt-list">
          ${fig(`${img}/qa-list-grid-before.jpg`, '商品列表格狀卡：改前', '改前')}
          ${fig(`${img}/qa-list-grid-design.jpg`, '商品列表格狀卡：設計稿', '設計稿')}
          ${fig(`${img}/qa-list-grid-after.jpg`, '商品列表格狀卡：改後', '改後')}
        </div>
        <ul class="lt-diff">
          <li>商品圖從裁切改為完整顯示（cover → contain），不裁切、不變形</li>
          <li>日圓 16 → 15px、台幣 12 → 11px，價格區塊 52 → 40px</li>
          <li>新增黑名單賣家的遮罩與標籤，原本在列表上完全看不出來</li>
        </ul>
      `)}
      ${todo('小元件的三欄示意（原本／設計稿／改後），用自己重新排版的圖；數字標籤「多一圈紅 → 單顆橘色膠囊」也可以放。')}
    `,
  },
  {
    id: 'summary', num: '09', zh: '小結', en: 'SUMMARY',
    content: `
      ${text('從一張主視覺延伸到 30+ 尺寸，靠的是一組可以重複使用的 Figma 元件；到了設計還原，同樣的「看得到數值、改得到一致」也用在程式上。這個作品集網站，也是用同一套 Design-to-Code 流程做出來的。')}
      ${text('完整的設計還原紀錄，可於面試時說明。')}
      ${todo('最後一段想讓人記住的話，用你自己的語氣改寫。')}
    `,
  },
]

document.querySelector('#app').innerHTML = `
  ${header('works', { back: BACK_WORK })}
  <main>
    ${caseHero({
      titleZh: '樂淘',
      titleEn: 'LETAO',
      cover: { src: `${img}/hero-campaigns.jpg`, alt: '樂淘活動視覺：Rakuma 9 月主視覺、限時動態與 11 月 GDN' }, // trial key visual
      facts: [{ label: '任職', value: '2021.01 – 至今' }, { label: '產業', value: '跨境電商｜海外代標代購' }],
      metaCols: [
        [{ label: '負責項目', value: ['活動視覺｜2021 – 2025', '商品 GDN 模板｜2023 – 2026', '設計還原・前端優化｜2026 – 至今'] }],
        [{ label: '合作形式', value: ['在職・視覺設計'] }, { label: '設計內容', value: ['活動頁（Web／Mobile）・Banner・GDN', 'EDM・社群廣告・印刷物', 'Vue 模板與 CSS 修改'] }],
      ],
    })}
    ${caseBody({ name: 'LETAO', sections })}
    ${casePager(pagerFor('letao'))}
  </main>
  ${footer()}
`

initLayout()
initCaseToc()
// Artwork opens large; each section pages on its own
initLightbox(['campaign', 'system', 'collab', 'revise', 'app-page', 'qa'].map((id) => `#${id} .gt-fig img, #${id} .case-media-frame:not(.case-scroll) > img`))
