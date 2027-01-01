import '../../pl-v2-ensure.js'  /* 设计语言 V2 样式自愈：旧 HTML 里没有 V2 的 link 时补上 */
/**
 * Gallery 视图的 V2 样式层
 *
 * 接在 gallery-styles.js 后面（同权重时后出现的赢），把社区页换成设计语言 V2：
 *   顶栏 → 画师条 → 搜索/筛选 → 双列瀑布流（.pl-masonry > .pl-col ×2）
 *   → 加载哨兵 → 活动区 → 免责
 *
 * 变量全部来自 styles/pl-tokens.css；顶栏、按钮、底部导航的通用件在 styles/pl-ui.css。
 * 变量名不用 --bg / --surface：那是旧主题的，20 套旧主题还会覆盖它们。
 */

export const galleryV2Styles = `
      /* ============ 0. 页面骨架 ============
         旧版 gallery-styles 有 .container{display:flex;...;max-width:760px} 和
         body{padding:8px 0 116px}，这里用更高权重压回 V2 的 430 宽 + 16 边距。 */
      body:has(.pl-page) { padding: 0 0 96px; }
      .pl-page.container {
        display: block;
        width: 100%;
        max-width: 430px;
        margin: 0 auto;
        padding: 0 16px 24px;
      }

      /* ============ 1. 顶栏 ============ */
      .pl-page .pl-bar-sub { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
      .pl-page .ig-bell svg { width: 20px; height: 20px; }

      /* ============ 2. 画师条 ============ */
      .pl-page .stories {
        display: flex;
        gap: 12px;
        padding: 0 0 16px;
        overflow-x: auto;
        scrollbar-width: none;
      }
      .pl-page .stories::-webkit-scrollbar { display: none; }
      .pl-page .story {
        flex: none;
        width: 56px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        text-decoration: none;
      }
      .pl-page .story-ring {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 48px;
        height: 48px;
        padding: 0;
        box-sizing: border-box;
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-md);
        background: var(--pl-surface);
        overflow: hidden;
      }
      .pl-page .story-ring i {
        display: block;
        width: 100%;
        height: 100%;
        border: 0;
        border-radius: 0;
        background: transparent;
        overflow: hidden;
      }
      .pl-page .story-ring canvas {
        display: block;
        width: 100%;
        height: 100%;
        image-rendering: pixelated;
      }
      .pl-page .story:active .story-ring { background: var(--pl-surface-2); }
      /* 第一个圆圈是「今日一题」：用金色标出这件今天最该做的事 */
      .pl-page .stories .story:first-child .story-ring {
        border-color: var(--pl-gold);
        background: var(--pl-gold-soft);
      }
      .pl-page .story b {
        max-width: 56px;
        font-size: var(--pl-fs-cap);
        font-weight: 400;
        color: var(--pl-text-2);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* ============ 3. 搜索 / 筛选 ============
         旧样式把 search-row / filter-panel 全部 display:none !important 藏起来了，
         这里重新放出来，让搜索和筛选真的能用。 */
      .pl-page .finder {
        margin: 0 0 12px;
        padding: 0;
        border: 0;
        border-radius: 0;
        background: transparent;
      }
      .pl-page .finder .search-row {
        display: flex !important;
        align-items: center;
        gap: 8px;
        position: static;
      }
      .pl-page .finder .search-input {
        flex: 1 1 0;
        min-width: 0;
        height: 40px;
        padding: 0 12px;
        box-sizing: border-box;
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-text);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-body);
        outline: none;
        -webkit-appearance: none;
        appearance: none;
      }
      .pl-page .finder .search-input::placeholder { color: var(--pl-text-3); }
      .pl-page .finder .search-input:focus {
        border-color: var(--pl-gold);
        box-shadow: 0 0 0 2px var(--pl-gold-soft);
      }
      .pl-page .finder .search-clear {
        position: static;
        flex: none;
        width: 32px;
        height: 40px;
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-text-2);
        font-size: 14px;
        line-height: 1;
        cursor: pointer;
      }
      .pl-page .finder .search-clear::before { content: '×'; }
      .pl-page .finder .filter-toggle {
        flex: none;
        /* 旧样式给了 width:100% + margin-top:8px，这里改回内容宽度 */
        width: auto;
        margin-top: 0;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        height: 40px;
        padding: 0 12px;
        box-sizing: border-box;
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-text-2);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-body);
        font-weight: 400;
        cursor: pointer;
      }
      .pl-page .finder .filter-toggle[aria-expanded='true'] {
        border-color: var(--pl-gold);
        color: var(--pl-gold);
      }
      .pl-page .finder .filter-badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 16px;
        height: 16px;
        padding: 0 4px;
        box-sizing: border-box;
        border-radius: var(--pl-r-full);
        background: var(--pl-gold);
        color: var(--pl-gold-ink);
        font-size: 10px;
        font-weight: 600;
        line-height: 1;
      }
      .pl-page .finder .filter-badge[hidden] { display: none !important; }

      /* 当前筛选胶囊 */
      .pl-page .finder .chip-row {
        display: flex !important;
        flex-wrap: wrap;
        gap: 4px;
        margin: 8px 0 0;
        padding: 0;
      }
      .pl-page .finder .chip-row[hidden] { display: none !important; }
      .pl-page .finder .chip {
        display: inline-flex;
        align-items: center;
        height: 26px;
        padding: 0 8px;
        box-sizing: border-box;
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-xs);
        background: var(--pl-surface-2);
        color: var(--pl-text-2);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
        font-weight: 400;
        cursor: pointer;
      }
      .pl-page .finder .chip.active {
        border-color: var(--pl-gold);
        background: var(--pl-gold-soft);
        color: var(--pl-gold);
      }
      .pl-page .finder .chip .chip-x { margin-left: 4px; color: var(--pl-text-3); }

      /* 筛选面板 */
      .pl-page .finder .filter-panel:not([hidden]) {
        display: block !important;
        margin: 8px 0 0;
        padding: 12px;
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-md);
        background: var(--pl-surface);
        box-shadow: var(--pl-sh-1);
      }
      .pl-page .finder .fp-group {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        padding: 6px 0;
      }
      .pl-page .finder .fp-label {
        flex: none;
        width: 30px;
        padding-top: 5px;
        font-size: var(--pl-fs-cap);
        color: var(--pl-text-3);
      }
      .pl-page .finder .fp-chips { display: flex; flex-wrap: wrap; gap: 4px; }
      .pl-page .finder .fp-chip {
        height: 26px;
        padding: 0 8px;
        box-sizing: border-box;
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-xs);
        background: transparent;
        color: var(--pl-text-2);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
        cursor: pointer;
      }
      .pl-page .finder .fp-chip.on {
        border-color: var(--pl-gold);
        background: var(--pl-gold-soft);
        color: var(--pl-gold);
        font-weight: 600;
      }
      .pl-page .finder .fp-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 8px;
        padding-top: 8px;
        border-top: 1px solid var(--pl-line);
      }
      .pl-page .finder .fp-count { font-size: var(--pl-fs-cap); color: var(--pl-text-3); }
      .pl-page .finder .fp-reset {
        height: 28px;
        padding: 0 10px;
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: transparent;
        color: var(--pl-text-2);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
        cursor: pointer;
      }

      /* ============ 4. 双列瀑布流 ============
         #gallery 里两个 .pl-col 列容器，卡片由 gallery.js 往较矮的列放。
         flex + 列内纵向堆叠：列高自然参差，就是瀑布流。 */
      .pl-page .pl-masonry {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        margin: 0;
        padding: 0;
      }
      .pl-page .pl-masonry .pl-col {
        flex: 1 1 0;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .pl-page .pl-masonry .pl-col:empty { display: none; }

      /* ============ 5. 作品卡 ============ */
      .pl-page .pl-masonry .card {
        position: relative;
        display: flex;
        flex-direction: column;
        width: 100%;
        margin: 0;
        padding: 8px;
        box-sizing: border-box;
        background: var(--pl-surface);
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-md);
        box-shadow: var(--pl-sh-1);
        overflow: hidden;
        cursor: pointer;
        text-align: left;
        color: inherit;
        font: inherit;
      }
      .pl-page .pl-masonry .card:active { background: var(--pl-surface-2); }
      .pl-page .pl-masonry .card.f-off { display: none !important; }
      .pl-page .pl-masonry .card.hl {
        outline: 2px solid var(--pl-gold);
        outline-offset: 1px;
        box-shadow: none;
        animation: none;
      }

      /* 作品图：正方形、清晰、不留装饰 */
      .pl-page .pl-masonry .card .art {
        order: 1;
        display: block;
        width: 100%;
        aspect-ratio: 1 / 1;
        object-fit: contain;
        image-rendering: pixelated;
        background: #fff;
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-sm);
        box-sizing: border-box;
      }

      /* 标题行：作品名 + 送像素币 + 评论 */
      .pl-page .pl-masonry .card .card-meta {
        order: 2;
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 8px 0 0;
        padding: 0;
        flex-wrap: nowrap;
        min-width: 0;
      }
      .pl-page .pl-masonry .card .card-name {
        flex: 1 1 auto;
        min-width: 0;
        font-size: var(--pl-fs-body);
        font-weight: 600;
        color: var(--pl-text);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .pl-page .pl-masonry .card .card-meta .like-btn {
        flex: none;
        display: inline-flex;
        align-items: center;
        gap: 3px;
        margin: 0;
        padding: 0;
        border: 0;
        background: none;
        color: var(--pl-text-3);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
        cursor: pointer;
      }
      .pl-page .pl-masonry .card .card-meta .like-btn.liked { color: var(--pl-gold); }
      .pl-page .pl-masonry .card .card-meta .like-btn.no-dust { opacity: 0.45; }
      .pl-page .pl-masonry .card .card-meta .like-btn span { font-family: var(--pl-font-pixel); font-size: var(--pl-fs-px-s); }
      /* 像素币小图标：跟旧版同一个 mask，颜色跟 currentColor 走（未送灰色 / 已送金色） */
      .pl-page .pl-masonry .card .card-meta .like-btn::before {
        content: '';
        width: 12px;
        height: 12px;
        background: currentColor;
        -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23000' d='M11 1h2v4h-2zm0 22h2v-4h-2zM9 5h2v4H9zm0 14h2v-4H9zm4-14h2v4h-2zm0 14h2v-4h-2zM5 9h4v2H5zm14 0h-4v2h4zM1 11h4v2H1zm22 0h-4v2h4zM5 13h4v2H5zm14 0h-4v2h4zm0-12h2v6h-2z'/%3E%3Cpath fill='%23000' d='M17 3h6v2h-6zM3 17h2v2H3zm-2 2h2v2H1zm2 2h2v2H3zm2-2h2v2H5z'/%3E%3C/svg%3E") center / contain no-repeat;
        mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23000' d='M11 1h2v4h-2zm0 22h2v-4h-2zM9 5h2v4H9zm0 14h2v-4H9zm4-14h2v4h-2zm0 14h2v-4h-2zM5 9h4v2H5zm14 0h-4v2h4zM1 11h4v2H1zm22 0h-4v2h4zM5 13h4v2H5zm14 0h-4v2h4zm0-12h2v6h-2z'/%3E%3Cpath fill='%23000' d='M17 3h6v2h-6zM3 17h2v2H3zm-2 2h2v2H1zm2 2h2v2H3zm2-2h2v2H5z'/%3E%3C/svg%3E") center / contain no-repeat;
      }
      .pl-page .pl-masonry .card .card-meta .ig-cmt { display: none; }

      /* 作者行：头像 + 名字 + 尺寸 / 时间 */
      .pl-page .pl-masonry .card .card-sub {
        order: 3;
        display: flex;
        align-items: center;
        gap: 6px;
        margin: 6px 0 0;
        padding: 0;
        min-width: 0;
      }
      .pl-page .pl-masonry .card .card-av {
        flex: none;
        width: 18px;
        height: 18px;
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-xs);
        background: var(--pl-surface-2);
        image-rendering: pixelated;
      }
      .pl-page .pl-masonry .card .card-author {
        flex: 1 1 auto;
        min-width: 0;
        font-size: var(--pl-fs-cap);
        font-weight: 400;
        color: var(--pl-text-2);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .pl-page .pl-masonry .card .card-size,
      .pl-page .pl-masonry .card .card-time {
        flex: none;
        margin: 0;
        padding: 0;
        border: 0;
        font-family: var(--pl-font-ui);
        font-size: 10px;
        color: var(--pl-text-3);
        white-space: nowrap;
      }
      .pl-page .pl-masonry .card .card-time { display: none; }

      /* 用色色板：一小排色块 */
      .pl-page .pl-masonry .card .ig-pal {
        order: 4;
        display: flex;
        flex-wrap: wrap;
        gap: 3px;
        margin: 8px 0 0;
        padding: 0;
      }
      .pl-page .pl-masonry .card .ig-sw {
        width: 12px;
        height: 12px;
        padding: 0;
        border: 1px solid rgba(0, 0, 0, 0.12);
        border-radius: var(--pl-r-xs);
        cursor: pointer;
      }

      /* 标签 */
      .pl-page .pl-masonry .card .card-tags {
        order: 5;
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        margin: 8px 0 0;
      }
      .pl-page .pl-masonry .card .card-tag {
        padding: 2px 6px;
        border: 0;
        border-radius: var(--pl-r-xs);
        background: var(--pl-surface-2);
        color: var(--pl-text-2);
        font-family: var(--pl-font-ui);
        font-size: 10px;
        cursor: pointer;
      }

      /* 「查看评论」不再单独占一行 */
      .pl-page .pl-masonry .card .ig-cap { display: none; }

      /* 徽章：动画 / 多人 */
      .pl-page .pl-masonry .card .anim-badge,
      .pl-page .pl-masonry .card .room-badge,
      .pl-page .pl-masonry .card .mod-badge {
        flex: none;
        height: 18px;
        padding: 0 5px;
        display: inline-flex;
        align-items: center;
        border-radius: var(--pl-r-xs);
        background: var(--pl-surface-2);
        color: var(--pl-text-2);
        font-family: var(--pl-font-ui);
        font-size: 10px;
        font-weight: 400;
      }
      /* 审核员的下架按钮 */
      .pl-page .pl-masonry .card .mod-hide {
        position: absolute;
        top: 12px;
        right: 12px;
        height: 24px;
        padding: 0 8px;
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-red);
        font-family: var(--pl-font-ui);
        font-size: 10px;
        cursor: pointer;
      }

      /* ============ 6. 加载哨兵 / 状态 ============ */
      .pl-page .pl-sentinel,
      .pl-page .status {
        padding: 16px 0;
        font-size: var(--pl-fs-cap);
        color: var(--pl-text-3);
        text-align: center;
      }
      .pl-page .pl-sentinel[hidden] { display: none !important; }

      /* ============ 7. 活动区 ============ */
      .pl-page .contest,
      .pl-page .featured {
        margin: 0 0 24px;
        padding: 16px;
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-md);
        background: var(--pl-surface);
        box-shadow: var(--pl-sh-1);
      }
      .pl-page .contest[hidden],
      .pl-page .featured[hidden] { display: none !important; }
      .pl-page .contest-head,
      .pl-page .featured-head {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: var(--pl-fs-body);
        font-weight: 600;
        color: var(--pl-text);
      }
      .pl-page .contest-head { justify-content: space-between; }
      .pl-page .contest-badge {
        height: 20px;
        padding: 0 6px;
        display: inline-flex;
        align-items: center;
        border-radius: var(--pl-r-xs);
        background: var(--pl-gold-soft);
        color: var(--pl-gold);
        font-size: 10px;
        font-weight: 400;
      }
      .pl-page .contest-theme { margin-top: 6px; font-size: var(--pl-fs-title); font-weight: 600; color: var(--pl-text); }
      .pl-page .contest-theme b { color: var(--pl-gold); }
      .pl-page .contest-prompt { margin-top: 2px; font-size: var(--pl-fs-body); color: var(--pl-text-2); }
      .pl-page .contest-meta { margin-top: 4px; font-size: var(--pl-fs-cap); color: var(--pl-text-3); }
      .pl-page .contest-cta-row { display: flex; align-items: center; gap: 8px; margin-top: 12px; flex-wrap: wrap; }
      .pl-page .contest-cta,
      .pl-page .daily-cta,
      .pl-page .discover-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 32px;
        padding: 0 12px;
        box-sizing: border-box;
        border: 0;
        border-radius: var(--pl-r-sm);
        background: var(--pl-gold);
        color: var(--pl-gold-ink);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
        font-weight: 600;
        text-decoration: none;
        cursor: pointer;
      }
      .pl-page .contest-tip,
      .pl-page .daily-tip { font-size: var(--pl-fs-cap); color: var(--pl-text-3); }
      .pl-page .contest-top,
      .pl-page .daily-top {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(72px, 1fr));
        gap: 8px;
        margin-top: 12px;
      }
      .pl-page .contest-top > *,
      .pl-page .daily-top > * {
        position: relative;
        margin: 0;
        padding: 0;
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-sm);
        background: #fff;
        overflow: hidden;
        cursor: pointer;
      }
      .pl-page .contest-top img,
      .pl-page .daily-top img {
        display: block;
        width: 100%;
        aspect-ratio: 1 / 1;
        object-fit: contain;
        image-rendering: pixelated;
      }
      .pl-page .ct-name,
      .pl-page .ct-rank {
        padding: 2px 4px;
        font-size: 10px;
        color: var(--pl-text-2);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        background: var(--pl-surface);
      }
      .pl-page .ct-rank { position: absolute; top: 0; left: 0; background: var(--pl-gold); color: var(--pl-gold-ink); }

      /* 佳作榜 */
      .pl-page .featured-sub { margin: 4px 0 8px; font-size: var(--pl-fs-cap); color: var(--pl-text-3); }
      .pl-page .range-tabs { margin-left: auto; display: flex; gap: 2px; }
      .pl-page .range-tabs button {
        height: 26px;
        padding: 0 8px;
        border: 0;
        border-radius: var(--pl-r-xs);
        background: transparent;
        color: var(--pl-text-3);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
        cursor: pointer;
      }
      .pl-page .range-tabs button.active {
        background: var(--pl-gold-soft);
        color: var(--pl-gold);
        font-weight: 600;
      }
      .pl-page .featured-row {
        display: flex;
        gap: 8px;
        padding: 0 0 2px;
        overflow-x: auto;
        scrollbar-width: none;
      }
      .pl-page .featured-row::-webkit-scrollbar { display: none; }
      .pl-page .f-card {
        position: relative;
        flex: 0 0 76px;
        cursor: pointer;
      }
      .pl-page .f-art {
        display: block;
        width: 76px;
        height: 76px;
        object-fit: contain;
        image-rendering: pixelated;
        background: #fff;
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-sm);
        box-sizing: border-box;
      }
      .pl-page .f-rank {
        position: absolute;
        top: 2px;
        left: 2px;
        min-width: 14px;
        height: 14px;
        padding: 0 3px;
        box-sizing: border-box;
        border-radius: var(--pl-r-xs);
        background: var(--pl-surface-2);
        color: var(--pl-text-2);
        font-size: 9px;
        line-height: 14px;
        text-align: center;
      }
      .pl-page .f-rank.r1 { background: var(--pl-gold); color: var(--pl-gold-ink); }
      .pl-page .f-name {
        margin-top: 4px;
        font-size: 11px;
        color: var(--pl-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .pl-page .f-meta {
        display: flex;
        align-items: center;
        gap: 4px;
        margin-top: 2px;
        white-space: nowrap;
        overflow: hidden;
        font-size: 10px;
        color: var(--pl-text-3);
      }
      .pl-page .f-author {
        flex: 0 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        font-size: 10px;
        color: var(--pl-text-3);
      }
      /* 76px 宽放不下 作者 + 尺寸 + 像素币，尺寸省掉（预览里有） */
      .pl-page .f-size { display: none; }
      .pl-page .f-like { flex: none; font-size: 10px; color: var(--pl-gold); }

      /* 发现（目前默认不显示，样式留全） */
      .pl-page .discover[hidden] { display: none !important; }

      /* 作者页 */
      .pl-page .author-page {
        margin: 16px 0;
        padding: 16px;
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-md);
        background: var(--pl-surface);
      }
      .pl-page .author-page[hidden] { display: none !important; }
      .pl-page .author-head { margin-bottom: 12px; }
      .pl-page .author-back {
        height: 28px;
        padding: 0 8px;
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: transparent;
        color: var(--pl-text-2);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
        cursor: pointer;
      }
      .pl-page .author-id { display: flex; align-items: center; gap: 12px; margin-top: 12px; }
      .pl-page .author-av {
        width: 48px;
        height: 48px;
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-md);
        background: var(--pl-surface-2);
        overflow: hidden;
      }
      .pl-page .author-name { font-size: var(--pl-fs-head); font-weight: 600; }
      .pl-page .author-count { font-size: var(--pl-fs-cap); color: var(--pl-text-3); }
      .pl-page .author-works {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 4px;
      }
      .pl-page .author-works img {
        display: block;
        width: 100%;
        aspect-ratio: 1 / 1;
        object-fit: contain;
        image-rendering: pixelated;
        background: #fff;
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-sm);
        box-sizing: border-box;
      }

      /* ============ 8. 免责 / 版权 ============ */
      .pl-page .disclaimer {
        /* 旧样式是 text-align: justify —— 中文会字距被拉得很开，改成左对齐 */
        margin: 24px 0 0;
        padding: 12px 0 0;
        border-top: 1px solid var(--pl-line);
        border-radius: 0;
        background: transparent;
        text-align: left;
        font-size: var(--pl-fs-cap);
        line-height: var(--pl-lh-normal);
        color: var(--pl-text-3);
      }
      .pl-page .disclaimer-report {
        margin-top: 6px;
        padding-top: 6px;
        border-top: 1px solid var(--pl-line);
        color: var(--pl-text-3);
      }
      .pl-page .copyright {
        margin: 8px 0 0;
        font-size: 10px;
        color: var(--pl-text-3);
        text-align: center;
      }

      /* ============ 9. 预览弹窗：V2 外观 ============ */
      .preview-overlay { background: var(--pl-scrim); }
      .preview-box {
        border-radius: var(--pl-r-lg) var(--pl-r-lg) 0 0;
        background: var(--pl-surface);
        color: var(--pl-text);
        font-family: var(--pl-font-ui);
      }
      .preview-head { border-bottom: 1px solid var(--pl-line); }
      .preview-title {
        font-family: var(--pl-font-pixel);
        font-size: var(--pl-fs-px-s);
        letter-spacing: 0.02em;
        color: var(--pl-text-2);
      }
      .preview-close {
        height: 28px;
        padding: 0 10px;
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: transparent;
        color: var(--pl-text-2);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
        cursor: pointer;
      }
      .preview-art { background: #fff; border: 1px solid var(--pl-line); border-radius: var(--pl-r-sm); }
      .preview-time { font-size: var(--pl-fs-cap); color: var(--pl-text-3); }
      .preview-author-btn { font-size: var(--pl-fs-body); font-weight: 600; color: var(--pl-text); }
      .preview-bio { font-size: var(--pl-fs-cap); color: var(--pl-text-2); }

      .preview-like .like-btn,
      .preview-like .fav-btn,
      .preview-like .vote-btn,
      .preview-like .share-btn,
      .preview-like .report-hold {
        height: 32px;
        padding: 0 10px;
        box-sizing: border-box;
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-text-2);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
        cursor: pointer;
      }
      .preview-like .like-btn { color: var(--pl-gold); border-color: var(--pl-gold); }
      .preview-like .like-btn.liked { background: var(--pl-gold); color: var(--pl-gold-ink); border-color: var(--pl-gold); }
      .preview-like .vote-btn { background: var(--pl-gold); color: var(--pl-gold-ink); border-color: var(--pl-gold); font-weight: 600; }
      .preview-like .vote-btn.voted { background: var(--pl-surface-2); color: var(--pl-text-3); border-color: var(--pl-line); }
      .preview-like .fav-btn.fav-on { border-color: var(--pl-gold); color: var(--pl-gold); }

      .cmt-box { border-top: 1px solid var(--pl-line); }
      .cmt-title { font-size: var(--pl-fs-body); font-weight: 600; color: var(--pl-text-2); }
      .cmt-in {
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-text);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-body);
      }
      .cmt-in:focus { border-color: var(--pl-gold); outline: none; }
      .cmt-send {
        height: 32px;
        padding: 0 12px;
        border: 0;
        border-radius: var(--pl-r-sm);
        background: var(--pl-gold);
        color: var(--pl-gold-ink);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
        font-weight: 600;
        cursor: pointer;
      }
      .cmt-send[disabled] { opacity: 0.4; pointer-events: none; }
      .cmt-count { font-size: 10px; color: var(--pl-text-3); }
      .preview-note { font-size: 10px; color: var(--pl-text-3); }
      .pal-box { border-top: 1px solid var(--pl-line); }
      .pal-title { font-size: var(--pl-fs-cap); color: var(--pl-text-2); }
      .pal-count { font-size: 10px; color: var(--pl-text-3); }
      .pal-tip { font-size: 10px; color: var(--pl-text-3); }
    `;
