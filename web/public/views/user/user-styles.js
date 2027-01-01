import '../../pl-v2-ensure.js'  /* 设计语言 V2 样式自愈：旧 HTML 里没有 V2 的 link 时补上 */
/**
 * 画师主页的 CSS —— 设计语言 V2（与「我的」页同构）
 *
 * 变量来自 styles/pl-tokens.css；pl-* 类名与 styles/pl-ui.css 通用组件同名，
 * 这里是本页作用域内的孪生定义（user 页的样式表独立于 mine）。
 */

export const userStyles = `
      [hidden] { display: none !important; }

      .u-wrap {
        width: 100%;
        max-width: 430px;
        margin: 0 auto;
        padding: 0 0 24px;
        box-sizing: border-box;
        color: var(--pl-text);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-body);
        line-height: var(--pl-lh-normal);
      }

      /* ---- 屏幕阅读器专用 ---- */
      .u-sr-only {
        position: absolute;
        width: 1px; height: 1px;
        margin: -1px; padding: 0;
        overflow: hidden;
        clip: rect(0 0 0 0);
        white-space: nowrap;
        border: 0;
      }

      /* ============ 顶栏 ============ */
      .u-wrap .pl-bar {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 0 0 12px;
      }
      .u-wrap .pl-bar-title {
        margin: 0;
        min-width: 0;
        font-family: var(--pl-font-pixel);
        font-size: var(--pl-fs-px-m);
        font-weight: 400;
        line-height: 1;
        letter-spacing: 0.02em;
        color: var(--pl-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .u-wrap .pl-bar-title.guest { color: var(--pl-text-3); }
      .u-wrap .pl-bar-spacer { flex: 1; }
      .u-wrap .pl-icon-btn {
        position: relative;
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        border: 0;
        border-radius: var(--pl-r-sm);
        background: transparent;
        color: var(--pl-text-2);
        cursor: pointer;
      }
      .u-wrap .pl-icon-btn svg { width: 20px; height: 20px; display: block; fill: currentColor; }
      .u-wrap .pl-icon-btn:active { background: var(--pl-surface-2); }

      /* ============ 个人条 ============ */
      .u-wrap .pl-me {
        display: flex;
        align-items: flex-start;
        gap: 16px;
        padding: 4px 0 20px;
      }
      .u-wrap .me-av {
        flex: none;
        display: block;
        width: 64px;
        height: 64px;
        box-sizing: border-box;
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-md);
        background: var(--pl-surface);
        overflow: hidden;
      }
      .u-wrap .me-av canvas {
        display: block;
        width: 100% !important;
        height: 100% !important;
        image-rendering: pixelated;
      }
      .u-wrap .pl-me-main { flex: 1; min-width: 0; }
      .u-wrap .u-bio-name {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: var(--pl-fs-head);
        font-weight: 600;
        line-height: 1.2;
        color: var(--pl-text);
        min-width: 0;
      }
      .u-wrap .u-bio-name > span:first-child {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .u-wrap .mod-badge {
        flex: none;
        height: 20px;
        padding: 0 6px;
        display: inline-flex;
        align-items: center;
        border-radius: var(--pl-r-xs);
        background: var(--pl-surface-2);
        color: var(--pl-text-2);
        font-size: 10px;
        font-weight: 400;
      }
      .u-wrap .pl-me-bio {
        margin-top: 4px;
        font-size: var(--pl-fs-body);
        line-height: 1.5;
        color: var(--pl-text-2);
        white-space: pre-wrap;
        word-break: break-word;
      }
      .u-wrap .pl-me-bio.empty { color: var(--pl-text-3); }
      .u-wrap .pl-me-sub {
        margin-top: 2px;
        font-size: var(--pl-fs-cap);
        color: var(--pl-text-3);
      }

      /* ============ 三栏数字 ============ */
      .u-wrap .pl-nums {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        margin: 0 0 20px;
        border-top: 1px solid var(--pl-line);
        border-bottom: 1px solid var(--pl-line);
      }
      .u-wrap .pl-num {
        padding: 16px 0;
        text-align: center;
      }
      .u-wrap .pl-num + .pl-num { border-left: 1px solid var(--pl-line); }
      .u-wrap .pl-num-v {
        display: block;
        font-family: var(--pl-font-pixel);
        font-size: var(--pl-fs-px-m);
        font-weight: 400;
        line-height: 1;
        letter-spacing: 0.02em;
        color: var(--pl-text);
      }
      .u-wrap .pl-num-l {
        display: block;
        margin-top: 8px;
        font-size: var(--pl-fs-cap);
        color: var(--pl-text-3);
      }

      /* ============ 操作按钮 ============ */
      .u-wrap .pl-actions {
        display: flex;
        gap: 8px;
        margin-bottom: 20px;
        flex-wrap: wrap;
      }
      .u-wrap .pl-btn {
        flex: 1 1 0;
        min-width: 0;
        height: 44px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        padding: 0 12px;
        border: 1px solid transparent;
        border-radius: var(--pl-r-sm);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-body);
        font-weight: 600;
        line-height: 1;
        text-align: center;
        cursor: pointer;
        -webkit-appearance: none;
        appearance: none;
        transition: background-color 0.16s ease, border-color 0.16s ease, color 0.16s ease,
          transform 0.1s ease, box-shadow 0.16s ease, filter 0.16s ease;
      }
      .u-wrap .pl-btn:active { transform: translateY(1px) scale(.98); }
      .u-wrap .u-act[hidden] { display: none !important; }
      .u-wrap .pl-btn-primary { background: var(--pl-gold); color: var(--pl-gold-ink); }
      .u-wrap .pl-btn-ghost {
        background: var(--pl-surface);
        border-color: var(--pl-line-2);
        color: var(--pl-text);
      }
      .u-wrap .pl-btn-ghost:active { background: var(--pl-surface-2); }
      .u-wrap #uGiveBtn.done {
        background: var(--pl-surface-2);
        border-color: var(--pl-line);
        color: var(--pl-text-3);
      }
      .u-wrap #uFollowBtn.on {
        background: var(--pl-surface-2);
        border-color: var(--pl-line);
        color: var(--pl-text-2);
      }

      /* ============ 分段控件 ============ */
      .u-wrap .pl-segs {
        display: flex;
        gap: 4px;
        margin: 0 0 12px;
      }
      .u-wrap .pl-seg {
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
      }
      .u-wrap .pl-seg.on {
        background: var(--pl-gold-soft);
        color: var(--pl-gold);
        font-weight: 600;
      }

      /* ============ 作品格 ============ */
      .u-wrap .pl-grid,
      .u-wrap .u-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 4px;
        width: 100%;
        margin: 0;
      }
      .u-wrap .u-grid[hidden] { display: none !important; }
      .u-wrap .u-work {
        position: relative;
        display: block;
        aspect-ratio: 1 / 1;
        min-width: 0;
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-sm);
        overflow: hidden;
        background: var(--pl-surface);
        cursor: pointer;
        -webkit-touch-callout: none;
        -webkit-user-select: none;
        user-select: none;
      }
      .u-wrap .u-work.u-hidden { display: none; }
      .u-wrap .u-work img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: contain;
        image-rendering: pixelated;
        border-radius: 0;
      }
      .u-wrap .u-work .u-give { display: none; }

      /* ============ 空态 / 更多 ============ */
      .u-wrap .u-empty {
        padding: 16px 0;
        font-size: var(--pl-fs-cap);
        line-height: 1.7;
        text-align: center;
        color: var(--pl-text-3);
      }
      .u-wrap .u-empty:empty { display: none; padding: 0; }
      .u-wrap .u-empty[hidden] { display: none !important; }
      .u-wrap .u-empty a { color: var(--pl-gold); text-decoration: none; }
      .u-wrap .u-more {
        display: block;
        width: 100%;
        margin: 12px 0 0;
        height: 40px;
        flex: none;
      }
      .u-wrap .u-more[hidden] { display: none !important; }

      /* ============ 提示条 ============ */
      .u-wrap .u-msg {
        position: fixed;
        left: 50%;
        bottom: calc(96px + env(safe-area-inset-bottom, 0px));
        z-index: 90;
        max-width: min(360px, calc(100% - 48px));
        transform: translateX(-50%);
        padding: 8px 16px;
        border-radius: var(--pl-r-sm);
        background: var(--pl-text);
        color: var(--pl-bg);
        font-size: var(--pl-fs-body);
        font-weight: 600;
        line-height: 1.5;
        text-align: center;
        pointer-events: none;
        box-shadow: var(--pl-sh-2);
      }
      .u-wrap .u-msg.bad { background: var(--pl-red); color: #fff; }
      .u-wrap .u-msg[hidden] { display: none !important; }
    `;
