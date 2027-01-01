/**
 * 朋友圈九宫格（游戏化版 · 拾光号）
 *
 * 9 张 1080×1080 正方形信息卡，用 HTML/CSS 渲染后再切图（不是网站截图）。
 * 数据全部来自仓库真实配置：
 *   - 委托台词   web/functions/api/_commission.js  COMMISSIONS
 *   - 工具柜价格 web/functions/api/unlock.js      TOOL_CATALOG
 *   - 20 套涂装  web/public/themes.js              THEMES 的 sw 三色
 *
 * 用法：node web/tools/design-spec/tiles.mjs
 * 产物：宣传图/朋友圈九宫格/01-封面.png … 09-收尾.png + 00-九宫格总览.png
 * 中间产物：web/tools/design-spec/.tiles/tiles.html 与 grid.png（可随时删）
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { execFileSync } from 'node:child_process'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const WEB = path.resolve(HERE, '../..')
const ROOT = path.resolve(WEB, '..')
const WORK = path.join(HERE, '.tiles')
const OUTDIR = path.join(ROOT, '宣传图', '朋友圈九宫格')

const TILE = 540 // 逻辑尺寸，渲染 2x → 1080

/* ---------- 真实数据 ---------- */
const { COMMISSIONS } = await import(path.join(WEB, 'functions/api/_commission.js'))
const { TOOL_CATALOG } = await import(path.join(WEB, 'functions/api/unlock.js'))
const byId = Object.fromEntries(COMMISSIONS.map((c) => [c.id, c]))

// 主题色板从 themes.js 解析 sw 三色，不执行浏览器脚本
const themesSrc = fs.readFileSync(path.join(WEB, 'public/themes.js'), 'utf8')
const themes = []
{
  const re =
    /id: '([\w-]+)', name: '([^']+)', group: '(light|dark)',[\s\S]*?sw: \['(#[0-9a-fA-F]{3,6})', '(#[0-9a-fA-F]{3,6})', '(#[0-9a-fA-F]{3,6})'\]/g
  let m
  while ((m = re.exec(themesSrc))) themes.push({ id: m[1], name: m[2], group: m[3], sw: [m[4], m[5], m[6]] })
}
if (themes.length !== 20) throw new Error('主题解析失败，期望 20 套，实际 ' + themes.length)

/* ---------- 像素小图（CSS grid 方块画） ---------- */
const PAL = {
  y: '#f2b441', o: '#d9901a', O: '#a86a10', w: '#ffe08a', k: '#1f1c17', n: '#8a6a45', N: '#6b5033',
  r: '#e5574b', R: '#b03a2e', g: '#5db060', G: '#3f8a45', b: '#5b8def', B: '#3d6bc4',
}
const LANTERN = [
  '................',
  '......yyyy......',
  '.....y....y.....',
  '....oooooooo....',
  '...oyyyyyyyyo...',
  '..oyywwwwwwyyo..',
  '..oywwyyyywwyo..',
  '..oywyywwyywyo..',
  '..oywyywwyywyo..',
  '..oywwyyyywwyo..',
  '..oyywwwwwwyyo..',
  '...oyyyyyyyyo...',
  '....OOOOOOOO....',
  '.....kkkkkk.....',
  '....kkkkkkkk....',
  '................',
]
const HEART = [
  '..rr....rr..',
  '.rRRr..rRRr.',
  'rRRRRrrRRRRr',
  'rRRRRRRRRRRr',
  'rRRRRRRRRRRr',
  '.rRRRRRRRRr.',
  '..rRRRRRRr..',
  '...rRRRRr...',
  '....rRRr....',
  '.....rr.....',
]
const TREE = [
  '....gg....',
  '...gggg...',
  '..gggggg..',
  '.gggggggg.',
  'gggggggggg',
  '..gggggg..',
  '....nn....',
  '....nn....',
  '...NnnN...',
  '..NNNNNN..',
]
const MUSHROOM = [
  '..rrrr..',
  '.rwwwwr.',
  'rwwrrwwr',
  'rrrrrrrr',
  '..wwww..',
  '..wwww..',
  '.wwwwww.',
  'wwwwwwww',
]

/** 把字符画渲染成 CSS 方块阵；unit 是每个像素的边长（逻辑 px） */
function pix(art, unit, map = PAL) {
  const cols = Math.max(...art.map((r) => r.length))
  const rows = art
    .map((row) => {
      const cells = [...row.padEnd(cols, '.')]
        .map((ch) => {
          const c = map[ch]
          return c ? '<i style="background:' + c + '"></i>' : '<i></i>'
        })
        .join('')
      return '<div class="pr">' + cells + '</div>'
    })
    .join('')
  return (
    '<div class="pix" style="--u:' + unit + 'px"><div class="pix-in" style="grid-template-columns:repeat(' +
    cols + ',' + unit + 'px)">' + rows + '</div></div>'
  )
}

/* ---------- 通用小部件 ---------- */
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const FOOT = '<div class="foot"><span>像素小镇 · 拾光号</span><b>light-field.pages.dev</b></div>'
const kick = (en, cn) => '<div class="kick"><i></i><span>' + en + '</span><em>' + cn + '</em></div>'

/* ---------- 九格 ---------- */

// 1 封面
const t1 =
  '<section class="tile dark cover">' +
  kick('PIXEL TOWN', '拾光号') +
  '<h1 class="h1 big">灯暗了，<br>来画亮它</h1>' +
  '<p class="sub">像素小镇改成了星际驿站：接站里人的委托，画像素画，把主灯一段一段点亮。</p>' +
  '<div class="body cover-body">' +
  '<div class="lantern">' + pix(LANTERN, 11) + '</div>' +
  '<div class="lamprow"><span class="lamp-lbl">主灯</span><div class="lamp-segs">' +
  [1, 1, 1, 1, 0, 0, 0, 0, 0, 0].map((on) => '<i class="' + (on ? 'on' : '') + '"></i>').join('') +
  '</div><span class="lamp-pct">4/10</span></div>' +
  '</div>' +
  FOOT +
  '</section>'

// 2 画室
const paletteCols = ['#1f1c17', '#8a6a45', '#e5574b', '#d9901a', '#f2b441', '#ffe08a', '#5db060', '#5b8def', '#8b72d8', '#fffdf8']
const t2 =
  '<section class="tile">' +
  kick('STUDIO', '画室') +
  '<h1 class="h1">点一格，上一色</h1>' +
  '<p class="sub">16 / 32 / 64 三种画布。逐格涂、按住喷、撒一把，想怎么画就怎么画。</p>' +
  '<div class="body studio">' +
  '<div class="canvas">' + pix(LANTERN, 11) + '</div>' +
  '<div class="palette">' + paletteCols.map((c) => '<i style="background:' + c + '"></i>').join('') + '</div>' +
  '<div class="keys"><span>笔</span><span>擦</span><span>填</span><span>吸</span><span>撤</span><span>清</span></div>' +
  '</div>' +
  FOOT +
  '</section>'

// 3 委托大厅
const ccard = (c) =>
  '<div class="ccard">' +
  '<div class="cc-top"><span class="cc-av">' + esc(c.avatar || c.client[0]) + '</span>' +
  '<div><div class="cc-name">' + esc(c.client) + ' · ' + esc(c.role) + '</div><div class="cc-role">委托大厅 · 今日可接</div></div></div>' +
  '<p class="cc-say">「' + esc(c.line) + '」</p>' +
  '<div class="cc-bot"><div class="cc-meta"><span>' + c.size + '×' + c.size + '</span><span>颜色 ≤ ' + c.colors + ' 种</span></div>' +
  '<div class="cc-pay"><b>+' + c.star + '</b> 星币</div><span class="cc-btn">接取</span></div>' +
  '</div>'
const t3 =
  '<section class="tile">' +
  kick('ORDERS', '委托大厅') +
  '<h1 class="h1">接一张委托</h1>' +
  '<p class="sub">站里的人把话留在信使那儿。画完发布，就算交单。</p>' +
  '<div class="body">' + ccard(byId.c01) + ccard(byId.c05) + '</div>' +
  FOOT +
  '</section>'

// 4 委托文案（他们说）
const quotes = ['c06', 'c11', 'c04', 'c20'].map((id) => byId[id])
const t4 =
  '<section class="tile">' +
  kick('THEY SAY', '他们说') +
  '<h1 class="h1">他们都想让你画点啥</h1>' +
  '<p class="sub">没有任务要求，也没有公文腔——就是托你画一张。</p>' +
  '<div class="body"><div class="quotes">' +
  quotes
    .map(
      (q, i) =>
        '<div class="q' + (i === 0 ? ' hot' : '') + '"><p>「' + esc(q.line) + '」</p>' +
        '<span>—— ' + esc(q.client) + ' · ' + esc(q.role) + '</span></div>'
    )
    .join('') +
  '</div></div>' +
  FOOT +
  '</section>'

// 5 展厅
const frames = [
  ['爱心', HEART, 8, '小林同学', 12, 3],
  ['小树', TREE, 8, '墨白', 19, 5],
  ['蘑菇', MUSHROOM, 10, '星野', 31, 8],
]
const t5 =
  '<section class="tile">' +
  kick('GALLERY', '展厅') +
  '<h1 class="h1">画完，挂进展厅</h1>' +
  '<p class="sub">路过的人都能看，能点赞，也能留一句话。</p>' +
  '<div class="body"><div class="wall">' +
  frames
    .map(
      ([name, art, unit, author, likes, cmt]) =>
        '<div class="frame"><div class="art">' + pix(art, unit) + '</div>' +
        '<div class="plate"><b>' + name + '</b><span>' + author + ' · 16×16</span>' +
        '<em>♥ ' + likes + ' · 留言 ' + cmt + '</em></div></div>'
    )
    .join('') +
  '</div></div>' +
  FOOT +
  '</section>'

// 6 两种钱
const coinCard = (kind) =>
  kind === 'star'
    ? '<div class="coin-card"><div class="ico star"><span>★</span></div>' +
      '<div class="cname">星币<em>STAR COIN</em></div>' +
      '<ul><li>接委托的报酬</li><li>基础创作工具</li><li>普通舱室涂装</li></ul></div>'
    : '<div class="coin-card"><div class="ico pixi"><i></i></div>' +
      '<div class="cname">像素币<em>PIXEL</em></div>' +
      '<ul><li>委托的余色小费</li><li>高级工具调色税</li><li>调色师私藏涂装</li></ul></div>'
const t6 =
  '<section class="tile">' +
  kick('COINS', '工分') +
  '<h1 class="h1">站里有两种钱</h1>' +
  '<p class="sub">星币是站里发的工分，像素币是画里析出的余色。画得越多，攒得越多。</p>' +
  '<div class="body"><div class="coins">' + coinCard('star') + coinCard('pixel') + '</div>' +
  '<div class="rate">1 像素币 = 100 星币</div>' +
  '<div class="rate-note">只能把星币换成像素币，换不回来。</div>' +
  '</div>' +
  FOOT +
  '</section>'

// 7 工具柜
const t7 =
  '<section class="tile">' +
  kick('TOOLKIT', '工具柜') +
  '<h1 class="h1">工具一件件开出来</h1>' +
  '<p class="sub">八件进阶工具，用星币或像素币认领。认领之后，一直归你。</p>' +
  '<div class="body"><div class="tools">' +
  TOOL_CATALOG.map(
    (t) =>
      '<div class="tool"><span>' + esc(t.name) + '</span><b>' + t.price + ' ' + (t.currency === 'star' ? '星币' : '像素币') + '</b></div>'
  ).join('') +
  '</div></div>' +
  FOOT +
  '</section>'

// 8 涂装
const t8 =
  '<section class="tile">' +
  kick('SKINS', '舱室涂装') +
  '<h1 class="h1">20 套涂装</h1>' +
  '<p class="sub">暖白和夜间免费，其余用星币或像素币换。换完就永远归你。</p>' +
  '<div class="body"><div class="skins">' +
  themes
    .map((t) => {
      const free = t.id === 'light' || t.id === 'dark'
      return (
        '<div class="skin"><div class="sw">' +
        t.sw.map((c) => '<i style="background:' + c + '"></i>').join('') +
        '</div><div class="sn">' + esc(t.name) + (free ? '<em>免费</em>' : '') + '</div></div>'
      )
    })
    .join('') +
  '</div></div>' +
  FOOT +
  '</section>'

// 9 收尾
const t9 =
  '<section class="tile dark close">' +
  '<div class="close-body">' +
  '<div class="close-lantern">' + pix(LANTERN, 6) + '</div>' +
  '<h1 class="close-h">完全免费<br>没有广告</h1>' +
  '<p class="close-p">不用邮箱，不用手机号<br>浏览器打开就能画</p>' +
  '<span class="close-url">light-field.pages.dev</span>' +
  '<div class="close-by">作者：Lin Sifan</div>' +
  '</div>' +
  '</section>'

/* ---------- 页面 ---------- */
const css = `
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { display: block !important; margin: 0; padding: 0; background: #cfc9ba; overflow: visible; }
body { font-family: "HarmonyOS Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif; -webkit-font-smoothing: antialiased; }
.grid { display: grid; grid-template-columns: repeat(3, ${TILE}px); grid-auto-rows: ${TILE}px; gap: 0; }
.tile { position: relative; overflow: hidden; background: #f4f1e7; color: #1f1c17;
  padding: 30px 30px 22px; display: flex; flex-direction: column; }
.tile.dark { background: #1f1c17; color: #f4f1e7; }

/* 顶部小标 */
.kick { display: flex; align-items: center; gap: 6px; font-family: "Fusion Pixel 12px Proportional Simplified Chinese", monospace;
  font-size: 12px; line-height: 1; letter-spacing: .08em; color: #8f8773; flex: none; }
.kick i { width: 6px; height: 6px; background: #d9901a; display: block; flex: none; }
.kick em { font-style: normal; color: #5f5847; letter-spacing: .04em; }
.tile.dark .kick { color: #b2ada0; }
.tile.dark .kick em { color: #f2b441; }
.tile.dark .kick i { background: #f2b441; }

/* 标题与副文案 */
.h1 { margin-top: 9px; font-size: 32px; line-height: 1.24; font-weight: 900; letter-spacing: .5px; flex: none; }
.h1.big { font-size: 44px; line-height: 1.18; margin-top: 12px; }
.sub { margin-top: 7px; font-size: 13px; line-height: 1.6; color: #5f5847; flex: none; }
.tile.dark .sub { color: #b2ada0; }

/* 正文区 */
.body { flex: 1; min-height: 0; display: flex; flex-direction: column; justify-content: center; align-items: center; padding-top: 10px; }

/* 页脚 */
.foot { flex: none; display: flex; align-items: center; justify-content: space-between; font-size: 11px; color: #8f8773; }
.foot b { color: #d9901a; font-weight: 700; }
.tile.dark .foot b { color: #f2b441; }

/* 像素图 */
.pix { display: inline-block; }
.pix-in { display: flex; flex-direction: column; }
.pix .pr { display: flex; }
.pix i { display: block; width: var(--u); height: var(--u); flex: none; }

/* 1 封面 */
.cover-body { gap: 16px; }
.lantern { line-height: 0; }
.lamprow { display: flex; align-items: center; gap: 9px; width: 332px; }
.lamp-lbl, .lamp-pct { font-family: "Fusion Pixel 12px Proportional Simplified Chinese", monospace; font-size: 12px; color: #f2b441; flex: none; }
.lamp-segs { flex: 1; display: flex; gap: 3px; }
.lamp-segs i { display: block; flex: 1; height: 6px; background: #35312b; }
.lamp-segs i.on { background: #f2b441; }

/* 2 画室 */
.studio { gap: 10px; }
.canvas { background: #1f1c17; padding: 7px; border-radius: 6px; line-height: 0; box-shadow: 0 3px 0 rgba(31,28,23,.14); }
.palette { display: flex; gap: 6px; }
.palette i { display: block; width: 21px; height: 21px; border: 1px solid #dad3c0; border-radius: 2px; }
.keys { display: flex; gap: 7px; }
.keys span { display: inline-flex; align-items: center; justify-content: center; width: 38px; height: 29px; background: #fffdf8;
  border: 1px solid #b8af98; border-bottom-width: 3px; border-radius: 3px; font-size: 12px; font-weight: 700; color: #1f1c17; }

/* 3 委托卡 */
.ccard { background: #fffdf8; border: 1px solid #dad3c0; border-radius: 5px; padding: 11px 12px 10px; box-shadow: 0 2px 0 rgba(31,28,23,.06); }
.ccard + .ccard { margin-top: 10px; }
.cc-top { display: flex; align-items: center; gap: 9px; }
.cc-av { width: 30px; height: 30px; flex: none; border-radius: 3px; background: #eae5d5; border: 1px solid #dad3c0;
  display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; color: #5f5847; }
.cc-name { font-size: 12.5px; font-weight: 700; line-height: 1.35; }
.cc-role { font-size: 10px; color: #8f8773; line-height: 1.4; }
.cc-say { font-size: 12.5px; line-height: 1.6; color: #3f3a2f; margin: 7px 0 8px; }
.cc-bot { display: flex; align-items: center; gap: 8px; border-top: 1px solid #eee8d9; padding-top: 7px; }
.cc-meta { display: flex; gap: 5px; flex: 1; }
.cc-meta span { font-size: 9.5px; color: #5f5847; background: #f1ede0; border-radius: 2px; padding: 2px 6px; }
.cc-pay { font-size: 11px; color: #5f5847; }
.cc-pay b { font-family: "Fusion Pixel 12px Proportional Simplified Chinese", monospace; font-weight: 400; font-size: 12px; color: #d9901a; }
.cc-btn { display: inline-flex; align-items: center; height: 24px; padding: 0 10px; background: #d9901a; color: #1f1c17;
  border: 1px solid #b87a12; border-bottom-width: 3px; border-radius: 3px; font-size: 11px; font-weight: 700; }

/* 4 台词便签 */
.quotes { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.q { background: #fffdf8; border: 1px solid #dad3c0; border-radius: 4px; padding: 10px 11px 9px; min-height: 124px;
  display: flex; flex-direction: column; justify-content: space-between; }
.q.hot { background: #fbf0d8; border-color: #e3c587; }
.q p { font-size: 12.5px; line-height: 1.62; color: #3f3a2f; }
.q span { display: block; margin-top: 6px; text-align: right; font-size: 10px; color: #8f8773; }

/* 5 展厅 */
.wall { background: #eae5d5; border: 1px solid #d8d1bd; border-radius: 5px; padding: 15px 12px 13px;
  display: flex; align-items: flex-start; justify-content: center; gap: 10px; }
.frame { width: 136px; background: #fffdf8; border: 1px solid #b8af98; border-radius: 3px; padding: 9px 8px 7px;
  box-shadow: 0 2px 0 rgba(31,28,23,.08); display: flex; flex-direction: column; align-items: center; }
.frame .art { height: 86px; display: flex; align-items: center; justify-content: center; }
.frame .plate { width: 100%; border-top: 1px dashed #dad3c0; margin-top: 7px; padding-top: 5px; text-align: center; }
.plate b { display: block; font-size: 11px; font-weight: 700; line-height: 1.4; }
.plate span { display: block; font-size: 9px; color: #8f8773; line-height: 1.45; }
.plate em { display: block; font-style: normal; font-size: 9px; color: #d9901a; line-height: 1.45; }

/* 6 两种钱 */
.coins { display: flex; gap: 10px; width: 100%; }
.coin-card { flex: 1; background: #fffdf8; border: 1px solid #dad3c0; border-radius: 5px; padding: 13px 12px 11px; text-align: center; }
.ico { width: 42px; height: 42px; margin: 0 auto 8px; display: flex; align-items: center; justify-content: center; }
.ico.star { border-radius: 50%; border: 3px solid #d9901a; color: #d9901a; font-size: 20px; line-height: 1; }
.ico.pixi { transform: rotate(45deg); background: #d9901a; border-radius: 3px; width: 30px; height: 30px; margin-top: 14px; margin-bottom: 20px; }
.ico.pixi i { display: block; width: 9px; height: 9px; background: #fffdf8; border-radius: 1px; }
.cname { font-size: 15px; font-weight: 900; line-height: 1.3; }
.cname em { display: block; font-style: normal; font-family: "Fusion Pixel 12px Proportional Simplified Chinese", monospace;
  font-size: 10px; font-weight: 400; color: #8f8773; letter-spacing: .08em; margin-top: 3px; }
.coin-card ul { list-style: none; margin-top: 9px; text-align: left; }
.coin-card li { position: relative; font-size: 11px; color: #5f5847; line-height: 1.9; padding-left: 11px; }
.coin-card li::before { content: ''; position: absolute; left: 0; top: 8px; width: 5px; height: 5px; background: #d9901a; }
.rate { margin-top: 12px; width: 100%; background: #1f1c17; color: #f2b441; border-radius: 4px; text-align: center;
  font-family: "Fusion Pixel 12px Proportional Simplified Chinese", monospace; font-size: 24px; line-height: 1; padding: 10px 0 11px; letter-spacing: 1px; }
.rate-note { margin-top: 7px; font-size: 10.5px; color: #8f8773; }

/* 7 工具柜 */
.tools { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; width: 100%; }
.tool { display: flex; align-items: center; justify-content: space-between; background: #fffdf8; border: 1px solid #c9c0aa;
  border-bottom-width: 3px; border-radius: 3px; padding: 11px 12px 9px; }
.tool span { font-size: 13.5px; font-weight: 700; }
.tool b { font-size: 12px; font-weight: 700; color: #d9901a; }

/* 8 涂装 */
.skins { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; width: 100%; }
.skin { background: #fffdf8; border: 1px solid #dad3c0; border-radius: 4px; padding: 5px 5px 5px; }
.skin .sw { display: flex; height: 20px; border-radius: 2px; overflow: hidden; border: 1px solid rgba(31,28,23,.08); }
.skin .sw i { display: block; flex: 1; }
.skin .sn { margin-top: 4px; font-size: 10px; font-weight: 700; text-align: center; line-height: 1.2; white-space: nowrap; }
.skin .sn em { font-style: normal; font-weight: 400; font-size: 8.5px; color: #d9901a; margin-left: 3px; }

/* 9 收尾 */
.close-body { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
.close-lantern { line-height: 0; margin-bottom: 16px; }
.close-h { font-size: 42px; font-weight: 900; line-height: 1.26; letter-spacing: 1px; color: #f4f1e7; }
.close-p { margin-top: 14px; font-size: 15px; line-height: 1.8; color: #c5baa7; }
.close-url { display: inline-block; margin-top: 22px; font-size: 16px; font-weight: 700; color: #f2b441;
  border: 1.5px solid #f2b441; border-radius: 999px; padding: 8px 26px; }
.close-by { margin-top: 26px; font-size: 13px; color: #8f8773; letter-spacing: 1.5px; }
`

const html =
  '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">' +
  '<link rel="stylesheet" href="../../../public/styles/pixel-font.css">' +
  '<style>' + css + '</style></head><body><div class="grid">' +
  t1 + t2 + t3 + t4 + t5 + t6 + t7 + t8 + t9 +
  '</div></body></html>'

fs.mkdirSync(WORK, { recursive: true })
const htmlPath = path.join(WORK, 'tiles.html')
fs.writeFileSync(htmlPath, html)
console.log('  ✓ tiles.html  ' + (html.length / 1024).toFixed(0) + ' KB')

/* ---------- 渲染 3×3 网格 → 切成九张 ---------- */
const gridPng = path.join(WORK, 'grid.png')
execFileSync(
  'chromium',
  [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars', '--allow-file-access-from-files',
    '--virtual-time-budget=8000', '--force-device-scale-factor=2',
    '--window-size=' + TILE * 3 + ',' + TILE * 3,
    '--screenshot=' + gridPng,
    pathToFileURL(htmlPath).href,
  ],
  { stdio: 'ignore', timeout: 120000 }
)
if (!fs.existsSync(gridPng)) throw new Error('chromium 截图失败：没有生成 grid.png')

const NAMES = [
  '01-封面.png', '02-画室.png', '03-委托大厅.png',
  '04-他们说.png', '05-展厅.png', '06-两种钱.png',
  '07-工具柜.png', '08-二十套涂装.png', '09-免费.png',
]
fs.mkdirSync(OUTDIR, { recursive: true })
const py = `
import sys
from PIL import Image
grid = Image.open(sys.argv[1]).convert('RGB')
out, names = sys.argv[2], sys.argv[3:]
s = grid.width // 3
tiles = []
for i, name in enumerate(names):
    c, r = i % 3, i // 3
    im = grid.crop((c * s, r * s, (c + 1) * s, (r + 1) * s))
    if im.size != (1080, 1080):
        im = im.resize((1080, 1080), Image.LANCZOS)
    im.save(out + '/' + name)
    tiles.append(im)
# 九宫格总览（模拟朋友圈九宫格排布）
ov = Image.new('RGB', (1080, 1080), (236, 232, 222))
cell, gap, margin = 344, 12, 12
for i, im in enumerate(tiles):
    c, r = i % 3, i // 3
    t = im.resize((cell, cell), Image.LANCZOS)
    ov.paste(t, (margin + c * (cell + gap), margin + r * (cell + gap)))
ov.save(out + '/00-九宫格总览.png')
print('  ✓ 已切出 %d 张 1080×1080 + 总览' % len(tiles))
`
try {
  const msg = execFileSync('python3', ['-c', py, gridPng, OUTDIR, ...NAMES], { encoding: 'utf8' })
  process.stdout.write(msg)
} catch (e) {
  console.error('切图失败：需要 python3 + Pillow（pip install pillow）')
  throw e
}
console.log('  → ' + OUTDIR)
