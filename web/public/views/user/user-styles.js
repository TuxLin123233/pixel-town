import '../../pl-v2-ensure.js'  /* 设计语言 V2 样式自愈：旧 HTML 里没有 V2 的 link 时补上 */
/**
 * 画师主页（画师档案）—— 像素游戏风重写版（2027-01）
 *
 * 视觉：驻站画师证（深墨终端头 + 金线 + 纸面）→ 键帽操作 → 木框作品墙。
 * 变量仍用 styles/pl-tokens.css 的 --pl-*。
 */

export const userStyles = `
      [hidden] { display: none !important; }

      .u-wrap {
        width: 100%;
        max-width: 430px;
        margin: 0 auto;
        padding: 8px 14px 28px;
        box-sizing: border-box;
        color: var(--pl-text);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-body);
        line-height: var(--pl-lh-normal);
      }

      .u-sr-only {
        position: absolute;
        width: 1px; height: 1px;
        margin: -1px; padding: 0;
        overflow: hidden;
        clip: rect(0 0 0 0);
        white-space: nowrap;
        border: 0;
      }

      /* ============ 顶部：返回 + 标题 + 两个键帽 ============ */
      .u-top {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 2px 0 10px;
      }
      .u-back {
        flex: none;
        display: inline-flex;
        align-items: center;
        height: 28px;
        padding: 0 8px;
        border: 1px solid var(--pl-line-2);
        border-bottom: 3px solid var(--pl-line-2);
        border-radius: 3px;
        background: var(--pl-surface);
        color: var(--pl-text-2);
        font-family: var(--pl-font-pixel);
        font-size: 11px;
        line-height: 1;
        text-decoration: none;
      }
      .u-back:active { transform: translateY(2px); border-bottom-width: 1px; }
      .u-top-t { flex: 1; min-width: 0; display: flex; align-items: baseline; gap: 7px; }
      .u-top-title {
        margin: 0;
        font-family: var(--pl-font-pixel);
        font-size: 22px;
        font-weight: 400;
        line-height: 1.1;
        letter-spacing: 0.02em;
        color: var(--pl-text);
        white-space: nowrap;
      }
      .u-top-en {
        font-family: var(--pl-font-pixel);
        font-size: 8px;
        color: var(--pl-text-3);
        letter-spacing: 0.1em;
      }
      .u-ico-btn {
        flex: none;
        width: 30px;
        height: 30px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0;
        border: 1px solid var(--pl-line-2);
        border-bottom: 3px solid var(--pl-line-2);
        border-radius: 3px;
        background: var(--pl-surface);
        color: var(--pl-text-2);
        cursor: pointer;
      }
      .u-ico-btn svg { width: 16px; height: 16px; display: block; fill: currentColor; }
      .u-ico-btn:active { transform: translateY(2px); border-bottom-width: 1px; }

      /* ============ 驻站画师证 ============ */
      .u-card {
        background: var(--pl-surface);
        border: 1px solid var(--pl-line-2);
        border-radius: 4px;
        box-shadow: 3px 3px 0 rgba(31, 28, 23, 0.12);
        overflow: hidden;
        margin-bottom: 12px;
      }
      html[data-mood='dark'] .u-card {
        border-color: var(--pl-line-2);
        box-shadow: 3px 3px 0 rgba(0, 0, 0, 0.32);
      }
      .u-card-head {
        display: flex;
        align-items: center;
        gap: 7px;
        padding: 8px 10px;
        background: #1f1c17;
        border-bottom: 1px solid var(--pl-gold);
      }
      html[data-mood='dark'] .u-card-head { background: #0e1015; }
      .u-card-tag {
        font-family: var(--pl-font-pixel);
        font-size: 11px;
        color: #f7f0de;
        letter-spacing: 0.06em;
      }
      .u-card-en {
        font-family: var(--pl-font-pixel);
        font-size: 8px;
        color: #8a7f6a;
        letter-spacing: 0.1em;
      }
      .u-card-no {
        margin-left: auto;
        font-family: var(--pl-font-pixel);
        font-size: 9px;
        color: #b8af98;
        letter-spacing: 0.06em;
      }

      .u-card-body {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        padding: 12px 12px 8px;
      }
      .u-av {
        flex: none;
        width: 68px;
        height: 68px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        border: 1px solid var(--pl-line-2);
        border-radius: 2px;
        background: #2b3350;
        box-shadow: 2px 2px 0 rgba(31, 28, 23, 0.18);
        overflow: hidden;
        font-family: var(--pl-font-pixel);
        font-size: 24px;
        color: #f2d27c;
      }
      .u-av canvas {
        display: block;
        width: 100% !important;
        height: 100% !important;
        image-rendering: pixelated;
      }
      .u-who { flex: 1; min-width: 0; }
      .u-name-row { display: flex; align-items: center; gap: 6px; min-width: 0; }
      .u-name {
        font-family: var(--pl-font-pixel);
        font-size: 20px;
        font-weight: 400;
        line-height: 1.25;
        color: var(--pl-text);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .u-mod {
        flex: none;
        display: inline-flex;
        align-items: center;
        height: 17px;
        padding: 0 4px;
        border: 1px solid var(--pl-gold);
        border-radius: 2px;
        color: var(--pl-gold);
        font-family: var(--pl-font-pixel);
        font-size: 9px;
      }
      .u-bio {
        margin-top: 5px;
        font-size: 12px;
        line-height: 1.65;
        color: var(--pl-text-2);
        white-space: pre-wrap;
        word-break: break-word;
      }
      .u-bio.empty { color: var(--pl-text-3); }

      /* 资料标签：加入时间 / 性别 / 生日 / 好友 */
      .u-meta {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
        padding: 0 12px 10px;
      }
      .u-meta:empty { display: none; }
      .u-meta > span {
        display: inline-flex;
        align-items: center;
        height: 20px;
        padding: 0 6px;
        border: 1px solid var(--pl-line);
        border-radius: 2px;
        background: var(--pl-bg);
        color: var(--pl-text-3);
        font-size: 10px;
        line-height: 1;
        white-space: nowrap;
      }
      .u-meta > span.u-friend-tip {
        border-color: var(--pl-gold);
        background: var(--pl-gold-soft);
        color: var(--pl-gold);
      }

      /* 三格账本 */
      .u-ledger {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        border-top: 1px dashed var(--pl-line);
        background: var(--pl-bg);
      }
      .u-lg-cell {
        padding: 10px 4px 11px;
        text-align: center;
      }
      .u-lg-cell + .u-lg-cell { border-left: 1px dashed var(--pl-line); }
      .u-lg-num {
        display: block;
        font-family: var(--pl-font-pixel);
        font-size: 24px;
        font-weight: 400;
        line-height: 1.1;
        letter-spacing: 0.02em;
        color: var(--pl-text);
      }
      .u-lg-lab {
        display: block;
        margin-top: 3px;
        font-size: 10px;
        color: var(--pl-text-3);
      }

      /* ============ 操作：键帽 ============ */
      .u-actions {
        display: flex;
        gap: 8px;
        margin-bottom: 14px;
      }
      .u-key {
        flex: 1 1 0;
        min-width: 0;
        height: 40px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        padding: 0 8px;
        border: 1px solid var(--pl-line-2);
        border-bottom: 3px solid var(--pl-line-2);
        border-radius: 3px;
        background: var(--pl-surface);
        color: var(--pl-text-2);
        font-family: var(--pl-font-pixel);
        font-size: 12px;
        font-weight: 400;
        line-height: 1;
        text-align: center;
        cursor: pointer;
        -webkit-appearance: none;
        appearance: none;
      }
      .u-key:active { transform: translateY(2px); border-bottom-width: 2px; }
      .u-key-gold {
        background: var(--pl-gold);
        border-color: #8f5c0d;
        border-bottom-color: #8f5c0d;
        color: var(--pl-gold-ink);
      }
      .u-key#uGiveBtn.done {
        background: var(--pl-surface-2);
        border-color: var(--pl-line);
        color: var(--pl-text-3);
      }
      .u-key#uFollowBtn.on {
        background: var(--pl-gold-soft);
        border-color: var(--pl-gold);
        color: var(--pl-gold);
      }

      /* ============ 作品墙 ============ */
      .u-wall { margin-top: 2px; }
      .u-wall-head {
        display: flex;
        align-items: flex-end;
        gap: 8px;
        margin-bottom: 10px;
      }
      .u-tabs {
        display: flex;
        border: 1px solid var(--pl-line-2);
        border-radius: 2px;
        background: var(--pl-surface);
        box-shadow: 2px 2px 0 rgba(31, 28, 23, 0.10);
        overflow: hidden;
      }
      html[data-mood='dark'] .u-tabs { box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.3); }
      .u-tab {
        height: 30px;
        min-width: 64px;
        padding: 0 14px;
        margin: 0;
        border: 0;
        border-right: 1px solid var(--pl-line);
        border-radius: 0;
        background: transparent;
        color: var(--pl-text-3);
        font-family: var(--pl-font-pixel);
        font-size: 11px;
        font-weight: 400;
        line-height: 1;
        cursor: pointer;
      }
      .u-tab:last-child { border-right: 0; }
      .u-tab.on { background: var(--pl-gold); color: var(--pl-gold-ink); }
      .u-wall-en {
        margin-left: auto;
        padding-bottom: 2px;
        font-family: var(--pl-font-pixel);
        font-size: 8px;
        color: var(--pl-text-3);
        letter-spacing: 0.1em;
      }

      .u-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 8px;
        width: 100%;
        margin: 0;
      }
      .u-grid[hidden] { display: none !important; }

      /* 木框 + 铭牌 的墙上画作 */
      .u-work {
        position: relative;
        display: flex;
        flex-direction: column;
        min-width: 0;
        padding: 4px;
        box-sizing: border-box;
        background: #2d261e;
        border: 1px solid #4c4031;
        border-radius: 2px;
        box-shadow: 2px 2px 0 rgba(31, 28, 23, 0.22);
        cursor: pointer;
        -webkit-touch-callout: none;
        -webkit-user-select: none;
        user-select: none;
      }
      .u-work:active { transform: translateY(1px); }
      .u-work.u-hidden { display: none; }
      .u-work img {
        display: block;
        width: 100%;
        aspect-ratio: 1 / 1;
        object-fit: contain;
        image-rendering: pixelated;
        border: 1px solid #2a241c;
        border-radius: 0;
        background: #fffdf8;
      }
      .u-work-cap {
        margin-top: 4px;
        padding: 2px 4px;
        min-height: 16px;
        box-sizing: border-box;
        background: var(--pl-surface);
        border: 1px solid var(--pl-line);
        border-radius: 1px;
        color: var(--pl-text-2);
        font-family: var(--pl-font-pixel);
        font-size: 9px;
        line-height: 1.3;
        text-align: left;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .u-work .u-give { display: none; }

      /* ============ 空态 / 更多 ============ */
      .u-empty {
        padding: 16px 0;
        font-size: var(--pl-fs-cap);
        line-height: 1.7;
        text-align: center;
        color: var(--pl-text-3);
      }
      .u-empty:empty { display: none; padding: 0; }
      .u-empty[hidden] { display: none !important; }
      .u-empty a { color: var(--pl-gold); text-decoration: none; }
      .u-more {
        display: flex;
        width: 100%;
        height: 38px;
        margin: 12px 0 0;
        flex: none;
      }
      .u-more[hidden] { display: none !important; }

      /* ============ 提示条 ============ */
      .u-wrap .u-msg {
        position: fixed;
        left: 50%;
        bottom: calc(96px + env(safe-area-inset-bottom, 0px));
        z-index: 90;
        max-width: min(360px, calc(100% - 48px));
        transform: translateX(-50%);
        padding: 10px 14px;
        border: 1px solid var(--pl-line-2);
        border-left: 4px solid var(--pl-gold);
        border-radius: 2px;
        background: #1f1c17;
        color: #f7f0de;
        font-family: var(--pl-font-pixel);
        font-size: 12px;
        line-height: 1.5;
        text-align: center;
        pointer-events: none;
        box-shadow: 2px 2px 0 rgba(31, 28, 23, 0.16);
      }
      .u-wrap .u-msg.bad { background: var(--pl-red); color: #fff; border-left-color: #ffb3a8; }
      .u-wrap .u-msg[hidden] { display: none !important; }

      @media (max-width: 359px) {
        .u-wrap { padding-left: 10px; padding-right: 10px; }
        .u-grid { gap: 6px; }
        .u-name { font-size: 18px; }
      }
    `;
