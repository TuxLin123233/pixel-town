# AGENTS.md · 像素小镇 AI 接手入口

> 给任何接手这个项目的 AI（WorkBuddy / Claude Code / Codex / Cursor…）。
> **先读完本文件再动手**；下面所有链接都是按需读，不要一次全读。

## 0. Token 纪律

- 本文件是唯一常驻上下文（约 3k tokens）。`HANDOFF.md`、`web/README.md`、`DESIGN.md`、`INSTANCE.md` 只按任务节选，不全文读。
- 读代码先 `Grep -n` 定位，再用 `Read offset/limit` 或 `sed -n 'a,bp'`；不要 `cat` 大文件：
  `views/paint.js` 3018 行、`views/gallery.js` 2891、`views/chat.js` 1545、`views/town.js` 1385、`views/mine.js` 1367、`views/admin.js` 1037。
- **不要读 / 不要提交**：`ui-shots/`（8MB，已 ignore）、`.lw-dev/`（63MB 旧页面存档）、`build/`（184MB）、`宣传图/`、`展示图.jpg`、`.git` 历史。搜索加 `--exclude` 或限定到 `web/`。
- 命令输出截断（`| head -20`、`| tail`、`grep -E`）。改完只汇报：改了什么 / 验证结果 / 未解决风险 / 下一步，不写长报告。
- 现行文档统一用中文；新写文件避免重复已有内容，用「指针 + 一句结论」。

## 1. 一句话

像素小镇是挂在 **Cloudflare Pages** 上的像素画创作社区：**Vue 3 全局构建（无打包）+ Pages Functions + Cloudflare KV**，另有 ESP32-C3 灯板硬件（已停更，仅存档）。
线上 `https://light-field.pages.dev`；**push 到 `main` 即部署**（无法在本地验证部署结果）。
2027-01 起已改为**接委托作画的站内游戏**（四舱门 + 工牌 + 星币/像素币 + 解锁）：设计规范与站内代码均已落地，最新状态见 §7。

## 2. 目录地图（按需进入）

| 路径 | 内容 | 什么时候读 |
| --- | --- | --- |
| `HANDOFF.md` | 接手文档：V2 设计约定、踩过的坑、运行/缓存规则 | 改样式/模板、发版前 |
| `web/README.md` | 前端结构、视图拆分约定、文案语气、接口表 | 改代码前查约定 |
| `web/tools/design-language/DESIGN.md` | 设计规范：V2 + **游戏外壳/经济解锁/委托文案口吻** | 做 UI、主题、文案 |
| `web/tools/design-language/INSTANCE.md` | 各页 V2 迁移记录 + 2027-01 游戏化改版说明 | 查某页改过什么 |
| `web/public/` | 前端 SPA（`index.html`、`app.js`、`views/`、`styles/`、`lw-*.js`） | 改界面/交互 |
| `web/functions/` | Pages Functions：`api/*.js` + 根路由 `gallery.js` `og.png.js` | 改后端/接口 |
| `web/tools/screenshot/` | mock 服务器、截图脚本、宣传图脚本 | 本地验证 |
| `web/tools/design-language/` | 规范页 `index.html`、`mocks/`（含 `nav-game.html`）、`nav-game-v1.png` | 改设计稿 |
| `.workbuddy/memory/` | 每日工作日志 + `MEMORY.md`（常驻指令） | 接手上工前看最近日志 |
| 根目录硬件文件 | `光域.ino`、`demo/`、`我的文档.md`、`电路图.png`（存档，不维护） | 基本不用 |

## 3. 本地运行与验证

```sh
# 本地 mock（静态托管 + 假 /api/*，端口 8791；后台跑用 run_in_background，别用 &）
node web/tools/screenshot/server.mjs
# 看页面：http://127.0.0.1:8791/__preview  或  /__boot?to=/gallery&theme=sakura
# 游客态（无 token、/api/auth 也返回未登录）：/__boot?guest=1&to=/gallery

# 截图（手机 390×844；--force-prefers-reduced-motion 避免入场动画截到半透明）
chromium --headless=new --disable-gpu --no-sandbox --hide-scrollbars \
  --force-prefers-reduced-motion --force-device-scale-factor=2 --window-size=390,844 \
  --virtual-time-budget=9000 --screenshot=/tmp/x.png \
  "http://127.0.0.1:8791/__boot?to=/paint"

# console 零报错检查（逐页 grep 应为空）
chromium --headless=new --disable-gpu --no-sandbox --enable-logging=stderr --v=0 \
  --virtual-time-budget=8000 --dump-dom "url" 2>&1 >/tmp/dom.html | grep -E "Uncaught|TypeError|ReferenceError|SyntaxError"

node --check <file.js>                 # 语法
python3 web/tools/check-tdz.py <file>  # 视图 TDZ 检查（function 提升引用未初始化 let/const，chat.js 踩过）
node web/tools/test-gravity.cjs        # lw-gravity 物理逻辑测试
```

- **Functions 单测**：直接 `import { onRequestGet } from '…/functions/…'`，传假 `env`（KV 用 Map 桩、`ASSETS.fetch` 返回 `index.html`）即可跑，无需 wrangler。参考 `functions/api/_pub.mjs`、`og.png.js` 的测法。
- mock 登录态写在 `localStorage` 的 `lw-token`（`lw-user` 存用户名本身，不是 JSON）；画板的提示同意在 cookie `paint_consent`；`/paint` 需要 `paintDraft` 草稿否则停在遮罩弹层。
- 没有 `wrangler.toml`；构建/KV 绑定/环境变量在 Cloudflare Pages 控制台配：`Root=web`、`Build output=public`、Build command `true`。
- 线上改动验证：push 后等约 20–35 秒，`curl https://light-field.pages.dev/...` 查内容。

## 4. 架构速记

### 前端（无构建 SPA）

- `index.html`：外壳 + 内联样式 + `window.__LW_VER`（当前 `'1.14.0'`）。**`404.html` 必须与 `index.html` 完全一致**（`cp index.html 404.html`）。
- `app.js`：Vue Router 路由表（约 40 条）→ `loadView('x')` 动态 import `views/x.js`，把该视图 `css` 注入 `#view-style`；`withAutoCleanup()` 自动回收视图的定时器/全局监听；底部导航四扇舱门 `NAV_ITEMS`（画室/委托/展厅/工坊）+ 顶部深墨驻站 HUD；`PUBLIC_PATHS = ['/login','/terms','/copyright','/faq','/changelog','/paint','/gallery','/commission','/stats','/u']` 允许游客进入，写操作由各视图引导登录并带 `next`；`window.__lwRouter` 供视图跳转。
- 视图模块：`views/*.js` 导出 `{ name, title, css, template, mounted() }`。超大视图拆成 `*-styles.js` / `*-template.js` / `*-constants.js`（拆分规则见 `web/README.md`：搬代码不改逻辑；`const` 必须纯字面量且只读）。
- 样式顺序：`site.css → detail.css → pixel-font.css → pl-tokens.css → pl-ui.css`。V2 规则：变量只认 `--pl-*`（`pl-tokens.css`）；视图 V2 层是 `旧样式 + '\n' + 新层` 覆盖；`pl-v2-ensure.js` 在入口顶部 import，给缺 V2 样式的旧 HTML 自愈；`pl-ui.css` 末尾是全局映射 + V2 动效层 + `prefers-reduced-motion`。
- 通用件：`lw-dust.js`（光尘账本，将来改名像素币）、`lw-pxicon.js`（自绘像素图标；默认档位已改回 `std`）、`lw-sfx.js`、`lw-gravity.js`、`lw-thumb.js`、`lw-dialog.js`、`lw-workmenu.js` 等。
- Service Worker `sw.js`：`VERSION`（当前 `lw-v1.32.0`）+ `SHELL` 预缓存清单；策略：`/api/` 只走网络；导航/JS/CSS 网络优先缓存兜底；静态图标缓存优先。**新增任何静态 JS/CSS 都要加进 `SHELL` 并升 `VERSION`**。

### 后端（Pages Functions）

- `functions/api/*.js` 映射 `/api/*`；**以下划线开头的 `_*.js` 是工具模块不是路由**（`_history.js` 存储、`_auth.js`、`_mod.js`、`_dust.js`、`_follow.js`、`_mail.js`、`_notify.js`、`_invite.js`、`_og.js` 等）。
- 根路由：`functions/gallery.js`（`/gallery` HTML：带 `?t=` 时按作品注入 OG/Twitter meta；无 `?t=` 原样回 `index.html`；手写了一份与 `_headers` 相同的安全头）；`functions/og.png.js`（`/og.png?t=` 实时生成 512×512 PNG 分享卡，纯 JS 编码 PNG + `CompressionStream('deflate')`，兜底 302 到 `/icons/icon-512.png`）。
- 环境绑定：`LIGHTFIELD_KV`（必须）、`AUTH_SECRET`（账号令牌签名，必填否则登录 500）、`ADMIN_KEY`（`/api/admin/*` 用 `x-admin-key`）。
- 账号：PBKDF2-SHA256 10000 次（Workers 免费版 10ms CPU 限制）、无状态签名 token 30 天（`Authorization: Bearer`）。KV：`acc:<uid>`、`accname:<小写名>`、`dust:<uid>`、`follow-out:/follow-in:<uid>`、`mbox:<uid>`、`mods`、`hidden`、`modban:<uid>`、`hide:<time>` 等。
- 作品历史：`hmeta` = `{chunks, count}` + `h:c0…` 分块（每块 300 条，`HISTORY_MAX=5000`）；`pixels` 是最新单条指针；`_history.js` 有 `findByTime/findIndexByTime/recentHistory/readAllHistory/appendEntry/markByTime/removeByTime`；空白作品 `_blank.js` 过滤；`/api/get?locate=<time>` 取单件（`index` 从最新往回数，**别和 `readAllHistory` 的方向混**）。
- 主要接口：`/api/auth`（注册/登录/校验）、`/api/set`（发布：限流、去重、尺寸 16/32/64、可选 `anim`）、`/api/get`（列表/搜索 `q`/作者/标签/`locate`/`single=1` 灯板/`discover`）、`/api/like`、`/api/profile`、`/api/mine`、`/api/dust`、`/api/follow`、`/api/comment`、`/api/report`、`/api/mod`、`/api/admin/*`、`/api/invite`、`/api/dailytask`、`/api/achieve`、`/api/contest`、`/api/notify`、`/api/mail`、`/api/chat`、`/api/town*`、`/api/towngame` 等（完整见 `web/functions/api/`，共 60+ 文件）。
- 安全：`_headers` 里全局 CSP/安全头只作用于静态资源；**Function 响应不套 `_headers`**（需要就自己写，参照 `gallery.js`）。`/api/*` 接口不缓存。

## 5. 硬规则（碰了会炸）

1. 改模板**保留所有被 JS 用 `getElementById/querySelector` 挂载的 id/class**（`mine.js` 依赖 40+ 个 id；视图拆出的子模块里的字符串同理）。
2. 新增静态文件 → 加 `sw.js` 的 `SHELL` + `VERSION` 升一号；发版同步 `index.html` 的 `__LW_VER`；`index.html` 与 `404.html` 保持一致。
3. 不要删旧样式；V2 是覆盖层（`旧 + '\n' + 新`）。V2 变量只认 `--pl-*`。
4. 页面根元素的入场动效**只动 opacity/transform 且根元素只用 opacity**：画板/画师页里有 `position: fixed` 后代，根元素带 transform 会把它们拉偏。
5. 密钥/口令（`ADMIN_KEY`、`AUTH_SECRET`、用户密码）**不写入任何文件、日志、memory、提交**；本机没有管理员口令，需要时问用户。
6. 面向用户的文案按 `DESIGN.md` 的口吻写：委托要像站里熟人说话，不写命令腔/AI 腔；约束参数放标签不进台词。改文案别动 `id`/`class` 和 JS 依赖的状态字符串。
7. 不主动改 `.workbuddy/`（除按规则追加当日日志/更新 `MEMORY.md` 与用户明确要求外）；不删除 `.workbuddy`。
8. 改完至少做：`node --check`、mock 截图、console 报错检查；涉及 Functions 用假 env 单测。**不要只测单函数不跑整页**（TDZ 坑）。
9. 别把 `ui-shots/`、`.lw-dev/`、`build/` 提交进 git；push 前 `git status` 确认。
10. 委托新功能的路由/命名（如 `/commission` `/workshop`）以 `DESIGN.md` 为准，尚未在 `app.js` 实现，实施时同步更新本文件 §7。

## 6. 高频坑（详见 HANDOFF.md「已经踩过的坑」）

- 导航旧「果冻」动画 `glassJelly` 写死 `translateX(-50%)`，V2 通栏 tabbar 会被推偏，已在 `pl-ui.css` 关掉。
- 主题 20 套靠 `themes.js` 的 `buildThemeCSS` 额外生成 `--pl-*` 映射；暗色/导航覆盖权重需用 `html[data-mood] .xxx` 提权。
- 设置页删过三块 DOM，加判空；改模板删块时数清 `</div>`。
- 瀑布流不能用 CSS `columns`，用 `gallery.js` 的 `resetCols()/placeCard()` 两列 JS 分列。
- 画板 `.studio` 权重高（0,2,0），覆盖它加 `.studio` 前缀或用 token 重定义。
- `--force-prefers-reduced-motion` 截图才稳定；动效层在 `pl-ui.css` 末尾，省电档只停循环动效。
- 改 `gallery?t=` 分享链路时注意：旧作品要顺序加载到目标再平滑滚动，headless 截图可能空白，别慌，查 DOM/console。

## 7. 当前状态（2027-01-01）

**已上线（最近提交）**

- `5715fec` 游戏化设计规范（文档 + mock + token/组件）
- `a8fcad6` 动态 OG 分享图（`/og.png?t=` + `/gallery?t=` meta）
- `3189615` 游客公开路由（`/paint /gallery /stats /u` 免登录，写操作登录带回跳）
- `b5b5e37` 我的页 4×2 网格、V2 动效层、默认动画档位回 `std`、举报加「血腥暴力」

**2027-01-01 游戏化改版第一轮（已做，待在线上复核）**

1. **游戏外壳**：`app.js` 换成顶部驻站工牌（头像/名字/Lv/星币/像素币/主灯进度）+ 底部四扇舱门（画室 `/paint`、委托 `/commission`、展厅 `/gallery`、工坊 `/workshop`）；`/mine` 重定向 `/workshop`（另有 `views/workshop.js` 包装以便预载）；样式在 `pl-ui.css` 末尾「游戏外壳」。
2. **小镇下线**：`/town*` 路由、底栏、设置快捷入口、画师主页「逛他家」按钮已移除（页面文件与 KV/接口数据保留作回滚，未删）。
3. **委托**：`views/commission.js` 委托大厅（5 张口语化委托单、接取 → 画室 → 发布即交单）+ `functions/api/commission.js`（GET/POST accept/deliver；奖励走 `_wallet.js` 星币与 `_dust.js` 像素币）；`paint.js` 发布成功后自动交单并 toast。游客可看，交付需登录（本地 `lw-comm-done` 兜底）。
4. **货币**：全站「光尘」文案改为「像素币」；新增星币（KV `star:<uid>`，`/api/coin` 返回两种余额给工牌）。
5. **工坊**：`mine-template.js` 重写为工坊（工牌/钱包/创作账本/工具柜/舱室涂装/快捷入口/作品），保留全部旧 id；`mine-workshop-styles.js` + `workshop-extras.js`；工具与主题解锁走 `functions/api/unlock.js`（目录+价格+按账号 `unlocks:<uid>`，星币扣 `star:<uid>`、像素币扣 dust 账本；免费主题直接可用）。设置页主题选择加了未解锁提示。
6. **展厅**：`gallery-template.js` 标题改「展厅」，本周大赛/佳作展示/投票按钮用 CSS 隐藏（模板节点与 JS 逻辑仍在，后续可删干净）。
7. **UI 第二轮（按设计稿重做画室 / 展厅 / 工坊）**：全局顶栏改为深墨「驻站 HUD」（`app.js` + `pl-ui.css`）；画室外壳 `paint/paint-game-styles.js` + 模板 gp-head/委托条（色板与绘画工具按设计稿 `tray-row` 左右并排：`.studio-trays`，左色板 1.15 / 右工具 3 列）（暗色显示器框、色板托盘、键帽工具、金色发布）；展厅 `gallery/gallery-game-styles.js` + 模板「陈列廊」抬头/驻站画师标题（木框画作 + 白铭牌，隐藏比赛/佳作/投票）；工坊模板重写为报到条 + 工具槽 + 涂装托盘 + 抽屉一行（取消重复个人卡，旧 id 藏 `.ws-hidden`）。SW 1.28.0 / `__LW_VER` 1.10.0。
8. **像素游戏弹窗层（全站统一）**：`pl-ui.css` 末尾追加像素弹窗层（1px 线框 + 浅硬投影 + 深墨终端头 + 金线 + 键帽按钮；**设计红线：禁止 2px 以上黑粗边**），覆盖 toast、展厅/画室全部 overlay、聊天小弹层等；`lw-dialog.js` 确认框重写为「站内终端」像素弹窗（默认图标改为像素符号），`lw-workmenu.js` 作品菜单、`lw-fx.js` 快捷键面板同风格；工坊解锁改用 `lwConfirm`（不再 window.confirm）。SW 1.29.0 / `__LW_VER` 1.11.0。
9. **旧 HTML 推倒重写（已完成一轮，用户要求 HTML 结构本身也换掉，禁止只堆 CSS）**：已全部换为 `gp-wrap / gp-top / gp-panel` 游戏骨架并重写样式：画师档案、展品卡（上一轮）；排行、任务、通知、像素币账单（`dustlog.js`）、信箱、审核（`mod.js`）、设置（模板+样式重写）、登录、好友聊天（列表/对话头）、成就（`achieve.js` 渲染结构一并重写）、头像（`avatar.js`）、后台（`admin-template.js` + `admin-styles.js` 全部重写）、个人信息（`intro.js` 渲染结构重写）、数据页（`stats.js` 去掉旧 `statsV2Styles` 与本周主题赛）、常见问题、用户协议、版权声明、更新日志、维护页（`mod.js`）。均保留 JS 依赖 id/class 与旧逻辑兼容。聊天列表空态仍带 `lw-polish` 自动加的像素图标（`lwp-empty`），不影响功能；`views/town.js|bag.js|card.js|hotpot.js` 及 `town/` 仅为未删存档（无路由入口）。
10. **进阶功能全部改为解锁（2027-01-01 追加）**：`functions/api/unlock.js` 的 `TOOL_CATALOG` 改为 8 件与画板 `FEATURES` 一一对应的工具（prompt 120星 / tags 160星 / mirror 200星 / image 280星 / daily 300星 / drafts 420星 / contest 18素 / anim 24素）；`public/lw-unlock.js` 为唯一状态模块（缓存 `lw-owned-tools`，开关 `lw-feat-<key>` 默认开、可在解锁后本地关闭）；画板 `feat.*` 未解锁即关闭并隐藏对应按钮/模式；设置页与画板设置抽屉的未解锁项显示 `未解锁` + 价格按钮，点击走 `lwConfirm` + `unlockTool`（不再有免费总开关）；工坊工具柜同步显示 8 件；`/api/unlock` 单测通过（星币扣费、像素币扣费、余额不足）。`mock server` 的 `/api/unlock` 预置 `owned.tools=['prompt']` 便于看锁定/已解锁两种状态。
11. 尚未做/已知缺口：未删 town 源文件与 API（无入口存档）；Cloudflare Web Analytics 接入（等用户 token）；CX 3 件作品删除（需 `ADMIN_KEY`）；`lw-anim.js` 旧选择器清理、Vue 移除；聊天/工坊内个别历史文案仍提「社区/我的」待逐句清理；`stats-v2-styles.js` 文件保留但已不再引用。
12. **软件打包**（用户已定：**等游戏改版做完再打包**）：届时把像素小镇做成独立应用。现状已有 PWA（`manifest.webmanifest` + `sw.js` + `lw-dust.js` 的 `beforeinstallprompt`），但 manifest 的 `shortcuts` 还写着已不存在的 `/room`、文案还提「联机」，打包时一并修；候选方案 Windows/桌面 Electron（本机有 Node 无 Rust）或 Tauri（需装 Rust）、安卓 Capacitor/TWA（本机缺 Android SDK/Gradle）。

## 8. 工作完成时怎么更新（交接模板）

每次收尾：

1. 追加 `.workbuddy/memory/YYYY-MM-DD.md`：做了什么、验证结果、待办（简短）。
2. 若规则/架构/状态变了，只改本文件对应小节（保持常驻内容精简）；大段细节写入 `HANDOFF.md` 或 `DESIGN.md`，本文件只留指针。
3. 不重复三处记录同一内容；`AGENTS.md` = 常驻入口，`HANDOFF.md` = 人类接手长文，`DESIGN.md` = 设计规范，日志 = 流水账。

**新 AI 开工三问**：先看 §7 当前任务 → 按 §2 只读相关文档/文件 → 按 §3 跑 mock 验证。
