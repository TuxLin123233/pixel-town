// 空白作品的判定。
//
// 画板默认底色是纯白 [255,255,255]，一格都没动过就发布，社区里就是一张白纸。
// 这类作品没有内容，不该进社区、也不该占历史容量。
// 阈值和头像那边一致：每一格都接近白色才算空白，只要有一格上了色就保留。

const WHITE = 246

export function isBlankPixels(px) {
  if (!Array.isArray(px) || !px.length) return true
  for (const p of px) {
    if (!Array.isArray(p) || p.length < 3) return false
    if (p[0] > WHITE && p[1] > WHITE && p[2] > WHITE) continue
    return false
  }
  return true
}

export function isBlankFrames(frames) {
  if (!Array.isArray(frames) || !frames.length) return true
  // frames[i] 是「若干行、每行若干 [r,g,b]」；flat() 一层正好摊成像素数组
  return frames.every((f) => isBlankPixels(Array.isArray(f) ? f.flat() : f))
}

export function isBlankEntry(e) {
  // 早期历史条目直接就是像素数组本身
  if (Array.isArray(e)) return isBlankPixels(e)
  if (!e || typeof e !== 'object') return true
  if (e.anim && Array.isArray(e.anim.frames) && e.anim.frames.length) {
    return isBlankFrames(e.anim.frames)
  }
  return isBlankPixels(e.pixels)
}
