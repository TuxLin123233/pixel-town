import '../pl-v2-ensure.js'
/* 委托大厅：接取镇民托付的像素画委托，画完发布就能交单。
   文案与世界观见 DESIGN.md「文案口吻：委托怎么写」；委托单列表
   客户端留一份离线兜底，登录后以服务端 /api/commission 为准。 */

/* 离线兜底与 functions/api/_commission.js 的 COMMISSIONS 保持一致；新增/改动委托两边一起改。 */
const FALLBACK = [
  { id: 'c01', client: '老渡', role: '顶楼温室管理员', avatar: '渡', line: '温室里最后那批花早没了，我老梦见它。能帮我画一株吗？颜色对就行。', size: 16, colors: 4, star: 120, pixel: 2 },
  { id: 'c02', client: '信使', role: '站务', avatar: '信', line: '大厅东墙空着一块，挂张站徽吧。别太正经，画得像我一点也行。', size: 32, colors: 6, star: 160, pixel: 2 },
  { id: 'c03', client: '阿潮', role: '维修工', avatar: '潮', line: '我的焊机昨天彻底不亮了。它跟我十四年，给我画张像吧。', size: 32, colors: 8, star: 140, pixel: 1 },
  { id: 'c04', client: '水母族群', role: '站底住户', avatar: '潮', line: '我们看不见彼此，只听得见。那首歌，你能画出来吗？', size: 16, colors: 6, star: 180, pixel: 3 },
  { id: 'c05', client: '小满', role: '跑船的', avatar: '满', line: '我跑的那条线从没下过雨。听说雨是一根一根往下掉的，真的假的？', size: 16, colors: 4, star: 100, pixel: 1 },
  { id: 'c06', client: '灶台', role: '食堂掌勺', avatar: '灶', line: '打饭窗口上头空着一块。给我画口老汤锅吧，熬了九年，它该有张像。', size: 16, colors: 4, star: 90, pixel: 1 },
  { id: 'c07', client: '豆子', role: '扫地机 · 管理员代笔', avatar: '豆', line: '豆子每天绕大厅三十七圈。它想有张自己的像，挂在充电座上面。', size: 16, colors: 4, star: 95, pixel: 1 },
  { id: 'c08', client: '阿葱', role: '食堂帮厨', avatar: '葱', line: '管道缝里那棵葱长疯了，没人管也活得挺好。画下来吧，它也算站里头一份。', size: 16, colors: 5, star: 85, pixel: 1 },
  { id: 'c09', client: '小石头', role: '跟船来的小孩', avatar: '石', line: '我没见过雪。爸爸说雪是一粒一粒白的，你能画给我看吗？', size: 16, colors: 4, star: 100, pixel: 1 },
  { id: 'c10', client: '鹤姨', role: '洗衣房', avatar: '鹤', line: '我晾了一辈子别人的衣服。这回画件我自己的，就那件红的。', size: 16, colors: 6, star: 110, pixel: 1 },
  { id: 'c11', client: '小灯', role: '站里最小的住户', avatar: '灯', line: '主灯暗的时候我就在窗户上画星星。你画一颗最亮的给我，好不好？', size: 16, colors: 4, star: 120, pixel: 2 },
  { id: 'c12', client: '老钟', role: '电台守夜人', avatar: '钟', line: '值夜班我总听见频率里有人哼歌。能把它画出来吗？', size: 16, colors: 6, star: 130, pixel: 2 },
  { id: 'c13', client: '老鲁', role: '锅炉房', avatar: '鲁', line: '炉膛里的火我看腻了，站里的小孩却爱看。画一团火挂墙上，让小孩看着玩。', size: 32, colors: 5, star: 150, pixel: 1 },
  { id: 'c14', client: '老井', role: '修表匠', avatar: '井', line: '修了四十年表，手抖了。帮我画一块永远不走的表吧。', size: 32, colors: 6, star: 160, pixel: 2 },
  { id: 'c15', client: '阿眠', role: '站医', avatar: '眠', line: '来看病的人都说睡不好。我想在诊室挂幅安静的画，看着就犯困的那种。', size: 32, colors: 8, star: 170, pixel: 2 },
  { id: 'c16', client: '阿印', role: '印刷舱师傅', avatar: '印', line: '拾光号以前印过一整墙的海报，只剩个残角。帮我把它补全吧。', size: 32, colors: 8, star: 180, pixel: 2 },
  { id: 'c17', client: '阿货', role: '货舱管理员', avatar: '货', line: '最里面那扇门后头是什么，我也没进去过。画个样子给我挂门口吧。', size: 32, colors: 8, star: 190, pixel: 2 },
  { id: 'c18', client: '阿澈', role: '站内电台', avatar: '澈', line: '我每天放歌，听的人都在画室里。帮我画张封面，挂在电台门口。', size: 32, colors: 8, star: 200, pixel: 3 },
  { id: 'c19', client: '周伯', role: '观星窗守夜人', avatar: '周', line: '旧航道图我看了半辈子，星河是斜的。帮我画下来，挂在那扇窗对面。', size: 64, colors: 12, star: 320, pixel: 4 },
  { id: 'c20', client: '站长', role: '拾光号', avatar: '站', line: '主灯第一次暗下去，我就在旁边。那道光斑的样子我记了三年，画下来给我吧。', size: 64, colors: 10, star: 340, pixel: 4 },
]

const css = `
  .cm-wrap { padding: 14px 16px 28px; }
  .cm-head { display: flex; align-items: baseline; gap: 8px; margin-bottom: 4px; }
  .cm-head h1 { margin: 0; font-family: var(--pl-font-pixel); font-size: 24px; font-weight: 400; line-height: 1.2; }
  .cm-head .en { font-size: 10px; color: var(--pl-text-3); letter-spacing: .08em; text-transform: uppercase; }
  .cm-head .count { margin-left: auto; font-size: 11px; color: var(--pl-text-2); border: 1px solid var(--pl-line); border-radius: 99px; padding: 2px 9px; background: var(--pl-surface); }
  .cm-sub { font-size: 11px; color: var(--pl-text-3); margin: 0 0 14px; }
  .cm-section { font-size: 11px; color: var(--pl-text-2); letter-spacing: .04em; margin: 18px 0 8px; display: flex; align-items: center; gap: 8px; }
  .cm-section::after { content: ''; flex: 1; height: 1px; background: var(--pl-line); }
  .cm-card { background: var(--pl-surface); border: 1px solid var(--pl-line); border-radius: 8px; padding: 12px; box-shadow: var(--pl-sh-1); }
  .cm-top { display: flex; gap: 10px; align-items: center; margin-bottom: 8px; }
  .cm-av { width: 38px; height: 38px; flex: none; border-radius: 4px; background: var(--pl-surface-2); border: 1px solid var(--pl-line); display: flex; align-items: center; justify-content: center; font-family: var(--pl-font-pixel); font-size: 14px; color: var(--pl-text-2); }
  .cm-name { font-size: 13px; font-weight: 600; line-height: 1.35; }
  .cm-role { font-size: 11px; color: var(--pl-text-3); }
  .cm-say { font-size: 12px; color: var(--pl-text-2); line-height: 1.65; margin: 0 0 10px; }
  .cm-meta { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 10px; }
  .cm-meta span { font-size: 10px; color: var(--pl-text-2); background: var(--pl-surface-2); border-radius: 2px; padding: 2px 7px; }
  .cm-bottom { display: flex; align-items: center; justify-content: space-between; border-top: 1px solid var(--pl-line); padding-top: 9px; gap: 8px; }
  .cm-reward { display: flex; gap: 10px; align-items: center; }
  .cm-reward span { display: inline-flex; align-items: center; gap: 4px; font-family: var(--pl-font-pixel); font-size: 12px; color: var(--pl-text); }
  .cm-coin { width: 13px; height: 13px; display: inline-block; border-radius: 50%; border: 2px solid var(--pl-gold); box-sizing: border-box; }
  .cm-gem { width: 11px; height: 11px; display: inline-block; background: var(--pl-gold); transform: rotate(45deg); border-radius: 1px; margin: 0 1px; }
  .cm-btn { height: 30px; padding: 0 14px; border: 1px solid var(--pl-gold); border-radius: 4px; color: var(--pl-gold); background: var(--pl-gold-soft); font-family: var(--pl-font-pixel); font-size: 12px; cursor: pointer; }
  .cm-btn.solid { background: var(--pl-gold); color: var(--pl-gold-ink); }
  .cm-btn.done { border-color: var(--pl-line-2); color: var(--pl-text-3); background: var(--pl-surface-2); cursor: default; }
  .cm-row { display: flex; align-items: center; gap: 10px; padding: 10px 12px; margin-bottom: 8px; background: var(--pl-surface); border: 1px solid var(--pl-line); border-radius: 8px; }
  .cm-row .cm-av { width: 32px; height: 32px; font-size: 12px; }
  .cm-row .txt { flex: 1; min-width: 0; }
  .cm-row .t1 { font-size: 12px; font-weight: 600; line-height: 1.4; }
  .cm-row .t1 .cm-sz { font-size: 10px; font-weight: 400; color: var(--pl-text-3); margin-left: 4px; }
  .cm-row .t2 { font-size: 11px; color: var(--pl-text-3); line-height: 1.4; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .cm-row .pay { font-family: var(--pl-font-pixel); font-size: 11px; color: var(--pl-text-2); flex: none; text-align: right; line-height: 1.6; }
  .cm-row .pay b { color: var(--pl-gold); font-weight: 400; }
  .cm-row .cm-btn { flex: none; height: 28px; padding: 0 10px; }
  .cm-empty { padding: 24px 12px; text-align: center; font-size: 12px; color: var(--pl-text-3); }
  .cm-active-card { border-color: var(--pl-gold); }
`

const tpl = `
  <div class="container cm-wrap">
    <div class="cm-head">
      <h1>委托大厅</h1><span class="en">Reception</span>
      <span class="count" id="cmCount">加载中…</span>
    </div>
    <p class="cm-sub">信使把镇民的话抄在这里。接一张，去画室把它画出来，发布就算交单。</p>
    <div id="cmActive"></div>
    <div class="cm-section">可接的委托</div>
    <div id="cmList"><div class="cm-empty">信使正在翻单子…</div></div>
    <div class="cm-section">已经交过的</div>
    <div id="cmDone"><div class="cm-empty">还没有交过委托。</div></div>
  </div>
`

function token() {
  try { return localStorage.getItem('lw-token') || '' } catch (e) { return '' }
}
function localDone() {
  try { const a = JSON.parse(localStorage.getItem('lw-comm-done') || '[]'); return Array.isArray(a) ? a : [] } catch (e) { return [] }
}
function localActive() {
  try { const o = JSON.parse(localStorage.getItem('lw-comm-active') || 'null'); return o && o.id ? o : null } catch (e) { return null }
}

export default {
  title: '委托',
  css,
  template: tpl,
  mounted() {
    const listEl = document.getElementById('cmList')
    const doneEl = document.getElementById('cmDone')
    const activeEl = document.getElementById('cmActive')
    const countEl = document.getElementById('cmCount')
    let list = FALLBACK
    let done = localDone()
    let active = localActive()
    let loggedIn = false

    const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
    const rewardHtml = (t) => '<span><i class="cm-coin"></i>+' + t.star + ' 星币</span>' + (t.pixel ? '<span><i class="cm-gem"></i>+' + t.pixel + ' 像素币</span>' : '')
    const metaHtml = (t) => '<div class="cm-meta"><span>尺寸 ' + t.size + '×' + t.size + '</span><span>颜色 ≤ ' + t.colors + ' 种</span><span>发布即交付</span></div>'

    function render() {
      const activeTask = active ? list.find((x) => x.id === active.id) : null
      if (activeTask) {
        activeEl.innerHTML =
          '<div class="cm-card cm-active-card">' +
          '<div class="cm-top"><div class="cm-av">' + esc(activeTask.avatar || activeTask.client[0]) + '</div><div><div class="cm-name">' + esc(activeTask.client) + ' · ' + esc(activeTask.role) + '</div><div class="cm-role">进行中 · 画完去画室发布就交单</div></div></div>' +
          '<p class="cm-say">' + esc(activeTask.line) + '</p>' + metaHtml(activeTask) +
          '<div class="cm-bottom"><div class="cm-reward">' + rewardHtml(activeTask) + '</div><button class="cm-btn solid" id="cmGoPaint" type="button">去画室</button></div>' +
          '</div>'
      } else {
        activeEl.innerHTML = ''
      }

      const open = list.filter((x) => !done.includes(x.id) && (!active || active.id !== x.id))
      countEl.textContent = open.length ? open.length + ' 件可接' : (activeTask ? '手头有 1 单' : '都交完了')
      if (!open.length) {
        listEl.innerHTML = '<div class="cm-empty">' + (activeTask ? '先把手里这单画完吧。' : '单子都交完了，明天再来看看。') + '</div>'
      } else {
        const first = open[0]
        const rest = open.slice(1)
        let html =
          '<div class="cm-card" style="margin-bottom:10px">' +
          '<div class="cm-top"><div class="cm-av">' + esc(first.avatar || first.client[0]) + '</div><div><div class="cm-name">' + esc(first.client) + ' · ' + esc(first.role) + '</div><div class="cm-role">来自站内</div></div></div>' +
          '<p class="cm-say">「' + esc(first.line) + '」</p>' + metaHtml(first) +
          '<div class="cm-bottom"><div class="cm-reward">' + rewardHtml(first) + '</div><button class="cm-btn" data-take="' + esc(first.id) + '" type="button">接取委托</button></div>' +
          '</div>'
        rest.forEach((t) => {
          html +=
            '<div class="cm-row"><div class="cm-av">' + esc(t.avatar || t.client[0]) + '</div>' +
            '<div class="txt"><div class="t1">' + esc(t.client) + ' · ' + esc(t.role) + '<span class="cm-sz">' + t.size + '×' + t.size + '</span></div><div class="t2">' + esc(t.line) + '</div></div>' +
            '<div class="pay"><b>+' + t.star + '</b><br>星币</div>' +
            '<button class="cm-btn" data-take="' + esc(t.id) + '" type="button">接取</button></div>'
        })
        listEl.innerHTML = html
      }

      const doneTasks = list.filter((x) => done.includes(x.id))
      if (!doneTasks.length) {
        doneEl.innerHTML = '<div class="cm-empty">还没有交过委托。</div>'
      } else {
        doneEl.innerHTML = doneTasks.map((t) =>
          '<div class="cm-row"><div class="cm-av">' + esc(t.avatar || t.client[0]) + '</div>' +
          '<div class="txt"><div class="t1">' + esc(t.client) + ' · ' + esc(t.role) + '</div><div class="t2">' + esc(t.line) + '</div></div>' +
          '<div class="pay">已交付<br>' + esc(String(t.star)) + ' 星币</div></div>'
        ).join('')
      }

      listEl.querySelectorAll('[data-take]').forEach((btn) => {
        btn.addEventListener('click', () => take(btn.getAttribute('data-take')))
      })
      const go = document.getElementById('cmGoPaint')
      if (go) go.addEventListener('click', () => push('/paint'))
    }

    function push(to) {
      if (window.__lwRouter) window.__lwRouter.push(to)
      else location.href = to
    }

    async function take(id) {
      const task = list.find((x) => x.id === id)
      if (!task) return
      active = { id: task.id, client: task.client, size: task.size, line: task.line }
      try { localStorage.setItem('lw-comm-active', JSON.stringify(active)) } catch (e) {}
      if (loggedIn && token()) {
        fetch('/api/commission', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token() },
          body: JSON.stringify({ action: 'accept', id }),
        }).catch(() => {})
      }
      render()
      push('/paint')
    }

    async function load() {
      try {
        const headers = token() ? { Authorization: 'Bearer ' + token() } : {}
        const res = await fetch('/api/commission', { headers, cache: 'no-store' })
        const d = await res.json()
        if (d && Array.isArray(d.list) && d.list.length) {
          list = d.list
          loggedIn = !!d.loggedIn
          if (loggedIn) {
            done = [...new Set([...done, ...(Array.isArray(d.done) ? d.done : [])])]
            if (d.active && !active) active = { id: d.active }
          }
        }
      } catch (e) {}
      render()
    }

    load()
  },
}
