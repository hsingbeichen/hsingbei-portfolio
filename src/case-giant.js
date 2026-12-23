import { BASE, IMG, BACK_WORK, header, footer, initLayout, pillInner } from './shared/layout.js'
import { text, lead, caseHero, caseBody, caseLabel, caseMedia, caseScroll, caseCompare, casePager, initCaseToc } from './cases/case.js'
import { pagerFor } from './shared/works.js'
import { initLightbox } from './cases/lightbox.js'

const img = `${IMG}/giant`

// Layout follows the Figma frame (portfolio_HsingBeiChen, node 310:292)
// 手機截圖：放在窄的可捲動框裡
const phone = (src, alt, caption = '') => caseScroll({ src, alt, phone: true, caption })
// Dark tab label sitting on top of an outlined box, as in Figma
const tabBox = (label, body, { fill = false } = {}) => `
  <div class="gt-tabbox">
    ${label ? `<p class="gt-tab">${label}</p>` : ''}
    <div class="gt-box${fill ? ' gt-box--fill' : ''}">${body}</div>
  </div>
`
const fig = (src, alt, caption, style = '') => `<figure class="gt-fig"><img src="${src}" alt="${alt}" loading="lazy"${style ? ` style="${style}"` : ''} />${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`
// 工作流程：三個階段，每階段一排編號步驟
const flow = (phases) => `
  <div class="gt-flow">
    ${phases.map(([name, items]) => `
      <div class="gt-flow-row">
        <span class="gt-flow-phase">${name}</span>
        <ul class="skill-tags">${items.map((t) => `<li class="skill-tag">${t}</li>`).join('')}</ul>
      </div>
    `).join('')}
  </div>
`
// RWD：框內上方一段說明，下面電腦版 → 手機版
const rwdBox = (note, d, m, cols = '') => tabBox('', `
  <p class="gt-box-text">${note}</p>
  <div class="gt-rwd-pair"${cols ? ` style="grid-template-columns: ${cols}"` : ''}>
    ${fig(`${img}/${d}`, `${note.split('：')[0]}（電腦版）`, '網頁版')}
    <span class="gt-rwd-arrow gt-rwd-arrow--chevron" aria-hidden="true"><svg width="18" height="32" viewBox="0 0 18 32" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l10 12L4 28" /></svg></span>
    ${fig(`${img}/${m}`, `${note.split('：')[0]}（手機版）`, '手機版')}
  </div>
`)

const sections = [
  {
    id: 'overview', num: '01', zh: '專案背景', en: 'BACKGROUND',
    content: `
      ${lead('2019 年底，我與行銷設計主管開始規劃巨匠旅遊官網改版，2020 年起各頁逐一上線。主管整理各頁的需求與內容，我負責把需求變成介面：版面架構、視覺規範與 RWD 設計。改版上線至今，現行官網仍保留約 80–85% 的架構與規範。')}
      ${text('改版的起點，是手機用戶越來越多。舊官網只有電腦版，首頁塞滿資訊、每個區塊都在搶注意力，用手機很難找到想要的行程；這次改版的目標，就是讓客人用手機也能順利找到適合自己的行程。')}
      ${text('我的設計範圍從首頁、大館、小館一路到行程頁，也包含會員、產品專頁與子品牌網站，並重新整理三個品牌的 CIS 規範。2021 年離職前，整站設計稿已全數完成。')}
      ${text('之後公司因品牌調整陸續加入新區塊，例如「日本搶先報」與關係企業專區，都是沿用原本的區塊模式擴充，不必推翻重做，這也是當初區塊化設計想做到的彈性。')}
      ${caseLabel('工作流程 WORKFLOW')}
      ${flow([
        ['規劃', ['01/主管與公司高層討論後決策網站需求', '02/進行 UI & RWD 規劃', '03/初版提案與主管討論與修正', '04/老闆們過目及定案']],
        ['開發', ['05/交付前端切版', '06/看初版及與前端調整畫面']],
        ['上線', ['07/修完版校閱後老闆們過目', '08/上線']],
      ])}
      ${caseLabel('改版後 vs 現今線上截圖 THEN &amp; NOW')}
      ${tabBox('', `
        ${fig(`${img}/then-now-2020.jpg`, '2020 年重構後的巨匠旅遊首頁', '2020 年重構後的版本')}
        ${fig(`${img}/then-now-2026.jpg`, '2026 年巨匠旅遊官網首頁', '2026 年線上截圖')}
      `)}
    `,
  },
  {
    id: 'home', num: '02', zh: '首頁架構：從零散到系統', toc: '首頁架構', en: 'HOMEPAGE', long: true,
    content: `
      ${lead('舊版首頁把所有資訊都放了上來；新版先解決「找行程」，再用一致的區塊模式，帶著使用者往下逛。')}
      ${tabBox('', `
        <div class="case-grid case-grid--2 case-grid--even" style="--even-ratio: 1200 / 1608">
          ${caseScroll({ src: `${img}/home-before.jpg`, alt: '改版前的巨匠旅遊首頁', caption: '改版前' })}
          ${caseScroll({ src: `${img}/home-after-desktop.jpg`, alt: '改版後的巨匠旅遊首頁（電腦版）', caption: '改版後（可在框內捲動）' })}
        </div>
      `)}
      ${tabBox('設計過程 FROM DRAFT TO FINAL', `
        <div class="case-grid case-grid--3" style="align-items: start">
          ${caseScroll({ src: `${img}/home-draft-01.jpg`, alt: '首頁改版過程稿 1', caption: '過程稿 1' })}
          ${caseScroll({ src: `${img}/home-draft-02.jpg`, alt: '首頁改版過程稿 2', caption: '過程稿 2' })}
          ${caseScroll({ src: `${img}/home-draft-03.jpg`, alt: '首頁改版後期版（主題企劃）', caption: '後期版（主題企劃）' })}
        </div>
        <p class="gt-box-text">改版過程中留下的三個版本，可在框內捲動比較：版面在與主管、高層的討論中逐步調整，才走到上面的定稿。</p>
      `)}
      ${text('舊版首頁 Banner 尺寸、風格不一，區塊沒有主次，圖上文字密集，也沒顧及手機使用者。我參與過局部調整，發現修補無法根治，與主管討論後決定從架構重新規劃，改成電腦與手機都能用的 RWD 版本。')}
      ${text('新版把搜尋列緊接在主視覺下方，團體旅遊、國際機票、機＋酒、航空自由行四個入口一次到位，一進首頁就能開始找行程。')}
      ${text('往下的主要區塊都用同一套「標題＋分類標籤＋卡片」，學會一區就看得懂下一區；到了手機上，區塊改為上下堆疊、卡片橫向滑動。「主題企劃」再以品牌紅色帶襯底，讓長頁面有了節奏。')}
      <p class="case-note">思考方向：國家與商品的排序由行銷主管依廣告策略規劃；我的構想是把版面拆成可增減的區塊，讓各線線控依自己的商品數量決定顯示多少內容，網站就能隨業務需求彈性調整，不必每次重新設計。這個區塊化的做法，後來也延伸到其他頁面。</p>
      ${caseLabel('首頁大圖規則 HERO BANNER RULES')}
      ${caseCompare({
        before: { src: `${img}/home-banner-before-01.png`, alt: '改版前首頁大圖：行程特色與景點清單做在圖上', label: '改版前' },
        after: { src: `${img}/home-banner-after-01.png`, alt: '改版後首頁大圖：只留照片、標題與副標', label: '改版後' },
        caption: '左右拖動比較：圖上的行程資訊移到下方卡片，大圖只留照片、標題與副標',
      })}
      <div class="case-grid gt-rules-row">
        <figure class="case-media">
          <div class="case-media-frame gt-rules" style="aspect-ratio: 761 / 380">
            <img src="${img}/home-banner-after-01.png" alt="改版後首頁大圖：標出文字安全區與手機裁切範圍" />
            <span class="gt-crop"><b>手機裁切</b></span>
            <span class="gt-safe"><b>文字安全區</b></span>
          </div>
          <figcaption>改版後的規則：標題放在文字安全區，裁成手機版也不會被切掉</figcaption>
        </figure>
      </div>
      ${text('大圖以一張主照片、一個標題、一行副標為主，必要時才加上活動日期或一顆按鈕；舊版直接做在圖上的行程特色與景點清單，全部移到下方的卡片。標題固定落在文字安全區內，裁切成手機版時也不會被切掉。')}
    `,
  },
  {
    id: 'pages', num: '03', zh: '館別架構：大館、小館到行程頁', toc: '館別架構', en: 'SITE STRUCTURE', long: true,
    content: `
      ${lead('首頁之下，分成三層：大館是地區（如東歐），小館是子地區（如克羅埃西亞・巴爾幹），最後是單一行程頁。每一層共用同一套元件，使用者從哪一層進來都不會迷路。')}
      ${tabBox('大館 REGION PAGE', `
        <div class="case-grid" style="grid-template-columns: minmax(0, 251fr) minmax(0, 318fr); align-items: start">
          ${caseScroll({ src: `${img}/pages-region-before.jpg`, alt: '大館改版前（東歐）', caption: '改版前' })}
          ${caseScroll({ src: `${img}/pages-region-after.jpg`, alt: '大館改版後（東歐）', caption: '改版後（可在框內捲動）' })}
        </div>
        <p class="gt-box-text">拿掉塞滿主題 Banner 的左側欄，改成單欄，電腦與手機才能共用同一套結構。篩選從一排難點的小勾選框，改成「篩選地區（可複選）」的膠囊按鈕，選中即填色，手指也點得準。</p>
        <p class="gt-box-text">列表分成三層：行程名稱加粗、紅字亮點、價格放大並靠右對齊，掃一眼就能比價。促銷仍保留在「熱門推薦」輪播，但不再壓過搜尋，業務要的曝光與使用者要的找行程兩邊都顧到。</p>
      `)}
      ${tabBox('小館：子地區頁 AREA PAGE', `
        <div class="case-grid" style="grid-template-columns: minmax(0, 1fr) 120px; align-items: start">
          ${caseScroll({ src: `${img}/pages-area-desktop.jpg`, alt: '小館（克羅埃西亞・巴爾幹）電腦版', caption: '網頁版' })}
          ${phone(`${img}/pages-area-mobile.jpg`, '小館（克羅埃西亞・巴爾幹）手機版', '手機版')}
        </div>
      `)}
      ${tabBox('行程頁：特色內頁 TOUR PAGE', `
        <div class="case-grid" style="grid-template-columns: minmax(0, 116fr) minmax(0, 298fr) minmax(0, 145fr); align-items: start">
          ${phone(`${img}/pages-trip-before.jpg`, '改版前的行程特色內頁（整張長圖）', '改版前')}
          ${caseScroll({ src: `${img}/pages-trip-desktop.jpg`, alt: '改版後行程頁（電腦版）', caption: '改版後網頁版' })}
          ${phone(`${img}/pages-trip-mobile.jpg`, '改版後行程頁（手機版）', '改版後手機版')}
        </div>
        <p class="gt-box-text">改版前，行程的特色介紹是一整張設計好的長圖：文字做在圖裡，手機上只能縮小看、搜尋引擎讀不到，每次修改都得重新出圖。</p>
        <p class="gt-box-text">改版後拆成可重複使用的區塊：出發日曆與價格、航班資訊、行程地圖、特別企劃影片、行程重點、景點介紹卡片，文字都是真正的網頁文字，手機上自動改為單欄。延續首頁的區塊化構想，線控可以依行程內容多寡新增或減少區塊，不必每次重新設計整張圖。</p>
      `)}
    `,
  },
  {
    id: 'rwd', num: '04', zh: 'RWD 規劃', en: 'RESPONSIVE',
    content: `
      ${lead('RWD 不是把電腦版縮小，而是重新規劃屬於手機的操作方式。')}
      ${rwdBox('主題企劃的首頁區塊呈現：網頁版以 Tab 的方式區分類型，每個類型用三個企劃做主打；手機版則改成左右滑動', 'rwd-theme-desktop.jpg', 'rwd-theme-mobile.jpg')}
      ${rwdBox('熱門國家：網頁版以公司熱賣的程度做順序規劃，後台依設計的版面讓各線控可以自行規劃區塊的比重及順序分配；手機版以清單式的方式整齊列出，讓使用者可以清楚點選', 'rwd-hot-desktop.jpg', 'rwd-menu-mobile.jpg', 'minmax(0, 945fr) auto minmax(0, 317fr)')}
      ${rwdBox('篩選：一排標籤，改成兩個下拉選單', 'rwd-filter-desktop.jpg', 'rwd-filter-mobile.jpg')}
    `,
  },
  {
    id: 'brand', num: '05', zh: '品牌系統', en: 'BRAND SYSTEM',
    content: `
      ${lead('網站之外，也重新整理了旗下三個品牌的 CIS 規範：巨匠旅遊、珍藏旅遊與新視界假期。')}
      ${text('三個品牌各有定位：珍藏旅遊的前身是被巨匠旅遊併購的典藏旅遊（LUXE TRAVEL），併購後重新定位為高價位品牌；新視界假期則是原有品牌，主打價格較親民的團體旅遊。')}
      ${text('原本計畫重新設計三個品牌的 LOGO，後來公司高層決定換個方向，最後改為重整規範：2019 年先為巨匠旅遊 LOGO 整理出基本比例、中英文字體與色彩規範（CMYK、RGB、色碼與 Pantone），再以同樣的邏輯整理珍藏旅遊與新視界假期，並延伸到 DM 公版等應用，讓三個品牌各自可辨識，放在一起又看得出是同一個家族。')}
      ${tabBox('巨匠旅遊 LOGO 規範 BRAND GUIDE', fig(`${img}/brand-logo-guide.jpg`, '巨匠旅遊 LOGO 規範：比例、字體與色彩'), { fill: true })}
      ${tabBox('三品牌 LOGO 調整過程與定案 LOGO REFINE', `
        <p class="gt-box-title">1. 調整與定案</p>
        <div class="case-grid" style="grid-template-columns: minmax(0, 388fr) minmax(0, 182fr); align-items: start">
          ${fig(`${img}/brand-logo-versions.jpg`, '三品牌 LOGO 版本演進與配色', '調整過程')}
          ${fig(`${img}/brand-logo-final.jpg`, '珍藏旅遊與新視界假期 LOGO 定案規範', '定案')}
        </div>
      `, { fill: true })}
      ${tabBox('標準組合與應用 LOGO SYSTEM', `
        <p class="gt-box-title">2. 規範與應用</p>
        <div class="gt-lockups">
          ${fig(`${img}/brand-lockups.jpg`, '凱旋旅行社、巨匠旅遊、珍藏旅遊、新視界假期的標準組合', '各品牌的標準組合規範')}
          ${fig(`${img}/brand-dm-footers.jpg`, '三個品牌的 DM 版尾', 'DM 版尾的品牌規範')}
        </div>
      `, { fill: true })}
      ${caseLabel('子品牌網站：珍藏旅遊 SUB-BRAND SITE')}
      <p class="gt-sub-lead">沿用巨匠的版面系統，只換品牌色與內容就能上線。</p>
      <div class="gt-compare">
        <figure><img src="${img}/brand-compare-artisan.jpg" alt="巨匠旅遊官網首頁" loading="lazy" /><figcaption><b class="gt-dot" style="--c:#a00217"></b>巨匠旅遊</figcaption></figure>
        <span class="gt-rwd-arrow" aria-hidden="true">→</span>
        <figure><img src="${img}/brand-compare-treasure.jpg" alt="珍藏旅遊官網首頁" loading="lazy" /><figcaption><b class="gt-dot" style="--c:#3b1f6b"></b>珍藏旅遊</figcaption></figure>
      </div>
      <div class="gt-sec">
        <img class="gt-sec-page" src="${img}/brand-treasure-tab-01.jpg" alt="珍藏旅遊官網（電腦版）" loading="lazy" />
        <img class="gt-sec-phone" src="${img}/brand-treasure-mobile.jpg" alt="珍藏旅遊官網（手機版）" loading="lazy" />
        <div class="gt-sec-note gt-sec-note--tab">
          <p class="gt-sec-title">Tab 收納兩種優惠區塊</p>
          <p class="gt-sec-text">主視覺下方用 Tab 切換「貼心好禮」與「早鳥優惠」，兩種優惠共用同一塊版位，不把首頁拉長。</p>
        </div>
        <div class="gt-sec-shots">
          <img src="${img}/brand-treasure-tab-gifts.jpg" alt="貼心好禮分頁展開" loading="lazy" />
          <img src="${img}/brand-treasure-tab-earlybird.jpg" alt="早鳥優惠分頁展開" loading="lazy" />
        </div>
        <div class="gt-sec-note gt-sec-note--color">
          <p class="gt-sec-title">用顏色區分地區</p>
          <p class="gt-sec-text">每個地區對應一個顏色：電腦版標在行程卡片的角落，手機版改成整條色帶當作分段，往下滑時一眼就知道換到下一個地區。</p>
        </div>
        <div class="gt-sec-card gt-sec-card--a"><img src="${img}/brand-treasure-color-card.jpg" alt="電腦版：行程卡片角落的地區色塊" loading="lazy" /></div>
        <div class="gt-sec-card gt-sec-card--b"><img src="${img}/brand-treasure-color-band.jpg" alt="手機版：整條地區色帶" loading="lazy" /></div>
        <i class="gt-sec-line gt-sec-line--1" aria-hidden="true"></i>
        <i class="gt-sec-line gt-sec-line--2" aria-hidden="true"></i>
        <i class="gt-sec-line gt-sec-line--3" aria-hidden="true"></i>
        <p class="gt-sec-cap gt-sec-cap--web">網頁版</p>
        <p class="gt-sec-cap gt-sec-cap--m">手機版</p>
      </div>
    `,
  },
  {
    id: 'more', num: '06', zh: '更多頁面', en: 'MORE PAGES',
    content: `
      ${lead('同一套頁首、表單、卡片與頁尾，也延伸到會員、產品專頁與服務頁面。')}
      <div class="case-grid case-grid--3 case-thumbs">
        ${[
          ['member-join.jpg', '加入會員'],
          ['forgot-password.png', '忘記密碼'],
          ['mini-tour.png', '兩人成行（設計稿示意）'],
          ['air-ticket.png', '國際機票（設計稿示意）'],
          ['corporate-desktop.jpg', '企業專區'],
          ['order-desktop.jpg', '我的訂單'],
          ['member-bonus.jpg', '會員登入・紅利'],
          ['dm-download.jpg', 'B2B DM 下載頁（版位規劃）'],
          ['member-join-mobile.jpg', '加入會員（手機版）'],
        ].map(([f, t]) => caseMedia({ src: `${img}/more-${f}`, alt: t, ratio: '4 / 3', caption: t })).join('')}
      </div>
      <div class="case-more-link">
        ${text('同時期的主題活動頁、DM、GDN、EDM 與社群廣告，收錄在「其他作品」。')}
        <a class="pill-btn pill-btn--wide" href="${BASE}other-works.html">${pillInner('看其他作品')}</a>
      </div>
    `,
  },
]

document.querySelector('#app').innerHTML = `
  ${header('works', { back: BACK_WORK })}
  <main>
    ${caseHero({
      titleZh: '巨匠旅遊',
      titleEn: 'ARTISAN TOUR',
      cover: { src: `${img}/hero-devices.jpg`, alt: '改版後的巨匠旅遊官網：筆電上的首頁，與兩支手機上的首頁和選單' }, // trial key visual; hero-mockup-a.jpg is the earlier version
      facts: [{ label: '任職', value: '2016.12 – 2021.01' }, { label: '產業', value: '旅遊業｜旅行社' }],
      metaCols: [
        [{ label: '負責項目', value: ['官網改版・RWD 規劃｜2019 – 2021', '品牌 CIS 規範重整｜2019', '行銷視覺設計｜2016 – 2021', '設計團隊管理｜2020 – 2021'] }],
        [{ label: '合作形式', value: ['在職・視覺設計主任'] }, { label: '設計內容', value: ['首頁、大館、小館、行程頁、會員系統', 'LOGO 規範・DM 公版', 'Banner・GDN・DM・雜誌・社群廣告・EDM'] }],
      ],
    })}
    ${caseBody({ name: 'ARTISAN TOUR', sections })}
    ${casePager(pagerFor('giant'))}
  </main>
  ${footer()}
`

initLayout()
initCaseToc()
// 更多頁面: click a thumbnail to see the whole page large; ←/→ steps through the nine
initLightbox(['#more .case-thumbs .case-media-frame > img'])
