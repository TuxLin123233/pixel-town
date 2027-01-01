import '../pl-v2-ensure.js'  /* 设计语言 V2 样式自愈：旧 HTML 缺 V2 的 link 时补上 */
// 成就墙
// 和「连续签到徽章」不同：签到徽章断了会归零，成就看的是累计成果，永不清零。
// 进度和奖励都在服务端算，页面只负责显示。
export default {
  name: 'achieve',
  title: '成就',
  css: `      [hidden] { display: none !important; }
      .ac-sum-top {
        display: flex; align-items: baseline; justify-content: space-between;
        font-size: 12px; color: var(--pl-text-2);
      }
      .ac-sum-top b { font-family: var(--pl-font-pixel); font-size: 18px; font-weight: 400; color: var(--pl-text); }
      .ac-bar {
        height: 8px; margin: 8px 0 6px; background: var(--pl-bg);
        border: 1px solid var(--pl-line); border-radius: 2px; overflow: hidden;
      }
      .ac-bar i { display: block; height: 100%; background: var(--pl-gold); transition: width .35s ease; }
      .ac-meta { display: flex; justify-content: space-between; font-size: 10px; color: var(--pl-text-3); margin-bottom: 10px; }
      .ac-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
      .ac-stat {
        text-align: center; padding: 7px 2px; background: var(--pl-bg);
        border: 1px solid var(--pl-line); border-radius: 2px;
      }
      .ac-stat b { display: block; font-family: var(--pl-font-pixel); font-size: 14px; font-weight: 400; color: var(--pl-text); line-height: 1.3; }
      .ac-stat span { font-size: 9px; color: var(--pl-text-3); }
      .ac-wide {
        display: flex; align-items: center; justify-content: space-between;
        margin-top: 8px; padding: 7px 9px; background: var(--pl-bg);
        border: 1px dashed var(--pl-line-2); border-radius: 2px; font-size: 11px; color: var(--pl-text-2);
      }
      .ac-wide b { font-family: var(--pl-font-pixel); font-size: 13px; font-weight: 400; color: var(--pl-gold); }

      .ac-grp { margin-bottom: 10px; }
      .ac-grp:last-child { margin-bottom: 0; }
      .ach-grp-h {
        width: 100%; display: flex; align-items: center; gap: 7px; padding: 8px 10px;
        background: var(--pl-bg); border: 1px solid var(--pl-line); border-radius: 2px;
        color: var(--pl-text-2); font-family: inherit; font-size: 12px; font-weight: 600;
        cursor: pointer; text-align: left;
      }
      .ach-grp-h.open { border-color: var(--pl-line-2); background: var(--pl-surface); color: var(--pl-text); }
      .ach-grp-n { flex: 1; }
      .ach-grp-c { font-family: var(--pl-font-pixel); font-size: 10px; color: var(--pl-text-3); }
      .ach-grp-h.open .ach-grp-c { color: var(--pl-gold); }
      .ach-grp-a { font-size: 11px; color: var(--pl-text-3); width: 10px; text-align: center; }
      .ach-grp-b { display: flex; flex-direction: column; gap: 5px; margin-top: 5px; }

      .ach-item {
        display: flex; align-items: center; gap: 9px; padding: 8px 9px;
        background: var(--pl-surface); border: 1px solid var(--pl-line); border-radius: 2px;
        opacity: .62;
      }
      .ach-item.got { opacity: 1; border-color: var(--pl-gold); background: var(--pl-gold-soft); }
      .ach-ico {
        width: 30px; height: 30px; flex: none; display: flex; align-items: center; justify-content: center;
        background: var(--pl-bg); border: 1px solid var(--pl-line); border-radius: 2px; font-size: 17px;
      }
      .ac-main { flex: 1; min-width: 0; }
      .ac-name { font-size: 12px; font-weight: 600; color: var(--pl-text); line-height: 1.4; }
      .ac-desc { font-size: 10px; color: var(--pl-text-3); line-height: 1.5; margin-top: 1px; }
      .ac-prog { height: 4px; margin-top: 5px; background: var(--pl-bg); border: 1px solid var(--pl-line); border-radius: 2px; overflow: hidden; }
      .ac-prog i { display: block; height: 100%; background: var(--pl-gold); }
      .ac-side { flex: none; text-align: right; display: flex; flex-direction: column; align-items: flex-end; gap: 2px; }
      .ac-num { font-family: var(--pl-font-pixel); font-size: 10px; color: var(--pl-text-3); }
      .ach-item.got .ac-num { color: var(--pl-gold); }
      .ac-reward { font-family: var(--pl-font-pixel); font-size: 9px; color: var(--pl-gold); }
      .ac-empty {
        text-align: center; padding: 34px 16px; color: var(--pl-text-3);
        font-size: 12px; line-height: 1.8;
      }
      .ac-cta {
        display: inline-flex; align-items: center; justify-content: center; margin-top: 10px;
        height: 34px; padding: 0 14px; background: var(--pl-gold); color: var(--pl-gold-ink);
        border: 1px solid #8f5c0d; border-bottom: 3px solid #8f5c0d; border-radius: 2px;
        font-family: var(--pl-font-pixel); font-size: 11px; text-decoration: none;
      }
    `,
  template: `
    <div class="gp-wrap ac-wrap">
      <header class="gp-top">
        <router-link class="gp-back" to="/workshop">‹ 工坊</router-link>
        <div class="gp-title-wrap">
          <h1 class="gp-title">成就</h1>
          <span class="gp-en">ACHIEVEMENTS</span>
        </div>
        <button class="lw-refresh" id="achRefresh" type="button" data-label="刷新"></button>
      </header>
      <div id="achBody"><div class="ac-empty">正在读取…</div></div>
    </div>
  `,
  mounted() {
    const $ = (id) => document.getElementById(id)
    const token = () => {
      try {
        return localStorage.getItem('lw-token') || ''
      } catch (e) {
        return ''
      }
    }
    let toastTimer = null
    function toast(msg) {
      const el = $('toast')
      if (!el) return
      el.textContent = msg
      el.classList.add('show')
      clearTimeout(toastTimer)
      toastTimer = setTimeout(() => el.classList.remove('show'), 2400)
    }
    function esc(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
    }
    function fmt(n) {
      n = Number(n) || 0
      return n >= 10000 ? (n / 10000).toFixed(1) + '万' : String(n)
    }

    function noLogin() {
      $('achBody').innerHTML =
        '<div class="ac-empty">成就跟着账号走。登录之后，你攒下的每一笔都记在这里。<br />' +
        '<a class="ac-cta" href="/login">去登录 / 注册</a></div>'
    }

    function render(d) {
      const items = Array.isArray(d.items) ? d.items : []
      const m = d.metrics || {}
      const pct = d.total ? Math.round((d.unlocked / d.total) * 100) : 0
      const progress = items.filter((x) => x.type === 'progress')
      const badges = items.filter((x) => x.type === 'badge')

      const card = (a) => {
        const num = a.need || 0
        // 当前值直接按指标名取，新增成就不用再改前端
        const metricVal = a.metric ? Number(m[a.metric]) || 0 : 0
        const w = a.type === 'progress' ? Math.min(100, Math.round(((Number(metricVal) || 0) / num) * 100)) : a.got ? 100 : 0
        return (
          '<div class="ach-item' + (a.got ? ' got' : '') + '">' +
          '<div class="ach-ico">' + esc(a.ico) + '</div>' +
          '<div class="ac-main">' +
          '<div class="ac-name">' + esc(a.name) + '</div>' +
          '<div class="ac-desc">' + esc(a.desc) + '</div>' +
          (a.type === 'progress' && !a.got
            ? '<div class="ac-prog"><i style="width:' + w + '%"></i></div>'
            : '') +
          '</div>' +
          '<div class="ac-side">' +
          (a.type === 'progress' && !a.got
            ? '<span class="ac-num">' + fmt(metricVal) + ' / ' + fmt(num) + '</span>'
            : '') +
          (a.reward && !a.got ? '<span class="ac-reward">+' + a.reward + '</span>' : '') +
          (a.got ? '<span class="ac-num">已达成</span>' : '') +
          '</div>' +
          '</div>'
        )
      }

      // 成就有一百多个，拉成一条太长，按分类折叠
      const cats = Array.isArray(d.categories) && d.categories.length
        ? d.categories
        : [{ key: '', name: '全部' }]
      const byCat = {}
      for (const a of items) {
        const k = a.cat || ''
        if (!byCat[k]) byCat[k] = []
        byCat[k].push(a)
      }

      const groupHtml = (c) => {
        const list = byCat[c.key] || []
        const gotN = list.filter((x) => x.got).length
        const open = c.key === cats[0].key
        return (
          '<div class="ac-grp">' +
          '<button class="ach-grp-h' + (open ? ' open' : '') + '" type="button" data-cat="' + esc(c.key) + '">' +
          '<span class="ach-grp-n">' + esc(c.name) + '</span>' +
          '<span class="ach-grp-c">' + gotN + ' / ' + list.length + '</span>' +
          '<span class="ach-grp-a">' + (open ? '▾' : '▸') + '</span>' +
          '</button>' +
          '<div class="ach-grp-b" data-body="' + esc(c.key) + '"' + (open ? '' : ' hidden') + '>' +
          list.map(card).join('') +
          '</div></div>'
        )
      }

      $('achBody').innerHTML =
        '<section class="gp-panel">' +
        '<div class="gp-panel-head"><span class="gp-panel-title">成就账本</span><span class="gp-panel-en">ACHIEVEMENT LEDGER</span><span class="gp-panel-r">' + d.unlocked + ' / ' + d.total + '</span></div>' +
        '<div class="gp-panel-body">' +
        '<div class="ac-sum-top"><span>已解锁成就</span><span><b>' + d.unlocked + '</b> / ' + d.total + '</span></div>' +
        '<div class="ac-bar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="ac-meta"><span>完成度 ' + pct + '%</span><span>连续签到 ' + (m.signStreak || 0) + ' 天</span></div>' +
        '<div class="ac-stats">' +
        '<div class="ac-stat"><b>' + fmt(m.works) + '</b><span>作品</span></div>' +
        '<div class="ac-stat"><b>' + fmt(m.cells) + '</b><span>格数</span></div>' +
        '<div class="ac-stat"><b>' + fmt(m.likes) + '</b><span>收到像素币</span></div>' +
        '<div class="ac-stat"><b>' + fmt(m.days) + '</b><span>创作天</span></div>' +
        '</div>' +
        '<div class="ac-wide"><span>累计收到像素币</span><b>' + fmt(m.got) + '</b></div>' +
        '</div></section>' +
        cats.map(groupHtml).join('')
    }

    $('achBody').addEventListener('click', (e) => {
      const h = e.target.closest('.ach-grp-h')
      if (!h) return
      const key = h.getAttribute('data-cat')
      const body = $('achBody').querySelector('[data-body="' + key + '"]')
      if (!body) return
      const open = body.hidden
      body.hidden = !open
      h.classList.toggle('open', open)
      h.querySelector('.ach-grp-a').textContent = open ? '▾' : '▸'
    })

    async function sync() {
      const t = token()
      if (!t) {
        noLogin()
        return
      }
      try {
        const res = await fetch('/api/achieve', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t },
          body: JSON.stringify({ action: 'sync' }),
          cache: 'no-store',
        })
        if (res.status === 401) {
          noLogin()
          return
        }
        const d = await res.json().catch(() => ({}))
        if (d && d.ok) {
          AC.put('achieve', d)
          render(d)
          // 新解锁的成就弹一次提示，并刷新像素币余额
          if (Array.isArray(d.fresh) && d.fresh.length) {
            if (window.sfx) window.sfx('achieve')
  toast('新成就 ' + d.fresh.length + ' 个' + (d.reward ? '，获得 ' + d.reward + ' 个像素币 ' : '！'))
            /* 撒彩带庆祝。从屏幕中上方撒，撒完顺手把刚解锁那两个条目闪一下，
               让用户知道「是这几个亮了」。 */
            try {
              if (window.LWFx) window.LWFx.confetti(window.innerWidth / 2, window.innerHeight * 0.28, 34)
              if (window.LWHaptic) window.LWHaptic.ok()
              if (window.LWAnim) {
                const items = document.querySelectorAll('.ach-item:not(.locked), .ach-item.on')
                const n = Math.min(items.length, d.fresh.length || 1)
                for (let i = 0; i < n; i++) window.LWAnim.bounce(items[i])
              }
            } catch (e) {}
            if (d.book) window.dispatchEvent(new CustomEvent('lw-dust-changed', { detail: d.book }))
          }
        } else {
          AC.drop('achieve')
          $('achBody').innerHTML = '<div class="ac-empty">读取失败：' + esc((d && d.error) || res.status) + '</div>'
        }
      } catch (e) {
        // 这里以前只写「网络错误」，真实异常被吞掉了
        console.error('[achieve] 读取失败', e)
        AC.drop('achieve')
        const why = (e && (e.message || e.name)) || '未知错误'
        $('achBody').innerHTML = '<div class="ac-empty">读取失败：' + esc(why) + '</div>'
      }
    }

    /* 切页面不自动刷新：第一次进来同步一次（这个 sync 是 POST，
       每次进来都发会白白烧额度），之后切回来用内存缓存重画。 */
    const AC = window.LWCache || {}
    AC.bindRefresh($('achRefresh'), () => {
      AC.drop('achieve')
      return sync()
    }, () => {}, true)
    if (AC.cached('achieve', () => { sync() })) {
      /* 第一次，正在同步 */
    } else {
      const box = AC.get('achieve')
      if (box) setTimeout(() => render(box), 0)
    }
  },
}
