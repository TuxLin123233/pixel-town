import '../pl-v2-ensure.js'  /* 设计语言 V2 样式自愈：旧 HTML 缺 V2 的 link 时补上 */
// 每日任务（/tasks）
//
// 每天派 5 个任务，达成后手动领像素币。
// 进度由服务端按累计指标算，这个视图只负责显示和点领取。
//
// 注意：这个项目里所有视图都是「template + mounted 里直接操作 DOM」，
// withAutoCleanup 不会透传 data/methods，所以这里不用 Vue 的响应式数据。
export default {
  name: 'tasks',
  title: '每日任务',
  css: `

      [hidden] { display: none !important; }
      .tk-sum { font-size: 11px; color: var(--pl-text-3); line-height: 1.7; margin-bottom: 8px; }
      .tk-sum b { font-family: var(--pl-font-pixel); font-weight: 400; color: var(--pl-text); font-size: 13px; }
      .tk-bar {
        height: 8px; border: 1px solid var(--pl-line); border-radius: 2px;
        background: var(--pl-bg); overflow: hidden; margin: 0 0 10px;
      }
      .tk-bar-in { height: 100%; width: 0; background: var(--pl-gold); transition: width .25s; }
      .tk-bar-in.full { background: var(--pl-green); }
      .tk-list { display: flex; flex-direction: column; gap: 6px; }
      .tk-item {
        display: flex; align-items: center; gap: 9px; padding: 8px 9px;
        background: var(--pl-bg); border: 1px solid var(--pl-line); border-radius: 2px;
      }
      .tk-item.done { border-color: var(--pl-gold); }
      .tk-item.claimed { opacity: .6; }
      .tk-ico {
        width: 30px; height: 30px; flex: 0 0 30px; display: flex; align-items: center; justify-content: center;
        background: var(--pl-surface); border: 1px solid var(--pl-line); border-radius: 2px;
        font-family: var(--pl-font-pixel); font-size: 12px; color: var(--pl-text-2);
      }
      .tk-main { flex: 1; min-width: 0; }
      .tk-text { display: block; font-size: 12px; font-weight: 600; color: var(--pl-text); line-height: 1.45; }
      .tk-item.claimed .tk-text { text-decoration: line-through; }
      .tk-prog { display: block; font-size: 10px; color: var(--pl-text-3); margin-top: 2px; }
      .tk-btn {
        flex: none; height: 30px; padding: 0 9px; border: 1px solid var(--pl-line-2);
        border-bottom: 2px solid var(--pl-line-2); border-radius: 2px; background: var(--pl-surface);
        color: var(--pl-text-3); font-family: var(--pl-font-pixel); font-size: 10px; cursor: default;
      }
      .tk-btn.can { background: var(--pl-gold); border-color: #8f5c0d; border-bottom-color: #8f5c0d; color: var(--pl-gold-ink); cursor: pointer; }
      .tk-btn.busy { opacity: .6; }
      .tk-note { margin-top: 9px; font-size: 10px; color: var(--pl-text-3); line-height: 1.7; }
      .tk-msg {
        margin-top: 8px; padding: 8px 9px; font-size: 11px; line-height: 1.6;
        background: var(--pl-bg); border: 1px solid var(--pl-line); border-left: 3px solid var(--pl-gold);
        border-radius: 2px; color: var(--pl-text-2);
      }
      .tk-msg.bad { border-left-color: var(--pl-red); color: var(--pl-red); }

  `,
  template: `
    <div class="gp-wrap tk-wrap">
      <header class="gp-top">
        <router-link class="gp-back" to="/workshop">‹ 工坊</router-link>
        <div class="gp-title-wrap">
          <h1 class="gp-title">每日任务</h1>
          <span class="gp-en">DAILY TASKS</span>
        </div>
        <button class="lw-refresh" id="tkRefresh" type="button" data-label="刷新"></button>
      </header>

      <section class="gp-panel">
        <div class="gp-panel-head">
          <span class="gp-panel-title">今日进度</span>
          <span class="gp-panel-en">PROGRESS</span>
        </div>
        <div class="gp-panel-body">
          <div class="tk-sum" id="tkSum" hidden></div>
          <div class="tk-bar" id="tkBar" hidden><div class="tk-bar-in" id="tkBarIn"></div></div>
          <div class="tk-list" id="tkList"></div>
          <div class="tk-note" id="tkNote" hidden></div>
          <div class="tk-msg" id="tkMsg" hidden></div>
        </div>
      </section>
    </div>
  `,
  mounted() {
    const $ = (id) => document.getElementById(id)
    const esc = (s) =>
      String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
    const token = () => {
      try {
        return localStorage.getItem('lw-token') || ''
      } catch (e) {
        return ''
      }
    }
    // 最新的服务端数据，领取后直接用它重画，避免本地算错进度
    let state = null

    function showMsg(text, bad) {
      const el = $('tkMsg')
      if (!el) return
      el.textContent = text || ''
      el.hidden = !text
      el.classList.toggle('bad', !!bad)
    }

    function render(d) {
      state = d
      const items = d.items || []
      const list = $('tkList')
      list.innerHTML = ''

      const sum = $('tkSum')
      sum.hidden = false
      sum.innerHTML =
        '今天已领 <b>' + (d.claimed || 0) + '</b>/' + items.length +
        ' 个<br />共 <b>' + (d.gotToday || 0) + '</b> 个像素币'

      const bar = $('tkBar')
      const barIn = $('tkBarIn')
      bar.hidden = false
      const pct = items.length ? ((d.claimed || 0) / items.length) * 100 : 0
      barIn.style.width = pct + '%'
      barIn.classList.toggle('full', (d.claimed || 0) >= items.length && items.length > 0)

      items.forEach((it) => {
        const row = document.createElement('div')
        row.className = 'tk-item' + (it.done ? ' done' : '') + (it.claimed ? ' claimed' : '')
        const ico = document.createElement('span')
        ico.className = 'tk-ico'
  ico.textContent = it.claimed ? '' : it.done ? '' : ''
        const main = document.createElement('span')
        main.className = 'tk-main'
        const txt = document.createElement('span')
        txt.className = 'tk-text'
        txt.textContent = it.text
        const prog = document.createElement('span')
        prog.className = 'tk-prog'
        prog.textContent = it.progress + ' / ' + it.target + ' · ' + it.label
        main.append(txt, prog)
        const btn = document.createElement('button')
        btn.type = 'button'
        btn.className = 'tk-btn'
        btn.textContent = it.claimed ? '已领' : it.done ? '领 ' + it.dust : it.dust + ' 像素币'
        btn.disabled = !it.done || it.claimed
        if (it.done && !it.claimed) btn.classList.add('can')
        btn.addEventListener('click', () => claim(it, btn))
        row.append(ico, main, btn)
        list.appendChild(row)
      })

      const note = $('tkNote')
      note.hidden = false
      note.innerHTML =
        '每天换一批，一共 ' + esc(d.total || 100) + ' 个任务轮着来（20 天一轮，刚好走完一遍）。<br />' +
        '任务按你已有的创作数据判定，达成后手动来领；没达成时按钮是灰的。<br />' +
        '任务送的像素币可以用来改头像、写简介，也能送给别人喜欢的作品。'
    }

    async function load(force) {
      const C2 = window.LWCache || {}
      if (force) C2.drop('tasks')
      const t = token()
      if (!t) {
        showMsg('每日任务需要登录后查看。', true)
        return
      }
      try {
        const res = await fetch('/api/dailytask', {
          headers: { Authorization: 'Bearer ' + t },
          cache: 'no-store',
        })
        if (res.status === 401) {
          showMsg('登录状态已失效，请重新登录。', true)
          return
        }
        const d = await res.json().catch(() => ({}))
        if (!d || !d.ok) {
          showMsg('读取失败：' + esc((d && d.error) || res.status), true)
          return
        }
        showMsg('')
        render(d)
        return d
      } catch (e) {
        showMsg('读取失败：' + esc((e && e.message) || '网络错误'), true)
        return null
      }
    }

    async function claim(it, btn) {
      const t = token()
      if (!t) {
        showMsg('请先登录', true)
        return
      }
      btn.disabled = true
      btn.classList.add('busy')
      const old = btn.textContent
      btn.textContent = '领取中'
      showMsg('')
      try {
        const res = await fetch('/api/dailytask', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t },
          body: JSON.stringify({ action: 'claim', id: it.id }),
        })
        const d = await res.json().catch(() => ({}))
        if (!d || !d.ok) {
          btn.disabled = false
          btn.classList.remove('busy')
          btn.textContent = old
          showMsg((d && d.error) || '领取失败：' + res.status, true)
          if (window.sfx) window.sfx('no')
          return
        }
        if (window.sfx) window.sfx('task')
        // 通知「我的」页刷新像素币和角标
        try {
          window.dispatchEvent(new CustomEvent('lw-dust-changed', { detail: d.book || null }))
        } catch (e) {}
        // 服务端返回最新列表，直接重画
        render({
          period: d.period,
          items: d.items,
          claimed: d.claimed,
          gotToday: d.gotToday,
          total: state ? state.total : 100,
        })
  showMsg(' 领到了 ' + d.dust + ' 个像素币，已经进你的账本。')
      } catch (e) {
        btn.disabled = false
        btn.classList.remove('busy')
        btn.textContent = old
        showMsg('领取失败：' + esc((e && e.message) || '网络错误'), true)
      }
    }

    /* 第一次进来才请求，之后切回来用缓存；想更新点刷新 */
    const C = window.LWCache || {}
    C.bindRefresh($('tkRefresh'), () => load(true), () => {}, true)
    if (!C.cached('tasks', () => { load().then((d) => { if (d) C.put('tasks', d) }) })) {
      const d = C.get('tasks')
      if (d) render(d)
    }
  },
}
