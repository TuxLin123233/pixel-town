import { readActiveUser } from './_auth.js'
import { readStar } from './_wallet.js'
import { readBook } from './_dust.js'

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json' } })

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS })
}

/* 驻站工牌的两枚余额：星币（工分）+ 像素币（原像素币账本）。 */
export async function onRequestGet({ request, env }) {
  if (!env.LIGHTFIELD_KV) return json({ ok: true, loggedIn: false, star: 0, pixel: 0 })
  const who = await readActiveUser(env, '', request.headers.get('authorization')).catch(() => null)
  if (!who || !who.uid || who.banned || who.gone) return json({ ok: true, loggedIn: false, star: 0, pixel: 0 })
  const star = await readStar(env.LIGHTFIELD_KV, who.uid)
  const book = await readBook(env.LIGHTFIELD_KV, who.uid)
  return json({ ok: true, loggedIn: true, star, pixel: Number(book.bal) || 0 })
}
