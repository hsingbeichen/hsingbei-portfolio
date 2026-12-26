import { BASE, header, footer, initLayout, pillInner } from './shared/layout.js'
import { works as featured, pad } from './shared/works.js'
import './home.css'

const IMG = `${BASE}images/home`

const values = [
  { label: 'Question', icon: 'icon-question.svg', w: 25.1921, h: 27.0303, scale: 0.86 },
  { label: 'Notice', icon: 'icon-notice.svg', w: 21, h: 17, scale: 0.74 },
  { label: 'Discover', icon: 'icon-discover.svg', w: 5.28917, h: 22.6679, scale: 0.8 },
  { label: 'Create', icon: 'icon-create.svg', w: 20.0015, h: 20.0015, scale: 0.78 },
]

// 其他作品: four cards, each opening its section on other-works.html
const otherWorks = [
  { id: 'campaign', zh: '主題活動頁', en: 'CAMPAIGN PAGES', cover: 'campaign-taiwan-flowers.jpg' },
  { id: 'banner', zh: '數位廣告', en: 'GDN BANNER', cover: 'banner-russia-300x600.jpg' },
  { id: 'print', zh: 'DM・印刷', en: 'PRINT', cover: 'print-dm-germany-13d.jpg' },
  { id: 'social', zh: '社群廣告', en: 'SOCIAL ADS', cover: 'social-croatia.jpg' },
]

document.querySelector('#app').innerHTML = `
  ${header()}

  <main>
    <section class="hero" id="home">
      <div class="shell hero-inner">
        <h1 class="hero-title rise">Design-to-<br /><span class="accent">Code</span></h1>
        <p class="hero-skills rise">Visual Design · Web · UI · Digital Experience</p>
        <p class="hero-quote rise">用設計把好看延伸到<br />真正能被使用<span class="stop">。</span></p>
        <div class="scroll-hint rise" aria-hidden="true"><span class="line"></span>Scroll</div>
      </div>
    </section>

    <section class="section works" id="works">
      <div class="shell">
        <h2 class="section-title reveal"><span class="zh">精選作品</span><span class="en">SELECTED WORKS</span><span class="count">${pad(featured.length)} PROJECTS</span></h2>
        <div class="featured-list">
          ${featured.map((work, index) => `
            <${work.page ? `a class="featured-row reveal" href="${work.page}"` : 'div class="featured-row is-soon reveal"'}>
              <span class="num">${pad(index + 1)}</span>
              <div class="info">
                <h3>${work.title}</h3>
                ${work.subtitle ? `<p class="subtitle">${work.subtitle}</p>` : ''}
              </div>
              <div class="meta">
                <p class="tags">${work.tags}</p>
                <p class="period">${work.period}</p>
              </div>
              ${work.page ? `<span class="pill-btn">${pillInner('查看案例')}</span>` : '<span class="pill-btn pill-btn--soon">整理中</span>'}
            </${work.page ? 'a' : 'div'}>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="section about" id="about">
      <div class="shell">
        <h2 class="section-title reveal"><span class="zh">關於我</span><span class="en">ABOUT</span></h2>
        <div class="about-body reveal">
          <img class="avatar" src="${IMG}/logo-avatar.svg" width="160.131" height="171.901" alt="Hsingbei 插畫頭像" />
          <div class="about-text">
            <p class="about-title">I believe good design starts with a question.</p>
            <div class="about-meta">
            <p class="about-intro"><span class="about-name">Hsingbei Chen</span> · Since 2016 · Visual design, now bridging design and code.</p>
            <ul class="values">
              ${values.map((v) => `
                <li style="--icon-scale:${v.scale}">
                  <span class="value-icon"><i style="--icon:url(${IMG}/${v.icon});aspect-ratio:${v.w} / ${v.h}"></i></span>
                  <span class="value-label">${v.label}</span>
                </li>
              `).join('')}
            </ul>
            </div>
          </div>
          <a class="pill-btn pill-btn--wide" href="${BASE}about.html">${pillInner('認識我更多')}</a>
        </div>
      </div>
    </section>

    <section class="section other-works" id="other-works">
      <div class="shell">
        <h2 class="section-title reveal"><span class="zh">其他作品</span><span class="en">OTHER WORKS</span></h2>
        <ul class="other-works-grid reveal">
          ${otherWorks.map((w) => `
            <li><a class="other-work-card" href="${BASE}other-works.html#${w.id}">
              <img src="${BASE}images/giant/${w.cover}" alt="" loading="lazy" />
              <span class="other-work-label">${w.zh}<small>${w.en}</small></span>
            </a></li>
          `).join('')}
        </ul>
      </div>
    </section>
  </main>

  ${footer()}
`

initLayout()

// Highlight the nav link of the section currently in view.
const navLinks = document.querySelectorAll('.navbar nav a')
const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return
    navLinks.forEach((link) => link.classList.toggle('is-active', link.dataset.section === entry.target.id))
  })
}, { rootMargin: '-45% 0px -50% 0px' })
document.querySelectorAll('#home, #works, #about, #contact').forEach((el) => spy.observe(el))
