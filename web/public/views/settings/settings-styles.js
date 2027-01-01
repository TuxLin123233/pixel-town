/**
 * 设置页 —— 像素游戏风重写版（2027-01）
 * 旧版 847 行样式已整体替换；只保留游戏骨架 + 设置控件样式。
 */

export const settingsStyles = `
      [hidden] { display: none !important; }

      /* ---------- 折叠面板通用 ---------- */
      .st-fold { padding: 0; }
      .st-sum,
      .st-fold-head {
        width: 100%;
        box-sizing: border-box;
        margin: 0;
        border: 0;
        text-align: left;
        cursor: pointer;
        font-family: inherit;
        list-style: none;
        display: flex;
        align-items: center;
      }
      .st-sum::-webkit-details-marker { display: none; }
      .st-caret {
        display: inline-block;
        font-size: 11px;
        transition: transform .18s ease;
      }
      details.st-fold[open] > .st-sum .st-caret,
      .st-fold-head[aria-expanded='true'] .st-caret { transform: rotate(180deg); }
      .st-fold-head.open .st-caret { transform: rotate(180deg); }

      .st-body { padding: 10px; }
      .st-wide { width: 100%; box-sizing: border-box; height: 38px; margin-top: 4px; }
      .st-count { margin-right: 6px; }

      /* ---------- 新手指引 / 作者的话 ---------- */
      .st-lead { margin-bottom: 9px; }
      .st-lead b { display: block; font-size: 12.5px; color: var(--pl-text); font-weight: 600; line-height: 1.5; }
      .st-lead i { font-style: normal; font-size: 10px; color: var(--pl-text-3); }

      .guide-grid { display: flex; flex-direction: column; gap: 6px; }
      .g-item {
        padding: 8px 9px; background: var(--pl-bg); border: 1px solid var(--pl-line);
        border-left: 3px solid var(--pl-line-2); border-radius: 2px;
      }
      .g-item b { display: block; font-size: 12px; font-weight: 600; color: var(--pl-text); margin-bottom: 2px; }
      .g-item i { display: block; font-style: normal; font-size: 11px; line-height: 1.6; color: var(--pl-text-2); }

      .guide-tips {
        margin: 10px 0; padding: 8px 9px; background: var(--pl-bg);
        border: 1px solid var(--pl-line); border-radius: 2px;
      }
      .guide-tips b { display: block; font-size: 11px; color: var(--pl-text-2); margin-bottom: 4px; }
      .guide-tips ul { margin: 0; padding-left: 16px; }
      .guide-tips li { font-size: 11px; line-height: 1.75; color: var(--pl-text-2); }
      .guide-tips kbd {
        display: inline-block; padding: 0 4px; font-family: var(--pl-font-pixel); font-size: 9px;
        background: var(--pl-surface); border: 1px solid var(--pl-line-2); border-bottom-width: 2px; border-radius: 2px;
      }

      .st-prose .an-p {
        margin: 0 0 8px; font-size: 11.5px; line-height: 1.85; color: var(--pl-text-2);
      }
      .st-prose .an-p:last-child { margin-bottom: 0; }
      .st-prose .an-p b { color: var(--pl-text); }
      .st-prose .an-quote {
        padding: 8px 9px; background: var(--pl-bg); border-left: 3px solid var(--pl-gold);
        border-radius: 2px; color: var(--pl-text);
      }

      /* ---------- 设置行（也用于 featBox 里的 .row） ---------- */
      .st-row,
      .st-wrap .row {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 9px 0;
        border-bottom: 1px dashed var(--pl-line);
      }
      .st-row:last-child,
      .st-wrap .row:last-child { border-bottom: 0; }
      .st-row-col { flex-direction: column; align-items: stretch; gap: 6px; }
      .st-row-top { display: flex; align-items: baseline; gap: 8px; }
      .st-row-main { flex: 1; min-width: 0; }
      .st-lab, .st-wrap .row-label { font-size: 12px; font-weight: 600; color: var(--pl-text); line-height: 1.45; }
      .st-desc, .st-wrap .row-desc { font-size: 10px; color: var(--pl-text-3); line-height: 1.65; margin-top: 1px; }
      .st-val {
        flex: none; font-family: var(--pl-font-pixel); font-size: 11px; color: var(--pl-gold);
      }

      /* 开关：像素方块 */
      .st-wrap .switch {
        flex: none; appearance: none; -webkit-appearance: none;
        width: 44px; height: 24px; margin: 0; border: 1px solid var(--pl-line-2);
        border-radius: 2px; background: var(--pl-bg); position: relative; cursor: pointer; outline: none;
      }
      .st-wrap .switch::after {
        content: ''; position: absolute; left: 2px; top: 2px; width: 18px; height: 18px;
        background: var(--pl-surface); border: 1px solid var(--pl-line-2); border-radius: 1px;
        transition: left .16s ease;
      }
      .st-wrap .switch:checked { background: var(--pl-gold); border-color: #8f5c0d; }
      .st-wrap .switch:checked::after { left: 22px; border-color: #8f5c0d; }

      /* 单选胶囊 */
      .radio-row { display: flex; flex-wrap: wrap; gap: 6px; }
      .radio-chip {
        height: 28px; padding: 0 10px; border: 1px solid var(--pl-line-2); border-bottom: 2px solid var(--pl-line-2);
        border-radius: 2px; background: var(--pl-surface); color: var(--pl-text-2);
        font-family: var(--pl-font-pixel); font-size: 10px; cursor: pointer;
      }
      .radio-chip.on { background: var(--pl-gold); border-color: #8f5c0d; border-bottom-color: #8f5c0d; color: var(--pl-gold-ink); }

      .anim-lv-tip { font-size: 10px; color: var(--pl-text-3); line-height: 1.6; }
      .anim-lv-tip:empty { display: none; }

      /* 滑杆 */
      .st-wrap .slider { width: 100%; accent-color: var(--pl-gold); height: 20px; margin: 2px 0; }
      .slider-presets { display: flex; flex-wrap: wrap; gap: 5px; }
      .slider-presets button {
        height: 26px; padding: 0 8px; border: 1px solid var(--pl-line); border-radius: 2px;
        background: var(--pl-bg); color: var(--pl-text-2); font-family: var(--pl-font-pixel); font-size: 9px; cursor: pointer;
      }
      .slider-presets button.on { border-color: var(--pl-gold); color: var(--pl-gold); background: var(--pl-gold-soft); }

      /* 主题选择 */
      .theme-groups { display: flex; flex-direction: column; gap: 9px; margin-top: 4px; }
      .theme-group-label {
        display: flex; align-items: center; gap: 5px; font-size: 10px; color: var(--pl-text-3); margin-bottom: 5px;
      }
      .tgl-ico { display: inline-flex; color: var(--pl-text-3); }
      .tgl-ico svg { width: 12px; height: 12px; }
      .theme-picks { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; }
      .theme-pick {
        display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px 2px 5px;
        border: 1px solid var(--pl-line); border-radius: 2px; background: var(--pl-bg); cursor: pointer;
      }
      .theme-pick.on { border-color: var(--pl-gold); box-shadow: 0 0 0 1px var(--pl-gold) inset; }
      .theme-pick .tp-bar { display: flex; gap: 2px; }
      .theme-pick .tp-dot { width: 9px; height: 13px; display: block; border: 1px solid rgba(31,28,23,.16); border-radius: 1px; }
      .theme-pick .tp-name { font-family: var(--pl-font-pixel); font-size: 9px; color: var(--pl-text-2); line-height: 1.2; }
      .theme-pick.on .tp-name { color: var(--pl-text); }
      .theme-hint { margin-top: 6px; font-size: 10px; color: var(--pl-text-3); line-height: 1.6; }
      .theme-hint b { font-family: var(--pl-font-pixel); font-weight: 400; color: var(--pl-text); }

      /* 画板布局 / 进阶功能 */
      .st-check, .lay-child-row {
        display: flex; align-items: center; gap: 9px; padding: 8px 0;
        border-bottom: 1px dashed var(--pl-line); cursor: pointer;
      }
      .lay-child-row:last-child { border-bottom: 0; }
      .st-check input, .lay-child-row input { flex: none; width: 16px; height: 16px; accent-color: var(--pl-gold); }
      .st-check-body, .lay-body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
      .st-check-body b, .lay-title { font-size: 12px; font-weight: 600; color: var(--pl-text); }
      .st-check-body i, .lay-body i { font-style: normal; font-size: 10px; color: var(--pl-text-3); line-height: 1.6; }
      .feat-all { display: flex; gap: 8px; margin-top: 9px; }
      .feat-all .gp-key { flex: 1; height: 32px; }

      /* 导航顺序 */
      .order-list { display: flex; flex-direction: column; gap: 5px; }
      .order-item {
        display: flex; align-items: center; gap: 8px; padding: 6px 8px;
        background: var(--pl-bg); border: 1px solid var(--pl-line); border-radius: 2px;
      }
      .oi-ico { display: inline-flex; color: var(--pl-gold); }
      .oi-ico svg { width: 14px; height: 14px; }
      .oi-name { flex: 1; font-size: 11px; color: var(--pl-text); }
      .order-btns { display: flex; gap: 4px; }
      .order-btns button {
        width: 24px; height: 24px; padding: 0; border: 1px solid var(--pl-line-2);
        border-radius: 2px; background: var(--pl-surface); color: var(--pl-text-2);
        font-family: var(--pl-font-pixel); font-size: 10px; cursor: pointer;
      }
      .order-btns button:disabled { opacity: .35; cursor: default; }

      /* 版本 */
      .upd-top { display: flex; align-items: center; gap: 10px; }
      .upd-main { flex: 1; min-width: 0; }
      .upd-ver { font-family: var(--pl-font-pixel); font-size: 16px; color: var(--pl-text); margin-top: 2px; }
      .upd-note { margin: 8px 0 0; font-size: 10px; line-height: 1.7; color: var(--pl-text-3); }
      .upd-top .gp-key { flex: none; height: 32px; font-size: 10px; }

      /* 入口列表 */
      .st-links { padding: 2px 0 !important; }
      .st-entry {
        display: flex; align-items: center; gap: 8px; padding: 10px 10px;
        border-bottom: 1px dashed var(--pl-line); text-decoration: none; color: inherit;
      }
      .st-entry:last-child { border-bottom: 0; }
      .st-entry-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
      .st-entry-main b { font-size: 12px; font-weight: 600; color: var(--pl-text); }
      .st-entry-main i { font-style: normal; font-size: 10px; color: var(--pl-text-3); line-height: 1.55; }
      .st-entry-arrow { flex: none; font-family: var(--pl-font-pixel); font-size: 14px; color: var(--pl-text-3); }
      .credit-note { margin: 8px 10px 10px; font-size: 10px; color: var(--pl-text-3); line-height: 1.6; }

      /* 邀请 */
      .credit-card { padding: 0; }
      .invite-code {
        display: inline-flex; align-items: center; height: 38px; padding: 0 14px; margin: 5px 0 8px;
        background: var(--pl-bg); border: 1px dashed var(--pl-line-2); border-radius: 2px;
        font-family: var(--pl-font-pixel); font-size: 18px; letter-spacing: .12em; color: var(--pl-gold);
      }
      .invite-stat { margin-top: 8px; font-size: 10px; color: var(--pl-text-3); line-height: 1.7; }
      .invite-bind { margin-top: 10px; padding-top: 9px; border-top: 1px dashed var(--pl-line); }
      .invite-bind-row { display: flex; gap: 6px; margin-top: 6px; }
      .invite-bind-input {
        flex: 1; min-width: 0; height: 34px; padding: 0 8px; box-sizing: border-box;
        border: 1px solid var(--pl-line-2); border-radius: 2px; background: var(--pl-bg);
        color: var(--pl-text); font-family: var(--pl-font-pixel); font-size: 12px; outline: none;
      }
      .invite-bind-input:focus { border-color: var(--pl-gold); }
      .invite-bind-row .gp-key { height: 34px; }

      /* 赞赏码 */
      .qr-row { display: flex; justify-content: center; gap: 14px; }
      .qr-item { display: flex; flex-direction: column; align-items: center; gap: 4px; }
      .qr-item img {
        width: 110px; height: 110px; object-fit: contain; background: #fff;
        border: 1px solid var(--pl-line-2); border-radius: 2px;
      }
      .qr-item b { font-family: var(--pl-font-pixel); font-size: 10px; font-weight: 400; color: var(--pl-text-2); }
      .qr-note { margin: 9px 0 0; font-size: 10px; line-height: 1.75; color: var(--pl-text-3); text-align: center; }
      .qr-note b { color: var(--pl-text-2); }

      .st-notice {
        margin: 2px 2px 8px; font-size: 10px; line-height: 1.7; color: var(--pl-text-3); text-align: center;
      }
      .st-copyright { margin: 0; font-size: 9px; color: var(--pl-text-3); text-align: center; }
    `;
