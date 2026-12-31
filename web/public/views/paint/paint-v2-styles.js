import '../../pl-v2-ensure.js'  /* 设计语言 V2 样式自愈：旧 HTML 里没有 V2 的 link 时补上 */
/**
 * Paint 视图的 V2 样式层（重做版）
 *
 * 这一版把画板按「画布优先」重排：
 *   顶栏（模式）→ 画布 → 色板 → 工具条 → 操作行 → 尺寸 → 作品信息（折叠）
 *
 * 重排用 CSS order + .studio 改成 flex 容器，不改 JS 依赖的 DOM 顺序与 id。
 * 变量全部来自 styles/pl-tokens.css。
 */

export const paintV2Styles = `
      /* ============ 0. 旧变量换成 V2（只作用于画板页） ============ */
      body:has(#studioFrame) {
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
        --shadow-hover: var(--pl-sh-2);
        padding: 12px 12px 96px;
        background: var(--pl-bg);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-body);
        color: var(--pl-text);
      }

      /* ============ 1. 顶栏（模式栏） ============ */
      .mode-bar {
        max-width: 430px;
        display: flex;
        align-items: center;
        gap: 12px;
        margin: 0 auto 10px;
      }
      .mode-bar::before {
        content: '画板';
        flex: none;
        font-family: var(--pl-font-pixel);
        font-size: var(--pl-fs-px-m);
        line-height: 1;
        letter-spacing: 0.02em;
        color: var(--pl-text);
      }
      .mode-chip {
        flex: 1 1 auto;
        min-width: 0;
        padding: 0;
        border: 0;
        border-radius: 0;
        background: transparent;
        text-align: left;
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-body);
        font-weight: 400;
        color: var(--pl-text-3);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      #switchModeBtn {
        flex: none;
        height: 32px;
        padding: 0 12px;
        box-sizing: border-box;
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-text);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
        font-weight: 600;
        cursor: pointer;
      }
      #switchModeBtn:active { background: var(--pl-surface-2); }
      .mode-bar[hidden] { display: none !important; }

      /* ============ 2. studio 外壳：改成纵向 flex，用 order 重排 ============
         原来顺序：色板 → 喷漆/重力条 → 画布 → 工具坞
         现在顺序：画布 → 色板 → 工具坞（里面的子项也用 order 重排） */
      .studio {
        display: flex;
        flex-direction: column;
        gap: 8px;
        width: 100%;
        max-width: 430px !important;
        margin: 0 auto 8px;
        padding: 8px;
        box-sizing: border-box;
        background: var(--pl-surface);
        border: 1px solid var(--pl-line) !important;
        border-radius: var(--pl-r-md) !important;
        box-shadow: var(--pl-sh-1) !important;
      }
      .studio > * { width: 100%; box-sizing: border-box; }

      .studio .board-wrap { order: 1; }
      .studio .studio-pal { order: 2; }
      .studio .spray-bar,
      .studio .gravity-bar { order: 2; }
      .studio .studio-dock { order: 3; }

      /* ---- 画布：占满宽度、尽量高 ---- */
      .studio .board-wrap {
        max-width: none;
        padding: 0;
        background: transparent;
        border: 0;
        box-shadow: none;
        display: flex;
        justify-content: center;
      }
      .studio .board-wrap #board,
      .studio .board-wrap #sprayBoard,
      .studio .board-wrap #gravityBoard {
        border-radius: var(--pl-r-sm);
        background: #fff;
        box-shadow: 0 0 0 1px var(--pl-line);
        /* 原来 calc(100dvh - 470px)；控件压紧后多给 70px 画布 */
        max-height: max(220px, calc(100dvh - 400px));
      }
      body.spray-on .studio .board-wrap #sprayBoard,
      body.gravity-on .studio .board-wrap #gravityBoard {
        max-height: max(220px, calc(100dvh - 400px));
      }
      #board.drop-hint { outline: 2px dashed var(--pl-gold); outline-offset: -2px; }

      /* ---- 色板坞 ---- */
      .studio .studio-pal {
        padding: 6px;
        background: var(--pl-surface-2);
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-sm);
      }
      .studio .studio-pal .preset-row { gap: 3px; margin: 0; }
      .studio .studio-pal .swatch {
        border-radius: var(--pl-r-xs);
        border: 1px solid rgba(0, 0, 0, 0.12);
        min-height: 0;
      }
      .studio .studio-pal .swatch.selected {
        box-shadow: none !important;
        outline: 2px solid var(--pl-gold);
        outline-offset: 1px;
        transform: none !important;
      }

      /* ---- 工具坞：子项也用 order 重排 ---- */
      .studio .studio-dock {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin: 0;
        padding: 0;
        border: 0;
      }
      .studio .tools      { order: 1; }
      .studio .actions    { order: 2; }
      .studio .size-row   { order: 3; }
      .studio .zoom-row   { order: 4; }
      .studio .mini-wrap  { order: 5; }
      .studio .mini-show  { order: 5; }
      .studio .pick-wrap  { order: 6; }

      /* ---- 工具条：7 个等宽方块 ---- */
      .studio .tools {
        justify-content: flex-start;
        gap: 4px;
        margin: 0;
        max-width: none;
      }
      .studio .tools .tool {
        flex: 1 1 0;
        width: auto;
        height: 44px;
        border: 1px solid var(--pl-line-2) !important;
        border-radius: var(--pl-r-sm) !important;
        background: var(--pl-surface);
        color: var(--pl-text-2);
        box-shadow: none !important;
        padding: 0;
      }
      .studio .tools .tool:hover { background: var(--pl-surface-2); }
      .studio .tools .tool.active {
        border-color: var(--pl-gold) !important;
        background: var(--pl-gold-soft);
        color: var(--pl-gold);
      }
      .studio .tools .tool:disabled { opacity: 0.4; }
      .studio #toolColor .tool-swatch {
        width: 22px;
        height: 22px;
        border-radius: var(--pl-r-xs);
        box-shadow: inset 0 0 0 2px var(--pl-surface), 0 0 0 1px var(--pl-line-2);
      }

      /* ---- 操作行：撤销 / 清空 / 镜像 / 相机 / 导出 / 上传 ---- */
      .studio .actions {
        justify-content: flex-start;
        gap: 4px;
        margin: 0;
        max-width: none;
      }
      .studio .actions > button {
        flex: 1 1 0;
        width: auto;
        height: 44px;
        border: 1px solid var(--pl-line-2) !important;
        border-radius: var(--pl-r-sm) !important;
        background: var(--pl-surface);
        color: var(--pl-text-2);
        box-shadow: none !important;
        padding: 0;
      }
      .studio .actions > button:hover { background: var(--pl-surface-2); }
      .studio .actions > button:disabled { opacity: 0.4; }
      .studio .actions #undoBtn,
      .studio .actions #clearBtn { flex: 1 1 0; width: auto; }
      .studio #uploadBtn {
        flex: 1.6 1 0;
        width: auto;
        padding: 0 12px;
        gap: 6px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: var(--pl-gold) !important;
        border-color: transparent !important;
        color: var(--pl-gold-ink) !important;
        font-weight: 600;
      }
      .studio #uploadBtn:active { filter: brightness(0.94); }
      .studio #uploadBtn .pico { width: 18px; height: 18px; color: var(--pl-gold-ink); }
      .studio #uploadBtn .abtn-tx {
        font-size: var(--pl-fs-body);
        font-weight: 600;
        line-height: 1;
        color: var(--pl-gold-ink);
      }
      .studio #mirrorBtn.active,
      .studio #imgBtn.active {
        border-color: var(--pl-gold) !important;
        background: var(--pl-gold-soft) !important;
        color: var(--pl-gold) !important;
      }

      /* ---- 尺寸分段 ---- */
      .studio .size-row {
        width: 100%;
        justify-content: flex-start;
        gap: 4px;
        margin: 0;
      }
      .studio .size-label {
        flex: 0 0 auto;
        font-size: var(--pl-fs-cap);
        font-weight: 400;
        color: var(--pl-text-3);
      }
      .studio .size-btn {
        flex: 1 1 0;
        height: 34px;
        border: 1px solid var(--pl-line-2) !important;
        border-radius: var(--pl-r-sm) !important;
        background: var(--pl-surface);
        color: var(--pl-text-2);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
        font-weight: 400;
      }
      .studio .size-btn.active {
        border-color: var(--pl-gold) !important;
        background: var(--pl-gold-soft);
        color: var(--pl-gold);
        font-weight: 600;
      }

      /* ---- 缩放行 ---- */
      .studio .zoom-row {
        justify-content: flex-start;
        gap: 6px;
        margin: 0;
      }
      .zoom-btn {
        width: 36px;
        height: 32px;
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-text-2);
      }
      .zoom-level { font-family: var(--pl-font-pixel); font-size: var(--pl-fs-px-s); color: var(--pl-text); }
      .zoom-tip { font-size: var(--pl-fs-cap); color: var(--pl-text-3); }

      /* ============ 3. 取色面板：盖在画布上（位置沿用原 top:84px，只换外观） ============ */
      .studio .pick-wrap {
        padding: 12px;
        border: 1px solid var(--pl-line) !important;
        border-radius: var(--pl-r-md) !important;
        background: var(--pl-surface);
        box-shadow: var(--pl-sh-3) !important;
        font-family: var(--pl-font-ui);
      }
      .studio .pick-wrap .cur-label,
      .studio .pick-wrap .size-label { color: var(--pl-text-3); }
      .studio #customBtn {
        height: 32px;
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-text-2);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
      }
      .studio #customBtn.active {
        border-color: var(--pl-gold);
        background: var(--pl-gold-soft);
        color: var(--pl-gold);
      }
      .studio .hex-input {
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-text);
        font-family: var(--pl-font-ui);
      }
      .studio .hex-input:focus { border-color: var(--pl-gold); outline: none; }

      /* ============ 4. 喷漆 / 重力工具条 ============ */
      .studio .spray-bar,
      .studio .gravity-bar {
        max-width: none;
        margin: 0;
        gap: 6px;
        background: var(--pl-surface-2);
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-sm);
        padding: 6px;
      }
      .studio .spray-sw,
      .studio .gravity-sw {
        border-radius: var(--pl-r-xs);
        border: 1px solid rgba(0, 0, 0, 0.12);
      }
      .studio .spray-sw.on,
      .studio .gravity-sw.on {
        border-color: transparent;
        outline: 2px solid var(--pl-gold);
        outline-offset: 1px;
        transform: none;
      }
      .studio .spray-tools .gtool,
      .studio .gravity-tools .gtool {
        flex: 0 0 auto;
        width: 40px;
        height: 40px;
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-text-2);
      }
      .studio .spray-tools .gtool[aria-pressed='true'] {
        border-color: var(--pl-gold);
        background: var(--pl-gold-soft);
        color: var(--pl-gold);
      }
      .studio .spray-tool.wide {
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-text-2);
        font-family: var(--pl-font-ui);
      }
      .studio .spray-sym-btn {
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-text-2);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
      }
      .studio .spray-sym-btn.active {
        border-color: var(--pl-gold);
        background: var(--pl-gold-soft);
        color: var(--pl-gold);
      }

      /* ============ 5. 作品信息（折叠） ============ */
      .pub-box {
        width: 100%;
        max-width: 430px;
        margin: 0 auto 8px;
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-md);
        background: var(--pl-surface);
        box-shadow: var(--pl-sh-1);
        overflow: hidden;
      }
      .pub-box > summary {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 12px;
        list-style: none;
        cursor: pointer;
        user-select: none;
      }
      .pub-box > summary::-webkit-details-marker { display: none; }
      .pub-box .pub-title {
        font-size: var(--pl-fs-body);
        font-weight: 600;
        color: var(--pl-text);
      }
      .pub-box .pub-sub {
        flex: 1 1 auto;
        min-width: 0;
        font-size: var(--pl-fs-cap);
        color: var(--pl-text-3);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .pub-box .pub-arrow {
        flex: none;
        color: var(--pl-text-3);
        transition: transform 0.15s;
      }
      .pub-box[open] .pub-arrow { transform: rotate(180deg); }
      .pub-box .pub-body {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 0 12px 12px;
      }
      /* 折叠区里的三块（活动 / 标签 / 作品名）不再自带外框 */
      .pub-box .join-card,
      .pub-box .recent-row,
      .pub-box .draft-row,
      .pub-box .tag-row,
      .pub-box .name-row {
        max-width: none !important;
        margin: 0;
      }
      .pub-box .join-card {
        padding: 8px;
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface-2);
        box-shadow: none;
      }
      .pub-box .name-row input,
      .pub-box .tag-row input {
        height: 40px;
        padding: 0 12px;
        box-sizing: border-box;
        border: 1px solid var(--pl-line-2) !important;
        border-radius: var(--pl-r-sm) !important;
        background: var(--pl-surface) !important;
        color: var(--pl-text);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-body);
      }
      .pub-box .name-row input:focus,
      .pub-box .tag-row input:focus { border-color: var(--pl-gold) !important; outline: none; }
      .pub-box .author-tag {
        height: 28px;
        padding: 0 8px;
        display: inline-flex;
        align-items: center;
        border-radius: var(--pl-r-xs);
        background: var(--pl-surface-2);
        color: var(--pl-text-2);
        font-size: var(--pl-fs-cap);
      }
      .join-card .join-opt { border: 1px solid var(--pl-line); border-radius: var(--pl-r-sm); }
      .join-card .join-opt:has(input:checked) {
        border-color: var(--pl-gold);
        background: var(--pl-gold-soft);
      }
      .join-card .join-name { color: var(--pl-text); }
      .join-card .join-desc { color: var(--pl-text-3); }

      /* ============ 6. 画布下方：提示 / 免责 / 页脚 ============ */
      .studio ~ .more-btn,
      .studio ~ .join-card,
      .studio ~ .tag-row,
      .studio ~ .name-row,
      .studio ~ .recent-row,
      .studio ~ .draft-row,
      .studio ~ .hint,
      .studio ~ .disclaimer,
      .studio ~ .copyright,
      .studio ~ .pub-box {
        max-width: 430px !important;
      }
      .hint {
        padding: 0;
        font-size: var(--pl-fs-cap);
        line-height: var(--pl-lh-normal);
        color: var(--pl-text-3);
        text-align: left;
      }
      .disclaimer {
        padding: 8px 0 0;
        border: 0;
        border-top: 1px solid var(--pl-line);
        border-radius: 0;
        background: transparent;
        font-size: var(--pl-fs-cap);
        color: var(--pl-text-3);
      }
      .disclaimer summary {
        padding: 8px 0;
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
        font-weight: 400;
        color: var(--pl-text-3);
      }
      .copyright { font-size: 10px; color: var(--pl-text-3); text-align: center; }
      .more-btn {
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-text-2);
        font-size: var(--pl-fs-cap);
      }
      .recent-label { color: var(--pl-text-3); }
      .recent-sw,
      .draft-slot {
        border-radius: var(--pl-r-xs);
        border: 1px solid var(--pl-line-2);
      }
      .draft-slot.on { border-color: var(--pl-gold); }

      /* ============ 7. 小地图 ============ */
      .mini-wrap {
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        box-shadow: var(--pl-sh-2);
      }
      .mini-hide,
      .mini-size,
      .mini-show {
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-xs);
        background: var(--pl-surface);
        color: var(--pl-text-2);
      }

      /* ============ 8. 浮层：开始创作 / 协议 / 转图 / 帧动画 ============ */
      .mode-overlay,
      .consent-overlay,
      .imgmode-overlay,
      .anim-overlay { background: var(--pl-scrim); }
      .mode-box,
      .start-box,
      .consent-box,
      .imgmode-box,
      .card-box {
        border-radius: var(--pl-r-lg);
        background: var(--pl-surface);
        color: var(--pl-text);
        font-family: var(--pl-font-ui);
      }
      .mode-box h2,
      .consent-box h2 { font-size: var(--pl-fs-head); font-weight: 600; color: var(--pl-text); }
      .mode-sub,
      .start-label,
      .start-note,
      .start-body i,
      .start-tip { color: var(--pl-text-3); }
      .start-dir,
      .start-size,
      .start-mode,
      .start-cancel,
      .imgmode-opt {
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-text);
        font-family: var(--pl-font-ui);
      }
      .start-dir.on,
      .start-size.on,
      .start-mode.on {
        border-color: var(--pl-gold);
        background: var(--pl-gold-soft);
      }
      .start-go {
        border: 0;
        border-radius: var(--pl-r-sm);
        background: var(--pl-gold);
        color: var(--pl-gold-ink);
        font-family: var(--pl-font-ui);
        font-weight: 600;
      }
      .consent-actions button {
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-text);
        font-family: var(--pl-font-ui);
      }
      .consent-actions button:last-child {
        border-color: transparent;
        background: var(--pl-gold);
        color: var(--pl-gold-ink);
        font-weight: 600;
      }

      /* ============ 9. 帧动画编辑器 ============ */
      .anim-editor {
        border: 1px solid var(--pl-line);
        border-radius: var(--pl-r-md);
        background: var(--pl-surface);
      }
      .anim-count-btn,
      .anim-speed-btn,
      .anim-close,
      .anim-actions button {
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-text-2);
        font-family: var(--pl-font-ui);
      }
      .anim-count-btn.active,
      .anim-speed-btn.active {
        border-color: var(--pl-gold);
        background: var(--pl-gold-soft);
        color: var(--pl-gold);
      }
      .anim-actions .primary {
        border-color: transparent;
        background: var(--pl-gold);
        color: var(--pl-gold-ink);
        font-weight: 600;
      }

      /* ============ 9.5 画板设置抽屉 ============ */
      #paintSetBtn {
        flex: none;
        width: 32px;
        height: 32px;
        padding: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-text-2);
        cursor: pointer;
      }
      #paintSetBtn svg { width: 18px; height: 18px; display: block; fill: currentColor; }
      #paintSetBtn:active { background: var(--pl-surface-2); }

      .ps-overlay {
        position: fixed;
        inset: 0;
        z-index: 95;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        background: var(--pl-scrim);
      }
      .ps-overlay[hidden] { display: none !important; }
      .ps-sheet {
        width: 100%;
        max-width: 430px;
        max-height: 82vh;
        display: flex;
        flex-direction: column;
        box-sizing: border-box;
        background: var(--pl-surface);
        border-radius: var(--pl-r-lg) var(--pl-r-lg) 0 0;
        padding: 0 0 env(safe-area-inset-bottom, 0px);
        font-family: var(--pl-font-ui);
        color: var(--pl-text);
        box-shadow: var(--pl-sh-3);
      }
      .ps-head {
        flex: none;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 16px 16px 12px;
        border-bottom: 1px solid var(--pl-line);
      }
      .ps-title {
        flex: 1;
        font-family: var(--pl-font-pixel);
        font-size: var(--pl-fs-px-m);
        line-height: 1;
        letter-spacing: 0.02em;
        color: var(--pl-text);
      }
      .ps-close {
        flex: none;
        height: 32px;
        padding: 0 12px;
        box-sizing: border-box;
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: var(--pl-surface);
        color: var(--pl-text-2);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-cap);
        font-weight: 600;
        cursor: pointer;
      }
      .ps-close:active { background: var(--pl-surface-2); }
      .ps-body {
        flex: 1;
        overflow-y: auto;
        padding: 4px 16px 16px;
      }
      .ps-group { margin-top: 16px; }
      .ps-group-h {
        margin: 0 0 8px;
        font-size: var(--pl-fs-cap);
        font-weight: 600;
        letter-spacing: 0.04em;
        color: var(--pl-text-3);
      }
      .ps-row {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 0;
        border-bottom: 1px solid var(--pl-line);
        cursor: pointer;
      }
      .ps-row:last-child { border-bottom: 0; }
      .ps-row-body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
      .ps-row-body b { font-size: var(--pl-fs-body); font-weight: 600; color: var(--pl-text); }
      .ps-row-body i { font-style: normal; font-size: var(--pl-fs-cap); color: var(--pl-text-3); line-height: 1.5; }
      .ps-sheet .switch {
        flex: none;
        appearance: none;
        -webkit-appearance: none;
        width: 46px;
        height: 26px;
        border-radius: 999px !important;
        background: var(--pl-line-2);
        border: 0;
        position: relative;
        cursor: pointer;
        outline: none;
        transition: background 0.2s;
      }
      .ps-sheet .switch::after {
        content: '';
        position: absolute;
        top: 3px;
        left: 3px;
        width: 20px;
        height: 20px;
        border-radius: 50% !important;
        background: var(--pl-surface);
        transition: left 0.2s;
      }
      .ps-sheet .switch:checked { background: var(--pl-gold); }
      .ps-sheet .switch:checked::after { left: 23px; }
      .ps-note {
        margin-top: 16px;
        font-size: var(--pl-fs-cap);
        color: var(--pl-text-3);
        line-height: 1.6;
      }

      /* ============ 10. 预览弹窗 ============ */
      .preview-box {
        border-radius: var(--pl-r-lg) var(--pl-r-lg) 0 0;
        background: var(--pl-surface);
        color: var(--pl-text);
        font-family: var(--pl-font-ui);
      }
      .preview-title {
        font-family: var(--pl-font-pixel);
        font-size: var(--pl-fs-px-s);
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
      }
      .card-title { font-family: var(--pl-font-ui); font-size: var(--pl-fs-title); font-weight: 600; }
      .card-close {
        height: 28px;
        padding: 0 10px;
        border: 1px solid var(--pl-line-2);
        border-radius: var(--pl-r-sm);
        background: transparent;
        color: var(--pl-text-2);
        font-size: var(--pl-fs-cap);
      }
      .card-btn {
        height: 36px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border: 0;
        border-radius: var(--pl-r-sm);
        background: var(--pl-gold);
        color: var(--pl-gold-ink);
        font-family: var(--pl-font-ui);
        font-size: var(--pl-fs-body);
        font-weight: 600;
        text-decoration: none;
      }
      .card-note { font-size: var(--pl-fs-cap); color: var(--pl-text-3); }
    `;
