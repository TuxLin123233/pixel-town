import '../pl-v2-ensure.js'  /* 设计语言 V2 样式自愈：旧 HTML 缺 V2 的 link 时补上 */
// 画头像：16×16 像素编辑器
// 规则：首次保存扣 30 像素币（服务端裁决），之后随便改不再收费。
// 没画过的用户看到的是默认头像，也可以照样花 30 像素币换成自己的。
export default {
  name: 'avatar',
  title: '画头像',
  css: `      [hidden] { display: none !important; }
      .av-cur {
        display: flex; align-items: center; gap: 9px;
        padding: 8px 9px; background: var(--pl-bg);
        border: 1px solid var(--pl-line); border-radius: 2px;
      }
      .av-cur-cv {
        width: 44px; height: 44px; flex: none; image-rendering: pixelated;
        border-radius: 2px; border: 1px solid var(--pl-line-2); background: #2b3350; display: block;
      }
      .av-cur-mid { flex: 1; min-width: 0; }
      .av-cur-t { font-size: 12px; color: var(--pl-text-2); line-height: 1.5; }
      .av-cur-t b { color: var(--pl-text); font-weight: 600; }
      .av-cur-s { font-size: 10px; color: var(--pl-text-3); line-height: 1.55; margin-top: 2px; }
      .av-switch {
        flex: none; height: 30px; padding: 0 9px; border: 1px solid var(--pl-line-2);
        border-bottom: 2px solid var(--pl-line-2); border-radius: 2px;
        background: var(--pl-surface); color: var(--pl-text-2);
        font-family: var(--pl-font-pixel); font-size: 10px; cursor: pointer;
      }
      .av-switch:active { transform: translateY(1px); border-bottom-width: 1px; }
      .av-switch[disabled] { opacity: .5; cursor: default; }

      .av-cost {
        background: var(--pl-bg); border: 1px solid var(--pl-line); border-left: 3px solid var(--pl-gold);
        border-radius: 2px; padding: 8px 10px; margin-bottom: 10px;
        font-size: 11px; line-height: 1.7; color: var(--pl-text-2);
      }
      .av-cost b { font-family: var(--pl-font-pixel); font-weight: 400; color: var(--pl-gold); }
      .av-cost-warn { color: var(--pl-red); font-weight: 600; }
      .av-cost-ok { color: var(--pl-text-3); }

      .av-modes { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 10px; }
      .av-mode {
        display: flex; flex-direction: column; align-items: flex-start; gap: 2px;
        padding: 8px 9px; border: 1px solid var(--pl-line); border-bottom: 2px solid var(--pl-line);
        border-radius: 2px; background: var(--pl-surface); color: var(--pl-text-2);
        text-align: left; cursor: pointer; font-family: inherit;
      }
      .av-mode b {
        display: flex; align-items: center; gap: 5px; font-family: var(--pl-font-pixel);
        font-size: 11px; font-weight: 400; color: var(--pl-text); line-height: 1.4;
      }
      .av-mode b svg { width: 14px; height: 14px; display: block; fill: currentColor; }
      .av-mode i { font-style: normal; font-size: 9px; color: var(--pl-text-3); line-height: 1.4; }
      .av-mode.on { border-color: var(--pl-gold); background: var(--pl-gold-soft); }
      .av-mode.on b { color: var(--pl-text); }
      .av-mode:active { transform: translateY(1px); border-bottom-width: 1px; }

      .av-stage {
        display: flex; flex-direction: column; align-items: center; gap: 10px;
        padding: 12px 8px 10px !important;
        background: var(--pl-bg); border: 1px solid var(--pl-line); border-radius: 2px;
      }
      .av-canvas {
        width: 240px; height: 240px; max-width: 74vw; max-height: 74vw;
        image-rendering: pixelated; touch-action: none; display: block;
        border: 1px solid var(--pl-line-2); border-radius: 2px; cursor: crosshair;
        background: #2b3350;
      }
      .av-preview {
        display: flex; align-items: center; gap: 10px; width: 100%; justify-content: center;
        padding-top: 9px; border-top: 1px dashed var(--pl-line);
      }
      .av-pv-label { font-family: var(--pl-font-pixel); font-size: 9px; color: var(--pl-text-3); }
      .av-pv { display: flex; gap: 10px; align-items: center; }
      .av-pv canvas {
        border: 1px solid var(--pl-line-2); border-radius: 2px; background: #2b3350;
        image-rendering: pixelated; display: block;
      }

      .av-pal, .av-spray-pal {
        display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 4px;
        padding: 8px !important; margin-bottom: 8px;
        background: var(--pl-surface); border: 1px solid var(--pl-line-2); border-radius: 2px;
      }
      .av-sw {
        width: 100%; aspect-ratio: 1 / 1; padding: 0; border: 1px solid rgba(31, 28, 23, .18);
        border-radius: 1px; cursor: pointer;
      }
      .av-swatch {
        width: 100%; aspect-ratio: 1 / 1; padding: 0; border: 1px solid rgba(31, 28, 23, .18);
        border-radius: 1px; cursor: pointer;
      }
      .av-sw.on, .av-swatch.on { outline: 2px solid var(--pl-gold); outline-offset: 1px; }

      .av-tools { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; margin-bottom: 8px; }
      .av-tool {
        display: inline-flex; align-items: center; justify-content: center; gap: 4px; height: 36px;
        padding: 0 6px; border: 1px solid var(--pl-line-2); border-bottom: 3px solid var(--pl-line-2);
        border-radius: 2px; background: var(--pl-surface); color: var(--pl-text-2);
        font-family: var(--pl-font-pixel); font-size: 10px; cursor: pointer;
      }
      .av-tool svg { width: 14px; height: 14px; display: block; fill: currentColor; }
      .av-tool.on { border-color: var(--pl-gold); background: var(--pl-gold-soft); color: var(--pl-text); }
      .av-tool:active { transform: translateY(1px); border-bottom-width: 2px; }

      .av-brush {
        display: flex; align-items: center; gap: 8px; padding: 8px 9px; margin-bottom: 8px;
        background: var(--pl-surface); border: 1px solid var(--pl-line-2); border-radius: 2px;
      }
      .av-brush-l { font-family: var(--pl-font-pixel); font-size: 10px; color: var(--pl-text-2); flex: none; }
      .av-brush input[type="range"] { flex: 1; min-width: 0; accent-color: var(--pl-gold); }
      .av-brush-n { font-family: var(--pl-font-pixel); font-size: 11px; color: var(--pl-gold); width: 18px; text-align: right; }

      .av-act { display: grid; grid-template-columns: 1fr 1.6fr; gap: 6px; margin-bottom: 8px; }
      .av-btn {
        height: 40px; padding: 0 10px; border: 1px solid #8f5c0d; border-bottom: 3px solid #8f5c0d;
        border-radius: 2px; background: var(--pl-gold); color: var(--pl-gold-ink);
        font-family: var(--pl-font-pixel); font-size: 12px; cursor: pointer;
      }
      .av-btn.ghost {
        background: var(--pl-surface); border-color: var(--pl-line-2); color: var(--pl-text-2);
      }
      .av-btn[disabled] { opacity: .45; cursor: default; }
      .av-btn.ghost[disabled] { background: var(--pl-surface); }
      .av-btn:active { transform: translateY(1px); border-bottom-width: 2px; }

      .av-note { font-size: 10px; line-height: 1.75; color: var(--pl-text-3); margin: 6px 2px 0; }
    `,
  template: `
    <div class="gp-wrap av-wrap">
      <header class="gp-top">
        <router-link class="gp-back" to="/workshop">‹ 工坊</router-link>
        <div class="gp-title-wrap">
          <h1 class="gp-title">画头像</h1>
          <span class="gp-en">AVATAR DESK</span>
        </div>
        <button class="lw-refresh" id="avRefresh" type="button" data-label="刷新"></button>
      </header>
      <div id="avBody">
        <div class="av-cost">正在读取…</div>
      </div>
    </div>
  `,
  mounted() {
    const $ = (id) => document.getElementById(id)
    const SIZE = 16
    const CELLS = SIZE * SIZE
    const A = window.LWAvatar
    const WHITE = [255, 255, 255]

    /** 两个颜色是否相同。色板高亮要靠它，之前漏了这个函数导致整页初始化崩掉 */
    function sameColor(a, b) {
      if (!a || !b) return false
      return a[0] === b[0] && a[1] === b[1] && a[2] === b[2]
    }

    // 画板用的 32 色调色板，和主画板一致
    const PALETTE = [
      [0, 0, 0], [60, 60, 60], [120, 120, 120], [200, 200, 200], [255, 255, 255], [240, 208, 160],
      [230, 170, 110], [190, 120, 70], [140, 80, 45], [90, 55, 30],
      [220, 90, 90], [200, 50, 60], [150, 30, 40], [255, 160, 170], [255, 210, 200],
      [240, 150, 60], [230, 110, 30], [180, 70, 20], [250, 220, 90], [215, 175, 40],
      [140, 190, 90], [70, 150, 60], [40, 110, 45], [190, 230, 130],
      [110, 190, 220], [50, 140, 190], [30, 90, 140], [160, 220, 235],
      [150, 110, 210], [100, 70, 170], [60, 40, 110], [200, 180, 235],
      [120, 90, 60], [200, 200, 205], [90, 130, 90], [170, 90, 140],
    ]

    let px = new Array(CELLS).fill(null).map(() => WHITE.slice())
    // 喷漆用 64×64 缓冲，保存时降采样到 16×16
    let spray = null
    let sprayMirror = false
    let color = PALETTE[0]
    let tool = 'pen' // pen | eraser | mirror
    let mode = 'pixel' // pixel | spray：两套完全独立的画法
    let hasAvatar = false
    let COSTS = { pixel: 20, spray: 30 }
    /* 「现在用哪个头像」。
       useDefault=true 表示在用系统默认头像（由 uid 生成的那 3888 种之一）；
       hasDrawing 表示自己画过、那张还存着 —— 切来切去都不会丢。 */
    let useDefault = false
    let hasDrawing = false
    let myUid = ''
    let balance = 0
    let dirty = false
    let drawing = false
    let lastCell = -1

    let toastTimer = null
    function toast(msg) {
      const el = $('toast')
      if (!el) return
      el.textContent = msg
      el.classList.add('show')
      clearTimeout(toastTimer)
      toastTimer = setTimeout(() => el.classList.remove('show'), 2200)
    }
    const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

    function token() {
      try {
        return localStorage.getItem('lw-token') || ''
      } catch (e) {
        return ''
      }
    }
    function blank() {
      return new Array(CELLS).fill(null).map(() => WHITE.slice())
    }
    function isEmpty() {
      for (const p of px) {
        if (!(p[0] > 246 && p[1] > 246 && p[2] > 246)) return false
      }
      return true
    }

    function paintCell(i) {
      if (i < 0 || i >= CELLS) return
      if (tool === 'eraser') {
        px[i] = WHITE.slice()
      } else {
        px[i] = color.slice()
        // 镜像：左半边落笔时右半边跟着一起
        if (tool === 'mirror') {
          const x = i % SIZE
          const y = Math.floor(i / SIZE)
          px[y * SIZE + (SIZE - 1 - x)] = color.slice()
        }
      }
      dirty = true
      draw()
    }

    function cellAt(ev) {
      const cv = $('avCanvas')
      if (!cv) return -1
      const r = cv.getBoundingClientRect()
      const cx = ev.clientX - r.left
      const cy = ev.clientY - r.top
      if (cx < 0 || cy < 0 || cx >= r.width || cy >= r.height) return -1
      const x = Math.min(SIZE - 1, Math.floor((cx / r.width) * SIZE))
      const y = Math.min(SIZE - 1, Math.floor((cy / r.height) * SIZE))
      return y * SIZE + x
    }

    let dpr = 1
    function draw() {
      const cv = $('avCanvas')
      if (!cv) return
      const box = Math.min(256, Math.floor(Math.min(window.innerWidth * 0.78, 360)))
      dpr = window.devicePixelRatio || 1
      // 背板必须等于「CSS 显示尺寸 × dpr」，否则浏览器拉伸时
      // 最后一行只覆盖了部分像素，露出的就是白色条纹。
      // 逻辑坐标仍是 16×16，用 s 把一个像素映射到 box/s 个 CSS 像素。
      cv.width = Math.round(box * dpr)
      cv.height = Math.round(box * dpr)
      cv.style.width = box + 'px'
      cv.style.height = box + 'px'
      const ctx = cv.getContext('2d')
      ctx.imageSmoothingEnabled = false
      const s = box / SIZE
      ctx.setTransform(s * dpr, 0, 0, s * dpr, 0, 0)
      // 棋盘底，方便看清白格
      for (let y = 0; y < SIZE; y++) {
        for (let x = 0; x < SIZE; x++) {
          ctx.fillStyle = (x + y) % 2 ? '#f2efe9' : '#e8e4dc'
          ctx.fillRect(x, y, 1.02, 1.02)
        }
      }
      for (let y = 0; y < SIZE; y++) {
        for (let x = 0; x < SIZE; x++) {
          const p = px[y * SIZE + x]
          if (p[0] > 246 && p[1] > 246 && p[2] > 246) continue
          ctx.fillStyle = 'rgb(' + p[0] + ',' + p[1] + ',' + p[2] + ')'
          ctx.fillRect(x, y, 1.02, 1.02)
        }
      }
      // 预览：32px 和 16px 两个尺寸
      A.draw($('pv32'), null, 32, px)
      A.draw($('pv16'), null, 16, px)
      syncSaveBtn()
    }

    /* 像素币不够时保存按钮置灰。
       之前 draw() / drawPreview() 都无条件 disabled=false，
       余额为 0 也照样能点，点了才被服务端拒绝。 */
    function syncSaveBtn() {
      const b = $('avSave')
      if (!b) return
      const cost = COSTS[mode] || 20
      const enough = balance >= cost
      b.disabled = !enough
      b.title = enough
        ? '保存一次花 ' + cost + ' 个像素币'
        : '像素币不够，还差 ' + (cost - balance) + ' 个，先去签到或做每日任务攒一攒'
    }

    function renderFrame() {
      const cost = COSTS[mode] || 20
      const enough = balance >= cost
      const costHtml = enough
        ? '保存一次花 <b>' + cost + '</b> 个像素币，你现在有 <b>' + balance + '</b> 个。<b>每改一次都要再花</b>，画坏了重来也得付。'
        : '<span class="av-cost-warn">' + (mode === 'spray' ? '像素喷漆' : '像素画') + '要 ' + cost +
          ' 个像素币，你只有 ' + balance + ' 个，还差 ' + (cost - balance) + ' 个。</span> 去「工坊」签到攒一攒吧。'
      $('avBody').innerHTML =
        /* 当前头像 + 一键切换。
           换默认头像和换回自绘都是免费的，而且**自己画的那张一直留着** ——
           老版本的「恢复默认」是直接把画删掉，现在不会了。 */
        '<section class="gp-panel">' +
        '<div class="gp-panel-head"><span class="gp-panel-title">当前头像</span><span class="gp-panel-en">CURRENT AVATAR</span></div>' +
        '<div class="gp-panel-body">' +
        '<div class="av-cur">' +
        '<canvas class="av-cur-cv" id="avCurCv"></canvas>' +
        '<div class="av-cur-mid">' +
        '<div class="av-cur-t">现在用的是 <b>' + (useDefault ? '系统默认头像' : '我自己画的') + '</b></div>' +
        '<div class="av-cur-s">' +
        (hasDrawing
          ? (useDefault
            ? '自己画的那张还给你留着，随时能换回来'
            : '换成默认头像不要像素币，画的那张也会留着')
          : '你还没画过自己的头像。下面画一张，之后两种就能随便切了') +
        '</div></div>' +
        (hasDrawing
          ? '<button class="av-switch" type="button" id="avSwitch">' +
            (useDefault ? '换回我画的' : '换成默认头像') + '</button>'
          : '') +
        '</div>' +
        '</div></section>' +
        '<div class="av-cost">' + costHtml + '</div>' +
        '<div class="av-modes" id="avModes">' +
        '<button class="av-mode' + (mode === 'pixel' ? ' on' : '') + '" type="button" data-mode="pixel">' +
        '<b>' +
        '<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M7 2h10v2H7zM5 4h2v10H5zm12-2h2v12h-2z"/><path d="M13 2h2v6h-2zM9 2h2v4H9zm-4 8h14v2H5zm2 4h10v2H7zm2 2h2v4H9zm4 0h2v4h-2zm-4 4h6v2H9z"/></svg>' +
        '16×16 像素画</b><i>逐格涂 · 每次 ' + COSTS.pixel + ' 像素币</i></button>' +
        '<button class="av-mode' + (mode === 'spray' ? ' on' : '') + '" type="button" data-mode="spray">' +
        '<b>64×64 像素喷漆</b><i>自由喷 · 每次 ' + COSTS.spray + ' 像素币</i></button>' +
        '</div>' +
        '<section class="gp-panel">' +
        '<div class="gp-panel-head"><span class="gp-panel-title">画布</span><span class="gp-panel-en">CANVAS</span><span class="gp-panel-r">16×16</span></div>' +
        '<div class="gp-panel-body av-stage">' +
        '<canvas class="av-canvas" id="avCanvas"' + (mode === 'spray' ? ' hidden' : '') + '></canvas>' +
        '<canvas class="av-canvas" id="sprayCanvas"' + (mode === 'spray' ? '' : ' hidden') + '></canvas>' +
        '<div class="av-preview">' +
        '<span class="av-pv-label">效果</span>' +
        '<span class="av-pv"><canvas id="pv32"></canvas><canvas id="pv16"></canvas></span>' +
        '</div></div></section>' +
        (mode === 'spray'
          ? '<div class="av-spray-pal" id="avPal"></div>' +
            '<div class="av-tools">' +
            '<button class="av-tool" type="button" id="sprayUndo">↩ 撤销</button>' +
            '<button class="av-tool' + (sprayMirror ? ' on' : '') + '" type="button" id="sprayMirror">镜像</button>' +
            '</div>' +
            '<div class="av-brush"><span class="av-brush-l">笔刷</span>' +
            '<input id="sprayBrush" type="range" min="1" max="8" step="1" value="' + (spray ? spray.getBrush() : 3) + '" aria-label="笔刷大小">' +
            '<span class="av-brush-n" id="sprayBrushNum">' + (spray ? spray.getBrush() : 3) + '</span></div>'
          : '<div class="av-pal" id="avPal"></div>' +
            '<div class="av-tools">' +
            '<button class="av-tool' + (tool === 'pen' ? ' on' : '') + '" type="button" data-tool="pen">' +
            '<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M4 16H6V18H8V20H10V22H2V14H4V16ZM12 20H10V18H12V20ZM14 18H12V16H14V18ZM10 16H8V14H10V16ZM16 16H14V14H16V16ZM6 14H4V12H6V14ZM12 14H10V12H12V14ZM18 14H16V12H18V14ZM8 12H6V10H8V12ZM14 12H12V10H14V12ZM20 12H18V10H20V12ZM10 10H8V8H10V10ZM18 10H16V8H18V10ZM22 10H20V8H22V10ZM12 8H10V6H12V8ZM16 8H14V6H16V8ZM20 8H18V6H20V8ZM14 6H12V4H14V6ZM18 6H16V4H18V6ZM16 4H14V2H16V4Z"/></svg>' +
            '画笔</button>' +
            '<button class="av-tool' + (tool === 'eraser' ? ' on' : '') + '" type="button" data-tool="eraser">橡皮</button>' +
            '<button class="av-tool' + (tool === 'mirror' ? ' on' : '') + '" type="button" data-tool="mirror">镜像</button>' +
            '</div>') +
        '<div class="av-act">' +
        '<button class="av-btn ghost" type="button" id="avClear">清空</button>' +
        '<button class="av-btn" type="button" id="avSave">保存头像</button>' +
        '</div>' +
        '<p class="av-note">用手指或鼠标在格子上涂。16×16 很小，画不出细节，建议只做几块色块。<br />头像会显示在展厅里你发布的每幅作品上。</p>'

      /* 两种画法都要能选颜色：像素画用大方格 .av-sw，
         喷漆用紧凑色板 .av-swatch，但都是同一份 PALETTE 和同一个 color 状态。 */
      const pal = $('avPal')
      if (pal) {
        const sprayMode = mode === 'spray'
        PALETTE.forEach((c, i) => {
          const b = document.createElement('button')
          b.type = 'button'
          b.className = (sprayMode ? 'av-swatch' : 'av-sw') + (sameColor(c, color) ? ' on' : '')
          b.style.background = 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')'
          b.setAttribute('data-i', String(i))
          b.setAttribute('aria-label', '颜色 ' + (i + 1))
          pal.appendChild(b)
        })
      }

      draw()
      mountSpray()
    }

    // 笔刷大小：range 控件拖动时只发 input，不发 click。
    // 之前这段逻辑挂在 click 上，结果怎么拖数值都不变、笔刷也不变粗细。
    function applyBrush(n) {
      const v = Math.min(8, Math.max(1, Number(n) || 1))
      const el = $('sprayBrush')
      if (el && Number(el.value) !== v) el.value = String(v)
      const num = $('sprayBrushNum')
      if (num) num.textContent = String(v)
      if (spray) spray.setBrush(v)
    }

    // 事件
    $('avBody').addEventListener('input', (e) => {
      if (e.target && e.target.id === 'sprayBrush') applyBrush(e.target.value)
    })
    $('avBody').addEventListener('click', async (e) => {
      const md = e.target.closest('.av-mode')
      if (md) {
        const m2 = md.getAttribute('data-mode')
        if (m2 !== mode) {
          if (dirty && !(await lwConfirm('切换画法后，之前画的内容不会保留，确定吗？'))) return
          mode = m2
          dirty = false
          if (window.sfx) window.sfx('tap')
          renderFrame() // 末尾会 mountSpray()
          return
        }
      }
      // 笔刷滑块走 input 事件，见下面独立的监听器
      if (e.target.id === 'sprayBrush') {
        applyBrush(Number(e.target.value))
        return
      }
      if (e.target.id === 'sprayUndo') {
        if (spray && spray.undo() && window.sfx) window.sfx('undo')
        return
      }
      if (e.target.id === 'sprayMirror') {
        sprayMirror = !sprayMirror
        if (spray) spray.setMirror(sprayMirror)
        if (window.sfx) window.sfx('tick')
        renderFrame()
        return
      }
      // 像素画(.av-sw) 和喷漆(.av-swatch) 共用同一个 color 状态
      const sw = e.target.closest('.av-sw, .av-swatch')
      if (sw) {
        color = PALETTE[Number(sw.getAttribute('data-i'))] || PALETTE[0]
        if (tool === 'eraser') tool = 'pen'
        $('avBody').querySelectorAll('.av-sw, .av-swatch').forEach((x) => x.classList.remove('on'))
        sw.classList.add('on')
        $('avBody').querySelectorAll('.av-tool').forEach((x) => x.classList.toggle('on', x.getAttribute('data-tool') === tool))
        // 喷漆是实时上色的，换色立刻反映到画布
        if (mode === 'spray' && spray) spray.render()
        drawPreview()
        return
      }
      const tl = e.target.closest('.av-tool')
      if (tl) {
        tool = tl.getAttribute('data-tool')
        $('avBody').querySelectorAll('.av-tool').forEach((x) => x.classList.toggle('on', x.getAttribute('data-tool') === tool))
        return
      }
      if (e.target.id === 'avClear') {
        if (mode === 'spray' && spray) spray.clear()
        else px = blank()
        dirty = true
        if (mode === 'spray') drawPreview()
        else draw()
        return
      }
      if (e.target.id === 'avSave') await save()
    })

    // 画布是 init 异步返回后才插进来的，所以事件挂在一直存在的 avBody 上做委托，
    // 直接绑 canvas 会在首屏拿到 null。
    const host = $('avBody')
    host.addEventListener('pointerdown', (e) => {
      if (!e.target || e.target.id !== 'avCanvas') return
      e.preventDefault()
      drawing = true
      lastCell = -1
      paintCell(cellAt(e))
    })
    host.addEventListener('pointermove', (e) => {
      if (!drawing) return
      if (!e.target || e.target.id !== 'avCanvas') return
      const i = cellAt(e)
      if (i === lastCell) return
      lastCell = i
      paintCell(i)
    })
    const stop = () => {
      drawing = false
      lastCell = -1
    }
    host.addEventListener('pointerup', stop)
    host.addEventListener('pointercancel', stop)
    host.addEventListener('pointerleave', stop)

    /* 喷漆引擎：与像素画完全独立。
       注意：renderFrame 会重建 innerHTML，旧的 canvas 连同它上面的
       事件监听一起被丢弃，所以每次渲染后都必须重新挂载，
       并把缓冲区还原回去 —— 否则画布看着在，笔却落不下去。 */
    let sprayBuf = null
    function mountSpray() {
      if (mode !== 'spray' || !window.LWSpray) return
      const cv = $('sprayCanvas')
      if (!cv) return
      if (spray) {
        try {
          spray.destroy()
        } catch (e) {}
        spray = null
      }
      spray = window.LWSpray.create(cv, {
        size: 64,
        getColor: () => color,
        onChange: () => {
          if (spray) {
            sprayBuf = spray.getBuffer().map((q) => (q ? q.slice() : null))
          }
          drawPreview()
        },
      })
      if (sprayBuf) spray.load(sprayBuf)
      if (spray) spray.setMirror(sprayMirror)
    }

    /* 当前模式下的 16×16 像素；喷漆模式做降采样 */
    function currentPixels() {
      if (mode !== 'spray') return px
      if (!spray) return null
      return spray.downsample(SIZE)
    }

    function drawPreview() {
      const pv = currentPixels()
      if (pv) {
        A.draw($('pv32'), null, 32, pv)
        A.draw($('pv16'), null, 16, pv)
      }
      syncSaveBtn()
    }

    async function save() {
      const t = token()
      if (!t) {
        toast('请先登录')
        return
      }
      const cost = COSTS[mode] || 20
      const payload = currentPixels()
      if (!payload) {
        toast('画布还没准备好，稍等一下')
        return
      }
      if (mode === 'spray' && spray && spray.isEmpty()) {
        toast('还没喷呢，先画几笔')
        return
      }
      if (mode === 'pixel' && isEmpty()) {
        toast('还没画呢，至少涂几格')
        return
      }
      // 已经有头像了还改，等于重新花一次钱，先说清楚
      if (hasAvatar) {
        const again = !(await lwConfirm(
          '修改头像会再花 ' + cost + ' 个像素币（现在有 ' + balance + ' 个）。\n\n确定要改吗？'
        ))
        if (!again) return
      }
      const btn = $('avSave')
      btn.disabled = true
      btn.textContent = '保存中…'
      try {
        const res = await fetch('/api/avatar', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t },
          body: JSON.stringify({ action: 'save', pixels: payload, mode: mode }),
        })
        const d = await res.json().catch(() => ({}))
        if (!res.ok || !d.ok) {
          if (d && d.book) {
            balance = d.book.bal
            if (window.dust && window.dust.take) window.dust.take(d.book)
          }
          toast(d && d.error ? d.error : '保存失败')
          btn.disabled = false
          btn.textContent = '保存头像'
          renderFrame()
          return
        }
        hasAvatar = true
        if (d.book) {
          balance = d.book.bal
          /* 首次保存头像要扣 30 像素币：喂回全局账本，
             否则「我的」页、别的页面显示的还是扣费前的余额 */
          if (window.dust && window.dust.take) window.dust.take(d.book)
        }
        dirty = false
        // 存的是服务端给的最新状态：直接覆盖缓存，切页面回来不用重新请求
        // 就看到新头像；顺带作废，避免把旧的像素留在缓存里。
        try {
          const store = window.__lwCache
          if (store) {
            delete store.avatar
          }
        } catch (e) {}
        // 让别处立刻用上新头像
        if (A) A.put(d.uid || '', d.pixels)
        if (window.sfx) window.sfx('save')
  toast(d.charged ? '头像画好啦，花了 ' + d.charged + ' 个像素币 ' : '头像已更新')
        renderFrame()
        window.dispatchEvent(new CustomEvent('lw-avatar-changed'))
      } catch (err) {
        toast('保存失败：网络错误')
        btn.disabled = false
        btn.textContent = '保存头像'
      }
    }

    // 初始加载
    /* 取数 */
    async function fetchMine() {
      const t = token()
      if (!t) {
        $('avBody').innerHTML =
          '<div class="av-cost"><span class="av-cost-warn">画头像需要登录。</span></div>'
        return null
      }
      try {
        const res = await fetch('/api/avatar', { headers: { Authorization: 'Bearer ' + t }, cache: 'no-store' })
        if (res.status === 401) {
          $('avBody').innerHTML = '<div class="av-cost"><span class="av-cost-warn">登录状态已失效，请重新登录。</span></div>'
          return null
        }
        const d = await res.json().catch(() => ({}))
        if (!d || !d.ok) {
          $('avBody').innerHTML = '<div class="av-cost">读取失败：' + esc((d && d.error) || res.status) + '</div>'
          return null
        }
        AC.put('avatar', d)
        paintMine(d)
        return d
      } catch (e) {
        // 这里以前只写「网络错误」，把真实异常全吞了：接口 200 正常也显示网络错误，
        // 排查时完全看不出是哪一行炸的。把真实信息带上。
        console.error('[avatar] 初始化失败', e)
        const why = (e && (e.message || e.name)) || '未知错误'
        $('avBody').innerHTML =
          '<div class="av-cost"><span class="av-cost-warn">读取失败：' + esc(why) + '</span></div>'
        return null
      }
    }

    /* 只把拿到的数据铺到画布上，不发请求 —— 切页面回来时用缓存走这一段。 */
    function paintMine(d) {
      if (!d || !d.ok) return
      try {
        // cost 现在是两个画法各自的价格
        if (d.cost && typeof d.cost === 'object') {
          COSTS = {
            pixel: Number(d.cost.pixel) || 20,
            spray: Number(d.cost.spray) || 30,
          }
        }
        hasAvatar = !!d.has
        hasDrawing = !!d.hasDrawing
        useDefault = !!d.useDefault
        if (d.uid) myUid = d.uid
        mode = d.currentMode === 'spray' ? 'spray' : 'pixel'
        balance = d.book ? Number(d.book.bal) || 0 : 0
        px = Array.isArray(d.pixels) && d.pixels.length === CELLS ? d.pixels.map((p) => [p[0], p[1], p[2]]) : blank()
        if (mode === 'spray') {
          // 把已有 16×16 放大成 64×64 存进缓冲，renderFrame 之后会挂载并载入
          const up = []
          for (let y = 0; y < 64; y++) {
            for (let x = 0; x < 64; x++) {
              const q = px[Math.floor(y / 4) * SIZE + Math.floor(x / 4)]
              up.push(q[0] > 246 && q[1] > 246 && q[2] > 246 ? null : [q[0], q[1], q[2]])
            }
          }
          sprayBuf = up
        }
        renderFrame()
        paintCurrent()
      } catch (e) {
        console.error('[avatar] 绘制失败', e)
      }
    }

    /** 左上角那张「我现在的头像」：不选默认就是自绘的那张 */
    function paintCurrent() {
      const cv = $('avCurCv')
      if (!cv || !window.LWAvatar || !myUid) return
      try {
        window.LWAvatar.draw(cv, myUid, 44, useDefault ? null : px)
      } catch (e) {}
      const btn = $('avSwitch')
      if (btn && !btn.dataset.ready) {
        btn.dataset.ready = '1'
        btn.addEventListener('click', toggleDefault)
      }
    }

    /** 换默认头像 / 换回自绘。都免费，都只动一个标记，绝不碰自己画的那份 */
    async function toggleDefault() {
      const btn = $('avSwitch')
      if (!(await lwConfirm(useDefault ? '换回你自己画的那张？' : '换成系统默认头像？不要像素币，你画的会留着。'))) return
      if (btn) btn.disabled = true
      try {
        const t = localStorage.getItem('lw-token') || ''
        const res = await fetch('/api/avatar', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t },
          body: JSON.stringify({ action: useDefault ? 'custom' : 'default' }),
        })
        const d = await res.json().catch(() => ({}))
        if (!d || !d.ok) {
          await lwAlert((d && d.error) || '换不了')
          if (btn) btn.disabled = false
          return
        }
        useDefault = !!d.useDefault
        // 切回自绘时把那张拿回来铺进编辑器，不然画布上还是空的
        if (!useDefault && Array.isArray(d.pixels) && d.pixels.length === CELLS) {
          px = d.pixels.map((q) => [q[0], q[1], q[2]])
        }
        const C = window.LWCache || {}
        if (C.drop) C.drop('avatar')
        /* LWAvatar 是按 uid 缓存头像的，换完必须把「我」这一条刷新掉，
           否则切回「我的」还是旧头像，看着像没生效。 */
        if (window.LWAvatar && myUid) window.LWAvatar.put(myUid, useDefault ? null : px)
        if (window.sfx) window.sfx('tick')
        renderFrame()
        paintCurrent()
      } catch (e) {
        await lwAlert('网络错误')
        if (btn) btn.disabled = false
      }
    }

    /* 余额会变：领任务、送像素币、领附件、领成就奖励都会改。
       这个页面用 balance 判断「够不够画头像」，不跟上就会拿着旧数字
       拦人 —— 明明刚领到 20 个却说不够。订阅账本，变了就重画。 */
    if (window.dust && window.dust.onChange) {
      window.dust.onChange(function (b) {
        const nb = b ? Number(b.bal) || 0 : 0
        if (nb === balance) return
        balance = nb
        // 缓存里那份账本一起改掉，切回这一页不用重新请求也是对的
        try {
          const store = window.__lwCache
          if (store && store.avatar && b) {
            store.avatar = Object.assign({}, store.avatar, { book: b })
          }
        } catch (e) {}
        if (px) renderFrame()
      })
    }

    /* 切页面不自动刷新：第一次进来读一次，之后切回来用内存缓存重画。 */
    const AC = window.LWCache || {}
    AC.bindRefresh($('avRefresh'), () => {
      AC.drop('avatar')
      return fetchMine()
    }, () => {}, true)
    if (AC.cached('avatar', () => { fetchMine() })) {
      /* 第一次，正在读 */
    } else {
      const box = AC.get('avatar')
      if (box) setTimeout(() => paintMine(box), 0)
    }
  },
}
