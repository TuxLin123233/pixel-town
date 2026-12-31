import '../pl-v2-ensure.js'  /* 设计语言 V2 样式自愈：旧 HTML 里没有 V2 的 link 时补上 */
/**
 * Stats 视图（数据页）的 V2 样式层
 *
 * 接在 stats.js 里内联的 css 后面，把统计卡片换成设计语言 V2：
 *   总览数字 / 冷知识 / 趋势柱图 / 主题赛榜 / 标签云
 * 数字用像素字（36 / 24 / 12 的整数倍），其余正文系统字。
 */

export const statsV2Styles = `
      /* ============ 页面骨架 ============ */
      body:has(.stats-wrap) { padding: 16px 16px 96px; }
      .stats-wrap {
        width: 100%;
        max-width: 430px;
        margin: 0 auto;
      }
      .stats-wrap .container { max-width: 430px; }

      /* 顶栏：用 :first-child 之前的容器做标题 */
      .stats-wrap::before {
        content: '数据';
        display: block;
        margin: 0 0 12px;
        font-family: var(--pl-font-pixel);
        font-size: var(--pl-fs-px-m);
        line-height: 1;
        letter-spacing: 0.02em;
        color: var(--pl-text);
      }

      /* ============ 卡片 ============ */
      .stats-wrap .stat-card {
        padding: 16px;
        background: var(--pl-surface);
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-md);
        box-shadow: var(--pl-sh-1);
        margin-bottom: 12px;
      }
      .stats-wrap .stat-title {
        margin: 0 0 12px;
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-title);
        font-weight: 600;
        color: var(--pl-text);
        gap: 8px;
      }
      .stats-wrap .stat-title svg { width: 18px; height: 18px; }

      /* ============ 总览数字（像素字 36 = 3×） ============ */
      .stats-wrap .overview-grid { gap: 8px; }
      .stats-wrap .overview-item {
        padding: 16px 12px;
        background: var(--pl-surface-2);
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-sm);
      }
      .stats-wrap .overview-num {
        font-family: var(--pl-font-pixel);
        font-size: var(--pl-fs-px-l);
        font-weight: 400;
        line-height: 1;
        letter-spacing: 0.02em;
        color: var(--pl-text);
        font-variant-numeric: normal;
      }
      .stats-wrap .overview-label {
        margin-top: 8px;
        font-size: var(--pl-fs-cap);
        color: var(--pl-text-3);
      }

      /* ============ 冷知识格 ============ */
      .stats-wrap .fact-grid { gap: 8px; }
      .stats-wrap .fact-item {
        padding: 12px;
        background: var(--pl-surface-2);
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-sm);
      }
      .stats-wrap .fact-num {
        font-family: var(--pl-font-pixel);
        font-size: var(--pl-fs-px-m);
        font-weight: 400;
        line-height: 1;
        letter-spacing: 0.02em;
        color: var(--pl-text);
        font-variant-numeric: normal;
      }
      .stats-wrap .fact-num small {
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
        font-weight: 400;
        color: var(--pl-text-3);
      }
      .stats-wrap .fact-label {
        margin-top: 6px;
        font-size: var(--pl-fs-cap);
        color: var(--pl-text-3);
      }

      /* ============ 趋势柱图 ============ */
      .stats-wrap .trend-bars { gap: 2px; }
      .stats-wrap .trend-bar {
        border-radius: var(--pl-r-xs) var(--pl-r-xs) 0 0;
        background: var(--pl-line-2);
      }
      .stats-wrap .trend-bar.is-today { background: var(--pl-gold); }
      .stats-wrap .trend-x { font-size: 9px; color: var(--pl-text-3); }
      .stats-wrap .trend-note { font-size: var(--pl-fs-cap); color: var(--pl-text-3); }

      /* ============ 主题赛 ============ */
      .stats-wrap .contest-theme { font-size: var(--pl-fs-title); font-weight: 600; color: var(--pl-gold); }
      .stats-wrap .contest-week { font-size: var(--pl-fs-cap); color: var(--pl-text-3); }
      .stats-wrap .contest-prompt { font-size: var(--pl-fs-body); color: var(--pl-text-2); }
      .stats-wrap .contest-sum { font-size: var(--pl-fs-cap); color: var(--pl-text-3); }
      .stats-wrap .contest-sum b {
        font-family: var(--pl-font-pixel);
        font-size: var(--pl-fs-px-s);
        font-weight: 400;
        color: var(--pl-text);
      }

      /* ============ 排行榜 ============ */
      .stats-wrap .rank-item {
        padding: 10px 12px;
        background: var(--pl-surface-2);
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-sm);
        gap: 10px;
      }
      .stats-wrap .rank-no {
        width: 24px;
        height: 24px;
        border: 0;
        border-radius: var(--pl-r-xs);
        background: var(--pl-surface);
        color: var(--pl-text-3);
        font-family: var(--pl-font-pixel);
        font-size: var(--pl-fs-px-s);
        font-weight: 400;
      }
      .stats-wrap .rank-no.silver { background: var(--pl-surface); color: var(--pl-text-2); }
      .stats-wrap .rank-no.bronze { background: var(--pl-surface); color: var(--pl-text-2); }
      .stats-wrap .rank-no.normal { background: transparent; color: var(--pl-text-3); }
      .stats-wrap .rank-no:not(.silver):not(.bronze):not(.normal) {
        background: var(--pl-gold);
        color: var(--pl-gold-ink);
      }
      .stats-wrap .rank-name { font-size: var(--pl-fs-body); font-weight: 600; color: var(--pl-text); }
      .stats-wrap .rank-meta { font-size: var(--pl-fs-cap); color: var(--pl-text-3); }
      .stats-wrap .rank-value {
        font-family: var(--pl-font-pixel);
        font-size: var(--pl-fs-px-s);
        color: var(--pl-text-2);
      }

      /* ============ 方式 / 尺寸分布 ============ */
      .stats-wrap .chart-label { font-size: var(--pl-fs-cap); color: var(--pl-text-2); }
      .stats-wrap .chart-bar-wrap {
        border-radius: var(--pl-r-xs);
        background: var(--pl-surface-2);
        border: 1px solid var(--pl-line);
      }
      .stats-wrap .chart-bar { border-radius: var(--pl-r-xs); background: var(--pl-gold); }
      .stats-wrap .chart-value { font-size: var(--pl-fs-cap); color: var(--pl-text-3); }

      /* ============ 标签云 ============ */
      .stats-wrap .tag-chip {
        height: 26px;
        padding: 0 8px;
        border-radius: var(--pl-r-xs);
        background: var(--pl-surface-2);
        border: 1px solid var(--pl-line);
        font-size: var(--pl-fs-cap);
        color: var(--pl-text-2);
      }
      .stats-wrap .tag-chip .tag-n {
        font-family: var(--pl-font-pixel);
        font-size: var(--pl-fs-px-s);
        font-weight: 400;
        color: var(--pl-text-3);
      }
      .stats-wrap .tag-chip.hot {
        background: var(--pl-gold-soft);
        border-color: transparent;
        color: var(--pl-gold);
      }
      .stats-wrap .tag-chip.hot .tag-n { color: var(--pl-gold); }

      /* ============ 加载 / 错误 ============ */
      .stats-wrap .stat-loading,
      .stats-wrap .stat-error-msg {
        font-size: var(--pl-fs-body);
        color: var(--pl-text-2);
      }
      .stats-wrap .stat-retry {
        height: 36px;
        padding: 0 16px;
        border: 0;
        border-radius: var(--pl-r-sm);
        background: var(--pl-gold);
        color: var(--pl-gold-ink);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-body);
        font-weight: 600;
      }
    `;
