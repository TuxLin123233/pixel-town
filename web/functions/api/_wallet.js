/* 星币钱包：站内工分（委托报酬、基础工具、普通涂装）。
   像素币就是原来的像素币，仍在 dust:<uid> 账本里，不重复存。 */
export const starKey = (uid) => 'star:' + uid
export const STAR_START = 0

export async function readStar(kv, uid) {
  if (!kv || !uid) return 0
  const raw = await kv.get(starKey(uid))
  const n = Number(raw)
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : STAR_START
}

/** delta 可正可负；余额不会被扣成负数，返回扣/加之后的余额 */
export async function addStar(kv, uid, delta) {
  if (!kv || !uid) return 0
  const cur = await readStar(kv, uid)
  const next = Math.max(0, cur + Math.floor(Number(delta) || 0))
  await kv.put(starKey(uid), String(next))
  return next
}
