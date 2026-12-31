import '../../pl-v2-ensure.js'  /* 设计语言 V2 样式自愈：旧 HTML 里没有 V2 的 link 时补上 */
/**
 * Town 视图的 V2 样式层
 *
 * 接在 town-styles.js 后面（同权重时后出现的赢），把小镇页换成设计语言 V2。
 * 地图（草地/房子）和屋内的像素画是内容，不改色，只换外壳：
 *   顶栏 → 地图/房间 → 入口卡片 → 家具铺 → 留言板
 */

export const townV2Styles = `
      /* ============ 0. 变量换成 V2（只作用于小镇页） ============ */
      body:has(.tw-wrap) {
        --bg: var(--pl-bg);
        --surface: var(--pl-surface);
        --surface-2: var(--pl-surface-2);
        --surface-3: var(--pl-surface-2);
        --art-bg: #fff;
        --text: var(--pl-text);
        --text-muted: var(--pl-text-2);
        --text-muted2: var(--pl-text-3);
        --text-faint: var(--pl-text-3);
        --text-report: var(--pl-text-3);
        --border: var(--pl-line);
        --border-strong: var(--pl-line-2);
        --border-input: var(--pl-line-2);
        --accent: var(--pl-gold);
        --shadow1: var(--pl-sh-1);
        --shadow2: var(--pl-sh-2);
        --shadow3: var(--pl-sh-3);
        background: var(--pl-bg);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-body);
        color: var(--pl-text);
      }

      .tw-wrap {
        width: 100%;
        max-width: 430px;
        margin: 0 auto;
        padding: 0 0 24px;
      }

      /* ============ 1. 顶栏 ============ */
      .tw-bar {
        display: flex;
        align-items: center;
        gap: 12px;
        margin: 0 0 12px;
      }
      .tw-back {
        flex: none;
        height: 32px;
        padding: 0 10px;
        display: inline-flex;
        align-items: center;
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-text-2);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
        font-weight: 400;
        text-decoration: none;
      }
      .tw-back:active { background: var(--pl-surface-2); }
      .tw-bar-main { flex: 1; min-width: 0; }
      .tw-title {
        display: flex;
        align-items: center;
        gap: 8px;
        font-family: var(--pl-font-pixel);
        font-size: var(--pl-fs-px-m);
        font-weight: 400;
        line-height: 1;
        letter-spacing: 0.02em;
        color: var(--pl-text);
      }
      .tw-title svg { width: 20px; height: 20px; flex: none; }
      .tw-sub { margin-top: 4px; font-size: var(--pl-fs-cap); color: var(--pl-text-3); }
      .tw-bar .lw-refresh {
        flex: none;
        height: 32px;
        padding: 0 10px;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-text-2);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
        font-weight: 400;
      }

      /* ============ 2. 地图 ============ */
      /* 草地是内容，颜色保留；这里改的是外框：方角 + 1px 线 + 轻阴影 */
      .tw-map {
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-md);
        box-shadow: var(--pl-sh-1);
        overflow: hidden;
      }
      .tw-road { height: 10px; }
      .tw-road + .tw-map-scroll,
      .tw-map-scroll { padding: 8px 8px 4px; }
      .tw-grid { gap: 4px; }
      .tw-plot {
        border-radius: var(--pl-r-sm);
        padding: 4px 2px 2px;
      }
      .tw-plot:active { background: rgba(255, 255, 255, 0.22); }
      .tw-plot-name { font-family: var(--pl-font-ui); font-size: var(--pl-fs-cap); }
      .tw-plot-top { font-size: 10px; }
      .tw-fold {
        border: 1px solid rgba(255, 255, 255, 0.5);
        border-radius: var(--pl-r-sm);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
        font-weight: 600;
      }
      .tw-empty {
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-body);
        font-weight: 400;
        line-height: var(--pl-lh-normal);
      }
      .tw-sign {
        margin-top: 8px;
        padding: 8px 10px;
        border: 0;
        border-radius: var(--pl-r-sm);
        background: #7a5a34;
        color: #f6ecd8;
        font-size: var(--pl-fs-cap);
        line-height: 1.7;
      }

      /* ============ 3. 入口卡片 ============ */
      .tw-entries {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 8px;
        margin-top: 12px;
      }
      .tw-entry {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        padding: 12px 8px 10px;
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-md);
        background: var(--pl-surface);
        box-shadow: var(--pl-sh-1);
        font-family: var(--pl-font-ui);
        cursor: pointer;
        text-align: center;
        overflow: hidden;
      }
      /* 旧样式在 ::before 里画了网格纸纹，V2 不要 */
      .tw-entry::before { content: none; }
      .tw-entry:hover { transform: none; }
      .tw-entry:active { background: var(--pl-surface-2); transform: none; }
      .tw-entry-art { height: 80px; }
      .tw-entry b {
        position: static;
        font-size: var(--pl-fs-title);
        font-weight: 600;
        color: var(--pl-text);
      }
      .tw-entry i {
        position: static;
        font-style: normal;
        font-size: var(--pl-fs-cap);
        line-height: 1.5;
        color: var(--pl-text-3);
      }
      html[data-mood='dark'] .tw-entry { background: var(--pl-surface); }
      html[data-mood='dark'] .tw-entry b { color: var(--pl-text); }
      html[data-mood='dark'] .tw-entry i { color: var(--pl-text-3); }

      /* ============ 4. 按钮 ============ */
      .tw-btn {
        height: 40px;
        padding: 0 16px;
        border: 1px solid transparent;
        border-radius: var(--pl-r-sm);
        background: var(--pl-gold);
        color: var(--pl-gold-ink);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-body);
        font-weight: 600;
      }
      .tw-btn:active { filter: brightness(0.94); }
      .tw-btn.ghost {
        border: 1px solid var(--pl-line-2);
        background: var(--pl-surface);
        color: var(--pl-text-2);
        font-weight: 400;
      }
      .tw-btn.ghost:active { background: var(--pl-surface-2); }
      .tw-btn[disabled] { opacity: 0.45; }
      .tw-acts { margin-top: 12px; }
      .tw-note {
        margin: 12px 0 0;
        font-size: var(--pl-fs-cap);
        line-height: var(--pl-lh-normal);
        color: var(--pl-text-3);
      }

      /* ============ 5. 家具铺 ============ */
      .tw-tray,
      .tw-board {
        margin-top: 16px;
        padding: 12px;
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-md);
        background: var(--pl-surface);
        box-shadow: var(--pl-sh-1);
      }
      .tw-tray-h,
      .tw-board-h {
        font-size: var(--pl-fs-body);
        font-weight: 600;
        color: var(--pl-text);
        margin-bottom: 8px;
      }
      .tw-tray-h span,
      .tw-board-h span {
        font-weight: 400;
        font-size: var(--pl-fs-cap);
        color: var(--pl-text-3);
      }
      .tw-items { gap: 6px; }
      .tw-item {
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        padding: 6px 2px;
      }
      .tw-item:active { background: var(--pl-surface-2); }
      .tw-item span { font-size: 10px; color: var(--pl-text-2); }
      .tw-item.on {
        border-color: var(--pl-gold);
        background: var(--pl-gold-soft);
      }
      .tw-item[disabled] { opacity: 0.4; }
      .tw-item-price { font-size: 10px; font-weight: 600; color: var(--pl-gold); }

      .tw-tabs { margin: 0 0 8px; gap: 4px; }
      .tw-tab {
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-text-2);
        padding: 0 10px;
        height: 28px;
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
        font-weight: 400;
      }
      .tw-tab.on {
        border-color: var(--pl-gold);
        background: var(--pl-gold-soft);
        color: var(--pl-gold);
        font-weight: 600;
      }
      .tw-weather { border-top: 1px solid var(--pl-line); }
      .tw-weather-h { font-size: var(--pl-fs-cap); font-weight: 600; color: var(--pl-text-2); }
      .tw-hint { font-size: var(--pl-fs-cap); color: var(--pl-text-3); }

      /* ============ 6. 留言板 ============ */
      .tw-post input {
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-text);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-body);
      }
      .tw-post input:focus { border-color: var(--pl-gold); outline: none; }
      .tw-post button {
        border: 0;
        border-radius: var(--pl-r-sm);
        background: var(--pl-gold);
        color: var(--pl-gold-ink);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
        font-weight: 600;
      }
      .tw-post button[disabled] { background: var(--pl-surface-2); color: var(--pl-text-3); }
      .tw-msg { border-top: 1px solid var(--pl-line); font-size: var(--pl-fs-cap); }
      .tw-msg-n { font-weight: 600; color: var(--pl-text-2); }
      .tw-msg-t { color: var(--pl-text); }
      .tw-msg-x { color: var(--pl-text-3); font-family: var(--pl-font-ui); }
      .tw-gift .tw-btn.on { background: var(--pl-surface-2); color: var(--pl-green); border: 1px solid var(--pl-line-2); }

      /* ============ 7. 小屋（房间画布是内容，只换外框） ============ */
      .tw-room {
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-md);
        background: var(--pl-surface-2);
        box-shadow: var(--pl-sh-1);
      }
      .tw-room-wrap { max-width: 360px; }
    `;
