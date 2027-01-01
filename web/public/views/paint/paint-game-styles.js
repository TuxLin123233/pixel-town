/* 画室 · 调色舱 —— 游戏化外壳（设计稿 studio-gallery-v1）
   在不改动画布逻辑的前提下，重排 .studio 内已有节点：
   抬头 + 委托条 → 显示器画框 → 色板托盘 → 工具键帽 → 金色发布。
   蓝本：web/tools/design-language/mocks/studio-gallery.html */
export const paintGameStyles = `
  .gp-head { max-width: 460px; margin: 0 auto; padding: 10px 16px 2px; display: flex; align-items: baseline; gap: 8px; }
  .gp-head h2 { margin: 0; font-family: var(--pl-font-pixel); font-size: 24px; font-weight: 400; line-height: 1.1; color: var(--pl-text); }
  .gp-head .gp-en { font-family: var(--pl-font-pixel); font-size: 9px; color: var(--pl-text-3); letter-spacing: .1em; }
  .gp-head .gp-right { margin-left: auto; font-family: var(--pl-font-pixel); font-size: 10px; color: var(--pl-text-2); border: 1px solid var(--pl-line-2); border-radius: 2px; padding: 1px 7px; background: var(--pl-surface); }
  .gp-readout { max-width: 460px; margin: 0 auto; padding: 0 16px 6px; display: flex; align-items: center; gap: 6px; font-size: 10px; color: var(--pl-text-3); }
  .gp-readout b { color: var(--pl-text-2); font-weight: 600; }
  .gp-readout i { width: 2px; height: 2px; background: var(--pl-line-2); display: inline-block; }

  .gp-quest {
    max-width: 430px; margin: 4px auto 0; display: flex; align-items: center; gap: 8px;
    padding: 6px 8px; border: 1px solid var(--pl-gold); border-radius: 2px;
    background: linear-gradient(180deg, var(--pl-gold-soft), transparent 85%), var(--pl-surface);
    box-shadow: 2px 2px 0 rgba(217, 144, 26, .18); width: calc(100% - 28px);
  }
  .gp-quest[hidden] { display: none !important; }
  .gp-quest .q-tag { font-family: var(--pl-font-pixel); font-size: 10px; background: var(--pl-gold); color: var(--pl-gold-ink); padding: 0 5px; line-height: 16px; flex: none; border-radius: 1px; }
  .gp-quest .q-txt { flex: 1; min-width: 0; font-size: 11px; color: var(--pl-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .gp-quest .q-go { font-family: var(--pl-font-pixel); font-size: 10px; color: var(--pl-gold); flex: none; text-decoration: none; }

  /* 主舞台：flex 列重排所有节点 */
  .studio {
    display: flex !important; flex-direction: column !important; align-items: stretch !important;
    gap: 8px !important; max-width: 460px; margin: 0 auto !important;
    padding: 8px 14px 118px !important; background: transparent !important;
    height: auto !important; min-height: 0 !important; overflow: visible !important;
  }
  .studio > .studio-pal, .studio > .board-wrap { order: 1; }
  .studio-dock { display: contents !important; }

  /* 顶部色板 → 托盘（放在画框下面） */
  .studio .studio-pal, .studio #pixelDock {
    order: 2; display: block !important; margin: 0 !important; padding: 7px 8px !important;
    background: var(--pl-surface) !important; border: 1px solid var(--pl-line-2) !important;
    border-radius: 3px !important; box-shadow: 2px 2px 0 rgba(31,28,23,.12) !important;
    width: auto !important; max-height: none !important; overflow: visible !important;
  }
  .studio .preset-row { display: flex !important; flex-wrap: wrap; gap: 4px; justify-content: flex-start !important; }
  .studio .swatch {
    width: 20px !important; height: 20px !important; border-radius: 1px !important;
    border: 1px solid rgba(31, 28, 23, .28) !important; margin: 0 !important;
    box-shadow: none !important; flex: none;
  }
  .studio .swatch.on, .studio .swatch.active { outline: 2px solid var(--pl-gold); outline-offset: 1px; }

  /* 画布显示器 */
  .studio .board-wrap {
    order: 1; align-self: center; position: relative !important;
    margin: 0 auto !important; padding: 7px !important;
    background: #241f18 !important; border: 2px solid #3a3227 !important; border-radius: 4px !important;
    box-shadow: 0 3px 0 rgba(31,28,23,.25), inset 0 0 0 1px rgba(255,255,255,.06) !important;
    width: auto !important; max-width: calc(100vw - 60px); height: auto !important;
  }
  .studio .board-wrap::before, .studio .board-wrap::after {
    content: ''; position: absolute; width: 4px; height: 4px; background: #8a7a5c; z-index: 2;
  }
  .studio .board-wrap::before { left: 3px; top: 3px; }
  .studio .board-wrap::after { right: 3px; top: 3px; }
  .studio .board-wrap canvas {
    display: block; width: 240px !important; height: 240px !important;
    max-width: calc(100vw - 78px); max-height: calc(100vw - 78px); aspect-ratio: 1 / 1;
    border: 1px solid #0e0c09 !important; border-radius: 0 !important; margin: 0 !important;
    background: #fffdf8;
  }
  .studio .board-wrap canvas[hidden] { display: none !important; }

  /* 画布大小 & 缩放 → 小键帽行 */
  .studio .size-row, .studio .zoom-row {
    order: 3; display: flex !important; align-items: center; gap: 5px;
    margin: 0 !important; padding: 0 2px !important; background: transparent !important; border: 0 !important;
  }
  .studio .zoom-row[hidden] { display: none !important; }
  .studio .size-label { font-family: var(--pl-font-pixel); font-size: 10px; color: var(--pl-text-3); width: 34px; flex: none; }
  .studio .size-btn, .studio .zoom-btn {
    flex: 1; height: 28px !important; min-width: 0; padding: 0 4px !important;
    background: var(--pl-surface) !important; border: 1px solid var(--pl-line-2) !important;
    border-bottom: 2px solid var(--pl-line-2) !important; border-radius: 2px !important;
    font-family: var(--pl-font-pixel) !important; font-size: 10px !important; color: var(--pl-text-2) !important;
  }
  .studio .size-btn.active { background: var(--pl-gold) !important; color: var(--pl-gold-ink) !important; border-color: #8f5c0d !important; }
  .studio .zoom-level { font-family: var(--pl-font-pixel); font-size: 10px; min-width: 38px; text-align: center; }
  .studio .zoom-tip { display: none !important; }

  /* 工具键帽 */
  .studio .tools {
    order: 4; display: grid !important; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 5px !important;
    margin: 0 !important; padding: 0 !important; background: transparent !important; border: 0 !important;
    width: auto !important; justify-content: stretch !important; flex-wrap: wrap;
  }
  .studio .tool {
    width: auto !important; height: 36px !important; display: flex !important; align-items: center; justify-content: center;
    background: var(--pl-surface) !important; border: 1px solid var(--pl-line-2) !important;
    border-bottom: 3px solid var(--pl-line-2) !important; border-radius: 3px !important;
    color: var(--pl-text-2) !important; box-shadow: none !important;
  }
  .studio .tool.active {
    background: var(--pl-gold-soft) !important; border-color: var(--pl-gold) !important; color: var(--pl-gold) !important;
  }
  .studio .tool .pico { width: 18px; height: 18px; }

  /* 操作行：左侧小键帽 + 金色发布按钮 */
  .studio .actions {
    order: 6; display: flex !important; align-items: stretch; gap: 6px !important;
    margin: 0 !important; padding: 0 !important; background: transparent !important; border: 0 !important;
    flex-wrap: nowrap;
  }
  .studio .actions button {
    flex: none; width: 38px !important; height: 40px !important;
    background: var(--pl-surface) !important; border: 1px solid var(--pl-line-2) !important;
    border-bottom: 3px solid var(--pl-line-2) !important; border-radius: 3px !important;
    color: var(--pl-text-2) !important;
  }
  .studio .actions #uploadBtn {
    flex: 1; width: auto !important; display: inline-flex !important; align-items: center; justify-content: center; gap: 6px;
    background: var(--pl-gold) !important; border: 1px solid #8f5c0d !important;
    border-bottom: 3px solid #8f5c0d !important; color: var(--pl-gold-ink) !important;
    font-family: var(--pl-font-pixel) !important; font-size: 13px !important;
    box-shadow: 0 3px 0 rgba(31,28,23,.10);
  }
  .studio .actions #uploadBtn .abtn-tx { font-family: var(--pl-font-pixel); font-size: 13px; }
  .studio .actions #uploadBtn .pico { display: none; }

  /* 取色横条保留成细行 */
  .studio .pick-wrap {
    order: 5; margin: 0 !important; padding: 0 !important; border: 0 !important;
    background: transparent !important; box-shadow: none !important;
  }
  .studio .pick-wrap[hidden] { display: none !important; }
  .studio .pick-wrap .cur { height: 30px !important; }
  .studio .pick-wrap .cur-swatch { border-radius: 1px !important; border: 1px solid rgba(31,28,23,.3); }

  /* 喷漆 / 重力工具条：统一成面板 */
  .studio .spray-bar, .studio .gravity-bar {
    order: 2; display: flex; flex-direction: column; gap: 6px; margin: 0 !important; padding: 8px !important;
    background: var(--pl-surface) !important; border: 1px solid var(--pl-line-2) !important;
    border-radius: 3px !important; box-shadow: 2px 2px 0 rgba(31,28,23,.12) !important;
  }
  .studio .spray-bar[hidden], .studio .gravity-bar[hidden] { display: none !important; }
  .studio .spray-bar .gtool, .studio .gravity-tools .gtool {
    background: var(--pl-surface) !important; border: 1px solid var(--pl-line-2) !important;
    border-bottom: 2px solid var(--pl-line-2) !important; border-radius: 3px !important;
  }

  /* 作品信息折叠 & 去社区入口 */
  .studio + .pub-box, .studio + .more-btn, .paint-wrap .pub-box {
    max-width: 430px; margin: 0 auto !important; border: 1px solid var(--pl-line-2) !important;
    background: var(--pl-surface) !important; border-radius: 3px !important;
    box-shadow: 2px 2px 0 rgba(31,28,23,.12) !important; padding: 0 10px !important;
  }
  .studio + .pub-box { margin-bottom: 110px !important; }
  .pub-box summary { padding: 9px 0 !important; }
  .pub-title { font-family: var(--pl-font-pixel); font-size: 11px; }
  .more-btn { display: none !important; }
  .prompt-card, .mode-bar { max-width: 430px; margin: 6px auto 0 !important; }

  html[data-mood="dark"] .studio .board-wrap { background: #0e1015 !important; border-color: #2a2f3b !important; }
  /* 旧画板模式条收成右侧一颗设置键，顶部抬头交给 gp-head */
  .mode-bar {
    max-width: 460px !important; margin: 0 auto !important; padding: 0 16px !important;
    display: flex !important; justify-content: flex-end; align-items: center; gap: 6px;
    background: transparent !important; border: 0 !important; height: 0 !important;
    position: relative; top: -30px; z-index: 3;
  }
  .mode-bar[hidden] { display: none !important; }
  .mode-bar .mode-chip, .mode-bar #switchModeBtn { display: none !important; }
  .mode-bar #paintSetBtn {
    width: 28px; height: 28px; background: var(--pl-surface) !important;
    border: 1px solid var(--pl-line-2) !important; border-bottom: 2px solid var(--pl-line-2) !important;
    border-radius: 2px !important; color: var(--pl-text-2) !important;
  }

  /* 旧模式条整体收起（顶部已由 gp-head 接管） */
  .mode-bar, .mode-bar #paintSetBtn { display: none !important; }


  /* ---------- pixel-keycap：绘画工具改成像素键帽 + 像素字，不再用扁平线性图标 ---------- */
  .studio .studio-pal, .studio #pixelDock {
    position: relative; padding: 24px 8px 8px !important;
  }
  .studio .studio-pal::before {
    content: '色板  PALETTE'; position: absolute; left: 9px; top: 6px;
    font-family: var(--pl-font-pixel); font-size: 10px; color: var(--pl-text-2); letter-spacing: .04em;
  }
  .studio .preset-row { gap: 4px !important; }
  .studio .swatch { width: 18px !important; height: 18px !important; border-radius: 1px !important; }

  .studio .tools {
    position: relative; order: 4; display: grid !important;
    grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px !important;
    padding: 24px 8px 8px !important; margin: 0 !important;
    background: var(--pl-surface) !important; border: 1px solid var(--pl-line-2) !important;
    border-radius: 3px !important; box-shadow: 2px 2px 0 rgba(31, 28, 23, .12) !important;
  }
  html[data-mood="dark"] .studio .tools { box-shadow: 2px 2px 0 rgba(0, 0, 0, .3) !important; }
  .studio .tools::before {
    content: '工具  TOOLS'; position: absolute; left: 9px; top: 6px;
    font-family: var(--pl-font-pixel); font-size: 10px; color: var(--pl-text-2); letter-spacing: .04em;
  }
  .studio .tool {
    position: relative; height: 46px !important; width: auto !important;
    display: flex !important; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
    background: var(--pl-bg) !important; border: 1px solid var(--pl-line-2) !important;
    border-bottom: 3px solid var(--pl-line-2) !important; border-radius: 3px !important;
    color: var(--pl-text-2) !important; box-shadow: none !important;
    font-family: var(--pl-font-pixel);
  }
  .studio .tool .pico { display: none !important; }
  .studio .tool::before { font-family: var(--pl-font-pixel); font-size: 18px; line-height: 1; color: inherit; }
  .studio .tool::after {
    font-family: var(--pl-font-pixel); font-size: 7px; line-height: 1; letter-spacing: .1em;
    color: inherit; opacity: .6;
  }
  #toolBrush::before { content: '笔'; }   #toolBrush::after { content: 'DRAW'; }
  #toolEraser::before { content: '擦'; }  #toolEraser::after { content: 'ERASE'; }
  #toolFill::before { content: '填'; }    #toolFill::after { content: 'FILL'; }
  #toolPick::before { content: '吸'; }    #toolPick::after { content: 'PICK'; }
  #toolPan::before { content: '移'; }     #toolPan::after { content: 'PAN'; }
  #toolLock::before { content: '锁'; }    #toolLock::after { content: 'LOCK'; }
  #toolColor::before { content: '色'; }   #toolColor::after { content: 'COLOR'; }
  .studio .tool.active {
    background: linear-gradient(180deg, var(--pl-gold-soft), transparent 85%), var(--pl-surface) !important;
    border-color: var(--pl-gold) !important; color: var(--pl-gold) !important;
  }
  #toolColor .tool-swatch {
    position: absolute; right: 4px; top: 4px; width: 12px !important; height: 12px !important;
    border: 1px solid rgba(31, 28, 23, .45) !important; border-radius: 1px !important;
  }
  #toolLock.active { color: var(--pl-gold) !important; }

  /* 操作键：撤 / 清 / 拍成像素 / 镜像 / 存 PNG 都用像素字键帽 */
  .studio .actions button:not(#uploadBtn) {
    position: relative; display: flex !important; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
    background: var(--pl-bg) !important; border: 1px solid var(--pl-line-2) !important;
    border-bottom: 3px solid var(--pl-line-2) !important; border-radius: 3px !important;
    color: var(--pl-text-2) !important; font-family: var(--pl-font-pixel);
  }
  .studio .actions button:not(#uploadBtn) .pico { display: none !important; }
  .studio .actions button:not(#uploadBtn)::before { font-family: var(--pl-font-pixel); font-size: 16px; line-height: 1; color: inherit; }
  .studio .actions button:not(#uploadBtn):active {
    transform: translateY(1px); border-bottom-width: 2px !important;
  }
  #undoBtn::before { content: '撤'; }
  #clearBtn::before { content: '清'; }
  #imgBtn::before { content: '拍'; }
  #mirrorBtn::before { content: '镜'; }
  #savePngBtn::before { content: '存'; }
  #mirrorBtn[aria-pressed="true"] { color: var(--pl-gold) !important; border-color: var(--pl-gold) !important; background: var(--pl-gold-soft) !important; }
  .studio .actions #uploadBtn { height: 42px !important; }

  /* 喷漆 / 重力工具条：同样是像素字键帽 */
  .studio .spray-tools .gtool, .studio .gravity-tools .gtool {
    position: relative; display: flex !important; align-items: center; justify-content: center;
    font-family: var(--pl-font-pixel); color: var(--pl-text-2);
  }
  .studio .spray-tools .gtool .pico, .studio .gravity-tools .gtool .pico { display: none !important; }
  .studio .spray-tools .gtool::after, .studio .gravity-tools .gtool::after {
    font-family: var(--pl-font-pixel); font-size: 14px; line-height: 1; content: '';
  }
  .studio .spray-tools .gtool[data-tool="brush"]::after { content: '笔'; }
  .studio .spray-tools .gtool[data-tool="line"]::after { content: '线'; }
  .studio .spray-tools .gtool[data-tool="rect"]::after { content: '框'; }
  .studio .spray-tools .gtool[data-tool="circle"]::after { content: '圆'; }
  .studio .spray-tools .gtool[data-tool="eraser"]::after { content: '擦'; }
  .studio .spray-tools .gtool[data-tool="picker"]::after { content: '吸'; }
  #sprayUndo::after, #gravityUndo::after { content: '撤'; }
  #sprayClear::after, #gravityClear::after { content: '清'; }
  #gravityShake::after { content: '抖'; }


  /* ---------- 色板 + 工具左右并排（对齐设计稿 tray-row） ---------- */
  .studio .studio-trays {
    order: 2; display: flex !important; align-items: stretch; gap: 8px;
    margin: 0 !important; padding: 0 !important; min-width: 0;
  }
  body.spray-on .studio .studio-trays,
  body.gravity-on .studio .studio-trays { display: none !important; }
  .studio .studio-trays > #pixelDock,
  .studio .studio-trays > .studio-pal {
    order: 0 !important; flex: 1.15 1 0; min-width: 0; width: auto !important; margin: 0 !important;
  }
  .studio .studio-trays .swatch { width: 20px !important; height: 20px !important; }
  .studio .studio-trays > .tools {
    order: 1 !important; flex: 1 1 0; min-width: 0; width: auto !important; margin: 0 !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 5px !important;
    align-content: start;
  }
  .studio .studio-trays .tool { height: 38px !important; }
`
