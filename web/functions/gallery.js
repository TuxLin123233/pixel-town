import { findByTime } from './api/_history.js'
import { buildOgMeta, injectOgMeta } from './api/_og.js'

/* /gallery 的 HTML 入口。
   平时它由 _redirects 的 /* → /index.html 接管；但只要这里存在一个
   Function，/gallery 的请求就会先走到这。目的只有一个：
   带 ?t= 的分享链接，返回的 HTML 里就带着那幅画的 og:title / og:image，
   微信、微博、Twitter 的爬虫不执行 JS 也能拿到正确的卡片信息。
   没有 ?t= 时原样吐回 index.html，和以前完全一样。 */

// 与 public/_headers 的全局安全头保持一致（Function 的响应不会套用静态站点里的 _headers）
const CSP =
  "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; media-src 'self' blob:; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests"

const HTML_HEADERS = {
  'Content-Type': 'text/html; charset=utf-8',
  // 带 t 的页面 meta 依赖作品数据，不能长缓存
  'Cache-Control': 'public, max-age=60, s-maxage=300',
  'Content-Security-Policy': CSP,
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'geolocation=(), microphone=(), camera=(), payment=(), usb=(), magnetometer=(), gyroscope=()',
}

export async function onRequestGet(context) {
  const { request, env } = context
  const url = new URL(request.url)

  const indexRes = await env.ASSETS.fetch(
    new Request(new URL('/index.html', url.origin).toString(), { headers: { Accept: 'text/html' } })
  )
  if (!indexRes.ok) return indexRes
  let html = await indexRes.text()

  const t = Number(url.searchParams.get('t'))
  if (Number.isFinite(t) && t > 0 && env.LIGHTFIELD_KV) {
    try {
      const found = await findByTime(env.LIGHTFIELD_KV, t)
      const entry = found && found.entry
      if (entry && Array.isArray(entry.pixels) && entry.pixels.length) {
        const meta = buildOgMeta({ work: entry, origin: url.origin, time: t })
        html = injectOgMeta(html, meta)
      }
    } catch (e) {
      // 查不到就用默认 meta，不影响页面本身
    }
  }

  return new Response(html, { status: 200, headers: HTML_HEADERS })
}
