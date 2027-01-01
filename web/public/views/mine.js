import '../pl-v2-ensure.js'  /* 设计语言 V2 样式自愈：旧 HTML 缺 V2 的 link 时补上 */
// 我的：签到 + 创作数据 + 我的作品
// 身份就是登录账号（令牌），作品归属靠账号 uid。
import { mineStyles } from './mine/mine-styles.js'
import { mineTemplate } from './mine/mine-template.js'
import { workshopStyles } from './mine/mine-workshop-styles.js'
import { mountWorkshopExtras } from './mine/workshop-extras.js'

/* 纯字面量、全程只读的常量放在模块级即可，不必塞进 mounted()。 */
const PAGE = 24
const CLAIM_KEY = 'paintClaim'

/** 签到连续天数对应的徽章 */
const MEDALS = [
 { need: 1, ico: '<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"> <path d="M11 1h2v4h-2zm0 22h2v-4h-2zM9 5h2v4H9zm0 14h2v-4H9zm4-14h2v4h-2zm0 14h2v-4h-2zM5 9h4v2H5zm14 0h-4v2h4zM1 11h4v2H1zm22 0h-4v2h4zM5 13h4v2H5zm14 0h-4v2h4zm0-12h2v6h-2z"/> <path d="M17 3h6v2h-6zM3 17h2v2H3zm-2 2h2v2H1zm2 2h2v2H3zm2-2h2v2H5z"/></svg>', name: '启程' },
 { need: 3, ico: '<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"> <path d="M9 2h2v4H9zM7 6h2v2H7zM5 8h2v2H5zm8 2h2v2h-2zm2-2h2v2h-2zm2 2h2v2h-2zm2 2h2v6h-2zM3 10h2v8H3zm8-4h2v4h-2zm6 12h2v2h-2zM7 20h10v2H7zm-2-2h2v2H5zm4-2h6v4H9z"/> <path d="M11 14h2v3h-2z"/></svg>', name: '连续 3 天' },
 { need: 7, ico: '<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M5 20H8V22H3V16H5V20ZM21 22H16V20H19V16H21V22ZM10 20H8V18H10V20ZM16 20H14V18H16V20ZM14 18H10V16H14V18ZM7 16H5V13H7V16ZM19 16H17V13H19V16ZM5 13H3V11H5V13ZM21 13H19V11H21V13ZM9 9H3V11H1V7H9V9ZM23 11H21V9H15V7H23V11ZM11 7H9V3H11V7ZM15 7H13V3H15V7ZM13 3H11V1H13V3Z"/></svg>', name: '连续 7 天' },
 { need: 30, ico: '<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"> <path d="M7 1h10v2H7zM5 3h2v2H5zm12 0h2v2h-2zm2 2h2v2h-2zm0 8h2v2h-2zm-2 2h2v2h-2zm-2 2h2v2h-2zm-2 2h2v2h-2zm-2 2h2v2h-2zm-2-2h2v2H9zm-2-2h2v2H7zm-2-2h2v2H5zm-2-2h2v2H3zm0-8h2v2H3zM1 7h2v6H1zm20 0h2v6h-2zM3 9h18v2H3zm6-6h2v3H9zM7 6h2v3H7zm8 0h2v3h-2zm-8 5h2v2H7zm2 2h2v3H9zm2 3h2v3h-2zm2-3h2v3h-2zm2-2h2v2h-2zm-2-8h2v3h-2z"/></svg>', name: '连续 30 天' },
 { need: 100, ico: '<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"> <path d="M3 3h2v12H3zm16 0h2v12h-2zm-8 0h2v2h-2zM9 5h2v2H9zM5 5h2v2H5z"/> <path d="M3 3h2v2H3zm4 4h2v2H7zm6-2h2v2h-2zm2 2h2v2h-2zm2-2h2v2h-2zM5 15h14v2H5zm-2 4h18v2H3z"/></svg>', name: '连续 100 天' },
]

/** 页面上几张卡片的 id（按顺序） */
const CARDS = ['signCard', 'statCard', 'linkCard', 'mineCard', 'likedCard', 'favCard']

export default {
  title: '工坊',
  css: mineStyles + String.fromCharCode(10) + workshopStyles,
  template: mineTemplate,
  mounted() {
    setTimeout(function () { mountWorkshopExtras() }, 0)
      /* 主页式排布：直接挪 DOM（CSS order 在这页没生效，靠这个保证顺序）
         目标：头像/名字 → 数据行 → 签到 → 常去的地方 → 作品 */
      try {
        const wrap = document.querySelector('.mine-wrap')
        const stat = document.getElementById('statCard')
        const sign = document.getElementById('signCard')
        const link = document.getElementById('linkCard')
        const works = document.getElementById('mineCard')
        if (wrap && stat && sign && stat.parentNode === wrap) {
          wrap.insertBefore(stat, sign)
        }
        if (wrap && link && works && link.parentNode === wrap) {
          wrap.insertBefore(link, works)
        }
        // 两个大按钮放到最底下（导航上面）
        const liked = document.getElementById('likedSlot')
        const tail = liked || works
        ;['cloudhu-btn', 'portal-btn'].forEach((cls) => {
          const el = wrap && wrap.querySelector('.' + cls)
          if (el && tail && tail.parentNode === wrap) wrap.insertBefore(el, tail.nextSibling)
        })
      } catch (e) {}

    const $ = (id) => document.getElementById(id)

    /* 账本来自服务端。启动时 dust 模块已经静默拉过一次了，
       这里只在「那次没拿到」时才补拉一次 —— 以前是无条件拉，
       于是每切一次「我的」页就多一个 /api/dust 请求。 */
    if (window.dust && window.dust.refresh) {
      if (window.dust.isServer && window.dust.isServer()) {
        /* 必须延到下一帧：renderSign 会读 MEDALS，那是 mounted 后面
           才声明的 const，同步调用会撞上 TDZ
           （Cannot access 'MEDALS' before initialization）。 */
        setTimeout(function () {
          renderDustBalance()
          renderSign()
        }, 0)
      } else {
        window.dust.refresh().then(function () {
          renderDustBalance()
          renderSign()
        })
      }
    }
    // 社区赠送像素币后回到本页时，余额要跟着变
    const onDust = function () {
      renderDustBalance()
      renderSign()
    }
    window.addEventListener('lw-mail-claimed', function () {
      // 附件被领走了，待领数变了，角标要真的重算
      try {
        const store = window.__lwCache
        if (store) delete store.mailBadge
      } catch (e) {}
      onDust()
    })
    window.addEventListener('lw-achieve-changed', function () {
      // 成就真的变了，这里要重新算，不能用缓存
      try {
        const store = window.__lwCache
        if (store) delete store.achBadge
      } catch (e) {}
      loadAchBadge()
    })
    // 领完每日任务，像素币变了，角标要重新算（强制绕过缓存）
    window.addEventListener('lw-dust-changed', function () {
      loadTaskBadge(true)
    })
    // 收发私信后未读数会变
    window.addEventListener('lw-chat-changed', function () {
      loadChatBadge(true)
    })
    window.addEventListener('lw-dust-changed', onDust)
    window.addEventListener('lw-auth-changed', onDust)

    /* 余额会变：签到、领任务、送像素币、领附件、领成就奖励都会改。
       订阅账本，变了就重画 —— 以前只有「我的」页在 mounted 里读一次，
       在别处领了像素币再切回来，数字还是老的，非得整页刷新。 */
    if (window.dust && window.dust.onChange) {
      window.dust.onChange(function () {
        renderDustBalance()
        renderSign()
      })
    }

    /* ---------- 过滤页模式 ----------
       /mine          完整面板（签到 + 数据 + 快捷入口 + 作品预览）
       /mine/works    只显示「我的作品」的过滤页
       /mine/gifted   只显示「我送出的像素币」的过滤页
       /mine/fav      只显示「我的收藏」的过滤页 */
    const path = location.pathname.replace(/\/+$/, '')
    const MODE = path.endsWith('/works')
      ? 'works'
      : path.endsWith('/gifted')
        ? 'gifted'
        : path.endsWith('/fav')
          ? 'fav'
          : 'home'

    /* ---------- 主页三个标签：作品 / 点赞 / 收藏 ----------
       三份网格一开始就都在 DOM 里（#mineGrid / #likedGrid / #favGrid），
       点标签只切显隐：不改 URL、不 push 路由、不重建视图。
       数据仍然走原来那两个加载函数（loadLiked / loadFavs），
       点第一次时拉一次，之后来回切不再发请求。 */
    const TABS = { works: 'mineTabWorks', liked: 'mineTabLiked', fav: 'mineTabFav' }
    let mineTab = 'works'
    let likedLoaded = false
    let favLoaded = false

    /* 只改标签的选中态，不动网格 */
    function markTabs(tab) {
      Object.keys(TABS).forEach((k) => {
        const b = $(TABS[k])
        if (!b) return
        const on = k === tab
        b.classList.toggle('on', on)
        b.setAttribute('aria-selected', on ? 'true' : 'false')
      })
    }

    /* 切到某个标签：显示它的网格、隐藏另外两个，需要时补拉一次列表 */
    function paintTab(tab) {
      mineTab = TABS[tab] ? tab : 'works'
      markTabs(mineTab)
      const show = (id, on) => {
        const el = $(id)
        if (el) el.hidden = !on
      }
      /* 作品：主页只要作品墙（#mineGrid / #mineEmpty）。
         #mineCard 是那张带筛选和刷新的工具栏，只在 /mine/works 里出现。 */
      show('mineGrid', mineTab === 'works')
      show('mineEmpty', mineTab === 'works')
      show('likedCard', mineTab === 'liked')
      show('favCard', mineTab === 'fav')
      /* 懒加载：第一次点开才请求，跟子页用的是同一个函数，没有第二套请求 */
      if (mineTab === 'liked' && !likedLoaded) {
        likedLoaded = true
        loadLiked()
      } else if (mineTab === 'fav' && !favLoaded) {
        favLoaded = true
        loadFavs()
      }
    }

        function applyMode() {
      const back = $('mineBack')
      const nav = $('mineTabs')
      if (MODE === 'home') {
        if (back) back.hidden = true
        if (nav) nav.hidden = false
        CARDS.forEach((id) => {
          const el = $(id)
          if (!el) return
          /* 点赞 / 收藏两块由 paintTab 管显隐，这里不碰 */
          if (id === 'likedCard' || id === 'favCard') return
          /* 主页不显示「我的画」那张工具栏（最底部太长），
             但作品墙 #mineGrid 照常在，由标签切换决定露不露 */
          el.hidden = id === 'mineCard'
        })
        paintTab(mineTab)
        return
      }
      /* 过滤页（/mine/works、/mine/gifted、/mine/fav）仍然整页单独打开：
         只留对应的一块，并显示返回入口。
         标签只在主页有意义，过滤页把它藏起来，免得同一页出现两套「我在哪」 */
      if (back) back.hidden = false
      if (nav) nav.hidden = true
      markTabs(MODE === 'works' ? 'works' : MODE === 'fav' ? 'fav' : 'liked')
      likedLoaded = MODE === 'gifted'
      favLoaded = MODE === 'fav'
      const modeCard = MODE === 'works' ? 'mineCard' : MODE === 'fav' ? 'favCard' : 'likedCard'
      CARDS.forEach((id) => {
        const el = $(id)
        if (!el) return
        el.hidden = id !== modeCard
      })
      // 过滤页需要这一块，主页不需要
      if (MODE === 'gifted' && !document.getElementById('likedCard')) {
        const slot = $('likedSlot')
        if (slot) {
          slot.innerHTML =
            '<div class="m-card" id="likedCard">\n' +
 ' <div class="m-card-title"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M11 1h2v4h-2zm0 22h2v-4h-2zM9 5h2v4H9zm0 14h2v-4H9zm4-14h2v4h-2zm0 14h2v-4h-2zM5 9h4v2H5zm14 0h-4v2h4zM1 11h4v2H1zm22 0h-4v2h4zM5 13h4v2H5zm14 0h-4v2h4zm0-12h2v6h-2z"/><path d="M17 3h6v2h-6zM3 17h2v2H3zm-2 2h2v2H1zm2 2h2v2H3zm2-2h2v2H5z"/></svg> 送过像素币的画<span class="m-tip" id="likedTip"></span></div>\n' +
            '      <div class="mine-grid" id="likedGrid"></div>\n' +
            '      <div id="likedEmpty"></div>\n' +
            '    </div>'
        }
      }
      if (MODE === 'fav' && !document.getElementById('favCard')) {
        const slot = $('likedSlot')
        if (slot) {
          slot.innerHTML =
            '<div class="m-card" id="favCard">\n' +
 ' <div class="m-card-title"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M5 20H8V22H3V16H5V20ZM21 22H16V20H19V16H21V22ZM10 20H8V18H10V20ZM16 20H14V18H16V20ZM14 18H10V16H14V18ZM7 16H5V13H7V16ZM19 16H17V13H19V16ZM5 13H3V11H5V13ZM21 13H19V11H21V13ZM9 9H3V11H1V7H9V9ZM23 11H21V9H15V7H23V11ZM11 7H9V3H11V7ZM15 7H13V3H15V7ZM13 3H11V1H13V3Z"/></svg> 我的收藏<span class="m-tip" id="favTip"></span></div>\n' +
            '      <div class="mine-grid" id="favGrid"></div>\n' +
            '      <div id="favEmpty"></div>\n' +
            '    </div>'
        }
      }
      // 过滤页的标题挂在各自卡片上（头部已改为头像+账号名，不再有页面级标题）
      const titleMap = {
        works: ['我的作品', '这里只显示你自己发布的作品', 'mineTip'],
        gifted: ['送出的像素币', '你送过像素币的作品都在这里', 'likedTip'],
 fav: ['我的收藏', '在社区作品页点 就能收藏', 'favTip'],
      }
      const tm = titleMap[MODE]
      if (tm) {
        const tip = $(tm[2])
        if (tip) tip.textContent = tm[1]
      }
    }
    let toastTimer = null
    function toast(msg) {
      const el = $('toast')
      if (!el) return
      el.textContent = msg
      el.classList.add('show')
      clearTimeout(toastTimer)
      toastTimer = setTimeout(() => el.classList.remove('show'), 2200)
    }

    /* ---------- 头部：头像 + 用户名 ---------- */
    function renderHeroName() {
      const el = $('meName')
      const sub = $('meHeroSub')
      if (!el) return
      let name = ''
      try {
        name = localStorage.getItem('lw-user') || ''
      } catch (e) {}
      el.textContent = name || '未登录'
      el.classList.toggle('guest', !name)
      if (sub) {
        sub.textContent = name ? '点击头像可以重新画' : '登录后同步像素币与成就'
      }
    }
    window.addEventListener('lw-auth-changed', renderHeroName)

    /* ---------- 简介 ---------- */
    function renderBio() {
      const el = $('meBio')
      if (!el) return
      let t = ''
      try {
        t = localStorage.getItem('lw-token') || ''
      } catch (e) {}
      if (!t) {
        el.textContent = '登录后可写简介'
        el.classList.add('empty')
        return
      }
      el.textContent = '读取中…'
      el.classList.remove('empty')
      /* 简介只跟登录状态有关，不会因为切了页面就变，读一次就够。
         改了简介会派发 lw-bio-changed，那时再作废缓存。
         注意 cached() 命中缓存时不会执行回调，所以必须自己判断：
         只在回调里写文字的话，第二次进这一页就永远停在「读取中…」。 */
      const BC = window.LWCache || {}
      const paintBio = (d) => {
        if (!d || !d.loggedIn) {
          el.textContent = '登录后可写简介'
          el.classList.add('empty')
          return
        }
        const bb = (d.bio || '').trim()
        el.textContent = bb || '点此写简介'
        el.classList.toggle('empty', !bb)
      }
      const fetching = BC.cached('bio', () => {
        fetch('/api/auth', { headers: { Authorization: 'Bearer ' + t }, cache: 'no-store' })
          .then((r) => (r.ok ? r.json() : null))
          .then((d) => {
            if (!d) {
              // 失败就把占位清掉，下次进来还能重试（不然缓存里永远是个 null）
              BC.drop('bio')
              el.textContent = '点此写简介'
              el.classList.add('empty')
              return
            }
            BC.put('bio', d)
            paintBio(d)
          })
          .catch(() => {
            BC.drop('bio')
            el.textContent = '点此写简介'
            el.classList.add('empty')
          })
      })
      // 命中缓存：直接用缓存里的重画，别让「读取中…」挂在那儿
      if (!fetching) {
        const box = BC.get('bio')
        if (box) paintBio(box)
        else {
          // 缓存是个空占位（上次请求还没回来或失败了）：主动再取一次
          BC.drop('bio')
          renderBio()
        }
      }
    }
    window.addEventListener('lw-bio-changed', () => {
      try {
        const store = window.__lwCache
        if (store) delete store.bio
      } catch (e) {}
      renderBio()
    })
    const bioEl = $('meBio')
    if (bioEl) {
      bioEl.addEventListener('click', () => {
        if (window.sfx) window.sfx('tap')
        /* 用路由跳转，不要 location.href。
           整页刷新会把 Vue、全部视图脚本和 Service Worker 重新拉一遍，
           点一下简介要等一两秒才出来；走 router 就是切个视图。 */
        if (window.__lwRouter) {
          window.__lwRouter.push('/intro')
        } else {
          location.href = '/intro'
        }
      })
    }

    /* ---------- 头像渲染 ----------
       头像按 uid 索引，而本机只存了用户名（令牌是签名串，解不出 uid），
       所以直接问服务端要「我的 uid + 我的像素」，顺带把 uid 记进缓存，
       之后社区列表里看到自己的作品也能对上号。 */
    function renderMyAvatar() {
      const cv = $('meAvCanvas')
      const A = window.LWAvatar
      if (!cv || !A) return
      let t = ''
      try {
        t = localStorage.getItem('lw-token') || ''
      } catch (e) {}
      if (!t) {
        A.draw(cv, 'anon', 72)
        return
      }
      A.draw(cv, 'anon', 72)
      /* 自己的 uid 和头像不怎么会变，进这一页读一次就够。
         画完把 uid 记住，下次先用它画，再决定要不要更新。 */
      const MC = window.LWCache || {}
      const known = MC.get('meUid') || (localStorage.getItem('lw-uid') || '')
      if (known) A.draw(cv, known, 72)
      if (MC.cached('meAvatar', () => {
        fetch('/api/avatar', { headers: { Authorization: 'Bearer ' + t }, cache: 'no-store' })
          .then((r) => (r.ok ? r.json() : null))
          .then((d) => {
            if (!d || !d.ok) return
            MC.put('meAvatar', d)
            if (d.uid) {
              MC.put('meUid', d.uid)
              try {
                localStorage.setItem('lw-uid', d.uid)
              } catch (e) {}
            }
            if (d.uid) A.put(d.uid, d.pixels || null)
            A.draw(cv, d.uid || 'anon', 72)
          })
          .catch(() => {})
      })) {
        /* 第一次，正在读 */
      } else {
        const box = MC.get('meAvatar')
        if (box && box.uid) A.draw(cv, box.uid, 72)
      }
    }
    window.addEventListener('lw-avatar-changed', renderMyAvatar)

    /* ---------- 签到（只走服务端，必须登录） ---------- */
    // 达成里程碑时额外奖励「等于里程碑天数」的像素币
        /* 像素币余额：签到、送出后都要刷新 */
    function renderDustBalance() {
      const el = $('dustNum')
      if (!el || !window.dust) return
      el.innerHTML = window.dust.balance() + '<small>个</small>'
      const sent = $('lnkLiked')
      if (sent) sent.textContent = window.dust.giftedCount()
      // 别人送像素币到自己的画上会进账，这里显示累计收到多少
      const gotEl = $('dustGot')
      if (gotEl) {
        const got = window.dust.received ? window.dust.received() : 0
        gotEl.hidden = !got
        gotEl.textContent = got ? '累计收到 ' + got : ''
      }
    }

    /* 登录用户的签到状态来自服务端账本 */
    function serverSign() {
      return window.dust ? window.dust.signState() : null
    }

    function renderSign() {
      const sv = serverSign()
      if (!sv) {
        // 未登录：签到入口直接引导登录
        $('signStreak').textContent = '—'
        $('signTotal').textContent = '—'
        const b0 = $('signBtn')
        b0.textContent = '登录后就能报到'
        b0.classList.remove('done')
        $('signWeek').innerHTML = ''
        $('medals').innerHTML = ''
        $('signTip').textContent = '需要登录'
        return
      }
      const signed = sv.signed
      const streak = sv.streak
      const totalDays = sv.total
      $('signStreak').textContent = streak
      $('signTotal').textContent = totalDays
      const btn = $('signBtn')
      btn.textContent = signed ? '今日已签' : '签到'
      btn.classList.toggle('done', signed)

      // 最近 7 天：服务端账本只存累计天数与连续天数，不存逐日明细，
      // 所以这里用连续天数画一条进度带，不伪造逐日打点。
      const week = $('signWeek')
      week.innerHTML = ''
      const names = ['日', '一', '二', '三', '四', '五', '六']
      for (let i = 6; i >= 0; i--) {
        const d = new Date()
        d.setDate(d.getDate() - i)
        const cell = document.createElement('div')
        cell.className = 'sign-day'
        const dot = document.createElement('div')
        // 今天已签、或处于当前连续区间内的日子才算亮
        const inStreak = i < streak
        dot.className = 'sign-dot' + (inStreak ? ' on' : '') + (i === 0 ? ' today' : '')
 dot.textContent = inStreak ? '' : ''
        const lab = document.createElement('div')
        lab.className = 'sign-lab'
        lab.textContent = i === 0 ? '今天' : names[d.getDay()]
        cell.append(dot, lab)
        week.appendChild(cell)
      }
      /* 7 天带依次亮起来，今天是最后一格。
         从最早一天往今天数，像进度推过来；今天那格再单独弹一下。 */
      try {
        if (window.LWAnim) {
          window.LWAnim.stagger(week)
          const today = week.lastElementChild
          if (today && signed) {
            setTimeout(function () {
              window.LWAnim.pop(today.querySelector('.sign-dot') || today)
            }, 420)
          }
        }
      } catch (e) {}

      // 徽章
      const box = $('medals')
      box.innerHTML = ''
      MEDALS.forEach((m) => {
        const got = streak >= m.need
        const el = document.createElement('span')
        el.className = 'medal' + (got ? ' got' : '')
        el.innerHTML = m.ico + ' ' + m.name
        box.appendChild(el)
      })
      /* 刚够到的徽章弹一下，让「又解锁一个」这件事被看见 */
      try {
        if (window.LWAnim) {
          const got = box.querySelectorAll('.medal.got')
          if (got.length) window.LWAnim.bounce(got[got.length - 1])
        }
      } catch (e) {}
      $('signTip').textContent = '已同步到账号'
      renderDustBalance()
    }

    $('signBtn').addEventListener('click', () => {
      // 签到是互动行为，必须登录；未登录直接去登录页。
      // 按钮上已经写着「登录后就能报到」，这里再弹一句「报到得先登录」
      // 属于废话，还长得像报错 —— 直接跳转就够了。
      if (!window.dust || !window.dust.logged()) {
        if (window.sfx) window.sfx('no')
        setTimeout(() => {
          location.href = '/login'
        }, 300)
        return
      }

      window.dust.sign().then((d) => {
        /* 连点两下：上一单还在路上。这不是失败，不要弹「没签上」。 */
        if (!d || d.busy) return
        if (d.needLogin) {
          toast('登录状态已失效，请重新登录')
          setTimeout(() => {
            location.href = '/login'
          }, 700)
          return
        }
        /* 服务端说今天已经签过：把按钮/天数同步一下就好。
           以前这里会弹「今天已经签过啦」，点一下按钮就挨一句提示，
           用户以为出错了 —— 已签是正常状态，不该当成错误提示。 */
        if (d.already) {
          renderDustBalance()
          renderSign()
          return
        }
        /* 服务端没给 ok 就不要再走成功分支了。
           令牌过期时以前会落到下面，streak 是 undefined，
           于是弹出一句「报到成功，连着第 undefined 天」。 */
        if (!d.ok) {
          toast('签到没成功，稍后再试')
          return
        }
        renderDustBalance()
        renderSign()
        // 签到也会解锁「签到常客」这类成就
        if (window.achSync) window.achSync()
        if (window.sfx) window.sfx(d.streak > 1 ? 'streak' : 'coin')
        if (d.bonus) {
 toast('达成连续 ' + d.streak + ' 天！额外获得 ' + d.bonus + ' 个像素币 ')
          return
        }
        const hit = MEDALS.find((m) => m.need === d.streak)
        toast(hit ? '获得徽章 ' + hit.ico + ' ' + hit.name + '！' : '报到成功，连着第 ' + d.streak + ' 天')
      })
    })

    /* 私信未读数角标：只有真正的好友会话才计。同样只在这台设备第一次看时请求。 */
    function loadChatBadge(force) {
      const el = $('lnkChat')
      if (!el) return
      let t = ''
      try {
        t = localStorage.getItem('lw-token') || ''
      } catch (e) {}
      if (!t) {
        el.textContent = ''
        return
      }
      const C = window.LWCache || {}
      const apply = (d) => {
        if (!d || !d.ok) return
        const n = (d.list || []).reduce((a, r) => a + (Number(r.unread) || 0), 0)
        el.textContent = n > 0 ? (n > 99 ? '99+' : String(n)) : ''
        C.put('chatBadge', d)
      }
      const go = () => {
        fetch('/api/chat?type=list', { headers: { Authorization: 'Bearer ' + t }, cache: 'no-store' })
          .then((r) => (r.status === 401 ? null : r.json()))
          .then(apply)
          .catch(() => {})
      }
      if (force) {
        C.drop('chatBadge')
        go()
        return
      }
      if (!C.cached('chatBadge', go)) {
        const d = C.get('chatBadge')
        if (d) apply(d)
      }
    }

    /* 每日任务角标：显示「还有几个能领」。
       角标以前每次进「我的」都请求一次，切几轮页面就多打几次接口。
       现在只在这台设备第一次看时请求，之后用缓存；领了任务
       （lw-dust-changed）会主动作废缓存重新拉。 */
    function loadTaskBadge(force) {
      const el = $('lnkTask')
      if (!el) return
      let t = ''
      try {
        t = localStorage.getItem('lw-token') || ''
      } catch (e) {}
      if (!t) {
        el.textContent = ''
        return
      }
      const C = window.LWCache || {}
      const apply = (d) => {
        if (!d || !d.ok) return
        el.textContent = d.claimable > 0 ? String(d.claimable) : ''
        C.put('taskBadge', d)
      }
      if (!force) {
        const hit = C.cached('taskBadge', () => {
          fetch('/api/dailytask', { headers: { Authorization: 'Bearer ' + t }, cache: 'no-store' })
            .then((r) => (r.status === 401 ? null : r.json()))
            .then(apply)
            .catch(() => {})
        })
        if (!hit) {
          const d = C.get('taskBadge')
          if (d) apply(d)
        }
        return
      }
      C.drop('taskBadge')
      fetch('/api/dailytask', { headers: { Authorization: 'Bearer ' + t }, cache: 'no-store' })
        .then((r) => (r.status === 401 ? null : r.json()))
        .then(apply)
        .catch(() => {})
    }

    /* 成就解锁数：只对登录用户请求 */
    function loadAchBadge() {
      const el = $('lnkAch')
      if (!el) return
      let t = ''
      try {
        t = localStorage.getItem('lw-token') || ''
      } catch (e) {}
      if (!t) {
        el.textContent = ''
        return
      }
      // 静默同步：只更新角标，不在这里弹提示
      const show = (d) => {
        if (!d || !d.ok) return
        el.textContent = d.total ? d.unlocked + '/' + d.total : ''
      }
      const AC2 = window.LWCache || {}
      if (AC2.cached('achBadge', () => {
        if (window.achSync) window.achSync({ silent: true, then: show })
        else
          fetch('/api/achieve', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t },
            body: JSON.stringify({ action: 'sync' }),
            cache: 'no-store',
          })
            .then((r) => (r.status === 401 ? null : r.json()))
            .then((d) => {
              AC2.put('achBadge', d)
              show(d)
            })
            .catch(() => {})
      })) {
        /* 第一次，正在同步 */
      } else {
        const box = AC2.get('achBadge')
        if (box) show(box)
      }
    }

    /* 信箱待领附件数：只对登录用户请求 */
    function loadMailBadge() {
      const el = $('lnkMail')
      if (!el) return
      let t = ''
      try {
        t = localStorage.getItem('lw-token') || ''
      } catch (e) {}
      if (!t) {
        el.textContent = ''
        return
      }
      const MLC = window.LWCache || {}
      const paintBadge = (d) => {
        if (!d || !d.ok) return
        el.textContent = d.claimable ? String(d.claimable) : ''
        /* 有未领的信时给整个入口一圈呼吸光晕，比单纯一个数字角标更容易注意到 */
        try {
          if (window.LWFx) {
            const link = el.closest ? el.closest('.m-link') : null
            if (link) window.LWFx.unread(link, !!d.claimable)
          }
        } catch (e) {}
      }
      if (MLC.cached('mailBadge', () => {
        fetch('/api/mail', { headers: { Authorization: 'Bearer ' + t }, cache: 'no-store' })
          .then((r) => (r.status === 401 ? null : r.json()))
          .then((d) => {
            MLC.put('mailBadge', d)
            paintBadge(d)
          })
          .catch(() => {})
      })) {
        /* 第一次，正在读 */
      } else {
        paintBadge(MLC.get('mailBadge'))
      }
    }

    /* ---------- 创作数据 ---------- */
    function fmt(n) {
      n = Number(n) || 0
      if (n >= 10000) return (n / 10000).toFixed(1) + '万'
      return String(n)
    }
    function renderStats(st) {
      const grid = $('statGrid')
      grid.innerHTML = ''
      const items = [
        { n: st.works, lab: '发布作品' },
        { n: st.likes, lab: '收到的像素币' },
        /* 原来是「绘制格数」＝历史累计，只涨不掉，当不了进度看。
           改成今日绘制格子数；顺带把今天发了几幅也带出来（0 幅就写「今天还没画」）。 */
        {
          n: st.cellsToday != null ? st.cellsToday : st.cells,
          lab: st.worksToday ? '今日绘制格子数' : '今日还没画',
        },
        { n: st.days, lab: '创作天数' },
      ]
      items.forEach((it) => {
        const d = document.createElement('div')
        d.className = 'stat'
        d.innerHTML = '<div class="stat-num">' + fmt(it.n) + '</div><div class="stat-lab">' + it.lab + '</div>'
        grid.appendChild(d)
      })

      /* 等级条：用已有统计现算一个「小镇等级」，不改后端也不影响别的逻辑。
         成就数这里拿不到（要另开接口），所以只用前三项，权重见 lw-deco.js。 */
      try {
        const host = $('lvBarHost')
        if (host && window.LWDeco && window.LWDeco.levelBar) {
          host.innerHTML = ''
          host.appendChild(
            window.LWDeco.levelBar({
              works: Number(st.works) || 0,
              days: Number(st.days) || 0,
              dust: Number(st.likes) || 0,
              ach: 0,
            })
          )
        }
      } catch (e) {}

      // 尺寸分布
      const sc = st.sizeCount || {}
      const total = (sc['16'] || 0) + (sc['32'] || 0) + (sc['64'] || 0)
      const bars = $('sizeBars')
      if (total > 0) {
        bars.hidden = false
        bars.innerHTML = ''
        ;[
          [16, '16×16'],
          [32, '32×32'],
          [64, '64×64'],
        ].forEach(([k, label]) => {
          const v = sc[k] || 0
          const row = document.createElement('div')
          row.className = 'size-bar'
          row.innerHTML =
            '<span class="sb-lab">' + label + '</span>' +
            '<span class="sb-track"><span class="sb-fill" style="width:' + (total ? (v / total) * 100 : 0) + '%"></span></span>' +
            '<span class="sb-num">' + v + '</span>'
          bars.appendChild(row)
        })
      }

      // 最受欢迎的作品
      const best = $('bestWork')
      if (st.best && st.best.workName) {
        best.hidden = false
        best.innerHTML =
 ' 收到的像素币最多：<b>' + escapeHtml(st.best.workName) + '</b> · ' + (st.best.likes || 0) + ' 份像素币'
      }
    }

    function renderStatError(msg) {
      $('statGrid').innerHTML =
        '<div class="m-empty">' + msg + '</div>'
    }

    /* ---------- 我的作品 ---------- */
    function paintThumb(canvas, pixels, size) {
      /* 统一走 LWThumb。这里用 fill 模式：让画布铺满格子宽度。
         整数倍缩放虽然不会切出白条纹，但 16×16 最大能到 80px、
         64×64 只能到 64px，两种画摆在一排就一大一小。 */
      if (window.LWThumb) {
        window.LWThumb.draw(canvas, pixels, size, { fill: true })
        return
      }
      /* 兜底路径（LWThumb 没加载时）：背板用 1:1，靠 CSS 的 pixelated 放大。
         原来写成 n*dpr，但这里没有配套设置 CSS 尺寸，
         背板与显示宽度不是整数倍关系，会切出白条纹。 */
      const n = size === 32 || size === 64 ? size : 16
      canvas.width = n
      canvas.height = n
      const c = canvas.getContext('2d')
      c.fillStyle = '#ffffff'
      c.fillRect(0, 0, n, n)
      for (let y = 0; y < n; y++) {
        for (let x = 0; x < n; x++) {
          const p = pixels && pixels[y * n + x]
          if (!Array.isArray(p) || p.length < 3) continue
          c.fillStyle = 'rgb(' + p[0] + ',' + p[1] + ',' + p[2] + ')'
          c.fillRect(x, y, 1, 1)
        }
      }
    }
    function escapeHtml(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, (m) =>
        ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])
      )
    }

    /* 一次性迁移：认领码时代的老作品。
       当年认领码的明文存在 localStorage.paintClaim，作品上只存它的哈希。
       认领码功能下线后老作品成了孤儿，作品数和绘制格数都不计入。
       这里把浏览器里还留着的那串码交给服务端做一次哈希匹配，
       对上的老作品就归到当前账号；服务端确认收完就把本地这串码删掉。 */
        async function tryClaimMigrate(token) {
      let code = ''
      try {
        code = localStorage.getItem(CLAIM_KEY) || ''
      } catch (e) {}
      if (!code) return 0
      try {
        const res = await fetch('/api/mine', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
          body: JSON.stringify({ action: 'migrate-claim', code }),
        })
        const d = await res.json().catch(() => ({}))
        if (!d || !d.ok) return 0
        // 不管有没有收到作品，都把这串码删掉：迁移是一次性的，
        // 留着只会让每次进页面都白跑一遍哈希
        try {
          localStorage.removeItem(CLAIM_KEY)
        } catch (e) {}
        if (d.moved > 0) {
          if (window.sfx) window.sfx('coin')
          if (window.toast) window.toast('找回了 ' + d.moved + ' 幅以前发布的作品，已计入创作数据')
          else console.log('[claim] 找回 ' + d.moved + ' 幅老作品')
        }
        return d.moved || 0
      } catch (e) {
        return 0
      }
    }

    async function loadMine() {
      let token = ''
      try {
        token = localStorage.getItem('lw-token') || ''
      } catch (e) {}
      if (!token) {
        $('mineEmpty').innerHTML =
          '登录后就能看到你发布的作品。<br /><a href="/login">去登录 / 注册</a>'
        $('mineTip').textContent = '需要登录'
        renderStatError('需要登录')
        $('mineGrid').innerHTML = ''
        return
      }
      const headers = { 'Content-Type': 'application/json' }
      if (token) headers.Authorization = 'Bearer ' + token
      // 先迁移再统计，否则这一次的数字还是不含老作品
      await tryClaimMigrate(token)
      try {
        const res = await fetch('/api/mine', {
          method: 'POST',
          headers,
          body: JSON.stringify({ token, action: 'stats' }),
        })
        const d1 = await res.json().catch(() => ({}))
        const res2 = await fetch('/api/mine', {
          method: 'POST',
          headers,
          body: JSON.stringify({ token, action: 'list' }),
        })
        const d2 = await res2.json().catch(() => ({}))
        const box = { stats: d1.stats || null, works: (d2 && d2.works) || [] }
        C.put('mine', box)
        paintMine(box)
      } catch (e) {
        renderStatError('加载失败，请检查网络')
      }
    }

    /* 只负责把数据画出来，不发请求 —— 切页面回来时用缓存走这一段。 */
    function paintMine(box) {
      if (!box) return
      if (box.stats) renderStats(box.stats)
      else renderStatError('加载失败，请检查网络')
      allWorks = box.works || []
      $('lnkWorks').textContent = allWorks.length
      $('mineTip').textContent = allWorks.length ? allWorks.length + ' 件' : ''
      renderMineFilter()
      renderMineWorks(true)
    }

    /* ---------- 我的作品：完整列表 + 尺寸筛选 + 分页 ---------- */
    let allWorks = []
    let mineSizeFilter = 'all'
        let shownCount = PAGE

    function renderMineFilter() {
      const box = $('mineFilter')
      const chips = $('mineChips')
      if (!box || !chips) return
      if (!allWorks.length) {
        box.hidden = true
        return
      }
      box.hidden = false
      const counts = { all: allWorks.length, 16: 0, 32: 0, 64: 0 }
      allWorks.forEach((w) => {
        const s = w.size === 32 || w.size === 64 ? w.size : 16
        counts[s] = (counts[s] || 0) + 1
      })
      chips.innerHTML = ''
      const opts = [
        ['all', '全部'],
        ['16', '16×16'],
        ['32', '32×32'],
        ['64', '64×64'],
      ]
      opts.forEach(([v, label]) => {
        if (v !== 'all' && !counts[v]) return
        const b = document.createElement('button')
        b.type = 'button'
        b.className = 'mf-chip' + (mineSizeFilter === v ? ' on' : '')
        /* 「16×16 1」里末尾那个 1 是件数，紧跟在 16 后面很容易看成尺寸的一部分。
           改成带底色的小圆角徽标，一眼能分出「尺寸」和「多少件」。 */
        const lab = document.createElement('span')
        lab.className = 'mf-lab'
        lab.textContent = label
        const num = document.createElement('span')
        num.className = 'mf-n'
        num.textContent = String(counts[v])
        b.append(lab, num)
        b.addEventListener('click', () => {
          mineSizeFilter = v
          shownCount = PAGE
          renderMineFilter()
          renderMineWorks(true)
          if (window.sfx) window.sfx('tick')
        })
        chips.appendChild(b)
      })
    }

    function filteredWorks() {
      if (mineSizeFilter === 'all') return allWorks
      return allWorks.filter((w) => String(w.size) === mineSizeFilter)
    }

    function renderMineWorks(reset) {
      const grid = $('mineGrid')
      if (!grid) return
      const list = filteredWorks()
      if (!list.length) {
        grid.innerHTML = ''
        $('mineEmpty').innerHTML = '还没有发布过作品，<a href="/paint">去画一幅</a>'
        return
      }
      if (reset) {
        grid.innerHTML = ''
        shownCount = PAGE
      }
      const slice = list.slice(0, shownCount)
      // 重建（筛选或分页变化时保证顺序正确）
      grid.innerHTML = ''
      slice.forEach((w) => grid.appendChild(buildWorkItem(w, true)))
      const more = list.length - slice.length
      $('mineEmpty').innerHTML =
        more > 0
          ? '<button class="mine-load" id="mineMore" type="button">还有 ' + more + ' 件，点此加载更多</button>'
          : ''
      const btn = $('mineMore')
      if (btn) {
        btn.addEventListener('click', () => {
          shownCount += PAGE
          renderMineWorks(false)
          if (window.sfx) window.sfx('tick')
        })
      }
    }

    /* 删除自己的一幅画。
       以前这段逻辑只写在 views/paint.js 里，而且从来没有被任何按钮调用过 ——
       后端 /api/mine 的 delete 早就实现了，前端却没有入口，
       所以「删掉自己不想再挂着的画」这件事实际上做不到。
       这里把它接到「我的作品」上：长按 1.2 秒 → 二次确认 → 删。 */
    async function deleteOwnWork(w, item) {
      let t = ''
      try {
        t = localStorage.getItem('lw-token') || ''
      } catch (e) {}
      if (!t) {
        toast('删除作品需要先登录')
        setTimeout(() => {
          location.href = '/login'
        }, 800)
        return
      }
      const name = w.workName || '未命名'
      if (!(await lwConfirm('确定删除「' + name + '」吗？删除后无法恢复。', { danger: true }))) return
      item.dataset.deleting = '1'
      try {
        const res = await fetch('/api/mine', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t },
          body: JSON.stringify({ action: 'delete', token: t, time: w.time }),
        })
        const data = await res.json().catch(() => ({}))
        if (!res.ok || !data || !data.ok) {
          toast('删除失败：' + ((data && data.error) || res.status))
          delete item.dataset.deleting
          return
        }
        if (window.sfx) window.sfx('close')
        toast('已删除「' + name + '」')
        // 本地那份「我发布过哪些作品」的记录也要同步去掉
        try {
          const ids = JSON.parse(localStorage.getItem('paintMyTimes') || '[]')
          localStorage.setItem(
            'paintMyTimes',
            JSON.stringify(ids.filter((x) => String(x) !== String(w.time)))
          )
        } catch (e) {}
        // 统计、作品列表、聊天角标里的数字都可能变了，一起作废重画
        const C2 = window.LWCache || {}
        C2.drop('mine')
        C2.drop('chatBadge')
        await loadMine()
      } catch (e) {
        delete item.dataset.deleting
        toast('删除失败：' + ((e && e.message) || '网络错误'))
      }
    }

    /* 作品菜单的绑定点在下面的 bindWorkMenus()。
       长按只对「我的作品」有用（别人的画没有可操作项），
       而且容器上做了 10px 位移判定，滑动列表不会误触。 */

    /* own：这张画是不是我自己发布的。
       「送过像素币的」列表里是**别人的作品**，绝不能给删除入口 ——
       之前两个列表共用 buildWorkItem，长按会弹出删除确认框
       （用户反馈「长按可以删除别人的作品」）。后端会 403 挡下来，
       但让人以为能删别人的画本身就不对。 */
    function buildWorkItem(w, own) {
      const item = document.createElement('div')
      item.className = 'mine-item' + (own ? ' own' : '')
      const cv = document.createElement('canvas')
      paintThumb(cv, w.pixels, w.size)
      const cap = document.createElement('div')
      cap.className = 'mine-cap'
      const t = document.createElement('span')
      t.className = 'mc-title'
      t.textContent = w.workName || '未命名'
      cap.appendChild(t)
      if (w.likes) {
        const n = document.createElement('span')
        n.className = 'mc-dust'
        n.textContent = '像素币 ' + w.likes
        n.title = '这幅作品收到了 ' + w.likes + ' 份像素币'
        cap.appendChild(n)
      }
      item.append(cv, cap)

      /* 右上角的「⋯」：只有自己的画才给（别人的画没有可操作项）。
         挂 mousedown/touchstart 的 stopPropagation 不够 —— 直接用 click
         并阻止冒泡，避免点菜单按钮时把卡片本身的「跳到社区」也触发了。
         图标用站内的扁平图标（Pixelarticons more-horizontal），不写 "⋯"
         那个文字符号 —— 文字符号在不同字体下形状/粗细都不一样。 */
      if (own && window.LWWorkMenu) {
        const more = document.createElement('button')
        more.type = 'button'
        more.className = 'mine-more'
        more.innerHTML =
          '<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">' +
          '<path d="M3 9h2v2H3zm8 0h2v2h-2zm8 0h2v2h-2zM1 11h2v2H1zm8 0h2v2H9zm8 0h2v2h-2zM3 13h2v2H3zm8 0h2v2h-2zm8 0h2v2h-2zM5 11h2v2H5zm8 0h2v2h-2zm8 0h2v2h-2z"/>' +
          '</svg>'
        more.title = '更多操作'
        more.setAttribute('aria-label', '更多操作')
        more.addEventListener('click', (e) => {
          e.stopPropagation()
          e.preventDefault()
          const info = item.__lwwmInfo ? item.__lwwmInfo() : null
          if (info) window.LWWorkMenu.open(info)
        })
        item.appendChild(more)
      }

      item.dataset.time = String(w.time)
      item.addEventListener('click', () => {
        // 长按删除刚触发完，别顺手又跳到社区去
        if (item.dataset.deleting === '1') {
          delete item.dataset.deleting
          return
        }
        /* 用 router 跳转，不要 location.href。
           整页刷新会把 Vue、全部视图脚本和 Service Worker 重新拉一遍，
           点一下自己的画要等一两秒；而且没有 SPA 回退的部署环境会直接 404。 */
        const target = '/gallery?t=' + w.time
        if (window.__lwRouter) window.__lwRouter.push(target)
        else location.href = target
      })
      /* 右键（桌面）/ 长按（手机）→ 作品菜单，跟微信长按图片一个路数。
         原来这里是「长按 1.2 秒直接弹删除确认」，现在删画挪进菜单里了。

         为什么非得挪：两个长按计时器会同时跑。原逻辑 1.2 秒弹删除确认，
         菜单 0.5 秒就弹出来了 —— 于是用户长按想删画，先被弹出来的菜单
         糊一脸，1.2 秒到了菜单上面又盖一个删除确认框。两个弹层叠着，
         底下那个还能点穿。合并成一处才不会这样。

         这里只挂信息，事件交给下面的 bindWorkMenus() 统一委托 ——
         作品列表是重建的，逐个卡片绑事件的话每次刷新都得重绑一遍，
         漏一个就有一个点不开。 */
      item.dataset.workTime = String(w.time)
      item.dataset.workTitle = w.workName || '未命名'
      item.__lwwmInfo = () => ({
        time: w.time,
        title: w.workName || '未命名',
        author: w.author || (w.workName ? '匿名' : w.name || '匿名'),
        work: w,
        // 只有自己的画才给删除入口。别人的画长按只能看不能删
        onDelete: own ? () => deleteOwnWork(w, item) : null,
      })
      item.addEventListener('dragstart', (e) => e.preventDefault())
      return item
    }

    /* 把「右键 / 长按 → 作品菜单」绑到三个网格上。
       之前这里只有卡片上的「⋯」按钮能开菜单，LWWorkMenu.bind 一次都没调，
       于是长按整张卡片毫无反应 —— 用户反馈的「长按删不掉作品」就是这段
       漏掉的绑定。bind 是事件委托，网格重建、加载更多都不用重绑。 */
    function bindWorkMenus() {
      if (!window.LWWorkMenu) return
      ;['mineGrid', 'likedGrid', 'favGrid'].forEach((id) => {
        const box = $(id)
        if (!box) return
        window.LWWorkMenu.bind(box, {
          selector: '[data-work-time]',
          getInfo(el) {
            if (!el) return null
            // 卡片自己在 buildWorkItem 里挂了完整的菜单信息（含删除回调）
            if (typeof el.__lwwmInfo === 'function') return el.__lwwmInfo()
            const time = Number(el.getAttribute('data-work-time'))
            return Number.isFinite(time) && time > 0
              ? { time, title: el.getAttribute('data-work-title') || '' }
              : null
          },
        })
      })
    }

    /* ---------- 送过像素币的：页内列表 ---------- */
    async function loadLiked() {
      const card = $('likedCard')
      const grid = $('likedGrid')
      if (!card || !grid) return // 主页已经没有这张卡片了
      card.hidden = false
      // 数据源是服务端账本里「已赠送」的作品，未登录没有记录
      const times =
        window.dust && window.dust.logged()
          ? window.dust.giftedList().map(Number).filter((t) => Number.isFinite(t))
          : []
      $('likedTip').textContent = window.dust && window.dust.logged() && times.length ? times.length + ' 件' : ''
      grid.innerHTML = ''
      if (!window.dust || !window.dust.logged()) {
        $('likedEmpty').innerHTML = '送像素币需要登录。<br /><a href="/login">去登录 / 注册</a>'
        return
      }
      if (!times.length) {
        $('likedEmpty').innerHTML =
 '还没给别人的画送过像素币。<br />去社区看看，<b><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M11 1h2v4h-2zm0 22h2v-4h-2zM9 5h2v4H9zm0 14h2v-4H9zm4-14h2v4h-2zm0 14h2v-4h-2zM5 9h4v2H5zm14 0h-4v2h4zM1 11h4v2H1zm22 0h-4v2h4zM5 13h4v2H5zm14 0h-4v2h4zm0-12h2v6h-2z"/><path d="M17 3h6v2h-6zM3 17h2v2H3zm-2 2h2v2H1zm2 2h2v2H3zm2-2h2v2H5z"/></svg> 送像素币</b>给喜欢的作品'
        return
      }
      // 逐个取作品；失败的不影响其余
      const got = []
      for (const t of times) {
        try {
          const r = await fetch('/api/get?single=1&locate=' + t, { cache: 'no-store' })
          if (!r.ok) continue
          const d = await r.json()
          const w = d.work || d.entry || (Array.isArray(d.history) ? d.history[0] : null)
          if (w && w.pixels) got.push(w)
        } catch (e) {}
      }
      got.forEach((w) => grid.appendChild(buildWorkItem(w, false)))
      /* 原来这里一律写「可能已被作者删除」，但取不到作品的原因多了去了
         （接口没返回、没网络、对方注销），直接这么说会让人以为自己的记录没了。
         说清楚实际情况。 */
      const miss = times.length - got.length
      $('likedEmpty').innerHTML = got.length
        ? miss
          ? '<div class="me-empty">有 ' + miss + ' 件没能取到（对方可能已注销，或作品已被删除）</div>'
          : ''
        : times.length
          ? '<div class="me-empty">送过像素币的 ' + times.length + ' 件作品这会儿都取不到<br />（对方可能已注销，或作品已被删除）</div>'
          : '<div class="me-empty">还没给别人的画送过像素币</div>'
    }

    /* ---------- 我的收藏：页内列表 ---------- */
    async function loadFavs() {
      const card = $('favCard')
      const grid = $('favGrid')
      if (!card || !grid) return
      card.hidden = false
      let t = ''
      try { t = localStorage.getItem('lw-token') || '' } catch (e) {}
      grid.innerHTML = ''
      if (!t) {
        $('favEmpty').innerHTML = '收藏需要登录。<br /><a href="/login">去登录 / 注册</a>'
        return
      }
      let times = []
      try {
        const r = await fetch('/api/fav', { headers: { Authorization: 'Bearer ' + t }, cache: 'no-store' })
        if (!r.ok) throw new Error('fav')
        const d = await r.json()
        times = Array.isArray(d.times) ? d.times.map(Number).filter((x) => x > 0) : []
      } catch (e) {
        $('favEmpty').innerHTML = '<div class="me-empty">网络开小差了，稍后再试</div>'
        return
      }
      const tip = $('favTip')
      if (tip) tip.textContent = times.length ? times.length + ' 件' : ''
      if (!times.length) {
        $('favEmpty').innerHTML =
 '还没有收藏。<br />去社区打开喜欢的作品，点 <b><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24"><path d="M5 20H8V22H3V16H5V20ZM21 22H16V20H19V16H21V22ZM10 20H8V18H10V20ZM16 20H14V18H16V20ZM14 18H10V16H14V18ZM7 16H5V13H7V16ZM19 16H17V13H19V16ZM5 13H3V11H5V13ZM21 13H19V11H21V13ZM9 9H3V11H1V7H9V9ZM23 11H21V9H15V7H23V11ZM11 7H9V3H11V7ZM15 7H13V3H15V7ZM13 3H11V1H13V3Z"/></svg> </b> 收藏它'
        return
      }
      const got = []
      for (const tm of times) {
        try {
          const r = await fetch('/api/get?single=1&locate=' + tm, { cache: 'no-store' })
          if (!r.ok) continue
          const d = await r.json()
          const w = d.work || d.entry || (Array.isArray(d.history) ? d.history[0] : null)
          if (w && w.pixels) got.push(w)
        } catch (e) {}
      }
      got.forEach((w) => grid.appendChild(buildWorkItem(w, false)))
      const miss = times.length - got.length
      $('favEmpty').innerHTML = got.length
        ? miss
          ? '<div class="me-empty">有 ' + miss + ' 件没能取到（作品可能已被作者删除）</div>'
          : ''
        : '<div class="me-empty">收藏的 ' + times.length + ' 件作品这会儿都取不到<br />（作品可能已被作者删除）</div>'
    }

    /* ---------- 通知红点 + 收藏数（快捷入口角标） ---------- */
    function loadNotifyBadge() {
      const el = $('lnkNotify')
      if (!el) return
      let t = ''
      try { t = localStorage.getItem('lw-token') || '' } catch (e) {}
      if (!t) { el.textContent = ''; return }
      const paint = (d) => {
        const n = d && d.ok ? Number(d.unread) || 0 : 0
        el.textContent = n ? String(n) : ''
        try {
          if (window.LWFx) {
            const link = el.closest ? el.closest('.m-link') : null
            if (link) window.LWFx.unread(link, !!n)
          }
        } catch (e) {}
      }
      fetch('/api/notify', { headers: { Authorization: 'Bearer ' + t }, cache: 'no-store' })
        .then((r) => (r.status === 401 ? null : r.json()))
        .then(paint)
        .catch(() => {})
    }
    async function loadFavBadge() {
      const el = $('lnkFav')
      if (!el) return
      let t = ''
      try { t = localStorage.getItem('lw-token') || '' } catch (e) {}
      if (!t) { el.textContent = ''; return }
      try {
        const r = await fetch('/api/fav', { headers: { Authorization: 'Bearer ' + t }, cache: 'no-store' })
        if (!r.ok) return
        const d = await r.json()
        el.textContent = d.total ? String(d.total) : ''
      } catch (e) {}
    }
    // 在通知页点过「全部已读」后撤掉红点
    window.addEventListener('lw-notify-read', () => {
      const el = $('lnkNotify')
      if (el) el.textContent = ''
      try {
        const link = el && el.closest ? el.closest('.m-link') : null
        if (link && window.LWFx) window.LWFx.unread(link, false)
      } catch (e) {}
    })

    /* 这里原来有一段「滚到下面那张我的画卡片」的逻辑，
       绑在 id=lnkWorksBtn 上 —— 但页面上**根本没有这个 id**，
       「我的作品」是个 <router-link to="/mine/works">，自带跳转。
       所以那段代码从来没生效过（$() 返回 null，&& 直接短路）。
       现在主页也不显示那张卡片了，整段一并删掉。 */
    /* 「送出的」入口和「我的作品」一样，是个 <router-link to="/mine/gifted">，
       自带跳转，不需要额外绑点击。
       （这里原本还有一段 $('lnkLikedBtn') 的监听，
        那个 id 页面上同样不存在 —— 又是一段从没生效过的死代码，一并删了。） */

    /* ---------- 送出的像素币数量 ---------- */
    $('lnkLiked').textContent = window.dust ? window.dust.giftedCount() : 0

    /* 三个标签的点击：原地换网格，不碰 location / router。
       （以前这三个是 <router-link>，点一下整页跳到 /mine/fav 之类的子页，
        回来还得再点一次返回 —— 用户要的是在主页里切。） */
    Object.keys(TABS).forEach((k) => {
      const b = $(TABS[k])
      if (!b) return
      b.addEventListener('click', () => {
        if (MODE !== 'home' || mineTab === k) return
        if (window.sfx) window.sfx('tick')
        paintTab(k)
      })
    })
    /* 换账号 / 退出登录后，点赞和收藏的列表得重新拉一次，不能复用上一个人的 */
    window.addEventListener('lw-auth-changed', () => {
      likedLoaded = false
      favLoaded = false
      if (MODE === 'home') paintTab(mineTab)
    })

    loadMailBadge()
    loadAchBadge()
    loadTaskBadge()
    loadChatBadge()
    loadNotifyBadge()
    loadFavBadge()

    applyMode()
    renderHeroName()
    renderBio()
    renderMyAvatar()
    renderSign()
    /* 三个网格（作品 / 送出的 / 收藏）的长按菜单一次性绑好 */
    bindWorkMenus()
    /* 切页面不自动刷新：第一次进来请求一次（stats+list 两次 POST），
       之后切回来直接拿内存缓存重画，不发请求。想更新点「我的作品」右边的刷新。 */
    const C = window.LWCache || {}
    C.bindRefresh($('mineRefresh'), () => {
      C.drop('mine')
      return loadMine()
    }, () => {}, true)
    if (C.cached('mine', () => { loadMine() })) {
      /* 第一次，正在请求 */
    } else {
      const box = C.get('mine')
      if (box) setTimeout(() => paintMine(box), 0)
    }
    // 直接进 /mine/gifted 时也要加载列表，不依赖点入口
    if (MODE === 'gifted') loadLiked()
    if (MODE === 'fav') loadFavs()
  },
}
