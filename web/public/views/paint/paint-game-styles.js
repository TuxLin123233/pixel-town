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
    display: block; width: 288px !important; height: 288px !important;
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

`
