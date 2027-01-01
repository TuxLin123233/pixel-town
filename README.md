# 像素小镇

<div align="center">

[![Platform](https://img.shields.io/badge/%E5%B9%B3%E5%8F%B0-Cloudflare%20Pages-orange.svg?style=for-the-badge)]()
[![Frontend](https://img.shields.io/badge/%E5%89%8D%E7%AB%AF-Vue%203-brightgreen.svg?style=for-the-badge)]()
[![Storage](https://img.shields.io/badge/%E5%AD%98%E5%82%A8-Cloudflare%20KV-blue.svg?style=for-the-badge)]()
[![Hardware](https://img.shields.io/badge/%E7%81%AF%E6%9D%BF-ESP32--C3%20%2B%20WS2812-red.svg?style=for-the-badge)]()
[![GitHub last commit](https://img.shields.io/github/last-commit/TuxLin123233/pixel-town.svg?style=for-the-badge)]()

</div>

一个挂在 Cloudflare Pages 上的像素画小镇：免登录就能进画室画画、逛展厅、看画师主页；账号里装着作品、收藏、光尘和好友关系。画板上的作品还能投到 **ESP32-C3 + WS2812 物理灯板** 上展示。

线上地址：<https://light-field.pages.dev>

> **AI 接手先读 [AGENTS.md](AGENTS.md)**（低 token 入口：目录地图、运行验证、硬规则、当前状态）。  
> 前端约定与接口细节见 [web/README.md](web/README.md)，接手长文见 [HANDOFF.md](HANDOFF.md)。

---

## 设计规范 · 游戏导航设计稿

像素小镇正在从「社区画板」转向**接委托作画的站内游戏**（世界观：漂在星海里的旧纸船「拾光号」）。
规范全文见 [DESIGN.md](web/tools/design-language/DESIGN.md)（游戏外壳 / 经济与解锁 / 委托文案口吻），
可交互源稿见 [nav-game.html](web/tools/design-language/mocks/nav-game.html)。

<p align="center">
  <img src="web/tools/design-language/nav-game-v1.png" alt="像素小镇游戏导航设计稿：驻站工牌 + 四扇舱门" width="720">
</p>

**改版进度（2027-01）**：第一轮已上线——工牌+四扇舱门、委托大厅、工坊重写、光尘改名像素币/新增星币、主题解锁已接入；工具柜效果与旧小镇文件清理待续。

| 方向 | 现状 | 改版后 |
| --- | --- | --- |
| 导航 | 底部 5 格社区 tabbar | 顶部驻站工牌 + 底部四扇舱门（画室 / 委托 / 展厅 / 工坊） |
| 小镇 | 串门、家具、卡牌、大锅饭 | 整块下线，换成**委托**（接单作画） |
| 货币 | 光尘 | **像素币**（余色）+ 新设**星币**（工分），1 像素币 = 100 星币 |
| 主题 | 20 套免费切换 | 改为**舱室涂装**：2 免费 / 8 星币解锁 / 10 像素币解锁 |
| 社区活动 | 本周大赛、佳作展示 | 移除，展厅只留作品墙 |

---

## 功能

### 创作

- **三种模式**：像素画（逐格上色，支持帧动画）/ 像素喷漆（按住拖着喷）/ 像素重力（撒颗粒，看它自己堆）
- **画布尺寸**：16×16（默认）/ 32×32 / 64×64
- **本地草稿自动保存**，刷新、返回不丢；作品名与作者名分开填
- **工具**：撤销、填充、取色、自定义 `#RRGGBB`、键盘快捷键（`B` 画笔 / `E` 橡皮 / `F` 填充 / `C` 颜色 / `Z` 撤销）
- **导出与分享**：导出 PNG / 帧动画 GIF；`/gallery?t=时间戳` 直达单件作品
- **无需登录即可作画**，点「发布」时才引导登录，登录后回到原页继续

### 社区与关系

- **展厅 / 社区**：双列瀑布流、懒加载、搜索（作品 / 作者 / 标签）与筛选、点赞、收藏、评论、举报
- **画师主页 `/u`**：作品、创作数据、关注 / 粉丝、送光尘
- **动态与消息**：通知 `/notifications`、信箱 `/mail`、好友私信 `/chat`、关注动态
- **每日一题**：画师条第一格的金色入口，当天投稿自动进入题集
- **举报与审核**：举报进入审核队列；`/mod` 审核员可下架 / 恢复作品；`/admin` 管理员可删除 / 清空 / 封禁（`x-admin-key`）

### 成长与激励

- **光尘**（改版后改名像素币）：发布、签到、每日任务、点赞、被送光尘获得
- **每日任务 `/tasks`、成就 `/achieve`、排行榜 `/rank`、连续签到**
- **邀请码**：好友注册绑定后双方得光尘

### 账号与安全

- 用户名 + 密码注册登录（PBKDF2-SHA256 哈希，绝不存明文）；30 天签名令牌
- 游客可以直接逛展厅、进画室、看画师主页；发布 / 评论 / 送光尘 / 收藏 / 加好友时才要求登录，并带 `next` 回跳
- 服务条款、版权声明、常见问题齐全

### 分享与技术特性

- **动态 OG 分享图**：`/gallery?t=时间戳` 的 HTML 会注入该作品的标题、描述和封面；`/og.png?t=时间戳` 在服务端实时画出 512×512 的像素画卡片（纯 JS 编码 PNG），发到微信 / 朋友圈不再只有一行字
- **20 套配色主题**（12 浅色 + 8 夜间）与亮 / 暗两套 V2 设计语言
- **PWA**：Service Worker 预缓存外壳，断网也能打开画板继续画
- **灯板接口**：`GET /api/get?single=1` 返回一张随机 16×16 作品，供 ESP32 灯板轮询

### 硬件灯板（已停更，仅存档）

- ESP32-C3 + 16×16 WS2812 灯板，每 2 分钟从云端拉一张随机作品展示；光敏电阻自动调亮度，蛇形走线映射

---

## 技术栈

| 层级 | 技术 |
| --- | --- |
| 前端 | Vue 3 + Vue Router 4（全局构建版，**无打包步骤**） |
| 后端 | Cloudflare Pages Functions（`web/functions/`） |
| 存储 | Cloudflare KV（`LIGHTFIELD_KV`） |
| 部署 | Cloudflare Pages（`git push` 即部署） |
| 硬件 | ESP32-C3 + WS2812B 16×16 灯板 + 光敏电阻 |

---

## 项目结构

```
像素小镇/
├── AGENTS.md               # AI 接手入口（先读）
├── HANDOFF.md              # 人类接手长文：设计约定 / 坑 / 缓存与发版
├── web/
│   ├── public/             # 前端 SPA（index.html / app.js / views / styles / lw-*.js / sw.js）
│   ├── functions/          # Pages Functions
│   │   ├── api/            #   /api/*（60+ 模块，下划线开头的是工具模块）
│   │   ├── gallery.js      #   /gallery 动态 OG meta
│   │   └── og.png.js       #   /og.png 动态分享卡
│   ├── tools/
│   │   ├── screenshot/     #   本地 mock 服务器 + 截图脚本
│   │   └── design-language/#  设计规范 DESIGN.md / INSTANCE.md / 规范页 / mocks
│   └── README.md           # 前端约定与接口细节
├── .workbuddy/memory/      # 每日工作日志 + 项目常驻指令
├── 光域.ino                # ESP32-C3 灯板固件（存档）
├── demo/                   # 灯板演示程序（存档）
├── 我的文档.md              # 嵌入式速查笔记（存档）
├── 宣传图/                  # 宣传素材（不入库）
└── ui-shots/               # 截图产物（不入库）
```

---

## 页面一览

| 路由 | 说明 |
| --- | --- |
| `/paint` | 画室 / 画板（编辑、上传、最新作品） |
| `/gallery` | 展厅 / 社区作品流（支持 `?t=时间戳` 定位单件） |
| `/stats` | 数据与榜单 |
| `/mine` | 我的（作品、收藏、光尘、签到、快捷入口） |
| `/login` | 登录 / 注册（含游客入口） |
| `/u` | 画师主页 |
| `/chat` / `/mail` / `/notifications` | 私信 / 信箱 / 通知 |
| `/rank` / `/tasks` / `/achieve` / `/dustlog` | 排行 / 每日任务 / 成就 / 光尘流水 |
| `/avatar` / `/intro` / `/settings` | 头像 / 资料 / 设置（主题、动画档位等） |
| `/town`、`/town/home`、`/town/bag`、`/town/card`、`/town/hotpot` | 小镇地图 / 小屋 / 家具商店 / 卡牌屋 / 大锅饭（**改版将整体下线，换成委托**） |
| `/admin`、`/mod` | 管理后台、审核面板 |
| `/terms`、`/copyright`、`/faq`、`/changelog` | 条款、版权、常见问题、更新日志 |

---

## 本地开发

```sh
# 1) 起本地 mock 服务器（静态托管 + 假 /api/*，无需 KV / 账号）
node web/tools/screenshot/server.mjs          # http://127.0.0.1:8791

# 2) 看页面
#    http://127.0.0.1:8791/__preview           多页同屏（可切亮 / 暗）
#    http://127.0.0.1:8791/__boot?to=/gallery   注入 mock 登录态后跳转
#    http://127.0.0.1:8791/__boot?guest=1&to=/gallery   游客态（无登录凭证）

# 3) 无头截图（系统自带 chromium）
chromium --headless=new --disable-gpu --no-sandbox --hide-scrollbars \
  --force-prefers-reduced-motion --force-device-scale-factor=2 --window-size=390,844 \
  --virtual-time-budget=9000 --screenshot=/tmp/x.png \
  "http://127.0.0.1:8791/__boot?to=/paint"

# 4) 批量截图 / 宣传长图（详见 web/tools/screenshot/README.md）
bash web/tools/screenshot/shoot.sh
```

需要真实 KV 时可用 `npx wrangler pages dev public`（仓库里没有 `wrangler.toml`，本地绑定自行配置）。
改动前先读 [AGENTS.md](AGENTS.md) 的硬规则；改完至少跑 `node --check`、mock 截图与 console 零报错检查。

### 部署配置（Cloudflare Pages 控制台）

- **构建**：Build command `true`、Root directory `web`、构建输出目录 `public`
- **Functions → Bindings**：KV 绑定 `LIGHTFIELD_KV` → `lightfield`
- **环境变量**：`AUTH_SECRET`（账号令牌签名，必填）、`ADMIN_KEY`（管理接口 `x-admin-key`）

### 灯板固件（嵌入式端，存档）

1. 安装 Arduino IDE + ESP32 开发板支持包
2. 依赖库：`FastLED`、`ArduinoJson`
3. 复制 `wifi_secret.example.h` 为 `wifi_secret.h`，填入 WiFi 信息
4. 打开 `光域.ino`，板子选 **ESP32C3 Dev Module**，编译上传

---

## API 速览

完整定义在 `web/functions/api/`，均为 Pages Functions。常用：

| 接口 | 说明 |
| --- | --- |
| `POST /api/auth` | 注册 / 登录 / 改密 / 改资料 / 校验（`action=...`） |
| `POST /api/set` | 发布作品（限流、查重、尺寸 16/32/64、可选 `anim` 帧动画） |
| `GET /api/get` | 作品列表（`limit/offset`）、搜索（`q` / 作者 / 标签）、`locate=时间戳` 取单件、`single=1` 随机一张（灯板） |
| `POST /api/like` / `GET /api/like` | 点赞 / 按赞数排行（`range=today\|week\|all`） |
| `GET /api/profile`、`GET /api/mine` | 画师主页数据 / 我的数据与收藏 |
| `GET /api/dust`、`POST /api/dust` | 光尘余额 / 送光尘 |
| `POST /api/follow` | 关注 / 取关 |
| `POST /api/comment` | 发表评论 |
| `POST /api/report` | 举报作品（`reason` ≤ 20 字） |
| `POST /api/mod` | 审核操作（下架 / 恢复等） |
| `/api/admin/*` | 管理：删除 / 清空 / 封禁等，需 `x-admin-key` |
| `GET /og.png?t=时间戳` | 动态 512×512 分享卡（无作品时 302 到站点图标） |
| `GET /gallery?t=时间戳` | 返回带该作品 `og:title/og:image` 的 HTML |

---

## 文案语气

面向用户的文字统一按「**小镇里的人在说话**」来写，不要写成产品说明书：

- **要**：把用户当镇民；短句、口语；出错时说人话但仍然讲清是什么事；涉及光尘 / 数据 / 隐私时保持准确
- **不要**：说明文腔、排比对仗、每句都玩梗；含糊其辞

改版后的**委托文案**规则与示例见 [DESIGN.md](web/tools/design-language/DESIGN.md) 的「文案口吻：委托怎么写」：
第一人称、像熟人说话、最多两句、尺寸/颜色等约束放标签不进台词，不用感叹号，不要命令腔和 AI 腔。
