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

/* 这 8 件对应画板 / 设置里的「进阶功能」，id 与 settings-constants.js 的 FEATURES key 一一对应。
   未解锁时对应功能在画板里不显示（题目模式、帧动画、像素相机、镜像按钮、标签、草稿槽…），
   解锁后自动开启，之后仍可在设置里本地关闭。 */
export const TOOL_CATALOG = [
  { id: 'prompt', name: '题目模式', desc: '按主题出题创作，没灵感时有人给你递个话头。', currency: 'star', price: 120 },
  { id: 'tags', name: '作品标签', desc: '给作品加标签，方便别人在展厅里搜到。', currency: 'star', price: 160 },
  { id: 'mirror', name: '镜像绘制', desc: '落笔自动左右对称，画头像和对称花纹省一半工。', currency: 'star', price: 200 },
  { id: 'image', name: '像素相机', desc: '把照片一键转成像素画，再自己动手改。', currency: 'star', price: 280 },
  { id: 'daily', name: '每日挑战', desc: '每天一个题目，画完进当天榜单。', currency: 'star', price: 300 },
  { id: 'drafts', name: '多草稿槽', desc: '同时存 3 幅草稿，切来切去不打架。', currency: 'star', price: 420 },
  { id: 'contest', name: '本周主题', desc: '每周一个主题赛，社区投票选最佳。', currency: 'pixel', price: 18 },
  { id: 'anim', name: '帧动画', desc: '逐帧作画并导出循环 GIF。', currency: 'pixel', price: 24 },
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
