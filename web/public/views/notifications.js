import '../pl-v2-ensure.js'  /* 设计语言 V2 样式自愈：旧 HTML 缺 V2 的 link 时补上 */
// 通知中心：谁给我的作品送了像素币、谁评论了我、谁关注了我。
// 进页面自动把红点清掉（POST /api/notify {action:'read'}）。
export default {
  name: 'notifications',
  title: '通知',
  css: `

      [hidden] { display: none !important; }
      .ntf-sum { font-size: 11px; color: var(--pl-text-3); line-height: 1.6; margin-bottom: 8px; }
      .ntf-sum b { font-family: var(--pl-font-pixel); font-weight: 400; color: var(--pl-gold); }
      .ntf-list { display: flex; flex-direction: column; gap: 6px; }
      .ntf-item {
        display: flex; align-items: flex-start; gap: 9px; padding: 9px 10px;
        background: var(--pl-bg); border: 1px solid var(--pl-line); border-radius: 2px;
        text-decoration: none; color: inherit;
      }
      .ntf-item.unread { border-color: var(--pl-gold); background: var(--pl-gold-soft); }
      .ntf-ico {
        flex: none; width: 28px; height: 28px; display: flex; align-items: center; justify-content: center;
        background: var(--pl-surface); border: 1px solid var(--pl-line); border-radius: 2px;
        font-family: var(--pl-font-pixel); font-size: 12px; color: var(--pl-text-2);
      }
      .ntf-main { flex: 1; min-width: 0; }
      .ntf-text { display: block; font-size: 12px; line-height: 1.55; color: var(--pl-text); word-break: break-word; }
      .ntf-time { display: block; margin-top: 3px; font-size: 10px; color: var(--pl-text-3); }
      .ntf-dot { flex: none; width: 7px; height: 7px; margin-top: 6px; background: var(--pl-gold); }
      .ntf-empty { padding: 26px 8px; text-align: center; font-size: 11px; line-height: 1.9; color: var(--pl-text-3); }
      .ntf-empty a { color: var(--pl-gold); font-family: var(--pl-font-pixel); font-size: 11px; text-decoration: none; }

  `,
  template: `
    <div class="gp-wrap ntf-page">
      <header class="gp-top">
        <router-link class="gp-back" to="/workshop">‹ 工坊</router-link>
        <div class="gp-title-wrap">
          <h1 class="gp-title">通知</h1>
          <span class="gp-en">NOTICES</span>
        </div>
        <button class="lw-refresh" id="ntfRefresh" type="button" data-label="刷新"></button>
      </header>

      <section class="gp-panel">
        <div class="gp-panel-head">
          <span class="gp-panel-title">站内通知</span>
          <span class="gp-panel-en">INBOX</span>
        </div>
        <div class="gp-panel-body">
          <div class="ntf-sum" id="ntfSum">正在读取…</div>
          <div class="ntf-list" id="ntfList"></div>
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
    function ago(t) {
      const n = Number(t) || 0
      if (!n) return ''
      const s = Math.floor((Date.now() - n) / 1000)
      if (s < 60) return '刚刚'
      if (s < 3600) return Math.floor(s / 60) + ' 分钟前'
      if (s < 86400) return Math.floor(s / 3600) + ' 小时前'
      if (s < 86400 * 7) return Math.floor(s / 86400) + ' 天前'
      const d = new Date(n)
      const p = (x) => String(x).padStart(2, '0')
      return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate())
    }
  const ICO = { like: '', comment: '', follow: '' }

    function render(items) {
      const list = $('ntfList')
      if (!items.length) {
        $('ntfSum').textContent = ''
        list.innerHTML =
          '<div class="ntf-empty">还没有通知。<br />收到像素币、评论和新粉丝都会出现在这里<br />' +
          '<a href="/gallery">去社区逛逛</a></div>'
        return
      }
      const unread = items.reduce((s, n) => s + (n.read ? 0 : 1), 0)
      $('ntfSum').innerHTML = unread ? '<b>' + unread + '</b> 条未读' : '都看完啦'
      list.innerHTML = items.map((n) => {
        // 有作品的通知点了去看作品；关注通知点了去对方主页；没有目标就不可点
        let href = ''
        if (n.work) href = '/gallery?t=' + encodeURIComponent(n.work)
        else if (n.type === 'follow' && n.from) href = '/u?uid=' + encodeURIComponent(n.from)
        const tag = href ? 'a' : 'div'
        return (
          '<' + tag + ' class="ntf-item' + (n.read ? '' : ' unread') + '"' +
          (href ? ' href="' + esc(href) + '"' : '') + '>' +
  '<span class="ntf-ico">' + (ICO[n.type] || '') + '</span>' +
          '<span class="ntf-main">' +
          '<span class="ntf-text">' + esc(n.text || '') + '</span>' +
          '<span class="ntf-time">' + ago(n.at) + '</span>' +
          '</span>' +
          (n.read ? '' : '<span class="ntf-dot"></span>') +
          '</' + tag + '>'
        )
      }).join('')
    }

    async function load(mark) {
      const t = token()
      if (!t) {
        $('ntfSum').textContent = ''
        $('ntfList').innerHTML =
          '<div class="ntf-empty">通知跟着账号走。<br /><a href="/login">去登录 / 注册</a></div>'
        return
      }
      try {
        if (mark) {
          await fetch('/api/notify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t },
            body: JSON.stringify({ action: 'read' }),
          }).catch(() => {})
          // 通知「我的」页把红点撤掉
          try { window.dispatchEvent(new Event('lw-notify-read')) } catch (e) {}
        }
        const r = await fetch('/api/notify', {
          headers: { Authorization: 'Bearer ' + t },
          cache: 'no-store',
        })
        if (r.status === 401) {
          $('ntfList').innerHTML =
            '<div class="ntf-empty">登录已过期，请重新登录<br /><a href="/login">去登录</a></div>'
          return
        }
        const d = await r.json()
        render(Array.isArray(d.items) ? d.items : [])
      } catch (e) {
        $('ntfSum').textContent = ''
        $('ntfList').innerHTML = '<div class="ntf-empty">网络开小差了，稍后再试</div>'
      }
    }

    /* 用站里的 bindRefresh：它会往按钮里填图标和「刷新」文字。
       之前这里是裸 addEventListener，按钮内容是空的 —— 右上角只有一个空方块。 */
    ;(window.LWCache.bindRefresh || (() => {}))($('ntfRefresh'), () => load(false), () => {}, true)
    // 打开通知页即视为已读
    load(true)
  },
}
