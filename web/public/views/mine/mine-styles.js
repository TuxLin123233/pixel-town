import '../../pl-v2-ensure.js'  /* 设计语言 V2 样式自愈：旧 HTML 里没有 V2 的 link 时补上 */
/**
 * Mine 视图的 CSS —— 设计语言 V2
 *
 * 规则见 web/tools/design-language/DESIGN.md，变量在 styles/pl-tokens.css。
 * 只引用 --pl-*，不再引用旧主题的 --bg / --surface / --accent。
 *
 * 版面：顶栏 → 个人条 → 三栏数字 → 签到 / 编辑资料 → 快捷入口
 *       → 分段控件 → 三份 3 列网格（点标签原地切换，见 mine.js 的 paintTab）
 */

export const mineStyles = `
      /* ============ 页面骨架 ============ */
      .mine-wrap {
        width: 100%;
        max-width: 430px;
        margin: 0 auto;
        padding: 0 0 24px;
        color: var(--pl-text);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-body);
        line-height: var(--pl-lh-normal);
      }
      .mine-wrap [hidden] { display: none !important; }

      /* ============ 0. 过滤页返回 ============ */
      .mine-wrap .pl-back {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px 0 0;
        color: var(--pl-gold);
        font-size: var(--pl-fs-body);
        text-decoration: none;
      }
      .mine-wrap .pl-back .bb-ico { width: 15px; height: 15px; display: block; flex: none; }

      /* ============ 1. 顶栏 ============ */
      .mine-wrap .pl-bar {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 0 0 12px;
      }
      .mine-wrap .pl-bar-title {
        margin: 0;
        font-family: var(--pl-font-pixel);
        font-size: var(--pl-fs-px-m);
        font-weight: 400;
        line-height: 1;
        letter-spacing: .02em;
        color: var(--pl-text);
      }
      .mine-wrap .pl-bar-spacer { flex: 1; }

      .mine-wrap .pl-icon-btn {
        position: relative;
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        border-radius: var(--pl-r-sm);
        color: var(--pl-text-2);
        text-decoration: none;
      }
      .mine-wrap .pl-icon-btn svg { width: 20px; height: 20px; display: block; fill: currentColor; }
      .mine-wrap .pl-icon-btn:active { background: var(--pl-surface-2); }

      .mine-wrap .pl-dot { display: none; }
      .mine-wrap .pl-dot:not(:empty) {
        display: block;
        position: absolute;
        top: 1px;
        right: 0;
        min-width: 16px;
        height: 16px;
        padding: 0 4px;
        box-sizing: border-box;
        border-radius: var(--pl-r-full);
        background: var(--pl-red);
        color: #fff;
        font: 600 10px / 16px var(--pl-font-ui);
        text-align: center;
      }

      /* ============ 2. 个人条 ============ */
      .mine-wrap .pl-me {
        display: flex;
        align-items: flex-start;
        gap: 16px;
        padding: 4px 0 24px;
      }
      .mine-wrap .pl-av {
        flex: none;
        display: block;
        width: 64px;
        height: 64px;
        box-sizing: border-box;
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-md);
        background: var(--pl-surface);
        overflow: hidden;
        text-decoration: none;
      }
      .mine-wrap .pl-av canvas {
        display: block;
        width: 100% !important;
        height: 100% !important;
        image-rendering: pixelated;
      }
      .mine-wrap .pl-me-main { flex: 1; min-width: 0; }
      .mine-wrap .pl-me-name {
        font-size: var(--pl-fs-head);
        font-weight: 600;
        line-height: 1.2;
        color: var(--pl-text);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .mine-wrap .pl-me-name.guest { color: var(--pl-text-3); }
      .mine-wrap .pl-me-bio {
        margin-top: 4px;
        font-size: var(--pl-fs-body);
        line-height: 1.5;
        color: var(--pl-text-2);
      }
      .mine-wrap .pl-me-bio.empty { color: var(--pl-text-3); }
      /* 打磨层会把 .empty 换成「插图 + 文字」的空状态，这里按个人条的高度收回 */
      .mine-wrap #meBio.lwp-empty {
        display: block;
        padding: 0;
        gap: 0;
        text-align: left;
      }
      .mine-wrap #meBio.lwp-empty svg { display: none; }
      .mine-wrap #meBio.lwp-empty .lwp-empty-t {
        font-size: var(--pl-fs-body);
        font-weight: 400;
        color: var(--pl-text-3);
      }
      .mine-wrap .pl-me-sub {
        margin-top: 2px;
        font-size: var(--pl-fs-cap);
        color: var(--pl-text-3);
      }
      .mine-wrap .pl-me-lv { margin-top: 8px; }

      /* 等级：只留一枚标签（Lv.N），经验条不在这个版面上 */
      .mine-wrap #lvBarHost .lwdeco-lv {
        display: inline-flex;
        align-items: center;
        padding: 0;
        border: 0;
        background: none;
        box-shadow: none;
      }
      .mine-wrap #lvBarHost .lwdeco-lv-badge {
        display: inline-flex;
        align-items: center;
        width: auto;
        height: 24px;
        min-width: 0;
        padding: 0 8px;
        border-radius: var(--pl-r-xs);
        background: var(--pl-gold-soft);
        box-shadow: none;
        color: var(--pl-gold);
        font-family: var(--pl-font-pixel);
        font-size: var(--pl-fs-px-s);
        font-weight: 400;
        line-height: 1;
      }
      .mine-wrap #lvBarHost .lwdeco-lv-badge::before { content: 'Lv.'; }
      .mine-wrap #lvBarHost .lwdeco-lv-body { display: none; }

      /* ============ 3. 三栏数字 ============ */
      .mine-wrap .pl-nums {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        margin: 0 0 24px;
        border-top: 1px solid var(--pl-line);
        border-bottom: 1px solid var(--pl-line);
      }
      .mine-wrap .pl-nums-grid,
      .mine-wrap .pl-nums-sign { display: contents; }

      .mine-wrap .pl-nums .stat,
      .mine-wrap .pl-num {
        padding: 16px 0;
        text-align: center;
      }
      /* 只留第一项（发布作品）—— 后三项在旧版面里就不显示 */
      .mine-wrap .pl-nums .stat:not(:first-child) { display: none; }
      .mine-wrap .pl-num { border-left: 1px solid var(--pl-line); }

      .mine-wrap .pl-nums .stat-num,
      .mine-wrap .pl-num-v {
        display: block;
        font-family: var(--pl-font-pixel);
        font-size: var(--pl-fs-px-m);
        font-weight: 400;
        line-height: 1;
        letter-spacing: .02em;
        color: var(--pl-text);
      }
      .mine-wrap .pl-nums .stat-lab,
      .mine-wrap .pl-num-l {
        display: block;
        margin-top: 8px;
        font-size: var(--pl-fs-cap);
        color: var(--pl-text-3);
      }
      .mine-wrap #dustNum small { display: none; }
      .mine-wrap #dustGot { display: none !important; }
      .mine-wrap .pl-nums .m-empty {
        grid-column: 1 / -1;
        padding: 16px 0;
        font-size: var(--pl-fs-cap);
        text-align: center;
        color: var(--pl-text-3);
      }

      /* ============ 4. 签到 + 编辑资料 ============ */
      .mine-wrap .pl-actions {
        display: flex;
        gap: 8px;
        margin-bottom: 24px;
      }
      .mine-wrap .pl-btn {
        flex: 1 1 0;
        min-width: 0;
        height: 44px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        padding: 0 16px;
        border: 1px solid transparent;
        border-radius: var(--pl-r-sm);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-body);
        font-weight: 600;
        line-height: 1;
        text-align: center;
        text-decoration: none;
        cursor: pointer;
        -webkit-appearance: none;
        appearance: none;
        transition: background-color .16s ease, border-color .16s ease, color .16s ease,
          transform .1s ease, box-shadow .16s ease, filter .16s ease;
      }
      .mine-wrap .pl-btn:active { transform: translateY(1px) scale(.98); }
      .mine-wrap .pl-btn-primary {
        background: var(--pl-gold);
        color: var(--pl-gold-ink);
      }
      .mine-wrap .pl-btn-primary.done {
        background: var(--pl-surface-2);
        border-color: var(--pl-line);
        color: var(--pl-text-3);
        cursor: default;
      }
      .mine-wrap .pl-btn-ghost {
        background: var(--pl-surface);
        border-color: var(--pl-line-2);
        color: var(--pl-text);
      }
      .mine-wrap .pl-btn-ghost:active { background: var(--pl-surface-2); }

      /* ============ 5. 快捷入口 ============ */
      /* 8 个入口排成 4 列 2 行，全部可见；不做横向滚动（横滑会把后 3 个藏在屏外）。
         窄屏下每列仍有 ~74px，48px 图标 + 两字标签放得下。 */
      .mine-wrap .pl-links { margin: 0 0 24px; }
      .mine-wrap .pl-links-row {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 16px 8px;
        padding: 2px 0;
      }
      .mine-wrap .pl-link {
        min-width: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        text-decoration: none;
      }
      .mine-wrap .pl-link-ico {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 48px;
        height: 48px;
        box-sizing: border-box;
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-md);
        background: var(--pl-surface);
        color: var(--pl-text-2);
      }
      .mine-wrap .pl-link-ico svg { width: 22px; height: 22px; display: block; fill: currentColor; }
      .mine-wrap .pl-link:active .pl-link-ico { background: var(--pl-surface-2); }
      .mine-wrap .pl-link-lab {
        max-width: 100%;
        font-size: var(--pl-fs-cap);
        line-height: 1.2;
        color: var(--pl-text-2);
        text-align: center;
        white-space: nowrap;
      }
      .mine-wrap .pl-link .ml-num { display: none; }

      /* ============ 6. 分段控件 ============ */
      .mine-wrap .pl-segs {
        display: flex;
        gap: 4px;
        margin: 0 0 12px;
      }
      .mine-wrap .pl-seg {
        flex: 1 1 0;
        height: 36px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        margin: 0;
        padding: 0;
        border: 0;
        border-radius: var(--pl-r-sm);
        background: transparent;
        color: var(--pl-text-2);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-body);
        cursor: pointer;
        -webkit-appearance: none;
        appearance: none;
        -webkit-tap-highlight-color: transparent;
      }
      .mine-wrap .pl-seg.on {
        background: var(--pl-gold-soft);
        color: var(--pl-gold);
        font-weight: 600;
      }
      .mine-wrap .pl-seg:focus-visible {
        outline: 2px solid var(--pl-gold);
        outline-offset: 2px;
      }

      /* ============ 7. 作品格 ============ */
      .mine-wrap .pl-grid,
      .mine-wrap .mine-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 4px;
        width: 100%;
        margin: 0;
      }
      .mine-wrap .mine-item {
        position: relative;
        display: block;
        margin: 0;
        padding: 0;
        aspect-ratio: 1 / 1;
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        overflow: hidden;
        min-width: 0;
        cursor: pointer;
        -webkit-touch-callout: none;
        -webkit-user-select: none;
        user-select: none;
      }
      .mine-wrap .mine-item canvas {
        display: block;
        width: 100% !important;
        height: 100% !important;
        object-fit: contain;
        image-rendering: pixelated;
      }
      .mine-wrap .mine-item .mine-cap,
      .mine-wrap .mine-item .mine-more { display: none; }
      .mine-wrap .mine-more svg { width: 16px; height: 16px; display: block; }

      /* 空态 */
      .mine-wrap .pl-empty,
      .mine-wrap .ig-empty {
        font-size: var(--pl-fs-cap);
        line-height: 1.7;
        color: var(--pl-text-3);
      }
      .mine-wrap .pl-empty:empty { display: none; }
      .mine-wrap #mineEmpty { padding: 16px 0; }
      .mine-wrap #mineEmpty:empty { padding: 0; }
      .mine-wrap .pl-empty a,
      .mine-wrap .ig-empty a { color: var(--pl-gold); text-decoration: none; }
      .mine-wrap .mine-load {
        display: inline-block;
        padding: 8px 16px;
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-text-2);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
        cursor: pointer;
      }

      /* ============ 8. 点赞 / 收藏块 ============ */
      .mine-wrap #likedSlot { padding: 0; }
      .mine-wrap #likedCard,
      .mine-wrap #favCard { padding: 0; }
      .mine-wrap #likedCard .m-card-title,
      .mine-wrap #favCard .m-card-title { display: none; }
      .mine-wrap #likedGrid:empty,
      .mine-wrap #favGrid:empty { display: none; }
      .mine-wrap #likedEmpty,
      .mine-wrap #favEmpty { padding: 16px 0; }
      .mine-wrap #likedEmpty:empty,
      .mine-wrap #favEmpty:empty { display: none; padding: 0; }

      /* ============ 9. /mine/works 过滤页的工具栏 ============ */
      .mine-wrap .pl-tools {
        margin: 0 0 12px;
        padding: 12px 16px;
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-md);
        background: var(--pl-surface);
        box-shadow: var(--pl-sh-1);
      }
      .mine-wrap .pl-tools .m-card-title {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: var(--pl-fs-body);
        font-weight: 600;
        color: var(--pl-text-2);
      }
      .mine-wrap .pl-tools .m-card-title svg { width: 16px; height: 16px; display: block; fill: currentColor; }
      .mine-wrap .pl-tools .m-card-title .m-tip {
        font-size: var(--pl-fs-cap);
        font-weight: 400;
        color: var(--pl-text-3);
      }
      .mine-wrap .pl-tools .lw-refresh {
        margin-left: auto;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        height: 28px;
        padding: 0 10px;
        box-sizing: border-box;
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-text-2);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
        font-weight: 400;
      }
      .mine-wrap .pl-tools .lw-refresh .lr-ico svg { width: 12px; height: 12px; }
      .mine-wrap .mine-del-tip {
        margin: 8px 0;
        font-size: var(--pl-fs-cap);
        color: var(--pl-text-3);
      }
      .mine-wrap .mine-filter {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 0 0 8px;
      }
      .mine-wrap .mf-label { display: none; }
      .mine-wrap .mf-chips { display: flex; flex-wrap: wrap; gap: 4px; }
      .mine-wrap .mf-chip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px 8px;
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-xs);
        background: transparent;
        color: var(--pl-text-2);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
        cursor: pointer;
      }
      .mine-wrap .mf-chip.on {
        border-color: var(--pl-gold);
        color: var(--pl-gold);
      }
      .mine-wrap .mf-n {
        min-width: 15px;
        height: 15px;
        padding: 0 3px;
        border-radius: var(--pl-r-full);
        background: var(--pl-surface-2);
        font-size: 10px;
        line-height: 15px;
        text-align: center;
      }

      /* ============ 10. 主页不用的旧块 ============ */
      .mine-wrap .m-card {
        background: transparent;
        border: 0;
        border-radius: 0;
        box-shadow: none;
        padding: 0;
      }
      .mine-wrap .ig-unused,
      .mine-wrap .ig-sign-hidden { display: none !important; }

      /* 过滤页（/mine/fav、/mine/gifted）只留对应列表，不再重复主页作品墙 */
      .mine-wrap:has(#mineBack:not([hidden])):has(#favCard:not([hidden])) .pl-works,
      .mine-wrap:has(#mineBack:not([hidden])):has(#likedCard:not([hidden])) .pl-works {
        display: none;
      }

      /* ============ 11. 页面壳（底色 + 底部导航）============
         底部导航的 V2 外观统一在 styles/pl-ui.css 里（body:has(.mine-wrap) / body:has(.pl-page)），
         本页不重复写。 */
    `;
