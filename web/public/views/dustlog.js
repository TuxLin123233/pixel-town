import '../pl-v2-ensure.js'  /* 设计语言 V2 样式自愈：旧 HTML 缺 V2 的 link 时补上 */
// 像素币流水：每一笔收入和支出的来龙去脉。
// 数据就是 /api/dust 返回的 book.ledger（服务端已按最新在前排好）。
export default {
  name: 'dustlog',
  title: '像素币明细',
  css: `

      [hidden] { display: none !important; }
      .dl-bal-body { display: flex; align-items: baseline; gap: 6px; padding: 12px 10px; }
      .dl-bal-num { font-family: var(--pl-font-pixel); font-size: 26px; line-height: 1; color: var(--pl-gold); }
      .dl-bal-lab { font-size: 11px; color: var(--pl-text-3); }
      .dl-list { display: flex; flex-direction: column; gap: 5px; }
      .dl-row {
        display: flex; align-items: center; gap: 10px; padding: 8px 9px;
        background: var(--pl-bg); border: 1px solid var(--pl-line); border-radius: 2px;
      }
      .dl-reason { flex: 1; min-width: 0; font-size: 12px; color: var(--pl-text); line-height: 1.5; }
      .dl-time { display: block; font-size: 10px; color: var(--pl-text-3); margin-top: 2px; }
      .dl-amt { flex: none; font-family: var(--pl-font-pixel); font-size: 14px; font-variant-numeric: tabular-nums; }
      .dl-amt.in { color: var(--pl-gold); }
      .dl-amt.out { color: var(--pl-text-3); }
      .dl-empty { padding: 30px 8px; text-align: center; font-size: 11px; line-height: 1.9; color: var(--pl-text-3); }
      .dl-empty a { color: var(--pl-gold); font-family: var(--pl-font-pixel); font-size: 11px; text-decoration: none; }

  `,
  template: `
    <div class="gp-wrap dl-page">
      <header class="gp-top">
        <router-link class="gp-back" to="/workshop">‹ 工坊</router-link>
        <div class="gp-title-wrap">
          <h1 class="gp-title">像素币明细</h1>
          <span class="gp-en">PIXEL LEDGER</span>
        </div>
        <button class="lw-refresh" id="dlRefresh" type="button" data-label="刷新"></button>
      </header>

      <section class="gp-panel" id="dlBal">
        <div class="gp-panel-head">
          <span class="gp-panel-title">当前余额</span>
          <span class="gp-panel-en">BALANCE</span>
          <span class="gp-panel-r">最近 50 笔</span>
        </div>
        <div class="dl-bal-body">
          <span class="dl-bal-num" id="dlBalNum">—</span>
          <span class="dl-bal-lab">像素币</span>
        </div>
      </section>

      <section class="gp-panel">
        <div class="gp-panel-head">
          <span class="gp-panel-title">账目</span>
          <span class="gp-panel-en">LEDGER</span>
        </div>
        <div class="gp-panel-body">
          <div class="dl-list" id="dlList"></div>
        </div>
      </section>
    </div>
  `,
  mounted() {
    const $ = (id) => document.getElementById(id)
    const token = () => {
      try { return localStorage.getItem('lw-token') || '' } catch (e) { return '' }
    }
    function esc(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, (c) =>
        ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
    }
    function fmt(t) {
      const d = new Date(Number(t) || 0)
      const p = (x) => String(x).padStart(2, '0')
      return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) +
        ' ' + p(d.getHours()) + ':' + p(d.getMinutes())
    }

    async function load() {
      const t = token()
      if (!t) {
        $('dlBalNum').textContent = '0'
        $('dlList').innerHTML =
          '<div class="dl-empty">像素币账跟着账号走。<br /><a href="/login">去登录 / 注册</a></div>'
        return
      }
      try {
        const r = await fetch('/api/dust', {
          headers: { Authorization: 'Bearer ' + t },
          cache: 'no-store',
        })
        if (r.status === 401) {
          $('dlList').innerHTML =
            '<div class="dl-empty">登录已过期，请重新登录<br /><a href="/login">去登录</a></div>'
          return
        }
        const d = await r.json()
        const book = d && d.book ? d.book : {}
        $('dlBalNum').textContent = String(book.bal == null ? 0 : book.bal)
        const ledger = Array.isArray(book.ledger) ? book.ledger : []
        if (!ledger.length) {
          $('dlList').innerHTML =
            '<div class="dl-empty">还没有账目。<br />每天签到、发布作品都能赚到像素币</div>'
          return
        }
        $('dlList').innerHTML = ledger.map((x) => {
          const n = Math.floor(Number(x.d) || 0)
          const inOut = n >= 0 ? 'in' : 'out'
          const sign = n > 0 ? '+' : ''
          return (
            '<div class="dl-row">' +
            '<div class="dl-reason">' + esc(x.r || '像素币变动') +
            '<span class="dl-time">' + fmt(x.t) + '</span></div>' +
            '<div class="dl-amt ' + inOut + '">' + sign + n + '</div>' +
            '</div>'
          )
        }).join('')
      } catch (e) {
        $('dlList').innerHTML = '<div class="dl-empty">网络开小差了，稍后再试</div>'
      }
    }

    /* 同上：用 bindRefresh 填充按钮内容 */
    ;(window.LWCache.bindRefresh || (() => {}))($('dlRefresh'), load, () => {}, true)
    load()
  },
}
