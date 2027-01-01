# 设计语言 V2 · 落地实例

> **2027-01 游戏化改版（规范已定 · 待落地）**
> 像素小镇从社区画板转向「接委托作画」的站内游戏。规范以
> `DESIGN.md` 的「游戏外壳」「经济与解锁」「文案口吻」三节和 `mocks/nav-game.html` 为准：
> - 导航：顶部**驻站工牌**（头像 / 等级 / 星币 / 像素币 / 主灯进度）+ 底部**四扇舱门**
>   （画室 / 委托 / 展厅 / 工坊）；不再用旧社区 tabbar
> - 页面：`小镇` 整块下线，换成 `委托`；`展厅`（原社区）与 `工坊`（原我的）**推倒重来**，
>   去掉本周大赛 / 佳作展示；`画室`（原画板）接新外壳
> - 货币：`光尘` 全站改名 `像素币`，新增 `星币`（1 像素币 = 100 星币，单向）
> - 主题：20 套改为可解锁的舱室涂装（2 免费 / 8 星币 / 10 像素币），可预览、解锁后永久
> - 委托文案：口语、人情味、避免 AI 腔和命令腔，约束条件放标签不进台词（示例见 DESIGN.md）
> - 已完成的规范侧改动：`tokens.css` 加 `--h-crewbar/--h-lamp/--h-dock/--w-nav-icon`，
>   `components.css` 加 `.crewbar/.purse-chip/.lamp-row/.dock`；站内代码（`web/public`）尚未动工
>
> 下面 2026-12 的 V2 迁移记录仍然有效，但其中涉及「小镇」「光尘」「底部导航」的部分以新规范为准。

已迁移的页面：**我的、社区、画板、小镇、数据**（逐页 V2 覆盖），
其余二级页面通过「全局变量层 + 通用收敛层」一次性进入 V2。功能保持原样。

## 迁移总览（2026-12）

| 页面 | 处理方式 | 文件 |
| --- | --- | --- |
| 我的 `/mine` | 模板重写 + 样式重写 | `views/mine/mine-template.js`、`mine-styles.js` |
| 社区 `/gallery` | 模板重写 + V2 样式 + 双列瀑布流 | `gallery-template.js`、`gallery-v2-styles.js`、`gallery.js` |
| 画板 `/paint` | V2 覆盖层（不动画布逻辑） | `paint/paint-v2-styles.js` |
| 小镇 `/town` | V2 覆盖层（地图/房间是内容不改色） | `town/town-v2-styles.js` |
| 数据 `/stats` | V2 覆盖层（像素字数字） | `stats-v2-styles.js` |
| 其余 20 页 | 全局变量层 + 通用收敛层（见下） | `styles/pl-ui.css` |

## 全局层（pl-ui.css 末尾）

1. **旧主题变量 → V2 值**：`body` 上重定义 `--bg / --surface / --text / --accent …`，
   20 套旧主题统一成「纸 / 夜」两套（`--pl-*` 是另一套名字，不冲突）
2. **底部导航**：全站改成通栏 tabbar（1px 顶线 + 金色指示条 + 2px 顶部短线）
3. **结构收敛**：按钮 / 输入框 4px 圆角，卡片 8px，弹窗 12px，细线 1px
4. **二级页统一**：`xx-back` 返回按钮、`xx-title` 像素字 24
5. **金底深字**：旧页面写死的 `background: var(--accent); color: #fff` 改成 `gold-ink`


## 共享件

| 文件 | 内容 |
| --- | --- |
| `web/public/styles/pl-tokens.css` | 所有 `--pl-*` 变量（颜色 / 字号 / 间距 / 圆角 / 阴影）。亮色「纸」+ 暗色「夜」 |
| `web/public/styles/pl-ui.css` | 通用组件：`.pl-page` `.pl-bar` `.pl-icon-btn` `.pl-btn` `.pl-seg` `.pl-dot`，以及 V2 页面的底部导航外观 |
| `web/public/styles/pixel-font.css` + `fonts/fusion-pixel/` | Fusion Pixel 12px，按 Unicode 分片，浏览器只下页面用到的 |

`index.html` 中加载顺序：`site.css → detail.css → pixel-font.css → pl-tokens.css → pl-ui.css`。  
旧主题的 `--bg` / `--surface` 等变量原样保留，所以未迁移页面不受影响。

---

## 我的（/mine）

| 文件 | 改了什么 |
| --- | --- |
| `views/mine/mine-template.js` | 重写结构：顶栏 → 个人条 → 三栏数字 → 签到 / 编辑资料 → 快捷入口 → 分段控件 → 作品格。**所有 id 原样保留** |
| `views/mine/mine-styles.js` | 重写样式，全部走 `--pl-*` |

```
改造前                                   改造后
头衔（用户名 + 两个图标）                顶栏（「我的」像素字 + 两个图标）
头像 + 四项数据（含等级）                个人条（头像 64 + 名字 + 简介 + Lv 标签）
简介                                    三栏数字（作品 / 光尘 / 天数）
签到 / 编辑资料（并排描边按钮）          签到（金）/ 编辑资料（ghost）
8 个圆形快捷入口（横滑）                 8 个方形快捷入口（横滑）
3 个图标标签                             3 段文字分段控件
3 列作品格（通栏、3px 缝）               3 列作品格（16 边距、4px 缝）
底部导航（圆角玻璃药丸）                 底部导航（通栏 tabbar，1px 顶线 + 金色指示条）
```

---

## 社区（/gallery）· 双列瀑布流

| 文件 | 改了什么 |
| --- | --- |
| `views/gallery/gallery-template.js` | 顶栏 / 画师条 / 搜索 / 瀑布流容器 / 活动区 / 弹窗。**所有 id 原样保留**，另加回 `#filterToggle` `#filterBadge` |
| `views/gallery/gallery-v2-styles.js` | 新增。V2 样式层，接在 `gallery-styles.js` 后面覆盖 |
| `views/gallery.js` | 加 `resetCols()` / `placeCard()`：两张 `.pl-col` 列容器，卡片放进当前较矮的列。`appendCards`、`resetGallery`、`sortCards` 三处改用它；画师条图标配色改成 V2 调色板 |

```
改造前                                   改造后
顶栏（像素小镇 + 社区 + 数量 + 铃铛）    顶栏（「社区」像素字 + 数量 + 铃铛）
画师条（圆环头像）                       画师条（方角头像，今日一题金色高亮）
搜索框 / 筛选 全部 display:none          搜索框 + 筛选按钮（可开合，恢复可用）
单列大图 feed（图通栏、卡片连成一条）    双列瀑布流（两列独立堆叠，卡片是一张张独立小卡）
卡片：图 → 色板 → 操作行 → 作者行       卡片：图 → 标题 + 光尘 → 作者 + 尺寸 → 色板 → 标签
查看评论文字行                           去掉（点卡片直接预览）
底部导航（圆角玻璃药丸）                 底部导航（通栏 tabbar）
免责声明 text-align:justify              左对齐（不再被拉宽字距）
```

### 瀑布流怎么实现的

CSS `columns` 会「先填满第一列再开第二列」，而且翻页追加时列会重新平衡，卡片会跳列。  
所以分列放在 JS 里：

```js
const galCols = []                       // #gallery 下两个 .pl-col
function placeCard(card) {
  if (!galCols.length) resetCols()
  const a = galCols[0], b = galCols[1]
  ;(a.offsetHeight <= b.offsetHeight ? a : b).appendChild(card)   // 放较矮的列
}
```

- 新卡片按顺序放当前较矮的列，等高时放左列（阅读顺序先左后右）
- `resetGallery()` 里 `resetCols()` 重建两列；`sortCards()` 里清空两列再重新分配
- CSS 只是 `display:flex; gap:12px` + 两列 `flex:1 1 0`、列内 `flex-direction:column`

### 这一页做的额外改进

1. **恢复搜索 / 筛选**：旧样式把 `.search-row` / `.filter-panel` 用 `display:none !important` 藏了，筛选功能实际上用不了；V2 里重新放出来（`filterToggle` 点击开合面板 + 徽章计数）
2. **信息减负**：去掉「查看评论」文字行、时间（预览里有）；保留标题、光尘、作者、尺寸、色板、标签
3. **色板瘦身**：12px 小方块（原 6 个 16px）
4. **今日一题**：画师条第一格加金色描边 + 浅底，成为一屏的唯一焦点
5. **免责声明**：取消 `justify` 拉宽

### 功能验证（探针 + 真实渲染）

- 瀑布流：`#gallery > .pl-col` 2 个，每列 3 张（6 件作品），列宽 188px，列高一致
- 筛选：`#filterToggle` 点击 → `#filterPanel.hidden` true/false 切换，`#fpMethod` 有 6 个 chip
- 搜索框宽 328px（不再是 0）
- 预览：点卡片 → `#previewOverlay` 显示、`#previewTitle` = 「爱心」；点关闭 → 隐藏
- `#count` = 「共 6 件作品」；`#sentinel` 正常
- 未迁移页面（paint / town）截图无变化

---

## 尚未迁移

- 其余 24 个页面仍是旧皮肤
- 20 套旧主题仍在；V2 页面只认设计语言的亮 / 暗两套
- 预览弹窗里的评论框、举报条还有少量旧样式残留（V2 覆盖了大件：弹窗面、按钮、评论框）
