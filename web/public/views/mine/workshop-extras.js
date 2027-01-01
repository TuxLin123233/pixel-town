/* 工坊扩展：工具柜与舱室涂装（主题解锁）。
   数据来自 /api/unlock（目录 + 已解锁列表 + 余额）。
   主题套用沿用 settings.js 的规则：html[data-theme] / html[data-mood] / localStorage('lw-theme')。 */
import { rememberOwnedTools, setFeatureEnabled, FEATURE_IDS } from '../../lw-unlock.js'

function getToken() {
  try { return localStorage.getItem('lw-token') || '' } catch (e) { return '' }
}

function toast(msg) {
  const el = document.getElementById('toast')
  if (!el) return
  el.textContent = msg
  el.classList.add('show')
  clearTimeout(toast._t)
  toast._t = setTimeout(() => el.classList.remove('show'), 2200)
}

function applyTheme(id, group) {
  document.documentElement.setAttribute('data-theme', id)
  document.documentElement.setAttribute('data-mood', group === 'dark' ? 'dark' : 'light')
  try { localStorage.setItem('lw-theme', id) } catch (e) {}
  if (window.sfx) window.sfx('swish')
}

function fmtPrice(item) {
  if (item.currency === 'star') return '星 ' + item.price
  if (item.currency === 'pixel') return '素 ' + item.price
  return '免费'
}

let mountedOnce = false

export function mountWorkshopExtras() {
  const root = document.querySelector('.ws-wrap')
  if (!root) return
  const toolShelf = document.getElementById('toolShelf')
  const themeShelf = document.getElementById('themeShelf')
  if (!toolShelf || !themeShelf) return
  if (mountedOnce) { /* 重新进页时也允许刷新一次数据 */ }
  mountedOnce = true

  let state = { loggedIn: false, tools: [], themes: [], ownedThemes: [], ownedTools: [], star: 0, pixel: 0 }

  function renderTools() {
    if (!state.tools.length) { toolShelf.innerHTML = '<div class="ws-empty">工具柜暂时空着。</div>'; return }
    toolShelf.innerHTML = state.tools.map((t, i) => {
      const owned = state.ownedTools.includes(t.id) || t.currency === 'free'
      const glyph = ['▦', '⇋', '▤', '◫', '▷', '※', '印'][i % 7]
      return (
        '<div class="ws-tool' + (owned ? ' on' : '') + '">' +
        '<span class="ws-tool-ico" aria-hidden="true">' + glyph + '</span>' +
        '<div class="ws-tool-main"><div class="ws-tool-name">' + t.name + '</div><div class="ws-tool-desc">' + t.desc + '</div></div>' +
        (owned
          ? '<span class="ws-tool-own">已认领</span>'
          : '<button class="ws-buy" type="button" data-kind="tool" data-id="' + t.id + '">' + fmtPrice(t) + '</button>') +
        '</div>'
      )
    }).join('')
    bindBuys(toolShelf)
  }

  function renderThemes() {
    const base = window.LW_THEMES || []
    if (!base.length) { themeShelf.innerHTML = '<div class="ws-empty">主题数据还没加载。</div>'; return }
    const cur = document.documentElement.getAttribute('data-theme') || 'light'
    const byId = {}
    state.themes.forEach((t) => { byId[t.id] = t })
    const groups = [{ key: 'light', label: '浅色系' }, { key: 'dark', label: '夜间系' }]
    themeShelf.innerHTML = groups.map((g) => {
      const list = base.filter((x) => x.group === g.key)
      if (!list.length) return ''
      const cells = list.map((t) => {
        const meta = byId[t.id] || { currency: 'free', price: 0 }
        const owned = meta.currency === 'free' || state.ownedThemes.includes(t.id)
        const sw = (t.sw || []).slice(0, 3).map((c) => '<i style="background:' + c + '"></i>').join('')
        return (
          '<button class="ws-theme' + (cur === t.id ? ' on' : '') + (owned ? '' : ' locked') + '" type="button" data-theme-id="' + t.id + '" data-group="' + t.group + '" data-owned="' + (owned ? '1' : '0') + '">' +
          '<span class="ws-theme-sw">' + sw + '</span>' +
          '<span class="ws-theme-name">' + t.name + '</span>' +
          '<span class="ws-theme-tag">' + (owned ? (cur === t.id ? '使用中' : '已解锁') : fmtPrice(meta)) + '</span>' +
          '</button>'
        )
      }).join('')
      return '<div class="ws-theme-group"><div class="ws-theme-glabel">' + g.label + '</div><div class="ws-theme-grid">' + cells + '</div></div>'
    }).join('')
    themeShelf.querySelectorAll('.ws-theme').forEach((btn) => {
      btn.addEventListener('click', () => onThemeClick(btn))
    })
  }

  async function onThemeClick(btn) {
    const id = btn.getAttribute('data-theme-id')
    const group = btn.getAttribute('data-group')
    const owned = btn.getAttribute('data-owned') === '1'
    if (owned) {
      applyTheme(id, group)
      renderThemes()
      toast('已换成「' + (btn.querySelector('.ws-theme-name') || {}).textContent + '」')
      return
    }
    const meta = state.themes.find((t) => t.id === id)
    if (!meta) return
    if (!state.loggedIn) { toast('登录后才能解锁涂装'); return }
    const curName = meta.currency === 'star' ? '星币' : '像素币'
    if (!(await lwConfirm('解锁「' + meta.name + '」要 ' + meta.price + ' ' + curName + '，确定吗？'))) return
    unlock('theme', id)
  }

  function bindBuys(scope) {
    scope.querySelectorAll('.ws-buy').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const kind = btn.getAttribute('data-kind')
        const id = btn.getAttribute('data-id')
        if (!state.loggedIn) { toast('登录后才能解锁工具'); return }
        const item = kind === 'tool' ? state.tools.find((x) => x.id === id) : state.themes.find((x) => x.id === id)
        if (!item) return
        const curName = item.currency === 'star' ? '星币' : '像素币'
        if (!(await lwConfirm('花 ' + item.price + ' ' + curName + ' 解锁「' + item.name + '」？'))) return
        unlock(kind, id)
      })
    })
  }

  async function unlock(kind, id) {
    if (!state.loggedIn) { toast('登录后才能解锁'); return }
    try {
      const res = await fetch('/api/unlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + getToken() },
        body: JSON.stringify({ action: 'unlock', kind, id }),
      })
      const d = await res.json().catch(() => ({}))
      if (!res.ok || !d.ok) {
        toast(d.error || '解锁失败，稍后再试')
        if (window.sfx) window.sfx('no')
        return
      }
      if (kind === 'theme') {
        if (!state.ownedThemes.includes(id)) state.ownedThemes.push(id)
        const meta = state.themes.find((t) => t.id === id)
        if (meta) applyTheme(id, meta.group)
        toast('「' + ((meta && meta.name) || '涂装') + '」解锁好了，已经换上')
      } else {
        if (!state.ownedTools.includes(id)) state.ownedTools.push(id)
        const meta = state.tools.find((t) => t.id === id)
        /* 工具即进阶功能：解锁后打开对应开关，并写共享缓存让画板/设置立刻认到 */
        if (FEATURE_IDS.indexOf(id) >= 0) setFeatureEnabled(id, true)
        rememberOwnedTools(state.ownedTools)
        window.dispatchEvent(new CustomEvent('lw-unlock-changed'))
        toast('「' + ((meta && meta.name) || '工具') + '」已经放进行囊，去画室就能用')
      }
      state.star = typeof d.star === 'number' ? d.star : state.star
      state.pixel = typeof d.pixel === 'number' ? d.pixel : state.pixel
      try { localStorage.setItem('lw-owned-themes', JSON.stringify(state.ownedThemes)) } catch (e) {}
      window.dispatchEvent(new CustomEvent('lw-wallet-changed'))
      window.dispatchEvent(new CustomEvent('lw-dust-changed'))
      renderTools()
      renderThemes()
    } catch (e) {
      toast('网线好像不太稳，待会儿再试')
    }
  }

  async function load() {
    try {
      const headers = getToken() ? { Authorization: 'Bearer ' + getToken() } : {}
      const res = await fetch('/api/unlock', { headers, cache: 'no-store' })
      const d = await res.json()
      if (d && d.catalog) {
        state.loggedIn = !!d.loggedIn
        state.tools = d.catalog.tools || []
        state.themes = d.catalog.themes || []
        state.ownedThemes = (d.owned && d.owned.themes) || []
        state.ownedTools = (d.owned && d.owned.tools) || []
        state.star = Number(d.star) || 0
        state.pixel = Number(d.pixel) || 0
        rememberOwnedTools(state.ownedTools)
        try { localStorage.setItem('lw-owned-themes', JSON.stringify(state.ownedThemes)) } catch (e) {}
      }
    } catch (e) {}
    renderTools()
    renderThemes()
  }

  load()
}
