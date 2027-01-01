# 像素小镇 · 接手文档（HANDOFF）

> 写给下一个接手的人 / AI。先读这份，再读 `web/tools/design-language/DESIGN.md`（设计语言规则）。

## 一句话现状

项目是挂在 Cloudflare Pages 上的像素画板小镇（Vue 3 全局构建 / 无构建步骤 / KV 存储）。
**2026-12 这一轮把全站界面换成了「设计语言 V2」**，已提交并推送，线上版本 `__LW_VER = 1.8.0`。
功能逻辑基本没动，换的是模板结构、样式与配色。

- 仓库：`main` 分支，最近提交：
  - `c3d4939` feat: 设计语言 V2（纸/夜配色 + 像素字体）+ 全站界面重做
  - `dff02a5` fix: 旧页面缺 V2 样式表时自动补上；同步 404.html；版本升到 1.8.0
- 工作区还有两个与代码无关的未跟踪文档：`web/云湖OAuth2接入文档.md`、`web/云湖OAuth接入步骤.txt`（未动）
- 线上：<https://light-field.pages.dev>（push 即部署，无法在本地验证部署结果）
- **2027-01 起转向游戏化**：导航改为「驻站工牌 + 四扇舱门」（画室 / 委托 / 展厅 / 工坊），
  小镇下线换成委托，光尘改名像素币并新增星币，主题改为可解锁涂装。规范见
  `web/tools/design-language/DESIGN.md` 的「游戏外壳」「经济与解锁」「文案口吻」三节与
  `mocks/nav-game.html`；`INSTANCE.md` 顶部有改版说明。**站内代码尚未按新规范动工。**

## 设计语言 V2（必须先理解的三件事）

规则原文在 `web/tools/design-language/DESIGN.md`。三条原则：
**内容先行**（画是主角）、**一个焦点**（一屏只有一处金色强调）、**秩序**（一切落在 4px 网格）。

实现上的三个约定，**改任何样式前先确认**：

1. **变量只认 `--pl-*`**，定义在 `web/public/styles/pl-tokens.css`。
   旧主题还有一套 `--bg / --surface / --text / --accent`，两套名字故意不冲突；
   `pl-ui.css` 末尾的「全局变量层」把旧变量映射成 V2 值（`body { --bg: var(--pl-bg); … }`）。
2. **V2 样式是覆盖层**：视图的 `css` 写成 `旧样式 + '\n' + 新样式`（同权重时后出现的赢）。
   新页面/改页面时不要删旧样式，加一个 `*-v2-styles.js` 接在后面即可。
3. **重写模板必须保留 `getElementById` / `querySelector` 用到的所有 id 和类名**。
   各视图的 JS 没有跟着改，全靠这些 id 挂钩子（例如 `mine.js` 依赖 40+ 个 id）。

### V2 关键文件

| 文件 | 作用 |
| --- | --- |
| `web/public/styles/pl-tokens.css` | `--pl-*` 全部 token（颜色 / 字号 / 间距 / 圆角 / 阴影），亮「纸」+ 暗「夜」 |
| `web/public/styles/pl-ui.css` | 通用组件 `.pl-page/.pl-bar/.pl-btn/.pl-seg/...` + 全局层（旧变量映射、通栏 tabbar、圆角收敛、金底深字、二级页返回按钮/标题） |
| `web/public/styles/pixel-font.css` + `web/public/fonts/fusion-pixel/` | Fusion Pixel 12px 分片字体（29 个 woff2，按 unicode-range 按需下载）；正文不用它，只用于标题和数字（12/24/36） |
| `web/public/pl-v2-ensure.js` | 样式自愈：旧 HTML 缺 V2 三条 link 时自动补上 |
| `web/public/views/*-v2-styles.js`、`views/*/*-v2-styles.js` | 各页 V2 覆盖层（gallery / paint / town / stats） |
| `web/public/views/mine/mine-template.js` + `mine-styles.js` | 「我的」页整页重写（模板 + 样式） |
| `web/public/views/user/user-template.js` + `user-styles.js` | 画师主页整页重写 |
| `web/public/views/gallery/gallery-template.js` | 社区模板重写（双列瀑布流） |
| `web/public/views/paint/paint-settings.js` | 画板设置抽屉（布局 / 进阶功能 / 深色模式） |
| `web/tools/design-language/` | 设计语言源文件：`DESIGN.md`、`INSTANCE.md`、`tokens.css`、`components.css`、`index.html`（规范页）、`mocks/`（结构稿） |

页面迁移状态：**我的、社区、画板、小镇、数据、画师主页** 是逐页 V2（模板或样式重排）；
其余二级页（登录、设置、聊天、排行、成就、任务、头像、简介、信箱、通知、光尘、更新日志、条款、FAQ、mod、商店、卡牌、大锅饭 等）只吃「全局变量层 + 结构收敛层」，即**配色/圆角/标题统一了，结构仍是旧的**。

## 如何运行与验证

```sh
# 本地 mock 服务器（假数据，不需要 KV / 登录）
node web/tools/screenshot/server.mjs          # 后台常驻建议用 setsid / nohup
# 打开 http://127.0.0.1:8791/__preview       （多页同屏，右上角可切换亮/暗）
# 单页：http://127.0.0.1:8791/__boot?to=/gallery&theme=sakura
#        （theme 可选 light/sakura/mint/midnight/... 即 themes.js 里的 20 个 id）
```

`__boot` 会先注入 mock 登录态与画板草稿再跳转；`/api/auth` 必须返回 `loggedIn: true`，否则会被 app.js 的登录闸门踢到 `/login`（已修过）。
要截**未登录（游客）态**就加 `?guest=1`（如 `/__boot?guest=1&to=/gallery`）：它不写 `lw-token`，并给 mock 种 `mock_guest=1` cookie，让 `/api/auth` 也返回未登录。

截图（仓库自带脚本）：

```sh
bash web/tools/screenshot/shoot.sh          # 手机 + 桌面两套，输出到 ui-shots/
# 单页调试可以直接用 chromium：
chromium --headless=new --disable-gpu --no-sandbox --hide-scrollbars \
  --force-prefers-reduced-motion --force-device-scale-factor=2 --window-size=390,844 \
  --virtual-time-budget=9000 --screenshot=/tmp/x.png \
  "http://127.0.0.1:8791/__boot?to=/gallery"
```

`--force-prefers-reduced-motion` 是截图时的关键：`lw-anim` 的入场动画会让 `.lwa-io` 停在 `opacity:0`，不强制减弱动效会截到半透明页面。

验证交互可以用「探针页」：在 `web/public/` 下放一个临时 html，里面 `iframe` 指向 `/__boot?to=xxx`，
`setTimeout` 之后读 `f.contentDocument`、点按钮、把结果写进 `<pre>`，再用
`chromium --headless=new --dump-dom` 抓下来看（用完记得删掉探针文件）。

验证清单（每次改完至少做一遍）：
- 关键页截图（paint / gallery / town / mine / stats / settings，亮 + 暗）
- 全站 console：逐页 `--enable-logging=stderr` + `--dump-dom`，grep `Uncaught|TypeError|ReferenceError|SyntaxError` 应为 0

## 版本与缓存（推送前必看）

- 前端版本号：`web/public/index.html` 里的 `window.__LW_VER`（当前 `'1.8.0'`），设置页「检查更新」用它。
- Service Worker：`web/public/sw.js` 的 `VERSION`（当前 `'lw-v1.26.1'`）和 `SHELL` 预缓存清单。
  **新增任何静态文件（JS/CSS）都要：① 加进 SHELL；② 把 VERSION 升一号**，否则离线 / PWA 会拿不到。
- `web/public/404.html` 按 README 约定应与 `index.html` 完全一致（`cp index.html 404.html`）。
  之前它停在旧版、漏了 V2 的三条 link，已同步。
- 「旧 HTML + 新 JS」：推送前就在开着的页面（或缓存的旧 index.html）没有 V2 三条 link，
  会造成「布局对了、颜色字体边框全丢」。解法是 `pl-v2-ensure.js`：
  它在 `app.js`、`lw-sfx.js`、所有视图入口和 V2 样式模块顶部都被 import，缺哪条 CSS 补哪条。
  **不要删它，新增页面入口时也顺手 import 一句。**

## 已经踩过的坑（改样式前必看）

1. **导航「果冻」动画错位**：site.css 的 `glassJelly` 每一帧写死 `translateX(-50%)`（旧居中胶囊用），
   V2 通栏 tabbar 会被推左半屏。已在 `pl-ui.css` 里 `.bottom-nav.jelly { animation: none !important; }`，
   改成金色指示条淡入 `plTabBarIn`。
2. **暗色导航被旧规则盖回毛玻璃**：gallery-styles.js 有 `[data-mood="dark"] .bottom-nav { … !important }`（权重 0,2,0）。
   V2 规则要用 `html[data-mood] .bottom-nav` 提权；同理主题映射用 `html[data-theme="x"][data-mood]`。
3. **主题 20 套曾全部失效**：V2 只读 `--pl-*`，主题原来只写旧变量。
   已改 `themes.js` 的 `buildThemeCSS`：每套主题额外输出一份 `--pl-*` 映射（`light` / `dark` 除外，
   它们就是 V2 的纸 / 夜默认）。新增主题时数据结构不用变，映射会自动生成。
4. **导航位置=上（`data-nav-pos='top'`）**：V2 提权后盖掉了 site.css 的置顶规则，已补
   `html[data-mood][data-nav-pos='top'] .bottom-nav`。
5. **设置页删 DOM 记得给 JS 判空**：已删除「底部导航透明度 / 玻璃导航 / 导航栏样式」三块（V2 tabbar 下无效），
   `settings.js` 里 `glassSwitch` 加了判空；`lw-dust.js` 不再恢复旧的 `data-nav-style`。
6. **画板 `.studio` 作用域权重高**（`.studio .tools` 等 0,2,0），覆盖它要么加 `.studio` 前缀，要么用 `--pl-*` 在 `body:has(#studioFrame)` 上重定义旧变量。
7. **删除模板区块时容易多留一个 `</div>`**：删完记得数一下开闭标签，或截图确认布局没被顶歪。
8. 不要用 CSS `columns` 做瀑布流（会先填满第一列、翻页时重排跳列）。社区的瀑布流是 JS 分列：
   `gallery.js` 里 `resetCols()` / `placeCard()`（两张 `.pl-col`，卡片进当前较矮的一列）。

## 游客（免登录）公开路由

新用户不再先撞注册页。`app.js` 的 `PUBLIC_PATHS` 已加入 `/paint`、`/gallery`、`/stats`、`/u`：
游客可以直接看社区、看画师主页、在画板画画（`paintDraft` 草稿仍存 localStorage）。
写操作仍要登录，各自在视图里拦，跳转统一带 `?next=当前页`，登录后自动回原页：

- 画板：`paint.js` 的 `requireLogin()` → `/login?next=`；作者标签未登录显示「未登录 · 可先画」
- 社区：`gallery.js` 的 `goLogin(msg)`；送光尘 / 收藏 / 评论（含 401 失效分支）都走它；游客可先打评论，点发表再引导登录
- 画师主页：`user.js` 送光尘（未登录 / 401）、加好友三处跳转均带 `next`
- 登录页：`login.js` 底部两个 44px 游客入口「先画一幅 →」「先逛逛社区 →」
- 根路径 `/`：`resolveEntrance()` 在未登录时只落到 `/paint` 或 `/gallery`，不会弹去登录页
- 有旧 token 但已失效的：公开页在后台校验，过期即清 `lw-token` / `lw-user`

**新增公开页面时记得加进 `PUBLIC_PATHS`**；新增需要登录才能做的按钮，照 `goLogin(msg)` 的模式带 `next`。

## 分享卡片（动态 OG）

分享链接格式没变，仍是 `/gallery?t=时间戳`，但卡片内容现在是按作品动态生成的：

- **`web/functions/gallery.js`**：接管 `/gallery` 的 HTML。带 `?t=` 且查得到作品时，把
  `<title>`、`description`、`og:title/description/url/image`、`twitter:*` 换成这件作品的，并补
  `og:image:width/height`；没有 `?t=` 时原样返回 `index.html`。
  注意它手写了一份和 `_headers` 相同的 CSP/安全头（Function 响应不会套静态 `_headers`），改安全头记得两处同步。
- **`web/functions/og.png.js`**：`/og.png?t=时间戳` 生成 512×512 PNG 卡片；没参数、查不到或被删时
  302 回退到 `/icons/icon-512.png`。带长缓存（`max-age=86400, s-maxage=604800`）。
- **`web/functions/api/_og.js`**：纯 JS 渲染 + PNG 编码（Workers 没有 canvas/zlib）：
  纸色底 `#fdf8f2`、画作最近邻放大到 384×384 居中、细线框、底部 5×7 像素字标 `PIXEL TOWN`。
  `CompressionStream('deflate')` 压 IDAT，CRC32 自己算。改卡面样式只改这一个文件。
- 本地验证（不依赖 wrangler）：import `_og.js` 的 `renderOgPng(work)` 直接写 PNG 出来看；
  `gallery.js` / `og.png.js` 可传入假 `env`（`LIGHTFIELD_KV` + `ASSETS.fetch` 返回 index.html）单测。

## 已知遗留 / 建议的下一步

按重要性排：

1. **动画变少**（用户反馈过，已部分处理）：V2 重写后页面根类名是 `.pl-page / .mine-wrap / .tw-wrap / .u-wrap / .stats-wrap / #studioFrame`，
   `lw-anim.js` 的 `.page` / `.page > section` 匹配不上。已在 `styles/pl-ui.css` 末尾新增「动效层（V2）」：
   页面淡入、区块错峰上浮、快捷入口/作品格依次弹入、按钮/图标/分段/卡片悬停与按下反馈、主按钮掠光、未读红点心跳；
   并把握手 `lw-pxicon.js` 的默认动画档位从 `low` 改回 `std`（与设置页显示的「标准」一致）。
   `lw-anim.js` 本身的老选择器仍未改，其余二级页若还要更多动效再按需补。
2. **主题入口太深**（用户反馈「主题太少，还是说我没找到」）。其实 20 套都在：设置 → 外观 → 配色主题
   （浅色 12 套 + 夜间 8 套）。设置页顶部有个 `guideBox` 引导卡默认展开，会把「外观」往下挤。
   建议把配色主题提到更显眼的位置，或在「我的」页顶部给个快捷入口。
3. **移除 Vue** 是这一轮最初计划的一部分，但**尚未做**。现状是 Vue 只当路由和模板外壳用
   （26 个视图里只有 stats.js 用了模板语法），去掉 Vue 需要自研 router + 外壳 + 适配所有视图，是一项独立工程。
4. **剩余二级页的结构重排**：目前它们只吃了全局层，没有逐页 V2 重排（设置页、聊天页、商店、卡牌屋、大锅饭最值得做）。
5. 20 套主题里，除 light/dark 外，色板仍是旧风格调出来的（直接映射到 `--pl-*`），如有余力可按 V2 风格重调。
6. 原 `ui-shots/` 里旧的手机截图是改造前拍的；这一轮的截图在 `ui-shots/design-language-v2/`。

## 常用文件速查

```
web/public/
  index.html              入口；样式顺序：site.css → detail.css → pixel-font.css → pl-tokens.css → pl-ui.css
  app.js                  路由 / 视图懒加载 / withAutoCleanup / 底部导航 / 登录闸门
  sw.js                   Service Worker（VERSION + SHELL 清单）
  themes.js               20 套主题数据 + 生成 CSS（含 --pl-* 映射）
  pl-v2-ensure.js         V2 样式表自愈
  styles/pl-tokens.css    V2 token
  styles/pl-ui.css        V2 通用组件 + 全局层
  styles/site.css        旧全局样式（仍被依赖，勿删）
  views/*.js              26 个视图组件 { name, title, css, template, mounted() }
  views/*/*-styles.js     视图拆出的样式子模块
  views/gallery/gallery-v2-styles.js  社区 V2 层
  views/paint/paint-v2-styles.js      画板 V2 层 + 设置抽屉样式
  views/town/town-v2-styles.js        小镇 V2 层
  views/stats-v2-styles.js            数据 V2 层
  views/mine/*            我的页（模板 + 样式重写）
  views/user/*            画师主页（模板 + 样式重写）
  views/settings/*        设置页（模板被改过：删了三块导航设置、外观提到最前）
web/tools/
  design-language/        设计语言源文件与文档（DESIGN.md / INSTANCE.md）
  screenshot/server.mjs   mock 服务器（/__boot、/__preview、/api/* 假数据）
  screenshot/shoot.sh     批量截图脚本
functions/                Cloudflare Pages Functions
  gallery.js              /gallery 的 HTML：带 ?t= 时注入作品 OG meta
  og.png.js               /og.png?t= 动态 512×512 分享图
  api/_og.js              OG 图渲染 + PNG 编码 + meta 注入工具
```

> 本文件只记录接手所需的事实与坑；设计规则看 `web/tools/design-language/DESIGN.md`，
> 页面级改造细节看 `web/tools/design-language/INSTANCE.md`。
