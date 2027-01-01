import { findByTime } from './api/_history.js'
import { renderOgPng } from './api/_og.js'

/* 动态分享图：/og.png?t=作品时间戳
   没带 t、作品不存在（或已被删）、或生成失败时，退回到站点图标，
   保证任何一个分享链接都至少有一张图，不会裂成空白。 */
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url)
  const fallback = () => Response.redirect(new URL('/icons/icon-512.png', url.origin).toString(), 302)

  const t = Number(url.searchParams.get('t'))
  if (!Number.isFinite(t) || t <= 0) return fallback()
  if (!env.LIGHTFIELD_KV) return fallback()

  try {
    const found = await findByTime(env.LIGHTFIELD_KV, t)
    const entry = found && found.entry
    if (!entry || !Array.isArray(entry.pixels) || !entry.pixels.length) return fallback()
    const png = await renderOgPng(entry)
    if (!png) return fallback()
    return new Response(png, {
      status: 200,
      headers: {
        'Content-Type': 'image/png',
        // 同一时间戳对应同一幅画，可以放心长缓存；万一被删最多残留几天
        'Cache-Control': 'public, max-age=86400, s-maxage=604800',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch (e) {
    return fallback()
  }
}
