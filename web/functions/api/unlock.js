import { readActiveUser, BANNED_ERROR } from './_auth.js'
import { readStar, addStar } from './_wallet.js'
import { readBook, creditDust } from './_dust.js'

/* 经济系统：主题 = 舱室涂装，工具 = 工坊里的创作工具。
   价格与 DESIGN.md「经济与解锁」对齐；解锁记录按账号存 unlocks:<uid>。
   星币扣 star:<uid>，像素币扣 dust:<uid> 账本（creditDust 负数）。 */

export const THEME_CATALOG = [
  { id: 'light', name: '暖白', group: 'light', currency: 'free', price: 0 },
  { id: 'sakura', name: '樱粉', group: 'light', currency: 'star', price: 200 },
  { id: 'sea', name: '海盐', group: 'light', currency: 'star', price: 200 },
  { id: 'mint', name: '薄荷', group: 'light', currency: 'star', price: 240 },
  { id: 'sunset', name: '暖阳', group: 'light', currency: 'star', price: 280 },
  { id: 'milktea', name: '奶茶', group: 'light', currency: 'star', price: 280 },
  { id: 'lavender', name: '薰衣草', group: 'light', currency: 'star', price: 320 },
  { id: 'matcha', name: '抹茶', group: 'light', currency: 'star', price: 360 },
  { id: 'oat', name: '燕麦', group: 'light', currency: 'star', price: 400 },
  { id: 'peach', name: '蜜桃', group: 'light', currency: 'pixel', price: 4 },
  { id: 'mist', name: '雾霭', group: 'light', currency: 'pixel', price: 4 },
  { id: 'sepia', name: '复古', group: 'light', currency: 'pixel', price: 6 },
  { id: 'dark', name: '夜间', group: 'dark', currency: 'free', price: 0 },
  { id: 'midnight', name: '夜阑', group: 'dark', currency: 'pixel', price: 4 },
  { id: 'ocean-night', name: '深海', group: 'dark', currency: 'pixel', price: 6 },
  { id: 'ink', name: '墨林', group: 'dark', currency: 'pixel', price: 6 },
  { id: 'rose-night', name: '玫瑰夜', group: 'dark', currency: 'pixel', price: 8 },
  { id: 'forest-night', name: '森语', group: 'dark', currency: 'pixel', price: 8 },
  { id: 'night-flight', name: '夜航', group: 'dark', currency: 'pixel', price: 10 },
  { id: 'charcoal', name: '炭', group: 'dark', currency: 'pixel', price: 10 },
]

export const TOOL_CATALOG = [
  { id: 'grid-guide', name: '网格辅助线', desc: '画布上多一层 4px 格线，大图对齐不再靠眼。', currency: 'star', price: 120 },
  { id: 'mirror-brush', name: '镜像笔', desc: '画左边，右边自己长出来。对称党省一半工。', currency: 'star', price: 260 },
  { id: 'palette-plus', name: '扩展色板', desc: '常驻色从 16 格扩到 32 格，还会记住上次用的颜色。', currency: 'star', price: 420 },
  { id: 'layer-2', name: '草稿纸', desc: '多留一层底稿，勾完线再决定上不上色。', currency: 'star', price: 860 },
  { id: 'frame-assist', name: '帧助手', desc: '能把上一帧半透明垫在下面，动起来不跑形。', currency: 'pixel', price: 24 },
  { id: 'spray-plus', name: '余色喷笔', desc: '喷出来带一点颗粒层次，画星云和旧墙特别好用。', currency: 'pixel', price: 36 },
  { id: 'stamp-kit', name: '旧站印章', desc: '信使攒下的几枚站徽印，直接盖在画上。', currency: 'pixel', price: 48 },
]

const unlockKey = (uid) => 'unlocks:' + uid
const ALL = { theme: THEME_CATALOG, tool: TOOL_CATALOG }

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json' } })

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS })
}

function readOwned(raw) {
  try {
    const o = JSON.parse(raw || '{}')
    return {
      themes: Array.isArray(o.themes) ? o.themes.filter((x) => typeof x === 'string') : [],
      tools: Array.isArray(o.tools) ? o.tools.filter((x) => typeof x === 'string') : [],
    }
  } catch {
    return { themes: [], tools: [] }
  }
}

export async function onRequestGet({ request, env }) {
  let owned = { themes: [], tools: [] }
  let star = 0
  let pixel = 0
  let loggedIn = false
  if (env.LIGHTFIELD_KV) {
    const who = await readActiveUser(env, '', request.headers.get('authorization')).catch(() => null)
    if (who && who.uid && !who.banned && !who.gone) {
      loggedIn = true
      owned = readOwned(await env.LIGHTFIELD_KV.get(unlockKey(who.uid)))
      star = await readStar(env.LIGHTFIELD_KV, who.uid)
      const book = await readBook(env.LIGHTFIELD_KV, who.uid)
      pixel = Number(book.bal) || 0
    }
  }
  return json({ ok: true, loggedIn, catalog: { themes: THEME_CATALOG, tools: TOOL_CATALOG }, owned, star, pixel })
}

export async function onRequestPost({ request, env }) {
  if (!env.LIGHTFIELD_KV) return json({ error: 'LIGHTFIELD_KV is not configured' }, 500)
  const who = await readActiveUser(env, '', request.headers.get('authorization')).catch(() => null)
  if (!who) return json({ error: '登录后才能解锁', code: 'noauth' }, 401)
  if (who.banned) return json(BANNED_ERROR, 403)
  if (who.gone) return json({ error: '账号不存在', code: 'gone' }, 401)

  let body = {}
  try {
    body = await request.json()
  } catch {
    return json({ error: 'Invalid JSON body' }, 400)
  }
  if (String(body.action || 'unlock') !== 'unlock') return json({ error: '未知操作' }, 400)

  const kindRaw = String(body.kind || '')
  const kind = kindRaw === 'theme' ? 'theme' : kindRaw === 'tool' ? 'tool' : ''
  const id = String(body.id || '')
  const item = kind && ALL[kind].find((x) => x.id === id)
  if (!item) return json({ error: '没有这件东西' }, 404)
  if (item.currency === 'free') return json({ ok: true, owned: true, free: true })

  const kv = env.LIGHTFIELD_KV
  const owned = readOwned(await kv.get(unlockKey(who.uid)))
  const bucket = kind === 'theme' ? owned.themes : owned.tools
  if (bucket.includes(id)) return json({ ok: true, already: true, ownedList: bucket })

  if (item.currency === 'star') {
    const bal = await readStar(kv, who.uid)
    if (bal < item.price) return json({ error: '星币还差 ' + (item.price - bal) + '，去委托大厅接几单吧', code: 'poor' }, 400)
    await addStar(kv, who.uid, -item.price)
  } else {
    const book = await readBook(kv, who.uid)
    if ((Number(book.bal) || 0) < item.price) {
      return json({ error: '像素币还差 ' + (item.price - (Number(book.bal) || 0)) + '，再交几幅画吧', code: 'poor' }, 400)
    }
    await creditDust(kv, who.uid, -item.price, kind === 'theme' ? '解锁涂装·' + item.name : '认领工具·' + item.name)
  }

  bucket.push(id)
  await kv.put(unlockKey(who.uid), JSON.stringify(owned))
  const star = await readStar(kv, who.uid)
  const book = await readBook(kv, who.uid)
  return json({ ok: true, id, kind, owned: bucket, star, pixel: Number(book.bal) || 0 })
}
