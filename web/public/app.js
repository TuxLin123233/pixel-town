import './pl-v2-ensure.js'  /* 设计语言 V2 样式自愈：旧 HTML 缺 V2 的 link 时补上 */
// 像素小镇 · Vue 3 + Vue Router 单页应用（无构建，push 即部署）
// 视图放在 /views/*.js，路由懒加载，按需下载

const { createApp } = window.Vue
const { createRouter, createWebHistory } = window.VueRouter

// 视图懒加载工厂：首次访问时才下载对应视图代码
const views = {
  paint: () => import('./views/paint.js'),
  commission: () => import('./views/commission.js'),
  workshop: () => import('./views/workshop.js'),
  gallery: () => import('./views/gallery.js'),
  settings: () => import('./views/settings.js'),
  changelog: () => import('./views/changelog.js'),
  admin: () => import('./views/admin.js'),
  mod: () => import('./views/mod.js'),
  terms: () => import('./views/terms.js'),
  copyright: () => import('./views/copyright.js'),
  faq: () => import('./views/faq.js'),
  mine: () => import('./views/mine.js'),
  login: () => import('./views/login.js'),
  mail: () => import('./views/mail.js'),
  notifications: () => import('./views/notifications.js'),
  dustlog: () => import('./views/dustlog.js'),
  achieve: () => import('./views/achieve.js'),
  avatar: () => import('./views/avatar.js'),
  intro: () => import('./views/intro.js'),
  tasks: () => import('./views/tasks.js'),
  rank: () => import('./views/rank.js'),
  user: () => import('./views/user.js'),
  chat: () => import('./views/chat.js'),
  town: () => import('./views/town.js'),
  card: () => import('./views/card.js'),
  hotpot: () => import('./views/hotpot.js'),
  bag: () => import('./views/bag.js'),
  stats: () => import('./views/stats.js'),
}


/* ---------- 按需加载全局脚本 ----------
   原来 qrcode / omggif / 三个装饰层都塞在 <head> 里，每个页面都要下 ~146KB。
   现在：
   - 装饰层（lw-anim / lw-fx / lw-deco）按视图需要加载，视图挂载前就绪；
   - qrcode / omggif 只在用到时（或首屏画完之后的空闲时间）才拉。 */
const scriptCache = {}
function loadScript(src) {
  if (scriptCache[src]) return scriptCache[src]
  scriptCache[src] = new Promise((resolve, reject) => {
    const el = document.createElement('script')
    el.src = src
    el.onload = resolve
    el.onerror = () => { scriptCache[src] = null; reject(new Error('load fail ' + src)) }
    document.head.appendChild(el)
  })
  return scriptCache[src]
}

/* 哪些视图在挂载时就要用到这些装饰层 */
const VIEW_DEPS = {
  gallery: ['/lw-anim.js', '/lw-fx.js', '/lw-deco.js'],
  mine: ['/lw-anim.js', '/lw-fx.js', '/lw-deco.js'],
  workshop: ['/lw-anim.js', '/lw-fx.js', '/lw-deco.js'],
  achieve: ['/lw-anim.js', '/lw-fx.js'],
  paint: ['/omggif.js'],   // 导出 GIF 要用，画板挂载前备好，避免点了才报错
  settings: ['/lw-deco.js'],
}

// 缓存已加载的视图模块（存 Promise，这样预取和真正加载共用同一次请求）
const viewCache = {}

// 异步加载视图并包装
async function loadView(name, retried) {
  try {
    // 视图挂载前先把它要用的装饰层备好
    const deps = VIEW_DEPS[name]
    if (deps) await Promise.all(deps.map((src) => loadScript(src).catch(() => {})))
    if (!viewCache[name]) viewCache[name] = views[name]()
    const mod = await viewCache[name]
    return withAutoCleanup(mod.default || mod)
  } catch (e) {
    /* 预取失败（网络抖了一下）不该把这一页永久钉死：清掉缓存重试一次。
       只重试一次，避免一直失败时打转。 */
    viewCache[name] = null
    if (retried) throw e
    return loadView(name, true)
  }
}

/** 路径 → 视图名（和 index.html 里那段首屏预载用同一套推导规则） */
function viewNameOf(path) {
  const parts = String(path || '').split('?')[0].split('/').filter(Boolean)
  let seg = parts[0] || ''
  if (seg === 'u') seg = 'user'
  if (seg === 'town' && parts[1] && parts[1] !== 'home') seg = parts[1]
  return seg
}

/** 提前把视图的模块图拉起来（视图模块顶层只有 import 和一个组件对象，没有副作用） */
function prefetchView(name) {
  if (!name || viewCache[name] || !views[name]) return
  const p = views[name]()
  viewCache[name] = p
  // 失败就放开，等真正跳转时再走一次 loadView
  p.catch(() => { if (viewCache[name] === p) viewCache[name] = null })
}

/* 悬停 / 按下就开始预取目标视图：等真点进去时模块已经在模块表里，
   切页几乎立刻出画面（不然每切一页都要等视图 + 它三个子模块两级 RTT）。 */
function prefetchFromEvent(e) {
  const a = e.target && e.target.closest ? e.target.closest('a[href^="/"]') : null
  if (!a) return
  prefetchView(viewNameOf(a.getAttribute('href')))
}
document.addEventListener('pointerover', prefetchFromEvent, { passive: true })
document.addEventListener('touchstart', prefetchFromEvent, { passive: true })

// 视图卸载时自动清理它创建的定时器 / 全局监听 / body 滚动锁
// （原多文件页面里有些 setInterval 没有存变量，切页后无法回收）
const restores = new WeakMap()

function withAutoCleanup(comp) {
  const wrapped = {
    name: comp.name,
    css: comp.css,
    title: comp.title,
    noZoom: comp.noZoom,
    template: comp.template,
    mounted(...args) {
      const rawSetTimeout = window.setTimeout
      const rawSetInterval = window.setInterval
      const rawAdd = window.addEventListener.bind(window)
      const rawRemove = window.removeEventListener.bind(window)
      const timers = new Set()
      const handlers = []

      window.setTimeout = function (fn, ms) {
        const id = rawSetTimeout(fn, ms)
        timers.add(id)
        return id
      }
      window.setInterval = function (fn, ms) {
        const id = rawSetInterval(fn, ms)
        timers.add(id)
        return id
      }
      window.addEventListener = function (type, fn, opts) {
        handlers.push([type, fn, opts])
        return rawAdd(type, fn, opts)
      }

      restores.set(this, () => {
        window.setTimeout = rawSetTimeout
        window.setInterval = rawSetInterval
        window.addEventListener = rawAdd
        window.removeEventListener = rawRemove
        timers.forEach((id) => {
          clearTimeout(id)
          clearInterval(id)
        })
        handlers.forEach(([type, fn, opts]) => rawRemove(type, fn, opts))
        document.body.style.overflow = ''
        const el = document.getElementById('toast')
        if (el) el.classList.remove('show')
      })

      if (comp.mounted) comp.mounted.apply(this, args)
    },
    beforeUnmount() {
      const restore = restores.get(this)
      if (restore) {
        restore()
        restores.delete(this)
      }
      if (comp.beforeUnmount) comp.beforeUnmount.call(this)
    },
  }
  // 转发其他 Vue 组件选项（data、methods、computed、watch 等）
  if (comp.data) wrapped.data = comp.data
  if (comp.methods) wrapped.methods = comp.methods
  if (comp.computed) wrapped.computed = comp.computed
  if (comp.watch) wrapped.watch = comp.watch
  if (comp.components) wrapped.components = comp.components
  if (comp.props) wrapped.props = comp.props
  if (comp.emits) wrapped.emits = comp.emits
  return wrapped
}

/* 首页入口：
   有未完成的草稿 → 直接回画板接着画；
   否则按设置里选的启动页（画板/社区/我的/设置）。
   必须用函数式 redirect：写成静态 redirect 的话会在守卫之前就被解析掉。 */
const ENTRANCE_PATHS = ['/paint', '/gallery', '/commission', '/workshop']
function resolveEntrance() {
  let target = '/paint'
  try {
    const raw = localStorage.getItem('paintDraft')
    if (raw) {
      const d = JSON.parse(raw)
      if (d && Array.isArray(d.pixels) && d.pixels.length) {
        return '/paint'
      }
    }
    const want = localStorage.getItem('lw-entrance') || ''
    if (ENTRANCE_PATHS.indexOf(want) >= 0) target = want
    // 没登录的人落到 /mine /settings 会被闸门弹去登录页，没意义
    if (!authToken() && target !== '/gallery') target = '/paint'
  } catch (e) {}
  return target
}

const routes = [
  { path: '/', redirect: resolveEntrance },
  { path: '/paint', component: () => loadView('paint') },
  { path: '/commission', component: () => loadView('commission') },
  { path: '/gallery', component: () => loadView('gallery') },
  { path: '/workshop', component: () => loadView('workshop') },
  // 旧路径兼容：/mine 系列重定向到工坊
  { path: '/mine', redirect: '/workshop' },
  { path: '/workshop/works', component: () => loadView('workshop') },
  { path: '/workshop/gifted', component: () => loadView('workshop') },
  { path: '/workshop/fav', component: () => loadView('workshop') },
  { path: '/mine/works', component: () => loadView('mine') },
  { path: '/mine/gifted', component: () => loadView('mine') },
  { path: '/mine/fav', component: () => loadView('mine') },
  { path: '/stats', component: () => loadView('stats') },
  // 登录 / 注册（独立页面，不占底部导航位）
  { path: '/login', component: () => loadView('login') },
  { path: '/mail', component: () => loadView('mail') },
  { path: '/notifications', component: () => loadView('notifications') },
  { path: '/dustlog', component: () => loadView('dustlog') },
  { path: '/achieve', component: () => loadView('achieve') },
  { path: '/tasks', component: () => loadView('tasks') },
  { path: '/rank', component: () => loadView('rank') },
  { path: '/u', component: () => loadView('user') },
  { path: '/chat', component: () => loadView('chat') },
  { path: '/avatar', component: () => loadView('avatar') },
  { path: '/intro', component: () => loadView('intro') },
  { path: '/settings', component: () => loadView('settings') },
  { path: '/changelog', component: () => loadView('changelog') },
  { path: '/admin', component: () => loadView('admin') },
  { path: '/mod', component: () => loadView('mod') },
  { path: '/terms', component: () => loadView('terms') },
  { path: '/copyright', component: () => loadView('copyright') },
  { path: '/faq', component: () => loadView('faq') },
  { path: '/:pathMatch(.*)*', redirect: resolveEntrance },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  linkActiveClass: 'active',
  linkExactActiveClass: 'active',
})

/* ---------- 登录闸门 ----------
   没有登录凭证、或凭证已经过期时，直接把人送到 /login（登录 / 注册都在那一页）。
   公开页例外：条款、版权这些没人能看；画板 / 社区 / 数据 / 画师主页让游客直接进，
   先看先画，只有发布、送像素币、评论、收藏这些写操作才要求登录（各视图自己拦）。
   凭证校验结果在内存里缓存 60 秒，避免每切一次页面都打一次 /api/auth；
   切回标签页时清掉缓存，重新确认一次。 */
const PUBLIC_PATHS = ['/login', '/terms', '/copyright', '/faq', '/changelog', '/paint', '/gallery', '/commission', '/stats', '/u']
const TOKEN_KEY = 'lw-token'
const USER_KEY = 'lw-user'

function authToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) || ''
  } catch (e) {
    return ''
  }
}

function clearAuth() {
  try {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
  } catch (e) {}
}

let authOk = false
let authCheckedAt = 0
let authPending = null

function checkAuth() {
  const t = authToken()
  if (!t) return Promise.resolve(false)
  if (authOk && Date.now() - authCheckedAt < 60000) return Promise.resolve(true)
  if (authPending) return authPending
  authPending = fetch('/api/auth', {
    headers: { Authorization: 'Bearer ' + t },
    cache: 'no-store',
  })
    .then((r) => {
      // 服务端配置错误 / 网络异常时返回 null，先放行，别把所有人踢下线
      if (!r.ok) return null
      return r.json().catch(() => null)
    })
    .then((d) => {
      if (!d) return !!t
      authOk = !!d.loggedIn
      authCheckedAt = Date.now()
      if (!authOk) clearAuth()
      return authOk
    })
    .catch(() => {
      // 网络异常时别把人踢下线：保留凭证，让页面自己报网络错误
      return !!t
    })
    .finally(() => {
      authPending = null
    })
  return authPending
}

router.beforeEach((to) => {
  const path = to.path || '/'
  if (PUBLIC_PATHS.indexOf(path) >= 0) {
    // 公开页不拦人，但带着过期凭证的还是要顺手清掉，免得页面上「像是登录着」
    if (authToken() && Date.now() - authCheckedAt > 60000) checkAuth()
    return true
  }
  if (!authToken()) {
    return { path: '/login', query: to.fullPath && to.fullPath !== '/' ? { next: to.fullPath } : {} }
  }
  return checkAuth().then((ok) => {
    if (ok) return true
    return { path: '/login', query: to.fullPath && to.fullPath !== '/' ? { next: to.fullPath } : {} }
  })
})

// 从后台切回来时重新确认一次登录态（凭证可能在这期间过期）
document.addEventListener('visibilitychange', function () {
  if (!document.hidden) {
    authOk = false
    authCheckedAt = 0
  }
})

// 登录 / 退出后让下一次路由重新校验
window.addEventListener('lw-auth-changed', function () {
  authOk = false
  authCheckedAt = 0
})

// 切页：换样式、换标题、导航果冻弹一下
router.afterEach((to) => {
  /* 账本是全局的，但各页只在自己挂载时读它。
     切页时统一喊一嗓子：「余额可能变了，重画一下」——
     纯内存操作，不发请求，但这样任何页面切进来数字都是对的，
     不用整页刷新才能看到。 */
  if (window.dust && window.dust.repaint) {
    try {
      window.dust.repaint()
    } catch (e) {}
  }
  const comp = (to.matched[0] && to.matched[0].components.default) || null
  const vs = document.getElementById('view-style')
  if (vs) vs.textContent = (comp && comp.css) || ''
  document.title = (comp && comp.title ? comp.title + ' · ' : '') + '像素小镇'
  /* 缩放策略不再按页切换：全站统一锁死，直接写在 index.html 的 meta 里。
     以前只有画板（noZoom）锁着、其余页面可捏合放大，荣耀畅玩60 这类安卓机上
     手指一捏就把整页放大偏出屏幕；而 html/body 都有 overflow-x:clip，
     放大后边缘内容被裁掉又滚不回去，看起来像「页面溢出」。
     放在 index.html 而不是这里还有个好处：首屏就是锁定状态，
     不会出现「先按可缩放渲染、路由切完再锁」的闪一下。
     （iOS Safari 10 起会忽略 user-scalable，这条只对安卓浏览器生效。） */
  const nav = document.getElementById('appNav')
  if (nav) {
    nav.classList.remove('jelly')
    void nav.offsetWidth
    nav.classList.add('jelly')
  }
  window.scrollTo(0, 0)
})

/* ---------- 导航项：顺序与位置可由设置页调整 ---------- */
/* 尾部导航只放「一级页面」。
   设置不再占导航位了 —— 它是配置项，不是常去的地方，
   入口挪进「我的」页，把第四个位置让给更值得点开的板块。 */
/* 游戏化外壳：顶部驻站工牌 + 底部四扇舱门（画室 / 委托 / 展厅 / 工坊）。
   设计稿见 web/tools/design-language/mocks/nav-game.html，规范见 DESIGN.md。 */
const NAV_ICO = {
  studio: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="currentColor" d="M1 1h10v1h-10zM1 2h1v1h-1zM10 2h1v1h-1zM1 3h1v1h-1zM5 3h1v1h-1zM10 3h1v1h-1zM1 4h1v1h-1zM4 4h3v1h-3zM10 4h1v1h-1zM1 5h1v1h-1zM10 5h1v1h-1zM1 6h1v1h-1zM6 6h2v1h-2zM10 6h1v1h-1zM1 7h1v1h-1zM5 7h4v1h-4zM10 7h1v1h-1zM1 8h10v1h-10zM5 9h2v1h-2zM4 10h4v1h-4zM2 11h2v1h-2zM5 11h2v1h-2zM8 11h2v1h-2z"/></svg>',
  orders: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="currentColor" d="M3 0h6v1h-6zM2 1h1v1h-1zM9 1h1v1h-1zM2 2h1v1h-1zM4 2h4v1h-4zM9 2h1v1h-1zM2 3h1v1h-1zM9 3h1v1h-1zM2 4h1v1h-1zM4 4h4v1h-4zM9 4h1v1h-1zM2 5h1v1h-1zM9 5h1v1h-1zM2 6h1v1h-1zM4 6h3v1h-3zM9 6h1v1h-1zM2 7h1v1h-1zM9 7h1v1h-1zM2 8h1v1h-1zM5 8h3v1h-3zM9 8h1v1h-1zM2 9h1v1h-1zM9 9h1v1h-1zM2 10h8v1h-8z"/></svg>',
  gallery: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="currentColor" d="M5 0h2v1h-2zM5 1h2v1h-2zM1 2h10v1h-10zM1 3h1v1h-1zM10 3h1v1h-1zM1 4h1v1h-1zM4 4h1v1h-1zM10 4h1v1h-1zM1 5h1v1h-1zM3 5h3v1h-3zM10 5h1v1h-1zM1 6h1v1h-1zM10 6h1v1h-1zM1 7h1v1h-1zM6 7h3v1h-3zM10 7h1v1h-1zM1 8h1v1h-1zM5 8h5v1h-5zM11 8h1v1h-1zM1 9h10v1h-10z"/></svg>',
  workshop: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="currentColor" d="M9 0h3v1h-3zM8 1h4v1h-4zM7 2h2v1h-2zM10 2h2v1h-2zM6 3h2v1h-2zM10 3h2v1h-2zM5 4h2v1h-2zM9 4h2v1h-2zM4 5h2v1h-2zM8 5h2v1h-2zM3 6h2v1h-2zM7 6h2v1h-2zM2 7h2v1h-2zM6 7h2v1h-2zM1 8h2v1h-2zM5 8h2v1h-2zM1 9h1v1h-1zM4 9h2v1h-2zM2 10h3v1h-3zM1 11h3v1h-3z"/></svg>',
  coin: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" shape-rendering="crispEdges"><path fill="currentColor" d="M2 0h4v1h-4zM1 1h6v1h-6zM0 2h8v1h-8zM0 3h2v1h-2zM6 3h2v1h-2zM0 4h2v1h-2zM6 4h2v1h-2zM0 5h8v1h-8zM1 6h6v1h-6zM2 7h4v1h-4z"/></svg>',
  gem: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" shape-rendering="crispEdges"><path fill="currentColor" d="M3 0h2v1h-2zM2 1h4v1h-4zM1 2h6v1h-6zM0 3h8v1h-8zM1 4h6v1h-6zM2 5h4v1h-4zM3 6h2v1h-2z"/></svg>',
}

const NAV_ITEMS = [
  { path: '/paint', svg: NAV_ICO.studio, name: '画室', en: 'STUDIO' },
  { path: '/commission', svg: NAV_ICO.orders, name: '委托', en: 'ORDERS' },
  { path: '/gallery', svg: NAV_ICO.gallery, name: '展厅', en: 'GALLERY' },
  { path: '/workshop', svg: NAV_ICO.workshop, name: '工坊', en: 'WORKSHOP' },
]
function readLS(k, d) {
  try {
    const v = localStorage.getItem(k)
    return v === null || v === '' ? d : v
  } catch (e) {
    return d
  }
}
function navOrder() {
  return NAV_ITEMS
}
function applyNavPosition() {}

/* 只在四个一级舱室显示工牌与舱门；其余页面都是二级页，左上角有返回。 */
const NAV_PAGES = ['/paint', '/commission', '/gallery', '/workshop', '/mine', '/mine/works', '/mine/gifted', '/mine/fav', '/workshop/works', '/workshop/gifted', '/workshop/fav']
function normPath(path) {
  if (!path) return ''
  if (path === '/mine' || path.indexOf('/mine/') === 0) return path.replace('/mine', '/workshop')
  return path
}
function hideNav(route) {
  if (!route) return false
  return NAV_PAGES.indexOf(normPath(route.path)) < 0
}

/* 工牌头像：按用户名哈希生成一张 8×8 的对称像素脸 */
function drawCrewAvatar(canvas, name) {
  if (!canvas || !canvas.getContext) return
  let h = 2166136261
  for (let i = 0; i < name.length; i++) { h ^= name.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0 }
  const picks = [['#1f1c17', '#f0c9a0', '#c0563f'], ['#3b2a1e', '#e8d3b5', '#2e7d4f'], ['#1d3350', '#f2d3b3', '#d9901a'], ['#5a3b2e', '#f5dcc0', '#8b72d8']]
  const pal = picks[h % picks.length]
  const bg = '#2b3350'
  canvas.width = 8; canvas.height = 8
  const ctx = canvas.getContext('2d')
  const R = (x, y, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, 1, 1) }
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) R(x, y, bg)
  // 头发 + 脸 + 眼睛 + 围巾，左右对称，按哈希改一两个像素
  const hair = pal[0], skin = pal[1], scarf = pal[2]
  for (let y = 1; y <= 2; y++) for (let x = 1; x <= 6; x++) R(x, y, hair)
  for (let y = 3; y <= 5; y++) for (let x = 2; x <= 5; x++) R(x, y, skin)
  R(2, 4, '#1f1c17'); R(5, 4, '#1f1c17')
  for (let x = 1; x <= 6; x++) R(x, 6, scarf)
  for (let x = 2; x <= 5; x++) R(x, 7, scarf)
  if (h & 1) R(1, 1, hair)
  if (h & 2) R(6, 2, hair)
}

const App = {
  data() {
    return {
      navItems: navOrder(),
      showShell: !hideNav(this.$route),
      userName: '访客',
      lv: 1,
      rankName: '见习画师',
      star: 0,
      pixel: 0,
      hasAuth: false,
      lampPct: 0,
      icoCoin: NAV_ICO.coin,
      icoGem: NAV_ICO.gem,
    }
  },
  computed: {
    starText() { return this.hasAuth ? Number(this.star).toLocaleString('en-US') : '—' },
    pixelText() { return this.hasAuth ? String(this.pixel) : '—' },
    lampSegs() { return Math.round(this.lampPct / 10) },
    stars() {
      const n = Math.min(3, Math.max(1, Math.floor(this.lv / 2)))
      return '★★★☆☆☆'.slice(0, n) + '☆☆☆'.slice(0, 3 - n)
    },
  },
  watch: {
    $route(to) {
      this.showShell = !hideNav(to)
      if (this.showShell) this.refreshCrew()
    },
  },
  methods: {
    isActive(it) {
      return normPath(this.$route.path).indexOf(it.path) === 0
    },
    readLamp() {
      try {
        const done = JSON.parse(localStorage.getItem('lw-comm-done') || '[]')
        this.lampPct = Math.min(100, Array.isArray(done) ? done.length * 10 : 0)
      } catch (e) { this.lampPct = 0 }
    },
    refreshCrew() {
      const n = readLS('lw-user', '')
      this.userName = n || '访客'
      this.hasAuth = !!authToken()
      const canvas = document.getElementById('crewAvCanvas')
      drawCrewAvatar(canvas, this.userName)
      this.readLamp()
      if (!this.hasAuth) { this.star = 0; this.pixel = 0; return }
      fetch('/api/coin', { headers: { Authorization: 'Bearer ' + authToken() }, cache: 'no-store' })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (!d) return
          if (d.loggedIn === false) return
          if (typeof d.star === 'number') this.star = d.star
          if (typeof d.pixel === 'number') this.pixel = d.pixel
        })
        .catch(() => {})
    },
    refreshLamp() { this.readLamp() },
  },
  mounted() {
    applyNavPosition()
    window.setNavOrder = () => { this.navItems = navOrder() }
    window.setNavPosition = applyNavPosition
    window.setNavStyle = () => {}
    this.refreshCrew()
    const self = this
    ;['lw-dust-changed', 'lw-wallet-changed', 'lw-auth-changed'].forEach((ev) => {
      window.addEventListener(ev, function () { self.refreshCrew() })
    })
    window.addEventListener('lw-commission-changed', function () { self.readLamp() })
  },
  template: `
    <div id="appShell">
      <header class="crewbar" id="crewbar" v-show="showShell">
        <div class="crew-main">
          <div class="crew-avatar"><canvas id="crewAvCanvas" width="8" height="8"></canvas></div>
          <div class="crew-who">
            <div class="crew-name">{{ userName }} <span class="crew-lv">Lv.{{ lv }}</span></div>
            <div class="crew-rank"><span class="stars">{{ stars }}</span> {{ rankName }} · 拾光号</div>
          </div>
          <div class="purse">
            <span class="purse-chip" title="星币"><span class="pc-ico" v-html="icoCoin"></span><b>{{ starText }}</b></span>
            <span class="purse-chip" title="像素币"><span class="pc-ico" v-html="icoGem"></span><b>{{ pixelText }}</b></span>
          </div>
        </div>
        <div class="lamp-row">
          <span class="lamp-lbl">主灯</span>
          <span class="lamp-segs"><i v-for="n in 10" :key="n" :class="{ on: n <= lampSegs }"></i></span>
          <span class="lamp-pct">{{ lampPct }}%</span>
        </div>
      </header>
      <div id="siteRoot">
        <router-view :key="$route.fullPath" />
      </div>
      <nav class="dock" id="appNav" v-show="showShell" aria-label="主导航">
        <router-link v-for="it in navItems" :key="it.path" :to="it.path" class="dock-item" :class="{ on: isActive(it) }">
          <span class="ico-wrap" v-html="it.svg" aria-hidden="true"></span>
          <span class="lab">{{ it.name }}</span>
          <span class="en">{{ it.en }}</span>
        </router-link>
      </nav>
    </div>
  `,
}

/* 底部导航切页音效：点哪个页面都响，不限画板。
   绑在容器上用事件委托，导航项是 v-for 渲染的，不需要逐个绑定。 */
document.addEventListener('pointerdown', (e) => {
  const link = e.target && e.target.closest ? e.target.closest('#appNav a') : null
  if (!link) return
  // 点当前页不响，避免原地点击也出声
  const cur = document.querySelector('#appNav a.router-link-active')
  if (cur && cur === link) return
  if (window.sfx) window.sfx('nav')
}, true)

// 暴露给视图用：视图里有些入口是 JS 动态挂的，没法直接写 <router-link>，
// 让它们能走 SPA 路由跳转，而不是 location.href 整页刷新
window.__lwRouter = router

/* 涂装解锁：供设置页判断某个主题是否还没解锁（价格与 /api/unlock 一致；已解锁列表由工坊同步到本地缓存） */
window.LWThemePrice = {
  sakura: { star: 200 }, sea: { star: 200 }, mint: { star: 240 }, sunset: { star: 280 },
  milktea: { star: 280 }, lavender: { star: 320 }, matcha: { star: 360 }, oat: { star: 400 },
  peach: { pixel: 4 }, mist: { pixel: 4 }, sepia: { pixel: 6 },
  midnight: { pixel: 4 }, 'ocean-night': { pixel: 6 }, ink: { pixel: 6 },
  'rose-night': { pixel: 8 }, 'forest-night': { pixel: 8 }, 'night-flight': { pixel: 10 }, charcoal: { pixel: 10 },
}
window.LWThemeLocked = function (id) {
  if (!window.LWThemePrice[id]) return false
  let owned = []
  try { owned = JSON.parse(localStorage.getItem('lw-owned-themes') || '[]') } catch (e) {}
  return !(Array.isArray(owned) && owned.indexOf(id) >= 0)
}

createApp(App).use(router).mount('#app')

/* 首屏画完之后再拉 qrcode / omggif（分享卡片 / 导出 GIF 才用得到），
   不跟首屏抢带宽。 */
setTimeout(function () {
  loadScript('/qrcode.js').catch(function () {})
  loadScript('/omggif.js').catch(function () {})
}, 2500)

/* ---------- 自绘像素图标 ----------
   Vue 是运行时编译的，v-for 渲染出来的 <i data-px> 要等 DOM 出来才有。
   与其在每个组件的 updated 钩子里调一次，不如在这里统一：
   路由一变、DOM 一变就扫一遍，没画过的补上（LWIcon 自己用
   data-px-done 记着，重复扫不会重画）。 */
function paintIcons(alsoEmoji) {
  if (!window.LWIcon) return
  /* emoji 替换要遍历整页文本节点，很费；只在切页时做一次。
     DOM 变动（列表刷新、卡片加载）只补画 data-px 图标 —— 那是一条 querySelectorAll。 */
  if (alsoEmoji !== false) {
    try { window.LWIcon.swapEmoji(document.body) } catch (e) {}
  }
  window.LWIcon.apply(document)
}
paintIcons()
router.afterEach(function () {
  // 换页后 DOM 才建好，等一帧再扫
  requestAnimationFrame(paintIcons)
  setTimeout(paintIcons, 120)
})
// 视图内部动态插内容（列表、弹层）时也能补上
try {
  new MutationObserver(function () {
    if (paintIcons._t) return
    paintIcons._t = setTimeout(function () {
      paintIcons._t = 0
      paintIcons(false)
    }, 300)
  }).observe(document.body, { childList: true, subtree: true })
} catch (e) {}

window.lwPaintIcons = function () { paintIcons(true) }
