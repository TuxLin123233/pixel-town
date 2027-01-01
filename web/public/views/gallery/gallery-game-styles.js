/* 展厅 · 陈列廊 —— 游戏化外壳（设计稿 studio-gallery-v1）
   沿用已有画廊逻辑与 id，把页面重排成「展墙」：抬头 / 驻站画师 / 检索台 / 木框画作。
   蓝本：web/tools/design-language/mocks/studio-gallery.html */
export const galleryGameStyles = `
  .pl-page { max-width: 460px; margin: 0 auto; padding: 0 0 96px !important; }

  .pl-page > .pl-bar { padding: 10px 16px 2px !important; display: flex; align-items: baseline; gap: 7px; }
  .pl-page > .pl-bar .pl-bar-title { font-family: var(--pl-font-pixel); font-size: 24px; font-weight: 400; line-height: 1.1; }
  .pl-page > .pl-bar .g-hall { font-family: var(--pl-font-pixel); font-size: 9px; color: var(--pl-text-3); letter-spacing: .1em; }
  .pl-page > .pl-bar .pl-bar-sub {
    order: 5; margin-left: auto; font-family: var(--pl-font-pixel); font-size: 10px; color: var(--pl-text-2);
    border: 1px solid var(--pl-line-2); border-radius: 2px; padding: 1px 7px; background: var(--pl-surface);
  }
  .pl-page > .pl-bar .pl-bar-spacer { display: none; }
  .pl-page > .pl-bar .pl-icon-btn { margin-left: 2px; order: 6; }

  .g-sec { display: flex; align-items: baseline; gap: 6px; padding: 8px 16px 5px; }
  .g-sec span { font-family: var(--pl-font-pixel); font-size: 11px; color: var(--pl-text); }
  .g-sec em { font-style: normal; font-family: var(--pl-font-pixel); font-size: 8px; color: var(--pl-text-3); letter-spacing: .09em; }

  /* 驻站画师 */
  .pl-page .stories { display: flex; gap: 8px; padding: 0 16px 10px !important; overflow-x: auto; overflow-y: hidden; }
  .pl-page .story { flex: none; width: 46px !important; gap: 2px !important; }
  .pl-page .story-ring {
    width: 42px !important; height: 42px !important; border-radius: 3px !important;
    background: var(--pl-surface) !important; border: 1px solid var(--pl-line-2) !important;
  }
  .pl-page .story-ring.is-key { border-color: var(--pl-gold) !important; background: var(--pl-gold-soft) !important; box-shadow: 2px 2px 0 rgba(217,144,26,.2); }
  .pl-page .story b { font-family: var(--pl-font-pixel); font-size: 9px !important; color: var(--pl-text-2) !important; }

  /* 检索台 */
  .pl-page .finder { padding: 0 16px 10px !important; }
  .pl-page .search-row { display: flex; gap: 6px; }
  .pl-page .search-input {
    flex: 1; height: 32px !important; background: var(--pl-surface) !important;
    border: 1px solid var(--pl-line-2) !important; border-radius: 2px !important;
    box-shadow: 2px 2px 0 rgba(31,28,23,.12) !important; font-size: 11px !important; padding-left: 10px !important;
  }
  html[data-mood="dark"] .pl-page .search-input { box-shadow: 2px 2px 0 rgba(0,0,0,.3) !important; }
  .pl-page .filter-toggle {
    flex: none; height: 32px; padding: 0 10px; border-radius: 2px !important;
    background: var(--pl-surface) !important; border: 1px solid var(--pl-line-2) !important;
    font-family: var(--pl-font-pixel); font-size: 10px !important; color: var(--pl-text-2) !important;
    box-shadow: 2px 2px 0 rgba(31,28,23,.12) !important;
  }
  .pl-page .filter-toggle[aria-expanded="true"] { background: var(--pl-gold) !important; color: var(--pl-gold-ink) !important; border-color: #8f5c0d !important; }
  .pl-page .filter-panel {
    background: var(--pl-surface) !important; border: 1px solid var(--pl-line-2) !important; border-radius: 3px !important;
    box-shadow: 3px 3px 0 rgba(31,28,23,.12) !important; margin-top: 8px;
  }

  /* 今日一题：像一条站内命题横幅 */
  .pl-page .daily {
    margin: 0 16px 10px !important; border: 1px solid var(--pl-gold) !important; border-radius: 2px !important;
    background: var(--pl-surface) !important; box-shadow: 3px 3px 0 rgba(217,144,26,.16) !important;
    padding: 8px 10px !important; position: relative;
  }
  .pl-page .daily::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: var(--pl-gold); }
  .pl-page .daily-day { font-family: var(--pl-font-pixel); font-size: 9px; }
  .pl-page .daily-theme { font-size: 12px; }
  .pl-page .daily-cta { background: var(--pl-gold) !important; border-radius: 2px !important; font-family: var(--pl-font-pixel); font-size: 10px !important; color: var(--pl-gold-ink) !important; }
  .pl-page .daily-top { display: none !important; }

  /* 展墙：木框 + 铭牌 */
  .pl-page .pl-masonry {
    padding: 2px 12px 6px !important; gap: 10px !important;
    background-image: repeating-linear-gradient(90deg, rgba(31,28,23,.03) 0 1px, transparent 1px 26px);
  }
  html[data-mood="dark"] .pl-page .pl-masonry { background-image: repeating-linear-gradient(90deg, rgba(255,255,255,.025) 0 1px, transparent 1px 26px); }
  .pl-page .pl-col { gap: 10px !important; }

  .pl-page .card {
    position: relative; background: #2d261e !important; border: 1px solid #4c4031 !important;
    border-radius: 2px !important; padding: 5px !important; margin: 0 !important;
    box-shadow: 0 3px 0 rgba(0,0,0,.25) !important; overflow: visible !important;
  }
  .pl-page .card::before, .pl-page .card::after {
    content: ''; position: absolute; top: 2px; width: 3px; height: 3px; background: #8a7554; z-index: 2;
  }
  .pl-page .card::before { left: 2px; }
  .pl-page .card::after { right: 2px; }
  .pl-page .card .art {
    display: block; width: 100% !important; height: auto !important; aspect-ratio: 1 / 1;
    object-fit: cover; border: 1px solid #0e0c09 !important; border-radius: 0 !important;
    background: #1f2438; margin: 0 !important;
  }
  .pl-page .card .card-meta {
    background: var(--pl-surface) !important; border: 1px solid var(--pl-line) !important;
    border-radius: 2px !important; margin: 5px 0 0 !important; padding: 5px 6px !important;
  }
  .pl-page .card .card-name { font-family: var(--pl-font-pixel) !important; font-size: 11px !important; line-height: 1.35; }
  .pl-page .card .card-sub { font-size: 9px !important; color: var(--pl-text-3) !important; }
  .pl-page .card .card-av { display: none !important; }
  .pl-page .card .card-tags, .pl-page .card .card-time, .pl-page .card .card-size { display: none !important; }
  .pl-page .card .card-like { color: var(--pl-gold) !important; font-family: var(--pl-font-pixel); font-size: 10px !important; }

  .pl-page .pl-sentinel { color: var(--pl-text-3); font-size: 11px; padding: 14px 0; }
  .pl-page .discover { display: none !important; }
  .pl-page .disclaimer { font-size: 9px !important; color: var(--pl-text-3) !important; padding: 8px 16px 0 !important; opacity: .8; }
  .pl-page .copyright { font-size: 9px !important; color: var(--pl-text-3) !important; padding: 4px 16px 12px !important; }

  /* 画师主页子页保持平面，不套画框 */
  .pl-page .author-page { padding: 0 16px !important; }
  .pl-page .author-works .card { background: var(--pl-surface) !important; border-color: var(--pl-line) !important; box-shadow: 2px 2px 0 rgba(31,28,23,.08) !important; }
  /* plaque-join：把作者行并进白色铭牌，隐藏色板与评论提示 */
  .pl-page .card .ig-pal, .pl-page .card .ig-cap { display: none !important; }
  .pl-page .card .card-meta { margin-bottom: 0 !important; border-bottom: 0 !important; border-radius: 2px 2px 0 0 !important; padding-bottom: 2px !important; }
  .pl-page .card .card-sub {
    display: flex !important; align-items: center; gap: 4px;
    background: var(--pl-surface) !important; border: 1px solid var(--pl-line) !important; border-top: 0 !important;
    border-radius: 0 0 2px 2px !important; margin: 0 !important; padding: 0 6px 5px !important;
    color: var(--pl-text-2) !important; font-size: 9px !important;
  }
  .pl-page .card .card-author { color: var(--pl-text-2) !important; }

`
