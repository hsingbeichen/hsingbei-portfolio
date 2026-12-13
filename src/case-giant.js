import { BASE, IMG, BACK_WORK, header, footer, initLayout, pillInner } from './shared/layout.js'
import { text, lead, caseHero, caseBody, caseLabel, caseMedia, caseScroll, caseCompare, casePager, initCaseToc } from './cases/case.js'
import { pagerFor } from './shared/works.js'
import { initLightbox } from './cases/lightbox.js'

const img = `${IMG}/giant`

// 文字為依目前資訊整理的草稿，待 Hsingbei 修訂；未提供 src 的圖會顯示灰色「圖片待補」框
// 手機截圖：放在窄的可捲動框裡
const phone = (src, alt) => caseScroll({ src, alt, phone: true })
// 編號步驟膠囊（工作流程、頁面層級共用）
const steps = (items) => `
  <ul class="skill-tags">
    ${items.map((t, i) => `<li class="skill-tag">${String(i + 1).padStart(2, '0')} ${t}</li>`).join('')}
  </ul>
`

const sections = [
  {
    id: 'overview', num: '01', zh: '專案概覽', en: 'OVERVIEW',
    content: `
      ${lead('2019–2021 年，我與行銷設計主管一起改版巨匠旅遊官網。主管整理各頁的需求與內容，我負責把需求變成介面：版面架構、視覺規範與 RWD 設計。改版上線至今，現行官網仍保留約 80–85% 的架構與規範。')}
      ${text('改版的起點，是手機用戶越來越多。舊官網只有電腦版，首頁塞滿資訊、每個區塊都在搶注意力，用手機很難找到想要的行程；這次改版的目標，就是讓客人用手機也能順利找到適合自己的行程。')}
      ${text('我的設計範圍從首頁、大館、小館一路到行程頁，也包含會員、產品專頁與子品牌網站，並重新整理三個品牌的 CIS 規範。2021 年離職前，整站設計稿已全數完成。')}
      ${text('之後公司因品牌調整陸續加入新區塊，例如「日本搶先報」與關係企業專區，都是沿用原本的區塊模式擴充，不必推翻重做，這也是當初區塊化設計想做到的彈性。')}
      ${caseLabel('工作流程 WORKFLOW')}
      ${steps(['主管整理需求', 'UI 與 RWD 設計', '與主管討論調整', '老闆們決議', '交付前端切版'])}
      ${caseLabel('當時 vs 現在 THEN & NOW')}
      <div class="case-grid case-grid--2">
        ${caseMedia({ alt: '當時設計稿：熱門國家區塊', ratio: '4 / 3' })}
        ${caseMedia({ alt: '現在線上：同一區塊', ratio: '4 / 3' })}
      </div>
    `,
  },
  {
    id: 'home', num: '02', zh: '首頁：從拼貼到系統', toc: '首頁', en: 'HOMEPAGE',
    content: `
      ${lead('舊版首頁把所有資訊都放了上來；新版先解決「找行程」，再用一致的區塊模式，帶著使用者往下逛。')}
      <div class="case-grid case-grid--2 case-grid--even" style="--even-ratio: 1200 / 1608">
        ${caseScroll({ src: `${img}/home-before.jpg`, alt: '改版前的巨匠旅遊首頁', caption: '改版前' })}
        ${caseScroll({ src: `${img}/home-after-desktop.jpg`, alt: '改版後的巨匠旅遊首頁（電腦版）', caption: '改版後' })}
      </div>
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
      ${lead('首頁之下，行程分成三層：大館是地區（如東歐），小館是子地區（如克羅埃西亞・巴爾幹），最後是單一行程頁。每一層共用同一套元件，使用者從哪一層進來都不會迷路。')}
      ${steps(['大館：地區', '小館：子地區', '行程頁'])}
      ${caseLabel('大館：改版前 → 改版後 REGION PAGE')}
      <div class="case-grid case-grid--2" style="align-items: start">
        ${caseScroll({ src: `${img}/pages-region-before.jpg`, alt: '大館改版前（東歐）', caption: '改版前' })}
        ${caseScroll({ src: `${img}/pages-region-after.jpg`, alt: '大館改版後（東歐）', caption: '改版後' })}
      </div>
      ${text('拿掉塞滿主題 Banner 的左側欄，改成單欄，電腦與手機才能共用同一套結構。篩選從一排難點的小勾選框，改成「篩選地區（可複選）」的膠囊按鈕，選中即填色，手指也點得準。')}
      ${text('列表分成三層：行程名稱加粗、紅字亮點、價格放大並靠右對齊，掃一眼就能比價。促銷仍保留在「熱門推薦」輪播，但不再壓過搜尋，業務要的曝光與使用者要的找行程兩邊都顧到。')}
      ${caseLabel('小館：子地區頁 AREA PAGE')}
      <div class="case-grid" style="grid-template-columns: minmax(0, 1fr) 160px; align-items: start">
        ${caseScroll({ src: `${img}/pages-area-desktop.jpg`, alt: '小館（克羅埃西亞・巴爾幹）電腦版', caption: '電腦版' })}
        ${phone(`${img}/pages-area-mobile.jpg`, '小館（克羅埃西亞・巴爾幹）手機版')}
      </div>
      ${text('左側標出所在地區與「更多相鄰旅遊專區」，可以直接跳到鄰近的子地區；行程卡片以色塊標籤區分巨匠旅遊、珍藏旅遊、新視界假期等旗下品牌。')}
      ${caseLabel('行程頁：特色內頁 改版前 → 改版後 TOUR PAGE')}
      <div class="case-grid" style="grid-template-columns: 160px minmax(0, 1fr) 160px; align-items: start">
        ${phone(`${img}/pages-trip-before.jpg`, '改版前的行程特色內頁（整張長圖）')}
        ${caseScroll({ src: `${img}/pages-trip-desktop.jpg`, alt: '改版後行程頁（電腦版）', caption: '改版後（電腦版）' })}
        ${phone(`${img}/pages-trip-mobile.jpg`, '改版後行程頁（手機版）')}
      </div>
      ${text('改版前，行程的特色介紹是一整張設計好的長圖：文字做在圖裡，手機上只能縮小看、搜尋引擎讀不到，每次修改都得重新出圖。')}
      ${text('改版後拆成可重複使用的區塊：出發日曆與價格、航班資訊、行程地圖、特別企劃影片、行程重點、景點介紹卡片，文字都是真正的網頁文字，手機上自動改為單欄。延續首頁的區塊化構想，線控可以依行程內容多寡新增或減少區塊，不必每次重新設計整張圖。')}
    `,
  },
  {
    id: 'rwd', num: '04', zh: 'RWD 規劃', en: 'RESPONSIVE',
    content: `
      ${lead('RWD 不是把電腦版縮小，而是替手機重新安排操作方式。')}
      ${[
        { label: '卡片：不縮小，改成左右滑動', d: 'rwd-theme-desktop.jpg', m: 'rwd-theme-mobile.jpg' },
        { label: '篩選：一排標籤，改成兩個下拉選單', d: 'rwd-filter-desktop.jpg', m: 'rwd-filter-mobile.jpg' },
      ].map((r) => `
        <div class="gt-rwd-pair">
          <figure><img src="${img}/${r.d}" alt="${r.label}（電腦版）" loading="lazy" /><figcaption>電腦版</figcaption></figure>
          <span class="gt-rwd-arrow" aria-hidden="true">→</span>
          <figure><img src="${img}/${r.m}" alt="${r.label}（手機版）" loading="lazy" /><figcaption>手機版</figcaption></figure>
          <p class="gt-rwd-note">${r.label}</p>
        </div>
      `).join('')}
    `,
  },
  {
    id: 'brand', num: '05', zh: '品牌系統', en: 'BRAND SYSTEM',
    content: `
      ${lead('網站之外，我也重新整理了旗下三個品牌的 CIS 規範：巨匠旅遊、珍藏旅遊與新視界假期。')}
      ${text('三個品牌各有定位：珍藏旅遊的前身是被巨匠旅遊併購的典藏旅遊（LUXE TRAVEL），併購後重新定位為高價位品牌；新視界假期則是原有品牌，主打價格較親民的團體旅遊。')}
      ${text('原本計畫重新設計三個品牌的 LOGO，後來公司高層決定換個方向，最後改為重整規範：2019 年先為巨匠旅遊 LOGO 整理出基本比例、中英文字體與色彩規範（CMYK、RGB、色碼與 Pantone），再以同樣的邏輯整理珍藏旅遊與新視界假期，並延伸到 DM 公版等應用，讓三個品牌各自可辨識，放在一起又看得出是同一個家族。')}
      ${caseLabel('巨匠旅遊 LOGO 規範 BRAND GUIDE')}
      ${caseMedia({ src: `${img}/brand-logo-guide.png`, alt: '巨匠旅遊 LOGO 規範：比例、字體與色彩', ratio: '1122 / 746', fit: 'contain' })}
      ${caseLabel('三品牌 LOGO 調整過程與定案 LOGO REFINE')}
      <div class="case-grid" style="grid-template-columns: minmax(0, 428fr) minmax(0, 157fr); align-items: start">
        ${caseMedia({ src: `${img}/brand-logo-versions.png`, alt: '三品牌 LOGO 版本演進與配色', ratio: '428 / 312', fit: 'contain', caption: '調整過程' })}
        ${caseMedia({ src: `${img}/brand-logo-final.jpg`, alt: '珍藏旅遊與新視界假期 LOGO 定案規範', ratio: '1200 / 1763', fit: 'contain', caption: '定案' })}
      </div>
      ${caseLabel('子品牌網站：珍藏旅遊 SUB-BRAND SITE')}
      <p class="gt-sub-lead">沿用巨匠的版面系統，只換品牌色與內容就能上線。</p>
      <div class="gt-compare">
        <figure><img src="${img}/brand-compare-artisan.jpg" alt="巨匠旅遊官網首頁" loading="lazy" /><figcaption><b class="gt-dot" style="--c:#a00217"></b>巨匠旅遊</figcaption></figure>
        <span class="gt-rwd-arrow" aria-hidden="true">→</span>
        <figure><img src="${img}/brand-compare-treasure.jpg" alt="珍藏旅遊官網首頁" loading="lazy" /><figcaption><b class="gt-dot" style="--c:#3b1f6b"></b>珍藏旅遊</figcaption></figure>
      </div>
      <p class="gt-sub-kicker">在同一套系統上，為珍藏的內容做的調整</p>
      <div class="gt-sub">
        <figure class="gt-sub-page"><img src="${img}/brand-treasure-tab-01.jpg" alt="珍藏旅遊官網（電腦版）" loading="lazy" /><figcaption>電腦版</figcaption></figure>
        <div class="gt-sub-notes">
          <div class="gt-sub-note">
            <p class="gt-sub-title">Tab 收納兩種優惠區塊</p>
            <div class="gt-sub-shots">
              <img src="${img}/brand-treasure-tab-gifts.jpg" alt="貼心好禮分頁展開" loading="lazy" />
              <img src="${img}/brand-treasure-tab-earlybird.jpg" alt="早鳥優惠分頁展開" loading="lazy" />
            </div>
            <p class="gt-sub-text">主視覺下方用 Tab 切換「貼心好禮」與「早鳥優惠」，兩種優惠共用同一塊版位，首頁不會越來越長，手機上也更好滑。</p>
          </div>
        </div>
        <figure class="gt-sub-phone"><img src="${img}/brand-treasure-mobile.jpg" alt="珍藏旅遊官網（手機版）" loading="lazy" /><figcaption>手機版</figcaption></figure>
        <div class="gt-sub-note gt-sub-note--wide">
          <p class="gt-sub-title">用顏色區分地區</p>
          <div class="gt-sub-pair">
            <figure><img style="object-position: left bottom" src="${img}/brand-treasure-color-card.jpg" alt="電腦版：行程卡片角落的地區色塊" loading="lazy" /><figcaption>電腦版：卡片角落</figcaption></figure>
            <figure><img src="${img}/brand-treasure-color-band.jpg" alt="手機版：整條地區色帶" loading="lazy" /><figcaption>手機版：整條色帶</figcaption></figure>
          </div>
          <p class="gt-sub-text">每個地區對應一個顏色：電腦版標在行程卡片的角落，手機版改成整條色帶當作分段，往下滑時一眼就知道換到下一個地區。</p>
        </div>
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
        ].map(([f, t]) => caseMedia({ src: `${img}/more-${f}`, alt: t, ratio: '4 / 3', caption: t })).join('')}
      </div>
      <div class="case-more-link">
        ${text('同時期的 DM、雜誌與社群廣告等平面作品，收錄在首頁的「其他作品」。')}
        <a class="pill-btn pill-btn--wide" href="${BASE}#other-works">${pillInner('看其他作品')}</a>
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
      meta: [
        { label: '負責項目', value: ['官網改版・RWD 規劃｜2019 – 2021', '品牌 CIS 規範重整｜2019', '行銷視覺設計｜2016 – 2021', '設計團隊管理｜2020 – 2021'] },
        { label: '任職期間', value: ['2016.12 – 2021.01'] },
        { label: '產業', value: ['旅遊業｜旅行社'] },
        { label: '合作形式', value: ['在職・視覺設計主任'] },
        { label: '設計內容', value: ['首頁、大館、小館、行程頁、會員系統', 'LOGO 規範・DM 公版', 'Banner・GDN・DM・雜誌・社群廣告・EDM'] },
      ],
    })}
    ${caseBody({ name: 'ARTISAN TOUR', sections })}
    ${casePager(pagerFor('giant'))}
  </main>
  ${footer()}
`

initLayout()
initCaseToc()
// 更多頁面: click a thumbnail to see the whole page large; ←/→ steps through the six
initLightbox(['#more .case-thumbs .case-media-frame > img'])
