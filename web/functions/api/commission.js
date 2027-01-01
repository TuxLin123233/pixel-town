import { readActiveUser, BANNED_ERROR } from './_auth.js'
import { COMMISSIONS, commKey, readProgress } from './_commission.js'
import { addStar, readStar } from './_wallet.js'
import { creditDust } from './_dust.js'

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

export async function onRequestGet({ request, env }) {
  if (!env.LIGHTFIELD_KV) return json({ ok: true, list: COMMISSIONS, done: [], active: '', loggedIn: false })
  const who = await readActiveUser(env, '', request.headers.get('authorization')).catch(() => null)
  if (!who || !who.uid || who.banned || who.gone) {
    return json({ ok: true, list: COMMISSIONS, done: [], active: '', loggedIn: false })
  }
  const p = readProgress(await env.LIGHTFIELD_KV.get(commKey(who.uid)))
  return json({ ok: true, list: COMMISSIONS, done: p.done, active: p.active, loggedIn: true })
}

export async function onRequestPost({ request, env }) {
  if (!env.LIGHTFIELD_KV) return json({ error: 'LIGHTFIELD_KV is not configured' }, 500)
  const who = await readActiveUser(env, '', request.headers.get('authorization')).catch(() => null)
  if (!who) return json({ error: '登录后才能交付委托', code: 'noauth' }, 401)
  if (who.banned) return json(BANNED_ERROR, 403)
  if (who.gone) return json({ error: '账号不存在', code: 'gone' }, 401)

  let body = {}
  try {
    body = await request.json()
  } catch {
    return json({ error: 'Invalid JSON body' }, 400)
  }
  const action = String(body.action || '')
  const id = String(body.id || '')
  const task = COMMISSIONS.find((c) => c.id === id)
  if (!task) return json({ error: '没有这张委托单' }, 404)

  const kv = env.LIGHTFIELD_KV
  const progress = readProgress(await kv.get(commKey(who.uid)))

  if (action === 'accept') {
    progress.active = id
    await kv.put(commKey(who.uid), JSON.stringify(progress))
    return json({ ok: true, active: progress.active })
  }

  if (action === 'deliver') {
    if (progress.done.includes(id)) return json({ error: '这单已经交过了', code: 'done' }, 409)
    progress.done.push(id)
    if (progress.active === id) progress.active = ''
    await kv.put(commKey(who.uid), JSON.stringify(progress))
    const star = await addStar(kv, who.uid, task.star)
    if (task.pixel > 0) await creditDust(kv, who.uid, task.pixel, '委托余色')
    return json({ ok: true, id, starGain: task.star, pixelGain: task.pixel, star, done: progress.done })
  }

  return json({ error: '未知操作' }, 400)
}
