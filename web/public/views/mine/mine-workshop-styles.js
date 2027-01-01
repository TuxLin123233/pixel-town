/* 工坊（原「我的」）游戏化改版样式，接在 mine-styles.js 之后 */
export const workshopStyles = `
  .ws-wrap { padding-top: 8px; }
  .ws-head { display: flex; align-items: center; gap: 8px; padding: 12px 16px 8px; }
  .ws-title { margin: 0; font-family: var(--pl-font-pixel); font-size: 24px; font-weight: 400; line-height: 1.2; }
  .ws-en { font-size: 10px; color: var(--pl-text-3); letter-spacing: .08em; text-transform: uppercase; align-self: flex-end; padding-bottom: 3px; }

  .ws-wrap .pl-me { margin: 0 16px 12px; padding: 12px; background: var(--pl-surface); border: 1px solid var(--pl-line); border-radius: 8px; box-shadow: var(--pl-sh-1); }
  .ws-wrap .pl-me .pl-av { width: 56px; height: 56px; }
  .ws-wrap .pl-me .pl-me-name { font-size: 15px; font-weight: 600; }

  /* 钱包卡 */
  .ws-wallet { margin: 0 16px 14px; }
  .ws-wallet-grid {
    display: flex; align-items: center; gap: 10px; padding: 12px;
    background: var(--pl-surface); border: 1px solid var(--pl-line); border-radius: 8px; box-shadow: var(--pl-sh-1);
  }
  .ws-wallet-cell { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; padding-right: 10px; border-right: 1px dashed var(--pl-line); }
  .ws-wallet-lab { font-size: 10px; color: var(--pl-text-3); letter-spacing: .04em; }
  .ws-wallet-num { font-family: var(--pl-font-pixel); font-size: 24px; line-height: 1.1; color: var(--pl-text); }
  .ws-wallet-num small { font-size: 11px; color: var(--pl-text-2); font-family: var(--pl-font-ui); }
  .ws-wallet-cell .dust-got { font-size: 10px; color: var(--pl-text-3); }
  .ws-sign-btn { flex: none; height: 36px; padding: 0 14px; font-size: 12px; }
  .ws-wallet .ig-sign-hidden { display: none; }

  /* 创作数据 */
  .ws-stats { margin: 0 16px 14px; }
  .ws-sec-title { display: flex; align-items: baseline; gap: 8px; margin: 0 2px 8px; }
  .ws-sec-title span { font-family: var(--pl-font-pixel); font-size: 15px; }
  .ws-sec-title small { font-size: 10px; color: var(--pl-text-3); }
  .ws-stat-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
  .ws-stat-grid .stat { background: var(--pl-surface); border: 1px solid var(--pl-line); border-radius: 6px; padding: 10px 12px; }
  .ws-stat-grid .stat-num { font-family: var(--pl-font-pixel); font-size: 24px; line-height: 1.1; }
  .ws-stat-grid .stat-lab { font-size: 10px; color: var(--pl-text-3); margin-top: 2px; }
  .ws-actions-row { display: flex; gap: 8px; margin-top: 10px; }
  .ws-actions-row .pl-btn { flex: 1; height: 34px; font-size: 12px; }

  /* 工具柜 */
  .ws-shelf { margin: 0 16px 16px; }
  .ws-tools { display: flex; flex-direction: column; gap: 8px; }
  .ws-tool { display: flex; align-items: center; gap: 10px; padding: 10px 12px; background: var(--pl-surface); border: 1px solid var(--pl-line); border-radius: 8px; }
  .ws-tool.on { border-color: var(--pl-gold); }
  .ws-tool-ico { width: 34px; height: 34px; flex: none; display: flex; align-items: center; justify-content: center; border: 1px solid var(--pl-line); border-radius: 4px; background: var(--pl-bg); color: var(--pl-text-2); font-family: var(--pl-font-pixel); font-size: 15px; }
  .ws-tool.on .ws-tool-ico { color: var(--pl-gold); border-color: rgba(217,144,26,.45); background: var(--pl-gold-soft); }
  .ws-tool-main { flex: 1; min-width: 0; }
  .ws-tool-name { font-size: 12px; font-weight: 600; line-height: 1.4; }
  .ws-tool-desc { font-size: 11px; color: var(--pl-text-3); line-height: 1.45; }
  .ws-buy { flex: none; height: 28px; padding: 0 10px; border: 1px solid var(--pl-gold); border-radius: 4px; background: var(--pl-gold-soft); color: var(--pl-gold); font-family: var(--pl-font-pixel); font-size: 11px; cursor: pointer; }
  .ws-buy:active { transform: scale(.97); }
  .ws-tool-own { flex: none; font-family: var(--pl-font-pixel); font-size: 11px; color: var(--pl-gold); }
  .ws-empty { padding: 18px 10px; text-align: center; font-size: 11px; color: var(--pl-text-3); }

  /* 涂装舱 */
  .ws-themes { display: flex; flex-direction: column; gap: 10px; }
  .ws-theme-group { background: var(--pl-surface); border: 1px solid var(--pl-line); border-radius: 8px; padding: 10px 10px 12px; }
  .ws-theme-glabel { font-size: 10px; color: var(--pl-text-3); margin: 0 2px 8px; letter-spacing: .04em; }
  .ws-theme-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
  .ws-theme {
    display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 7px 2px 6px;
    background: var(--pl-bg); border: 1px solid var(--pl-line); border-radius: 6px; cursor: pointer;
    color: var(--pl-text-2); font-family: inherit;
  }
  .ws-theme.on { border-color: var(--pl-gold); box-shadow: 0 0 0 1px var(--pl-gold) inset; color: var(--pl-text); }
  .ws-theme.locked .ws-theme-sw { opacity: .55; }
  .ws-theme-sw { display: inline-flex; gap: 2px; }
  .ws-theme-sw i { width: 8px; height: 14px; display: block; border-radius: 1px; border: 1px solid rgba(31,28,23,.12); }
  .ws-theme-name { font-family: var(--pl-font-pixel); font-size: 11px; line-height: 1.2; }
  .ws-theme-tag { font-size: 9px; color: var(--pl-text-3); line-height: 1.3; }
  .ws-theme.on .ws-theme-tag { color: var(--pl-gold); }
  .ws-theme.locked .ws-theme-tag { color: var(--pl-gold); font-family: var(--pl-font-pixel); font-size: 10px; }

  /* 快捷入口沿用旧网格，压低存在感 */
  .ws-links { margin: 0 16px 16px; }
  .ws-links .m-card { padding: 8px 10px; }
  .ws-links .pl-link-ico { width: 32px; height: 32px; }
  .ws-links .ml-num { font-size: 10px; }
  .ws-works { margin: 0 16px; }
  /* 覆盖旧 mine 样式里把数字卡排成单列的规则 */
  .ws-wrap .ws-stat-grid { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 8px !important; }
  .ws-wrap .ws-stat-grid .stat { width: auto !important; margin: 0 !important; }
`
