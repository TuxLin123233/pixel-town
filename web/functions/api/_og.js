/* 动态 OG 分享图（/og.png?t=时间戳）与 /gallery?t= 的 meta 注入。
   ------------------------------------------------------------------
   为什么放在 Pages Functions：分享卡片要显示「那幅画」本身，而
   index.html 是静态的，og:image 写死了站点图标。浏览器打开链接时是
   SPA 渲染没问题，但微信 / 微博 / Twitter 的爬虫只看原始 HTML 和
   图片，所以必须由服务端按 ?t= 生成。

   实现约束：
     · Workers 没有 canvas / zlib，PNG 用纯 JS 拼 + CompressionStream('deflate')
     · 画作像素本来就是 [r,g,b] 数组，直接最近邻放大，不引入任何依赖
     · 卡面只用纸色底 + 细线框 + 底部像素字标，不画自定义字形（中文没法在
       Worker 里排版），作品本身才是主角
*/

const PAPER = [253, 248, 242] // --pl-bg
const FRAME = [233, 224, 211] // --pl-line
const MUTED = [138, 127, 114] // --pl-text-2

const W = 512
const H = 512
const ART = 384 // 画作展示区边长：16→24px/格，32→12px/格，64→6px/格 都能整除

/* ---------- 极简 5×7 像素字（只做字标，不需要全套） ---------- */
const GLYPHS = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01111', '10000', '10000', '10000', '10000', '10000', '01111'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  G: ['01111', '10000', '10000', '10011', '10001', '10001', '01111'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  J: ['00111', '00010', '00010', '00010', '00010', '10010', '01100'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  Q: ['01110', '10001', '10001', '10001', '10101', '10010', '01101'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
  0: ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  1: ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  2: ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
  3: ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  4: ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  5: ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  6: ['01110', '10000', '10000', '11110', '10001', '10001', '01110'],
  7: ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  9: ['01110', '10001', '10001', '01111', '00001', '00001', '01110'],
}

/* ---------- 像素画布 ---------- */
function makeCanvas(w, h, bg) {
  const buf = new Uint8Array(w * h * 3)
  for (let i = 0; i < w * h; i++) {
    buf[i * 3] = bg[0]
    buf[i * 3 + 1] = bg[1]
    buf[i * 3 + 2] = bg[2]
  }
  return buf
}

function put(buf, w, h, x, y, c) {
  if (x < 0 || y < 0 || x >= w || y >= h) return
  const i = (y * w + x) * 3
  buf[i] = c[0]
  buf[i + 1] = c[1]
  buf[i + 2] = c[2]
}

function fillRect(buf, w, h, x, y, rw, rh, c) {
  for (let yy = y; yy < y + rh; yy++) {
    for (let xx = x; xx < x + rw; xx++) put(buf, w, h, xx, yy, c)
  }
}

// 空心细线框（2px），画作周围留一点呼吸
function strokeRect(buf, w, h, x, y, rw, rh, thick, c) {
  fillRect(buf, w, h, x, y, rw, thick, c)
  fillRect(buf, w, h, x, y + rh - thick, rw, thick, c)
  fillRect(buf, w, h, x, y + thick, thick, rh - thick * 2, c)
  fillRect(buf, w, h, x + rw - thick, y + thick, thick, rh - thick * 2, c)
}

function drawText(buf, w, h, text, startX, startY, scale, color) {
  let x = startX
  for (const raw of String(text).toUpperCase()) {
    const g = GLYPHS[raw]
    if (g) {
      for (let r = 0; r < g.length; r++) {
        for (let c = 0; c < g[r].length; c++) {
          if (g[r][c] === '1') fillRect(buf, w, h, x + c * scale, startY + r * scale, scale, scale, color)
        }
      }
    }
    // 空格和其他字符都按 5 格宽 + 1 格间距推进
    x += 6 * scale
  }
  return x - scale
}

function textWidth(text, scale) {
  return Math.max(0, String(text).length * 6 * scale - scale)
}

function clampByte(v) {
  const n = Number(v)
  if (!Number.isFinite(n)) return 255
  return n < 0 ? 0 : n > 255 ? 255 : Math.round(n)
}

/* ---------- 把作品画进卡面 ---------- */
function paintArt(buf, pixels, size) {
  const declared = size === 32 || size === 64 ? size : 16
  const len = pixels.length
  let n = declared
  // 以像素数组实际长度为准，老数据 size 字段可能不准
  const root = Math.round(Math.sqrt(len))
  if (root * root === len && root >= 2 && root <= 128) n = root

  const cell = Math.max(0.5, Math.floor(ART / n))
  const artPx = cell * n
  const ox = Math.round((W - artPx) / 2)
  const oy = Math.round((H - 56 - artPx) / 2)

  // 细线框
  strokeRect(buf, W, H, ox - 10, oy - 10, artPx + 20, artPx + 20, 2, FRAME)

  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const p = pixels[y * n + x]
      if (!Array.isArray(p) || p.length < 3) continue
      const rgb = [clampByte(p[0]), clampByte(p[1]), clampByte(p[2])]
      // cell 可能不是整数（非 16/32/64 的旧尺寸），用取整矩形兜底
      const x0 = ox + Math.round(x * cell)
      const x1 = ox + Math.round((x + 1) * cell)
      const y0 = oy + Math.round(y * cell)
      const y1 = oy + Math.round((y + 1) * cell)
      fillRect(buf, W, H, x0, y0, Math.max(1, x1 - x0), Math.max(1, y1 - y0), rgb)
    }
  }
}

/* ---------- PNG 编码（RGB8，deflate 交给 CompressionStream） ---------- */
let CRC_TABLE = null
function crcTable() {
  if (CRC_TABLE) return CRC_TABLE
  const t = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    t[n] = c >>> 0
  }
  CRC_TABLE = t
  return t
}

function crc32(bytes) {
  const t = crcTable()
  let c = 0xffffffff
  for (let i = 0; i < bytes.length; i++) c = t[(c ^ bytes[i]) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function u32be(n) {
  return new Uint8Array([(n >>> 24) & 0xff, (n >>> 16) & 0xff, (n >>> 8) & 0xff, n & 0xff])
}

function ascii(s) {
  const out = new Uint8Array(s.length)
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i) & 0xff
  return out
}

function concat(parts) {
  let total = 0
  for (const p of parts) total += p.length
  const out = new Uint8Array(total)
  let off = 0
  for (const p of parts) {
    out.set(p, off)
    off += p.length
  }
  return out
}

function chunk(type, data) {
  const len = u32be(data.length)
  const body = concat([ascii(type), data])
  return concat([len, body, u32be(crc32(body))])
}

async function deflate(bytes) {
  const cs = new CompressionStream('deflate')
  const writer = cs.writable.getWriter()
  writer.write(bytes)
  writer.close()
  const reader = cs.readable.getReader()
  const parts = []
  for (;;) {
    const { value, done } = await reader.read()
    if (done) break
    if (value && value.length) parts.push(value)
  }
  return concat(parts)
}

async function encodePng(buf, w, h) {
  // 每行加一个 filter=0 字节
  const stride = w * 3
  const raw = new Uint8Array(h * (stride + 1))
  for (let y = 0; y < h; y++) {
    raw[y * (stride + 1)] = 0
    raw.set(buf.subarray(y * stride, (y + 1) * stride), y * (stride + 1) + 1)
  }
  const ihdr = concat([
    u32be(w),
    u32be(h),
    new Uint8Array([8, 2, 0, 0, 0]), // 8bit / truecolor RGB / deflate / 无滤波 / 非隔行
  ])
  const idat = await deflate(raw)
  return concat([
    new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', idat),
    chunk('IEND', new Uint8Array(0)),
  ])
}

/* ---------- 对外：生成 PNG ---------- */
export async function renderOgPng(work) {
  const pixels = work && Array.isArray(work.pixels) ? work.pixels : null
  if (!pixels || !pixels.length) return null

  const buf = makeCanvas(W, H, PAPER)
  paintArt(buf, pixels, work.size)

  // 底部字标：PIXEL TOWN，居中、留白克制
  const label = 'PIXEL TOWN'
  const scale = 3
  const lw = textWidth(label, scale)
  drawText(buf, W, H, label, Math.round((W - lw) / 2), 466, scale, MUTED)

  return encodePng(buf, W, H)
}

export function ogImageUrl(origin, time) {
  return `${origin}/og.png?t=${encodeURIComponent(time)}`
}

/* ---------- 对外：拼 /gallery?t= 的 meta ---------- */
function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function buildOgMeta({ work, origin, time }) {
  const name = (work && (work.workName || work.name)) || '未命名作品'
  const author = (work && work.author) || '匿名'
  const size = work && (work.size === 32 || work.size === 64) ? work.size : 16
  // 不少作品的标题就是作者名，别拼成「詹周 · 詹周 · 像素小镇」
  const title = name === author ? `${name} · 像素小镇` : `${name} · ${author} · 像素小镇`
  const description = `画师 ${author} 的 ${size}×${size} 像素画，点开直接看，还能在像素小镇一起画。`
  return {
    title,
    description,
    image: ogImageUrl(origin, time),
    imageAlt: `${name} - ${author} 的像素画`,
    url: `${origin}/gallery?t=${encodeURIComponent(time)}`,
  }
}

function setMetaTag(html, attr, key, value) {
  const esc = escapeHtml(value)
  const re = new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*/?>`)
  if (re.test(html)) return html.replace(re, `<meta ${attr}="${key}" content="${esc}">`)
  return html
}

export function injectOgMeta(html, meta) {
  const esc = escapeHtml
  let out = html

  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
  out = setMetaTag(out, 'name', 'description', meta.description)
  out = setMetaTag(out, 'property', 'og:title', meta.title)
  out = setMetaTag(out, 'property', 'og:description', meta.description)
  out = setMetaTag(out, 'property', 'og:url', meta.url)
  out = setMetaTag(out, 'property', 'og:image', meta.image)
  out = setMetaTag(out, 'name', 'twitter:card', 'summary_large_image')
  // 去掉可能旧的 twitter:image，统一在下面补全
  out = out.replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/g, '')

  const extra = [
    `<meta property="og:site_name" content="像素小镇">`,
    `<meta property="og:image:width" content="${W}">`,
    `<meta property="og:image:height" content="${H}">`,
    `<meta property="og:image:type" content="image/png">`,
    `<meta property="og:image:alt" content="${esc(meta.imageAlt || meta.title)}">`,
    `<meta name="twitter:title" content="${esc(meta.title)}">`,
    `<meta name="twitter:description" content="${esc(meta.description)}">`,
    `<meta name="twitter:image" content="${esc(meta.image)}">`,
  ].join('\n    ')

  return out.replace('</head>', `    ${extra}\n  </head>`)
}
