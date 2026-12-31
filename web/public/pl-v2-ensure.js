// 设计语言 V2 样式自愈。
//
// 场景：推送之后，页面上还是旧版 index.html（推送前就开着的页面 / Service Worker
// 或浏览器缓存的旧 HTML），里面没有 V2 那三条 <link>（pixel-font / pl-tokens / pl-ui）。
// 但 JS 模块是新的（网络优先 / 切页懒加载拿到新版），于是新模板出来了，
// --pl-* 变量却没定义 → 页面变成「布局对了，颜色、字体、边框全丢」。
//
// 这里做一件事：缺哪条 CSS 就补哪条，幂等。被各个 V2 样式模块 import，
// 进到新版页面的那一瞬就会跑。
;(function () {
  try {
    var need = ['/styles/pixel-font.css', '/styles/pl-tokens.css', '/styles/pl-ui.css']
    var have = {}
    var links = document.querySelectorAll('link[rel="stylesheet"]')
    for (var i = 0; i < links.length; i++) have[links[i].getAttribute('href')] = 1
    for (var j = 0; j < need.length; j++) {
      if (have[need[j]]) continue
      var l = document.createElement('link')
      l.rel = 'stylesheet'
      l.href = need[j]
      ;(document.head || document.documentElement).appendChild(l)
    }
  } catch (e) {}
})()
