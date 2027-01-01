/* 进阶功能 / 工具的解锁状态共享模块。
   数据来自 /api/unlock（目录 + 已解锁列表 + 余额）与 localStorage 缓存：
   - lw-owned-tools：已解锁工具 id 列表（同步读取，画板/设置一进页面就能判锁）
   - lw-feat-<key>：本地开关（"0" 表示用户手动关掉；没存过默认开启）
   解锁成功后会派发 window 的 lw-unlock-changed 事件并回调所有监听者。 */

const OWNED_KEY = 'lw-owned-tools'
const listeners = []

let state = { loaded: false, loggedIn: false, tools: [], owned: [], star: 0, pixel: 0 }

export const FEATURE_IDS = ['prompt', 'mirror', 'tags', 'image', 'daily', 'drafts', 'anim', 'contest']

/* 服务端目录没取回来时的兜底（价格与 functions/api/unlock.js 保持一致） */
export const TOOL_FALLBACK = [
  { id: 'prompt', name: '题目模式', desc: '按主题出题创作，没灵感时有人给你递个话头。', currency: 'star', price: 120 },
  { id: 'mirror', name: '镜像绘制', desc: '落笔自动左右对称，画头像和对称花纹省一半工。', currency: 'star', price: 200 },
  { id: 'tags', name: '作品标签', desc: '给作品加标签，方便别人在展厅里搜到。', currency: 'star', price: 160 },
  { id: 'image', name: '像素相机', desc: '把照片一键转成像素画，再自己动手改。', currency: 'star', price: 280 },
  { id: 'daily', name: '每日挑战', desc: '每天一个题目，画完进当天榜单。', currency: 'star', price: 300 },
  { id: 'drafts', name: '多草稿槽', desc: '同时存 3 幅草稿，切来切去不打架。', currency: 'star', price: 420 },
  { id: 'anim', name: '帧动画', desc: '逐帧作画并导出循环 GIF。', currency: 'pixel', price: 24 },
  { id: 'contest', name: '本周主题', desc: '每周一个主题赛，社区投票选最佳。', currency: 'pixel', price: 18 },
]

function readLS(key, def) {
  try {
    const v = localStorage.getItem(key)
    return v === null ? def : v
  } catch (e) {
    return def
  }
}

export function readOwnedTools() {
  try {
    const arr = JSON.parse(readLS(OWNED_KEY, '[]'))
    return Array.isArray(arr) ? arr.filter((x) => typeof x === 'string') : []
  } catch (e) {
    return []
  }
}

export function rememberOwnedTools(arr) {
  try {
    localStorage.setItem(OWNED_KEY, JSON.stringify(Array.isArray(arr) ? arr : []))
  } catch (e) {}
}

export function hasTool(id) {
  return readOwnedTools().indexOf(id) >= 0
}

/* 已解锁 + 没被手动关闭，才算这个进阶功能生效 */
export function featureEnabled(key) {
  if (!hasTool(key)) return false
  return readLS('lw-feat-' + key, '1') !== '0'
}

export function setFeatureEnabled(key, on) {
  try {
    localStorage.setItem('lw-feat-' + key, on ? '1' : '0')
  } catch (e) {}
}

export function getUnlockState() {
  return state
}

export function toolMeta(id) {
  return state.tools.find((t) => t.id === id) || TOOL_FALLBACK.find((t) => t.id === id) || null
}

export function priceText(item) {
  if (!item) return ''
  if (item.currency === 'star') return '星 ' + item.price
  if (item.currency === 'pixel') return '素 ' + item.price
  return '免费'
}

export function onUnlockChange(fn) {
  if (typeof fn !== 'function') return () => {}
  listeners.push(fn)
  return () => {
    const i = listeners.indexOf(fn)
    if (i >= 0) listeners.splice(i, 1)
  }
}

function emit() {
  listeners.slice().forEach((fn) => {
    try { fn(state) } catch (e) {}
  })
  try { window.dispatchEvent(new CustomEvent('lw-unlock-changed')) } catch (e) {}
}

function getToken() {
  try { return localStorage.getItem('lw-token') || '' } catch (e) { return '' }
}

export async function refreshUnlock() {
  try {
    const token = getToken()
    const res = await fetch('/api/unlock', {
      headers: token ? { Authorization: 'Bearer ' + token } : {},
      cache: 'no-store',
    })
    if (!res.ok) return state
    const d = await res.json().catch(() => null)
    if (!d || !d.ok) return state
    state = {
      loaded: true,
      loggedIn: !!d.loggedIn,
      tools: (d.catalog && d.catalog.tools) || TOOL_FALLBACK,
      owned: (d.owned && d.owned.tools) || [],
      star: Number(d.star) || 0,
      pixel: Number(d.pixel) || 0,
    }
    rememberOwnedTools(state.owned)
    emit()
  } catch (e) {}
  return state
}

export async function unlockTool(id) {
  const token = getToken()
  if (!token) return { ok: false, error: '登录后才能解锁' }
  try {
    const res = await fetch('/api/unlock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify({ action: 'unlock', kind: 'tool', id }),
    })
    const d = await res.json().catch(() => ({}))
    if (!res.ok || !d.ok) return { ok: false, error: (d && d.error) || '解锁失败，稍后再试' }
    const owned = readOwnedTools().slice()
    if (owned.indexOf(id) < 0) owned.push(id)
    state = Object.assign({}, state, {
      loaded: true,
      loggedIn: true,
      tools: state.tools && state.tools.length ? state.tools : TOOL_FALLBACK,
      owned,
      star: typeof d.star === 'number' ? d.star : state.star,
      pixel: typeof d.pixel === 'number' ? d.pixel : state.pixel,
    })
    rememberOwnedTools(owned)
    if (FEATURE_IDS.indexOf(id) >= 0) setFeatureEnabled(id, true)
    emit()
    return { ok: true, data: d }
  } catch (e) {
    return { ok: false, error: '网线好像不太稳，待会儿再试' }
  }
}
