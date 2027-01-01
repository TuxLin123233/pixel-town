/**
 * Admin 视图的CSS 样式（像素游戏风重写）
 * 主文件通过 import 引入：见 views/admin.js 顶部。
 */

export const adminStyles = `      [hidden] { display: none !important; }
      .adm-wrap .gp-panel-body { padding: 10px 12px; }
      .adm-lead { margin: 0 0 8px; font-size: 11px; line-height: 1.7; color: var(--pl-text-2); }
      .roles { margin: 0; padding: 0 0 0 16px; font-size: 11px; line-height: 1.85; color: var(--pl-text-2); }
      .roles li { margin-bottom: 2px; }
      .roles b { color: var(--pl-text); font-weight: 600; }
      .hint { margin-top: 8px; font-size: 10px; line-height: 1.7; color: var(--pl-text-3); }
      .hint b { color: var(--pl-text-2); }
      .empty {
        padding: 14px 8px; text-align: center; font-size: 11px; color: var(--pl-text-3);
        background: var(--pl-bg); border: 1px dashed var(--pl-line-2); border-radius: 2px;
      }

      .adm-wrap input[type="text"],
      .adm-wrap input[type="password"],
      .adm-wrap input[type="number"],
      .adm-wrap textarea {
        min-width: 0; height: 34px; padding: 0 9px; border: 1px solid var(--pl-line-2);
        border-radius: 2px; background: var(--pl-bg); color: var(--pl-text);
        font-size: 12px; font-family: inherit; outline: none;
      }
      .adm-wrap textarea { height: auto; padding: 8px 9px; line-height: 1.6; resize: vertical; }
      .adm-wrap input:focus, .adm-wrap textarea:focus { border-color: var(--pl-gold); }
      .adm-wrap .gp-key { height: 32px; padding: 0 10px; font-size: 10px; flex: none; }
      .gp-key:disabled { opacity: .45; cursor: default; }

      .adm-login { display: flex; gap: 6px; }
      .adm-login input { flex: 1; }
      .adm-login .gp-key { height: 34px; }

      /* 审核员名单 / 下架 / 举报列表 */
      .mod-list { display: flex; flex-direction: column; gap: 5px; }
      .mod-row {
        display: flex; align-items: center; gap: 6px; flex-wrap: wrap;
        padding: 7px 8px; background: var(--pl-bg);
        border: 1px solid var(--pl-line); border-radius: 2px;
      }
      .mod-row .mi { flex: 1; min-width: 120px; display: flex; flex-direction: column; gap: 1px; }
      .mod-row .mi b { font-size: 12px; font-weight: 600; color: var(--pl-text); }
      .mod-row .mi span { font-size: 10px; color: var(--pl-text-3); line-height: 1.5; }
      .mod-row button {
        height: 26px; padding: 0 8px; border: 1px solid var(--pl-line-2); border-bottom: 2px solid var(--pl-line-2);
        border-radius: 2px; background: var(--pl-surface); color: var(--pl-text-2);
        font-family: var(--pl-font-pixel); font-size: 9px; cursor: pointer;
      }
      .mod-row button.ok { color: var(--pl-green); border-color: var(--pl-green); }
      .mod-row button.danger { color: var(--pl-red); border-color: var(--pl-red); }
      .mod-row button:active { transform: translateY(1px); border-bottom-width: 1px; }
      .mod-add { display: grid; grid-template-columns: 1fr 1fr; gap: 5px; margin-top: 9px; }
      .mod-add input { width: 100%; height: 32px; }
      .mod-add .gp-key { grid-column: 1 / -1; height: 32px; }

      /* 最新展厅作品 */
      .latest {
        display: flex; align-items: center; gap: 10px; padding: 8px;
        background: var(--pl-bg); border: 1px solid var(--pl-line); border-radius: 2px;
      }
      .latest canvas {
        width: 64px !important; height: 64px !important; flex: none; display: block;
        image-rendering: pixelated; border: 1px solid var(--pl-line-2); border-radius: 2px; background: #2b3350;
      }
      .latest-info { flex: 1; min-width: 0; }
      .latest-info .author, .entry .author { display: block; font-size: 12px; font-weight: 600; color: var(--pl-text); }
      .latest-info .time, .entry .time { display: block; font-size: 10px; color: var(--pl-text-3); margin-top: 2px; }
      .latest .empty { flex: 1; }

      /* 用户举报 */
      #reportList { display: flex; flex-direction: column; gap: 5px; }
      .rp-item { padding: 8px; background: var(--pl-bg); border: 1px solid var(--pl-line); border-radius: 2px; }
      .rp-top { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; }
      .rp-tag {
        display: inline-flex; align-items: center; height: 18px; padding: 0 4px;
        border: 1px solid var(--pl-red); border-radius: 2px; color: var(--pl-red);
        font-family: var(--pl-font-pixel); font-size: 8px; flex: none;
      }
      .rp-title { font-size: 12px; font-weight: 600; color: var(--pl-text); }
      .rp-meta { margin-top: 3px; font-size: 10px; color: var(--pl-text-3); line-height: 1.5; word-break: break-all; }
      .rp-note { margin-top: 4px; font-size: 10px; color: var(--pl-text-2); line-height: 1.55; }
      .rp-actions { display: flex; gap: 5px; margin-top: 6px; }
      .rp-btn {
        flex: 1; height: 28px; padding: 0 6px; border: 1px solid var(--pl-line-2);
        border-bottom: 2px solid var(--pl-line-2); border-radius: 2px; background: var(--pl-surface);
        color: var(--pl-text-2); font-family: var(--pl-font-pixel); font-size: 9px; cursor: pointer;
      }
      .rp-btn.danger { color: var(--pl-red); border-color: var(--pl-red); }
      .rp-btn:active { transform: translateY(1px); border-bottom-width: 1px; }

      /* 违规作品清理 */
      #entryList { display: flex; flex-direction: column; gap: 5px; }
      .entry {
        display: flex; align-items: center; gap: 8px; padding: 6px 7px;
        background: var(--pl-bg); border: 1px solid var(--pl-line); border-radius: 2px;
      }
      .entry canvas {
        width: 42px !important; height: 42px !important; flex: none; display: block;
        image-rendering: pixelated; border: 1px solid var(--pl-line-2); border-radius: 2px; background: #2b3350;
      }
      .entry .info { flex: 1; min-width: 0; }
      .entry .del {
        flex: none; height: 26px; padding: 0 8px; border: 1px solid var(--pl-red); border-bottom: 2px solid var(--pl-red);
        border-radius: 2px; background: var(--pl-surface); color: var(--pl-red);
        font-family: var(--pl-font-pixel); font-size: 9px; cursor: pointer;
      }
      .clean-blank { margin-top: 8px; width: 100%; color: var(--pl-text-2); }

      /* 账号封禁 / 赠送 */
      .ban-lookup { display: flex; gap: 5px; }
      .ban-lookup input { flex: 1; height: 34px; }
      .ban-lookup .adm-amt { flex: 0 0 84px; width: 84px; }
      .ban-target { margin-top: 7px; }
      .ban-reason-input { width: 100%; height: 34px; }
      .ban-row {
        display: flex; align-items: center; gap: 6px; flex-wrap: wrap;
        padding: 7px 8px; margin-top: 5px; background: var(--pl-bg);
        border: 1px solid var(--pl-line); border-radius: 2px;
      }
      .ban-name { font-size: 12px; font-weight: 600; color: var(--pl-text); }
      .ban-tag {
        display: inline-flex; align-items: center; height: 18px; padding: 0 4px;
        border: 1px solid var(--pl-red); border-radius: 2px; color: var(--pl-red);
        font-family: var(--pl-font-pixel); font-size: 8px;
      }
      .ban-when { font-size: 10px; color: var(--pl-text-3); flex: 1; }
      .ban-btn {
        height: 26px; padding: 0 8px; border: 1px solid var(--pl-line-2); border-bottom: 2px solid var(--pl-line-2);
        border-radius: 2px; background: var(--pl-surface); color: var(--pl-text-2);
        font-family: var(--pl-font-pixel); font-size: 9px; cursor: pointer;
      }
      .ban-btn.warn { color: var(--pl-red); border-color: var(--pl-red); }
      .ban-reason { width: 100%; font-size: 10px; color: var(--pl-text-3); line-height: 1.5; }
      .ban-hint { margin: 8px 0 0; font-size: 10px; line-height: 1.7; color: var(--pl-text-3); }
      .ban-hint b { color: var(--pl-text-2); }

      /* 信箱发布 */
      .mail-form { display: flex; flex-direction: column; gap: 6px; }
      .mail-row { display: flex; gap: 5px; }
      .mail-row input { flex: 1; height: 34px; }
      .mail-row .adm-icon { flex: 0 0 46px; width: 46px; text-align: center; padding: 0; }
      .mail-row .adm-amt { flex: 0 0 70px; width: 70px; }
      .mail-form textarea { width: 100%; }
      .mail-form .gp-key { height: 34px; }
      .adm-mail-list { margin-top: 8px; display: flex; flex-direction: column; gap: 5px; }
      .adm-mail {
        display: flex; align-items: center; gap: 7px; padding: 6px 7px;
        background: var(--pl-bg); border: 1px solid var(--pl-line); border-radius: 2px;
      }
      .adm-mail-ico {
        width: 28px; height: 28px; flex: none; display: flex; align-items: center; justify-content: center;
        border: 1px solid var(--pl-line-2); border-radius: 2px; background: var(--pl-surface);
        font-family: var(--pl-font-pixel); font-size: 13px;
      }
      .adm-mail-b { flex: 1; min-width: 0; }
      .adm-mail-t { font-size: 11px; font-weight: 600; color: var(--pl-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .adm-mail-d { font-size: 9px; color: var(--pl-text-3); margin-top: 1px; }
      .adm-mail-dust { color: var(--pl-gold); font-family: var(--pl-font-pixel); font-size: 8px; }
      .adm-mail-x {
        flex: none; height: 24px; padding: 0 7px; border: 1px solid var(--pl-line-2);
        border-radius: 2px; background: var(--pl-surface); color: var(--pl-text-2);
        font-family: var(--pl-font-pixel); font-size: 9px; cursor: pointer;
      }

      /* 紧急处置 / 退出 */
      .card-text { font-size: 11px; line-height: 1.7; color: var(--pl-text-2); margin-bottom: 9px; }
      .clear { width: 100%; color: var(--pl-red); border-color: var(--pl-red); }
      #logoutBtn { width: 100%; height: 38px; margin-top: 4px; }
      .adm-foot {
        margin: 14px 0 6px; text-align: center; font-size: 9px; line-height: 1.8; color: var(--pl-text-3);
      }

      .rp-count { font-family: var(--pl-font-pixel); font-size: 9px; color: var(--pl-text-2); }
`
