import http from 'http'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

// 路径一律从脚本位置推导：仓库目录改过名（光域 → 像素小镇），
// 以前写死的绝对路径会让这个 mock 服务器直接起不来。
const HERE = path.dirname(fileURLToPath(import.meta.url))
const WEB = path.resolve(HERE, '../..')
const ROOT = path.join(WEB, 'public')
const FUNCTIONS = path.join(WEB, 'functions/api')
const PORT = Number(process.env.PORT || 8791)

/* ---------- 造几幅示例作品（占位，真截图请用真实作品） ---------- */
const PAL = { r: [229, 87, 75], R: [180, 52, 44], g: [93, 176, 92], G: [58, 128, 60],
  y: [246, 205, 92], o: [224, 148, 60], b: [91, 141, 239], B: [54, 90, 170],
  w: [255, 255, 255], k: [59, 52, 44], p: [214, 140, 196], c: [126, 200, 220],
  n: [139, 108, 78], N: [96, 72, 50], s: [200, 200, 205], '.': null }

function art(rows, size) {
  const out = []
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const sc = size / rows.length
      const ch = rows[Math.floor(y / sc)] ? rows[Math.floor(y / sc)][Math.floor(x / sc)] : '.'
      out.push(PAL[ch] || [255, 255, 255])
    }
  }
  return out
}
const SPRITES = {
  '爱心': ['..rr....rr..', '.rRRr..rRRr.', 'rRRRRrrRRRRr', 'rRRRRRRRRRRr', 'rRRRRRRRRRRr', '.rRRRRRRRRr.', '..rRRRRRRr..', '...rRRRRr...', '....rRRr....', '.....rr.....'],
  '小树': ['....gg....', '...gggg...', '..gggggg..', '.gggggggg.', 'gggggggggg', '..gggggg..', '....nn....', '....nn....', '...NnnN...', '..NNNNNN..'],
  '蘑菇': ['..rrrr..', '.rwwwwr.', 'rwwrrwwr', 'rrrrrrrr', '..wwww..', '..wwww..', '.wwwwww.', 'wwwwwwww'],
  '笑脸': ['.yyyyyy.', 'yyyyyyyy', 'ykyyyyky', 'ykyyyyky', 'yyyyyyyy', 'yyyyyyyy', 'yykkkkyy', '.yyyyyy.'],
  '星星': ['....yy....', '....yy....', '...yyyy...', 'yyyyyyyyyy', '.yyyyyyyy.', '..yyyyyy..', '..yyyyyy..', '.yyy..yyy.', 'yy......yy', 'y........y'],
  '小鱼': ['...cccc...', '..cccccc..', '.cckccccc.', 'cccccccccc', '.cckccccc.', '..cccccc..', '...cccc...', '..c....c..'],
}
const NAMES = Object.keys(SPRITES)
const SIZES = [16, 32, 16, 16, 32, 16]
const AUTHORS = ['小林同学', '墨白', '星野', '青禾', '拾光', '半夏']
const works = NAMES.map((n, i) => ({
  time: 1730000000000 - i * 86400000,
  workName: n,
  name: n,
  author: AUTHORS[i],
  ownerUser: 'u' + i,
  size: SIZES[i],
  likes: 12 + i * 7,
  pixels: art(SPRITES[n], SIZES[i]),
  type: 'pixel',
}))

const { COMMISSIONS } = await import(path.join(FUNCTIONS, '_commission.js'))
const { THEME_CATALOG, TOOL_CATALOG } = await import(path.join(FUNCTIONS, 'unlock.js'))

/* ---------- 小屋 ---------- */
const { FURNITURE, SURFACES, PAL: TPAL, sanitizeItems } = await import(path.join(FUNCTIONS, '_town.js'))
const { FURNITURE_BASE, THEMES, CAT_NAMES } = await import(path.join(FUNCTIONS, '_townitems.js'))
const { emptyHouse, SIZES: RSIZES } = await import(path.join(FUNCTIONS, '_town.js'))
const LAYOUT = [
  { id: 'poster__gold', x: 1, y: 1 }, { id: 'clock__ink', x: 6, y: 1 }, { id: 'banner__sakura', x: 1, y: 5 },
  { id: 'bed2__sea', x: 1, y: 9 }, { id: 'nightstand__sea', x: 8, y: 9 }, { id: 'lamp__gold', x: 12, y: 9 },
  { id: 'table__gold', x: 1, y: 13 }, { id: 'chair__gold', x: 6, y: 13 },
  { id: 'plant__forest', x: 9, y: 12 }, { id: 'cushion__sakura', x: 13, y: 13 },
]
const house = {
  ...emptyHouse(), size: 16, weather: 'snow', wall: 'w_plain_warm', floor: 'f_wood_oak',
  items: sanitizeItems(LAYOUT, 16) || [],
  owned: [...new Set([...LAYOUT.map((l) => l.id.split('__')[0]), 'w_plain_warm', 'f_wood_oak', 'chair', 'table', 'bed', 'plant', 'candle', 'lamp', 'rug'])],
}
const CATALOG = {
  furniture: FURNITURE_BASE.filter((f) => !f.craftOnly).map((f) => ({ id: f.id, name: f.name, price: f.price, cat: f.cat, art: f.art, wallOk: !!f.wallOk })),
  themes: THEMES.map((t) => ({ key: t.key, name: t.name, mult: t.mult, pal: null })),
  surfaces: SURFACES.map((s) => ({ id: s.id, name: s.name, price: s.price, kind: s.kind, pat: s.pat, colors: s.colors })),
  cats: CAT_NAMES,
  sizes: RSIZES,
  weathers: [
    { key: '', name: '跟随现实', ico: '🕐' }, { key: 'sunny', name: '晴', ico: '☀️' },
    { key: 'cloudy', name: '多云', ico: '☁️' }, { key: 'rain', name: '雨', ico: '🌧️' },
    { key: 'snow', name: '雪', ico: '❄️' }, { key: 'dawn', name: '清晨', ico: '🌅' },
    { key: 'dusk', name: '黄昏', ico: '🌇' }, { key: 'night', name: '夜', ico: '🌙' },
  ],
}
const { defaultPixels } = await import(path.join(FUNCTIONS, '_avatar.js'))

/* ---------- 路由 ---------- */
function api(u, guest) {
  const p = u.pathname
  if (p === '/api/get') {
    /* 按时间取单件：「我的」页的点赞 / 收藏列表每件都走 single=1&locate=，
       只返回 works[0] 的话三张图长得一模一样，看不出标签切的是不是不同的列表。
       这里按时间戳真找一次，形状跟 functions/api/get.js 对齐。 */
    const locate = Number(u.searchParams.get('locate'))
    if (Number.isFinite(locate) && locate > 0) {
      const i = works.findIndex((w) => w.time === locate)
      const w = i >= 0 ? works[i] : null
      return w
        ? { ok: true, found: true, index: i, total: works.length, work: w }
        : { ok: true, found: false, index: -1, total: works.length, work: null }
    }
    const limit = Number(u.searchParams.get('limit')) || 60
    return { ok: true, history: works.slice(0, limit), total: works.length, random: false,
      pixels: works[0].pixels, workName: works[0].workName, author: works[0].author, size: works[0].size,
      time: works[0].time, likes: works[0].likes, name: works[0].name }
  }
  if (p === '/api/town' && u.searchParams.get('list')) {
    // 小镇地图：列出所有屋子
    const houses = [
      { uid: 'u1', name: '小林同学', slot: 0, top: '', n: 10 },
      { uid: 'u2', name: '墨白', slot: 1, top: '', n: 8 },
      { uid: 'u3', name: '星野', slot: 2, top: '', n: 12 },
      { uid: 'u4', name: '青禾', slot: 5, top: '', n: 6 },
      { uid: 'u5', name: '拾光', slot: 7, top: '', n: 9 },
      { uid: 'u6', name: '半夏', slot: 11, top: '', n: 4 },
      { uid: 'u7', name: '木鱼', slot: 14, top: '', n: 7 },
    ]
    // 每间屋子的缩略图：给个 top 字符（前端会用调色板画）
    return { ok: true, room: 16, pal: TPAL, catalog: CATALOG, list: houses }
  }
  if (p === '/api/town') {
    return { ok: true, mine: true, uid: 'u1', name: '我', room: 16, floor: 8, pal: TPAL,
      catalog: CATALOG, house, msgs: [{ id: 'm1', uid: 'u2', name: '墨白', text: '你家窗外的雪真好看', at: 1730000000000 }],
      liked: false, homes: 3, peerLastAt: 0 }
  }
  if (p === '/api/avatar') return { ok: true, uid: 'u1', size: 16, cost: { pixel: 20, spray: 30 }, modes: ['pixel', 'spray'], has: true, hasDrawing: true, useDefault: false, currentMode: 'pixel', pixels: null, default: defaultPixels('u1'), book: { bal: 328 } }
  if (p === '/api/challenge') return { ok: true, items: [], top: [], total: 0 }
  /* 社区页两个活动区：佳作榜读 /api/like，本周大赛读 /api/contest。
     给几条假数据，截图时能看到这两块的真实排版。 */
  if (p === '/api/like') return { ok: true, works: works.slice(0, 5) }
  if (p === '/api/contest') {
    return {
      ok: true, week: '第 12 周', open: true, voted: [], entries: works.length,
      start: Date.now() - 3 * 864e5, end: Date.now() + 4 * 864e5,
      theme: { zh: '春天', prompt: '画一个你心里的春天' },
      works: works.slice(0, 4),
    }
  }
  if (p === '/api/mine') return { ok: true, works: works.slice(0, 4), stats: { works: 4, likes: 46, dust: 328 } }
  if (p === '/api/mail') return { ok: true, mails: [] }
  if (p === '/api/achieve') return { ok: true, unlocked: 42, total: 154, list: [] }
  /* 数据页（/stats）：stats.js 读 data.stats，字段和线上接口对齐，够渲染全部分块就行。 */
  if (p === '/api/stats') return { ok: true, stats: {
    totalUsers: 128, totalWorks: 6, totalLikes: 46, totalComments: 12,
    totalPixels: 2847, creatorCount: 6, animWorks: 1, cameraWorks: 1, zeroLikeWorks: 1,
    townDays: 63, avgLikes: 7.7, busiestTime: '20:00-22:00',
    trend: Array.from({ length: 14 }, (_, i) => ({ label: String(i + 1), count: (i * 3 + 2) % 5 })),
    trendMax: 5, recent7: 14, prev7: 11,
    methodDistribution: [
      { key: 'pixel', label: '逐格', count: 4, percent: 67 },
      { key: 'spray', label: '喷漆', count: 1, percent: 17 },
      { key: 'gravity', label: '重力', count: 1, percent: 16 },
    ],
    sizeDistribution: [
      { size: 16, count: 4, percent: 67 },
      { size: 32, count: 2, percent: 33 },
    ],
    topTags: [{ name: '像素', count: 5 }, { name: '爱心', count: 3 }, { name: '小树', count: 2 }],
    contest: { week: '第 12 周', theme: '春天', prompt: '画一个你心里的春天', joined: 3, votes: 9,
      top: [{ time: 1730000000000, name: '爱心', author: '小林同学', votes: 12 }] },
  } }
  if (p === '/api/profile') return { ok: true, uid: 'u1', username: '小林同学', bio: '喜欢画像素画', avatar: null,
    createdAt: 1726000000000, gender: '', birthday: '', todayBirthday: false, birthdayLockLeft: 0, received: 46,
    works: 6, followers: 3, following: 5 }
  if (p === '/api/follow') return { ok: true, followers: 3, following: 5, iFollow: false, friend: false }
  if (p === '/api/dailytask') return { ok: true, claimable: 2, tasks: [] }
  if (p === '/api/chat') return { ok: true, me: 'u1', list: [], items: [] }
  /* app.js 的登录闸门读的是 d.loggedIn（不是 ok）—— 少了这个字段 mock 会被当成"没登录"，
     每个页面都会被重定向到 /login。 */
  if (p === '/api/coin') return { ok: true, loggedIn: true, star: 1280, pixel: 36 }
  if (p === '/api/commission') return { ok: true, loggedIn: true, list: COMMISSIONS, done: [], active: '' }
  if (p === '/api/unlock') return { ok: true, loggedIn: true, catalog: { themes: THEME_CATALOG, tools: TOOL_CATALOG }, owned: { themes: ['sakura'], tools: ['prompt'] }, star: 1280, pixel: 36 }
  if (p === '/api/auth') return guest
    ? { ok: true, loggedIn: false, uid: '', username: '' }
    : { ok: true, loggedIn: true, uid: 'u1', username: '我' }
  /* 收藏夹：主页「收藏」标签和 /mine/fav 子页共用同一份数据 */
  if (p === '/api/fav') {
    const times = [works[2].time, works[4].time, works[5].time]
    return { ok: true, times, total: times.length, max: 200 }
  }
  /* 光尘账本：客户端读的是 d.book（lw-dust.js 里 applyBook(d.book)），
     以前 mock 把 bal/streak 直接放在顶层，客户端拿不到 →
     「我的」页会显示成「需要登录」。这里按真实接口的形状给。
     gifted 是送过光尘的作品（字符串时间戳），主页「点赞」标签读它。 */
  if (p === '/api/dust') return { ok: true, book: { bal: 328, streak: 5, total: 48, signedToday: false,
    got: 2, gifted: [String(works[1].time), String(works[3].time)], giftedCount: 2 } }
  return { ok: true }
}

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json', '.ico': 'image/x-icon', '.woff2': 'font/woff2' }

http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x')
  /* 预览页：一次看多个页面，支持亮/暗切换。
     先注入登录态（同源 localStorage 对 iframe 也生效），再给 iframe 填 src。 */
  if (u.pathname === '/__preview') {
    const draft = JSON.stringify({ size: 16, pixels: art(SPRITES['爱心'], 16) })
    const pages = [
      ['/paint', '画板'], ['/gallery', '社区'], ['/town', '小镇'],
      ['/mine', '我的'], ['/stats', '数据'], ['/settings', '设置'],
    ]
    const cards = pages.map(([p, n]) =>
      `<figure class="pv-card"><figcaption>${n} <code>${p}</code></figcaption>` +
      `<iframe data-src="${p}" title="${n}"></iframe></figure>`).join('')
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
    res.end(`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>像素小镇 · 本地预览</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 24px 28px 48px; background: #f4f1e7; color: #1f1c17;
    font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif; }
  header { display: flex; align-items: baseline; gap: 16px; flex-wrap: wrap; margin-bottom: 20px; }
  h1 { margin: 0; font-size: 20px; font-weight: 600; }
  header .sub { color: #8f8773; font-size: 13px; }
  .spacer { flex: 1; }
  .seg { display: inline-flex; border: 1px solid #b8af98; border-radius: 4px; overflow: hidden; }
  .seg button { height: 32px; padding: 0 14px; border: 0; background: #fffdf8; color: #5f5847;
    font: inherit; font-size: 13px; cursor: pointer; }
  .seg button.on { background: #d9901a; color: #1f1c17; font-weight: 600; }
  .grid { display: flex; gap: 20px; flex-wrap: wrap; align-items: flex-start; }
  .pv-card { margin: 0; background: #fffdf8; border: 1px solid #dad3c0; border-radius: 8px;
    box-shadow: 0 1px 2px rgba(31,28,23,.07); padding: 10px; }
  .pv-card figcaption { margin: 0 0 8px 2px; font-size: 13px; font-weight: 600; }
  .pv-card code { margin-left: 6px; font-size: 11px; font-weight: 400; color: #8f8773; }
  .pv-card iframe { display: block; width: 390px; height: 844px; border: 1px solid #dad3c0;
    border-radius: 4px; background: #f4f1e7; }
  .note { margin-top: 20px; font-size: 12px; color: #8f8773; line-height: 1.8; }
  .note a { color: #d9901a; }
</style></head>
<body>
<header>
  <h1>像素小镇 · 本地预览</h1>
  <span class="sub">设计语言 V2 已迁移：社区 / 我的</span>
  <span class="spacer"></span>
  <div class="seg" role="group" aria-label="配色">
    <button type="button" data-theme="light">亮色</button>
    <button type="button" data-theme="dark">暗色</button>
  </div>
</header>
<div class="grid">${cards}</div>
<p class="note">每个框里是完整可交互的页面（mock 假数据）。单独打开：
  <a href="/__boot?to=/gallery" target="_blank">社区</a> ·
  <a href="/__boot?to=/mine" target="_blank">我的</a> ·
  <a href="/__boot?to=/paint" target="_blank">画板</a>
</p>
<script>
  // 登录态 + 画板草稿（同源，iframe 里也读得到）
  try {
    localStorage.setItem('lw-token', 'mock-token-for-screenshot');
    localStorage.setItem('lw-user', '小林同学');
    localStorage.setItem('lw-pwa-hint-dismissed', '1');
    localStorage.setItem('paintDraft', ${JSON.stringify(draft)});
    document.cookie = 'paint_consent=1; path=/; max-age=86400';
  } catch (e) {}

  var frames = document.querySelectorAll('.pv-card iframe');
  function loadAll() {
    for (var i = 0; i < frames.length; i++) frames[i].src = frames[i].dataset.src;
  }
  // 支持 /__preview?theme=dark 直接进暗色
  try {
    var qs = new URLSearchParams(location.search).get('theme');
    if (qs === 'dark' || qs === 'light') localStorage.setItem('lw-theme', qs);
  } catch (e) {}
  var btns = document.querySelectorAll('.seg button');
  function mark(t) {
    for (var i = 0; i < btns.length; i++) btns[i].classList.toggle('on', btns[i].dataset.theme === t);
  }
  function setTheme(t) {
    try { localStorage.setItem('lw-theme', t); } catch (e) {}
    mark(t);
    loadAll();
  }
  for (var i = 0; i < btns.length; i++) {
    btns[i].addEventListener('click', function () { setTheme(this.dataset.theme); });
  }
  var cur = 'light';
  try { cur = localStorage.getItem('lw-theme') === 'dark' ? 'dark' : 'light'; } catch (e) {}
  mark(cur);
  loadAll();
</script>
</body></html>`)
    return
  }
  // 登录态注入页：设好 localStorage 再跳到目标
  if (u.pathname === '/__boot') {
    const to = u.searchParams.get('to') || '/paint'
    /* 画板还要塞一份草稿：没有草稿时 /paint 会停在「开始创作」弹层上，
       截出来是一层遮罩而不是编辑器。塞一张 16×16 的小图，画布上就有画了。 */
    const draft = to.indexOf('/paint') === 0
      ? `localStorage.setItem('paintDraft', ${JSON.stringify(JSON.stringify({ size: 16, pixels: art(SPRITES['爱心'], 16) }))});`
      : ''
    /* ?theme=dark / sakura … 让截图能指定配色主题（不传就跟着系统走）。 */
    const theme = u.searchParams.get('theme')
    const themeJs = theme ? `localStorage.setItem('lw-theme', ${JSON.stringify(theme)});` : ''
    /* ?guest=1：不写登录凭证，用来截「游客态」（公开路由 / 未登录引导）。
       cookie 同步给 mock 的 /api/auth，让接口也返回未登录，和客户端状态一致。 */
    const guest = u.searchParams.get('guest') === '1'
    const authJs = guest
      ? `localStorage.removeItem('lw-token');localStorage.removeItem('lw-user');`
      : `localStorage.setItem('lw-token','mock-token-for-screenshot');\nlocalStorage.setItem('lw-user','小林同学');   // 这个键存的就是用户名本身，不是 JSON`
    const guestCookie = guest ? `document.cookie = 'mock_guest=1; path=/';` : `document.cookie = 'mock_guest=; path=/; max-age=0';`
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
    res.end(`<!doctype html><meta charset="utf-8"><script>
${authJs}
${guestCookie}
// 画板的首次访问提示存在 cookie 里，不设的话会挡住整个页面
document.cookie = 'paint_consent=1; path=/; max-age=86400';
// 「装到桌面」横幅会压在底部导航上，宣传图里八张各挂一条太吵。
// 这等价于用户自己点过那个 ×，是正常状态。
localStorage.setItem('lw-pwa-hint-dismissed','1');
${themeJs}
${draft}
location.replace(${JSON.stringify(to)});
</script>`)
    return
  }
  if (u.pathname.startsWith('/api/')) {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
    const guest = /(?:^|;\s*)mock_guest=1/.test(req.headers.cookie || '')
    res.end(JSON.stringify(api(u, guest)))
    return
  }
  let f = path.join(ROOT, decodeURIComponent(u.pathname))
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(ROOT, 'index.html')
  res.writeHead(200, { 'Content-Type': (MIME[path.extname(f)] || 'application/octet-stream') + '; charset=utf-8' })
  res.end(fs.readFileSync(f))
}).listen(PORT, '127.0.0.1', () => console.log('mock 服务器就绪 http://127.0.0.1:' + PORT))
