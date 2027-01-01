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


  /* ================= 作品详情 · 展品卡（2027-01 重写） ================= */
  .preview-box.exhibit { overflow: hidden; text-align: left; }
  .ex-h-l { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; text-align: left; }
  .ex-kicker {
    font-family: var(--pl-font-pixel); font-size: 8px; line-height: 1;
    letter-spacing: .12em; color: var(--pl-gold);
  }
  html body .preview-box.exhibit .preview-head { margin: 0 -14px 10px !important; padding: 9px 12px !important; }
  html body .preview-box.exhibit .preview-title { font-size: 13px !important; }

  /* 展台：显示器木框 + 四角钉 */
  .ex-stage { display: flex; justify-content: center; padding: 2px 0 12px; }
  .preview-box .preview-art {
    position: relative; display: inline-flex; padding: 7px;
    background: #241f18; border: 1px solid #4c4031; border-radius: 4px;
    box-shadow: 2px 2px 0 rgba(31, 28, 23, .16), inset 0 0 0 1px rgba(255, 255, 255, .06);
  }
  html[data-mood="dark"] .preview-box .preview-art { background: #0e1015; border-color: #2a2f3b; }
  .preview-box .preview-art::before,
  .preview-box .preview-art::after {
    content: ''; position: absolute; top: 3px; width: 4px; height: 4px; background: #8a7a5c;
  }
  .preview-box .preview-art::before { left: 3px; }
  .preview-box .preview-art::after { right: 3px; }
  html body .preview-box #previewCanvas,
  html body .preview-box #previewImg {
    display: block; width: 208px !important; height: 208px !important;
    margin: 0 !important; border: 1px solid #2a241c !important; border-radius: 0 !important;
    background: #fffdf8 !important; object-fit: contain; image-rendering: pixelated;
  }
  html body .preview-box #previewCanvas[hidden],
  html body .preview-box #previewImg[hidden] { display: none !important; }

  /* 铭牌 */
  .ex-plaque {
    margin-bottom: 10px; padding: 9px 10px;
    background: var(--pl-bg); border: 1px solid var(--pl-line); border-radius: 2px;
  }
  .ex-plaque-top { display: flex; align-items: center; gap: 8px; }
  .ex-plaque .preview-who { flex: 1; min-width: 0; display: flex; align-items: center; gap: 8px; }
  .ex-plaque .preview-av {
    flex: none; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center;
    overflow: hidden; background: #2b3350; border: 1px solid var(--pl-line-2); border-radius: 2px !important;
  }
  .ex-plaque .preview-av canvas { display: block; width: 100% !important; height: 100% !important; image-rendering: pixelated; }
  .ex-plaque .preview-av .author-av-ph {
    font-family: var(--pl-font-pixel); font-size: 14px; color: #f2d27c;
  }
  .ex-plaque .preview-author-btn {
    flex: 1; min-width: 0; padding: 0; border: 0; background: none; text-align: left; cursor: pointer;
    font-family: var(--pl-font-pixel); font-size: 11px; line-height: 1.45; color: var(--pl-text);
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  }
  .ex-plaque .preview-author-btn:hover { color: var(--pl-gold); text-decoration: none; }
  .ex-plaque .preview-report {
    flex: none; height: 24px; padding: 0 7px; background: var(--pl-surface);
    border: 1px solid var(--pl-line-2); border-bottom: 2px solid var(--pl-line-2); border-radius: 2px;
    color: var(--pl-text-2); font-family: var(--pl-font-pixel); font-size: 9px; cursor: pointer;
  }
  .ex-plaque .preview-bio {
    margin-top: 7px; padding: 6px 8px; background: var(--pl-surface);
    border: 1px solid var(--pl-line); border-left: 3px solid var(--pl-line-2); border-radius: 2px;
    font-size: 11px; line-height: 1.6; color: var(--pl-text-2);
    white-space: pre-wrap; word-break: break-word;
  }
  .ex-plaque-foot {
    display: flex; align-items: center; gap: 6px; margin-top: 7px; padding-top: 6px;
    border-top: 1px dashed var(--pl-line);
  }
  .ex-foot-lab { font-family: var(--pl-font-pixel); font-size: 9px; color: var(--pl-text-3); letter-spacing: .08em; }
  .ex-plaque-foot .preview-time { font-size: 10px; color: var(--pl-text-3); font-weight: 400; }

  /* 操作键帽：3 列 */
  html body .preview-box .preview-like.ex-keys {
    display: grid !important; grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 6px !important; margin: 0 0 10px !important; padding: 0 !important;
    border-top: 0 !important; justify-content: stretch !important;
  }
  html body .preview-box .ex-keys > button {
    grid-column: auto !important; width: 100% !important; min-width: 0 !important;
    margin: 0 !important; height: 32px !important; padding: 0 4px !important;
    white-space: nowrap; letter-spacing: 0;
  }

  /* 用色面板 */
  .ex-pal {
    margin: 0 0 10px !important; padding: 9px 10px !important;
    background: var(--pl-bg) !important; border: 1px solid var(--pl-line-2) !important;
    border-radius: 2px !important;
  }
  .ex-pal .pal-head { display: flex; align-items: baseline; gap: 6px; margin-bottom: 6px; }
  .ex-pal .pal-title { font-family: var(--pl-font-pixel); font-size: 11px; color: var(--pl-text); }
  .ex-pal .pal-count { margin-left: auto; font-size: 10px; color: var(--pl-text-3); }
  .ex-pal .pal-grid { display: flex; flex-direction: column; gap: 7px; }
  .ex-pal .pal-bar { display: flex; width: 100%; height: 16px; border: 1px solid var(--pl-line-2); overflow: hidden; border-radius: 1px; }
  .ex-pal .pal-bar i { display: block; height: 100%; min-width: 2px; }
  .ex-pal .pal-sum { display: flex; flex-wrap: wrap; gap: 4px 10px; font-size: 10px; color: var(--pl-text-2); }
  .ex-pal .pal-sum b { font-family: var(--pl-font-pixel); font-weight: 400; color: var(--pl-text); }
  .ex-pal .pal-chips { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 5px; }
  .ex-pal .pal-chip {
    display: flex; align-items: center; gap: 4px; min-width: 0; padding: 3px 4px;
    background: var(--pl-surface); border: 1px solid var(--pl-line); border-radius: 2px; cursor: pointer;
  }
  .ex-pal .pal-chip i { width: 12px; height: 12px; flex: none; display: block; border: 1px solid rgba(31,28,23,.35); }
  .ex-pal .pal-chip span {
    min-width: 0; font-family: var(--pl-font-pixel); font-size: 8px; color: var(--pl-text-2);
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .ex-pal .pal-chip em { display: none; }
  .ex-pal .pal-tip { margin-top: 6px; font-size: 9px; color: var(--pl-text-3); text-align: center; }

  /* 留言板 */
  html body .preview-box .ex-cmts {
    margin: 0 !important; padding: 10px !important; background: var(--pl-bg) !important;
    border: 1px solid var(--pl-line-2) !important; border-radius: 2px !important;
  }
  .ex-cmts .cmt-head { display: flex; align-items: center; gap: 6px; margin-bottom: 8px; }
  .ex-cmts .cmt-title {
    flex: 1; font-family: var(--pl-font-pixel); font-size: 11px; font-weight: 400; color: var(--pl-text);
  }
  .ex-cmts .cmt-in {
    width: 100%; box-sizing: border-box; min-height: 54px; padding: 7px 8px !important;
    background: var(--pl-surface) !important; border: 1px solid var(--pl-line-2) !important;
    border-radius: 2px !important; color: var(--pl-text) !important;
    font-size: 12px !important; line-height: 1.6; resize: none;
  }
  .ex-cmts .cmt-in:focus { outline: none; border-color: var(--pl-gold) !important; }
  .ex-cmts .cmt-act { display: flex; align-items: center; gap: 8px; margin-top: 7px; }
  .ex-cmts .cmt-count { flex: 1; font-size: 10px; color: var(--pl-text-3); }
  .ex-cmts .cmt-send { height: 30px !important; padding: 0 10px !important; font-size: 11px !important; }
  .ex-cmts .cmt-fold {
    display: flex; align-items: center; gap: 6px; width: 100%; margin-top: 8px; padding: 7px 8px;
    background: var(--pl-surface); border: 1px solid var(--pl-line); border-radius: 2px;
    color: var(--pl-text-2); font-family: var(--pl-font-pixel); font-size: 10px;
    text-align: left; cursor: pointer;
  }
  .ex-cmts .cmt-fold-ico { font-size: 8px; color: var(--pl-text-3); transition: transform .18s ease; }
  .ex-cmts .cmt-fold[aria-expanded='true'] .cmt-fold-ico { transform: rotate(180deg); }
  .ex-cmts .cmt-fold-num { margin-left: auto; font-size: 9px; color: var(--pl-text-3); }
  .ex-cmts .cmt-scroll { margin-top: 8px; max-height: none; overflow: visible; }
  .ex-cmts .cmt-list { display: flex; flex-direction: column; gap: 6px; }
  .ex-cmts .cmt-more {
    width: 100%; margin-top: 4px; padding: 7px; background: transparent;
    border: 1px dashed var(--pl-line-2); border-radius: 2px; color: var(--pl-text-3);
    font-family: var(--pl-font-pixel); font-size: 10px; cursor: pointer;
  }
  .ex-cmts .cmt-item {
    display: flex; gap: 7px; padding: 7px 8px; background: var(--pl-surface);
    border: 1px solid var(--pl-line); border-radius: 2px;
  }
  .ex-cmts .cmt-av {
    flex: none; width: 24px; height: 24px; display: flex; align-items: center; justify-content: center;
    overflow: hidden; background: #2b3350; border: 1px solid var(--pl-line-2); border-radius: 2px;
  }
  .ex-cmts .cmt-av canvas { display: block; width: 100% !important; height: 100% !important; image-rendering: pixelated; }
  .ex-cmts .cmt-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }
  .ex-cmts .cmt-row { display: flex; align-items: center; gap: 6px; }
  .ex-cmts .cmt-name {
    font-size: 11px; font-weight: 600; color: var(--pl-text);
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  }
  .ex-cmts .cmt-time { flex: none; font-size: 9px; color: var(--pl-text-3); }
  .ex-cmts .cmt-del { flex: none; margin-left: auto; padding: 0; border: 0; background: none; color: var(--pl-text-3); font-size: 10px; cursor: pointer; }
  .ex-cmts .cmt-del:hover { color: var(--pl-red); }
  .ex-cmts .cmt-text { font-size: 12px; line-height: 1.6; color: var(--pl-text); word-break: break-word; white-space: pre-wrap; }
  .ex-cmts .cmt-tip { padding: 10px 0; text-align: center; font-size: 11px; color: var(--pl-text-3); }
  .ex-cmts .cmt-item.mine .cmt-name { color: var(--pl-gold); }

  .exhibit .preview-note { text-align: center; margin-top: 8px; font-size: 9.5px; line-height: 1.6; color: var(--pl-text-3); text-align: center; }
`
