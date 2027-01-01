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
  /* ---------- 游戏化 v3：报到条 / 工具槽 / 涂装托盘 / 抽屉 ---------- */
  .ws-wrap { padding-top: 4px; padding-bottom: 24px; }
  .ws-wrap .ws-head { display: flex; align-items: baseline; gap: 7px; padding: 10px 2px 8px; }
  .ws-wrap .ws-title { font-family: var(--pl-font-pixel); font-size: 24px; line-height: 1.1; font-weight: 400; margin: 0; }
  .ws-wrap .ws-en { font-family: var(--pl-font-pixel); font-size: 9px; color: var(--pl-text-3); letter-spacing: .1em; }
  .ws-wrap .ws-owner { margin-left: auto; font-size: 10px; color: var(--pl-text-3); letter-spacing: .04em; }
  .ws-wrap .ws-head .pl-icon-btn { align-self: center; width: 30px; height: 30px; }

  .ws-checkin {
    display: flex; align-items: center; gap: 8px; padding: 6px 8px; margin: 0 0 14px;
    border: 1px solid var(--pl-gold); border-radius: 2px;
    background: linear-gradient(180deg, var(--pl-gold-soft), transparent 85%), var(--pl-surface);
    box-shadow: 2px 2px 0 rgba(217, 144, 26, .16);
  }
  .ws-checkin .ci-tag {
    flex: none; font-family: var(--pl-font-pixel); font-size: 10px; line-height: 16px; padding: 0 5px;
    background: var(--pl-gold); color: var(--pl-gold-ink); border-radius: 1px;
  }
  .ws-checkin .ci-main { flex: 1; min-width: 0; display: flex; align-items: center; gap: 7px; font-size: 11px; color: var(--pl-text); }
  .ws-checkin .ci-main b { font-weight: 600; }
  .ws-checkin .ci-note { font-size: 10px; color: var(--pl-text-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .ws-checkin .ws-sign-btn {
    flex: none; height: 28px; padding: 0 9px; font-size: 11px; border-radius: 2px;
  }

  .ws-shelf { margin: 0 0 16px; }
  .ws-wrap .ws-sec-title { display: flex; align-items: baseline; gap: 6px; margin: 0 2px 8px; }
  .ws-wrap .ws-sec-title span { font-family: var(--pl-font-pixel); font-size: 12px; color: var(--pl-text); }
  .ws-wrap .ws-sec-title small { font-family: var(--pl-font-pixel); font-size: 8px; color: var(--pl-text-3); letter-spacing: .09em; }

  /* 工具柜：4 列槽位（覆盖 extras 的列表卡样式） */
  .ws-wrap .ws-tools { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px 6px; }
  .ws-wrap .ws-tool {
    display: flex; flex-direction: column; align-items: center; text-align: center; gap: 3px;
    padding: 0; background: transparent; border: 0; border-radius: 0; box-shadow: none;
  }
  .ws-wrap .ws-tool-ico {
    width: 46px; height: 46px; flex: none; display: flex; align-items: center; justify-content: center;
    background: var(--pl-surface); border: 1px solid var(--pl-line-2); border-bottom: 3px solid var(--pl-line-2);
    border-radius: 3px; font-family: var(--pl-font-pixel); font-size: 16px; color: var(--pl-text-2);
  }
  .ws-wrap .ws-tool.on .ws-tool-ico {
    border-color: var(--pl-gold); color: var(--pl-gold);
    background: linear-gradient(180deg, var(--pl-gold-soft), transparent 85%), var(--pl-surface);
  }
  .ws-wrap .ws-tool-main { flex: none; min-width: 0; max-width: 100%; }
  .ws-wrap .ws-tool-name { font-size: 10px; font-weight: 400; color: var(--pl-text-2); line-height: 1.35; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .ws-wrap .ws-tool-desc { display: none; }
  .ws-wrap .ws-tool-own { font-family: var(--pl-font-pixel); font-size: 9px; color: var(--pl-gold); }
  .ws-wrap .ws-buy {
    height: auto; padding: 0; border: 0; background: transparent; border-radius: 0;
    font-family: var(--pl-font-pixel); font-size: 9px; color: var(--pl-text-3);
  }

  /* 涂装：托盘 */
  .ws-wrap .ws-themes { display: flex; flex-direction: column; gap: 8px; }
  .ws-wrap .ws-theme-group {
    background: var(--pl-surface); border: 1px solid var(--pl-line-2); border-radius: 3px;
    box-shadow: 3px 3px 0 rgba(31, 28, 23, .12); padding: 8px 4px 8px;
  }
  html[data-mood="dark"] .ws-wrap .ws-theme-group { box-shadow: 3px 3px 0 rgba(0, 0, 0, .35); }
  .ws-wrap .ws-theme-glabel { font-family: var(--pl-font-pixel); font-size: 9px; color: var(--pl-text-3); margin: 0 6px 6px; letter-spacing: .06em; }
  .ws-wrap .ws-theme-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 2px; }
  .ws-wrap .ws-theme {
    position: relative; display: flex; flex-direction: column; align-items: center; gap: 3px;
    padding: 4px 2px 2px; background: transparent; border: 0; border-radius: 0; cursor: pointer;
    color: var(--pl-text); font-family: inherit;
  }
  .ws-wrap .ws-theme + .ws-theme::before { content: ''; position: absolute; left: 0; top: 6px; bottom: 6px; width: 1px; background: var(--pl-line); }
  .ws-wrap .ws-theme.on .ws-theme-sw { outline: 2px solid var(--pl-gold); outline-offset: 2px; }
  .ws-wrap .ws-theme.on .ws-theme-name, .ws-wrap .ws-theme.on .ws-theme-tag { color: var(--pl-gold); }
  .ws-wrap .ws-theme.locked .ws-theme-sw { opacity: .5; }
  .ws-wrap .ws-theme-sw { display: inline-flex; gap: 2px; }
  .ws-wrap .ws-theme-sw i { width: 8px; height: 18px; display: block; border-radius: 1px; border: 1px solid rgba(31, 28, 23, .16); }
  .ws-wrap .ws-theme-name { font-family: var(--pl-font-pixel); font-size: 11px; line-height: 1.2; color: var(--pl-text); }
  .ws-wrap .ws-theme-tag { font-family: var(--pl-font-pixel); font-size: 9px; line-height: 1.3; color: var(--pl-text-3); }
  .ws-wrap .ws-theme.locked .ws-theme-tag { color: var(--pl-text-2); }

  /* 抽屉：一行五个、无框 */
  .ws-wrap .ws-links { margin: 0 0 16px; }
  .ws-wrap .ws-links .m-card { background: transparent; border: 0; box-shadow: none; padding: 0 4px; }
  .ws-wrap .ws-links .pl-links-row { display: flex; justify-content: space-between; gap: 0; overflow: visible; }
  .ws-wrap .ws-links .pl-link { width: 54px; display: flex; flex-direction: column; align-items: center; gap: 3px; }
  .ws-wrap .ws-links .pl-link-ico {
    width: 30px; height: 26px; display: flex; align-items: center; justify-content: center;
    background: var(--pl-surface); border: 1px solid var(--pl-line-2); border-bottom: 2px solid var(--pl-line-2);
    border-radius: 2px; color: var(--pl-text-2);
  }
  .ws-wrap .ws-links .pl-link-ico svg { width: 16px; height: 16px; }
  .ws-wrap .ws-links .ml-num { font-size: 10px; }
  .ws-wrap .ws-links .pl-link-lab { font-size: 10px; color: var(--pl-text-2); }

  .ws-wrap .ws-works { margin: 0; }
  .ws-hidden { display: none !important; }

`
