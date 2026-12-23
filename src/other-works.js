import { IMG, BACK_HOME, header, footer, initLayout } from './shared/layout.js'
import { text, lead, caseBody, caseLabel, caseMedia, caseScroll, initCaseToc } from './cases/case.js'
import { initLightbox } from './cases/lightbox.js'
import './other-works.css'

const img = `${IMG}/giant`

// One artwork at its own proportions (w / h), so DM, ads and squares all show uncropped
const art = (file, alt, ratio, caption = alt) => caseMedia({ src: `${img}/${file}`, alt, ratio, caption, fit: 'contain', bare: true })

// GDN set: the wide 970×250 on top, the 300×600 and 300×250 under it, as they ran side by side
const gdnSet = (name, label) => `
  <div class="ow-gdn">
    ${caseLabel(label)}
    ${art(`banner-${name}-970x250.jpg`, `${label} 970×250`, '970 / 250', '970×250')}
    <div class="ow-gdn-row">
      ${art(`banner-${name}-300x600.jpg`, `${label} 300×600`, '300 / 600', '300×600')}
      ${art(`banner-${name}-300x250.jpg`, `${label} 300×250`, '300 / 250', '300×250')}
    </div>
  </div>
`

const sections = [
  {
    id: 'campaign', num: '01', zh: '主題活動頁', en: 'CAMPAIGN PAGES',
    content: `
      ${lead('配合季節與主打行程推出的主題活動頁，從主視覺延伸到整頁的行程介紹與報名資訊。')}
      <div class="case-grid case-grid--3 ow-pages">
        ${caseScroll({ src: `${img}/campaign-railway.jpg`, alt: '鐵道之旅主題活動頁', caption: '鐵道之旅' })}
        ${caseScroll({ src: `${img}/campaign-taiwan-flowers.jpg`, alt: '台灣花季之旅主題活動頁', caption: '台灣花季之旅' })}
        ${caseScroll({ src: `${img}/campaign-military-tattoo.jpg`, alt: '英俄軍樂節主題活動頁', caption: '英俄軍樂節' })}
      </div>
      ${text('可在框內捲動看整頁，點圖可放大。')}
    `,
  },
  {
    id: 'banner', num: '02', zh: '數位廣告', en: 'GDN BANNER',
    content: `
      ${lead('同一檔活動延伸成不同尺寸的 GDN，依版位重新安排標題、日期與 LOGO，小尺寸也讀得到重點。')}
      ${gdnSet('russia', '俄羅斯國際軍樂節｜巨匠旅遊')}
      ${gdnSet('austria', '情深奧捷 12 天｜珍藏旅遊')}
    `,
  },
  {
    id: 'print', num: '03', zh: 'DM・EDM・印刷', toc: 'DM・印刷', en: 'PRINT',
    content: `
      ${lead('行程 DM 依品牌的 DM 公版製作，版尾統一放公司與各分公司資訊；也包含雜誌廣告、EDM 與旅展的人形立牌。')}
      <div class="case-grid case-grid--3 ow-print">
        ${art('print-dm-germany-13d.jpg', '易北漢薩同盟萊茵德意志 深度德國 13 天 DM', '1400 / 1980', '德國 13 天 DM')}
        ${art('print-dm-germany-10d.jpg', '心有所鼠 夢幻德國 10 天 DM', '1400 / 1980', '德國 10 天 DM')}
        ${art('print-magazine-military-tattoo.jpg', '2019 英俄軍樂節盛典雜誌廣告', '1400 / 1812', '英俄軍樂節 雜誌廣告')}
      </div>
      ${caseLabel('更多行程 DM MORE DM')}
      <div class="ow-dm-row" tabindex="0" aria-label="更多行程 DM（可左右滑動，點圖放大）">
        ${[1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13].map((n) => `<figure class="case-media-frame"><img src="${img}/print-dm-${String(n).padStart(2, '0')}.jpg" alt="巨匠旅遊行程 DM" loading="lazy" /></figure>`).join('')}
      </div>
      ${text('同一套 DM 公版延伸出的各線行程 DM，可左右滑動，點圖放大。')}
      <div class="case-grid ow-print-2">
        ${art('print-magazine-02.png', '世界花季之旅雜誌跨頁廣告', '1034 / 634', '世界花季 雜誌跨頁')}
      </div>
      <div class="case-grid case-grid--2 ow-print-3">
        ${caseScroll({ src: `${img}/print-edm-taiwan.jpg`, alt: '國內旅遊 EDM', caption: 'EDM（可在框內捲動）' })}
        ${art('print-standee-itf.jpg', '2017 台北國際旅展活動人形立牌', '1400 / 1980', '2017 旅展 人形立牌')}
      </div>
    `,
  },
  {
    id: 'social', num: '04', zh: '社群廣告', en: 'SOCIAL ADS',
    content: `
      ${lead('臉書與社群用的方形廣告：一張主照片、一個標題，手機上滑過也看得清楚。')}
      <div class="case-grid case-grid--3 ow-social">
        ${art('social-japan-flowers.jpg', '日本花季 百花染春', '1 / 1', '日本花季')}
        ${art('social-croatia.jpg', '島嶼遇見愛 13 天', '1 / 1', '克斯蒙 13 天')}
        ${art('social-central-europe.jpg', '壯麗瑰寶 12 天', '1 / 1', '壯麗瑰寶 12 天')}
        ${art('social-fb-03.png', '奧地利行程臉書廣告', '1 / 1', '奧地利')}
        ${art('social-fb-04.png', '俄羅斯新玩法臉書廣告', '1 / 1', '俄羅斯新玩法')}
      </div>
      ${caseLabel('輪播廣告 CAROUSEL')}
      <div class="ow-carousel" tabindex="0" aria-label="奇幻北境 臉書輪播廣告（可左右滑動）">
        <img src="${img}/social-fb-carousel.png" alt="奇幻北境 臉書輪播廣告：五張連續畫面" loading="lazy" />
      </div>
      ${text('臉書輪播廣告：五張畫面依序介紹行程亮點，可左右滑動。')}
    `,
  },
]

document.querySelector('#app').innerHTML = `
  ${header('works', { back: BACK_HOME })}
  <main>
    <section class="case-hero ow-hero" id="top">
      <div class="shell case-shell">
        <h1 class="case-title rise">
          <span class="case-title-en">OTHER WORKS</span>
          <span class="case-title-zh">其他作品</span>
        </h1>
        <p class="case-text case-lead reveal">巨匠旅遊時期（2016–2021）的行銷視覺：主題活動頁、GDN、DM、EDM 與社群廣告。</p>
      </div>
    </section>
    ${caseBody({ name: 'OTHER WORKS', sections })}
  </main>
  ${footer()}
`

initLayout()
initCaseToc()
// Each section pages on its own in the viewer
initLightbox(sections.map((s) => `#${s.id} .case-media-frame img`))
