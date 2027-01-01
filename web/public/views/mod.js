import '../pl-v2-ensure.js'  /* 设计语言 V2 样式自愈：旧 HTML 缺 V2 的 link 时补上 */
// 审核员面板 /mod
//
// 只给审核员看。列出「我下架过的」和「所有人下架过的」，
// 每一条都能直接恢复 —— 误下架不用找作者。
//
// 这里**没有删除按钮**，审核员删不了东西，真删只在 /admin 里。

export default {
  name: 'ModPanel',
  title: '审核记录 · 像素小镇',

  css: `

      [hidden] { display: none !important; }
      .mp-sub { font-size: 11px; color: var(--pl-text-3); line-height: 1.6; margin-bottom: 8px; }
      .mp-tabs { display: flex; gap: 6px; margin-bottom: 9px; }
      .mp-tab {
        height: 28px; padding: 0 10px; border: 1px solid var(--pl-line-2); border-bottom: 2px solid var(--pl-line-2);
        border-radius: 2px; background: var(--pl-surface); color: var(--pl-text-2);
        font-family: var(--pl-font-pixel); font-size: 10px; cursor: pointer;
      }
      .mp-tab.on { background: var(--pl-gold); border-color: #8f5c0d; border-bottom-color: #8f5c0d; color: var(--pl-gold-ink); }
      .mp-list { display: flex; flex-direction: column; gap: 6px; }
      .mp-row {
        display: flex; align-items: center; gap: 10px; padding: 8px;
        background: var(--pl-bg); border: 1px solid var(--pl-line); border-radius: 2px;
      }
      .mp-row canvas {
        width: 46px; height: 46px; flex: none; border: 1px solid var(--pl-line-2);
        border-radius: 2px; image-rendering: pixelated; background: #2b3350;
      }
      .mp-body { flex: 1; min-width: 0; }
      .mp-body b { display: block; font-size: 12px; color: var(--pl-text); font-weight: 600; }
      .mp-body span { display: block; font-size: 10px; color: var(--pl-text-3); margin-top: 2px; line-height: 1.5; }
      .mp-body .why { color: var(--pl-text-2); }
      .mp-body .auto { color: var(--pl-red); }
      .mp-row button {
        flex: none; height: 28px; padding: 0 9px; border: 1px solid var(--pl-line-2);
        border-bottom: 2px solid var(--pl-line-2); border-radius: 2px; background: var(--pl-surface);
        color: var(--pl-text-2); font-family: var(--pl-font-pixel); font-size: 10px; cursor: pointer;
      }
      .mp-empty { padding: 26px 10px; text-align: center; color: var(--pl-text-3); font-size: 11px; line-height: 1.8; }
      .mp-gate { padding: 34px 14px; text-align: center; }
      .mp-gate .ico { font-size: 30px; }
      .mp-gate h2 { margin: 10px 0 6px; font-family: var(--pl-font-pixel); font-size: 15px; font-weight: 400; color: var(--pl-text); }
      .mp-gate p { margin: 0; font-size: 11px; color: var(--pl-text-3); line-height: 1.7; }

  `,
  template: `
    <div class="gp-wrap mod-wrap">
      <header class="gp-top">
        <router-link class="gp-back" to="/workshop">‹ 工坊</router-link>
        <div class="gp-title-wrap">
          <h1 class="gp-title">审核记录</h1>
          <span class="gp-en">MOD LOG</span>
        </div>
      </header>

      <section class="gp-panel">
        <div class="gp-panel-head">
          <span class="gp-panel-title">下架记录</span>
          <span class="gp-panel-en">RECORDS</span>
        </div>
        <div class="gp-panel-body">
          <div class="mp-sub" id="mpSub">加载中…</div>
          <div class="mp-tabs" id="mpTabs" hidden>
            <button class="mp-tab on" data-tab="mine" type="button">我下架的</button>
            <button class="mp-tab" data-tab="all" type="button">全部</button>
          </div>
          <div class="mp-list" id="mpList"></div>
        </div>
      </section>
    </div>
  `,
  async mounted() {
    const $ = (id) => document.getElementById(id)
    const sub = $('mpSub')
    const tabs = $('mpTabs')
    const list = $('mpList')

    let mine = true
    let data = null

    function token() {
      return localStorage.getItem('lw-token') || ''
    }

    function fmt(t) {
      const d = new Date(Number(t) || 0)
      const p = (x) => String(x).padStart(2, '0')
      return d.getMonth() + 1 + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes())
    }

    function gate(icon, title, text) {
      tabs.hidden = true
      sub.textContent = ''
      list.innerHTML = ''
      const d = document.createElement('div')
      d.className = 'mp-gate'
      d.innerHTML =
        '<div class="ico">' + icon + '</div><h2>' + title + '</h2><p>' + text + '</p>'
      list.appendChild(d)
    }

    async function load() {
      try {
        const res = await fetch('/api/mod', {
          headers: token() ? { Authorization: 'Bearer ' + token() } : {},
          cache: 'no-store',
        })
        data = await res.json().catch(() => ({}))
      } catch (e) {
        data = {}
      }

      if (!data || !data.isMod) {
        if (data && data.modBanned) {
  gate('⏸', '审核资格已暂停', (data.banReason || '未说明原因') + '<br>有疑问请联系作者。')
        } else {
  gate('', '这里只有审核员能看', '你目前不是审核员。<br>审核员由作者在后台任命。')
        }
        return
      }

      tabs.hidden = false
      sub.textContent = '共 ' + (data.list || []).length + ' 件被下架。点「恢复显示」可以让作品立刻回到社区。'
      render()
    }

    function render() {
      const all = data.list || []
      const rows = mine ? all.filter((h) => h && h.byUid === data.uid) : all
      list.innerHTML = ''
      if (!rows.length) {
        const d = document.createElement('div')
        d.className = 'mp-empty'
        d.textContent = mine ? '你还没有下架过作品。' : '目前没有作品被下架。'
        list.appendChild(d)
        return
      }
      rows.forEach((h) => {
        const row = document.createElement('div')
        row.className = 'mp-row'

        const cv = document.createElement('canvas')
        cv.width = 16
        cv.height = 16
        row.appendChild(cv)

        const body = document.createElement('div')
        body.className = 'mp-body'
        const b = document.createElement('b')
        b.textContent = '作品 ' + h.time
        body.appendChild(b)
        const s1 = document.createElement('span')
        s1.textContent = (h.byName || h.byUid || '?') + ' · ' + fmt(h.at)
        body.appendChild(s1)
        const s2 = document.createElement('span')
        s2.className = h.auto ? 'why auto' : 'why'
  s2.textContent = (h.auto ? ' 自动：' : '原因：') + (h.reason || '无')
        body.appendChild(s2)
        row.appendChild(body)

        const btn = document.createElement('button')
        btn.type = 'button'
        btn.textContent = '恢复显示'
        btn.addEventListener('click', async () => {
          btn.disabled = true
          btn.textContent = '…'
          try {
            const res = await fetch('/api/mod', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token() },
              body: JSON.stringify({ action: 'unhide', time: h.time }),
            })
            const d = await res.json().catch(() => ({}))
            if (!d || !d.ok) {
              await lwAlert((d && d.error) || '恢复失败')
              btn.disabled = false
              btn.textContent = '恢复显示'
              return
            }
            data.list = d.list || []
            sub.textContent = '共 ' + data.list.length + ' 件被下架。点「恢复显示」可以让作品立刻回到社区。'
            render()
          } catch (e) {
            await lwAlert('网络错误')
            btn.disabled = false
            btn.textContent = '恢复显示'
          }
        })
        row.appendChild(btn)

        list.appendChild(row)

        // 拉作品像素画进缩略图。拉不到就留空，不影响操作
        fetch('/api/get?single=1&locate=' + encodeURIComponent(h.time))
          .then((r) => (r.ok ? r.json() : null))
          .then((d) => {
            const px = d && d.work && d.work.pixels
            if (!px || !window.LWThumb) return
            window.LWThumb.draw(cv, px, 16, {})
          })
          .catch(() => {})
      })
    }

    tabs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tab]')
      if (!btn) return
      mine = btn.getAttribute('data-tab') === 'mine'
      tabs.querySelectorAll('.mp-tab').forEach((el) => el.classList.toggle('on', el === btn))
      render()
    })

    await load()
  },
}
