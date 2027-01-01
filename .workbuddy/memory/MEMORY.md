# 像素小镇 · 项目常驻指令

接手/继续本项目时先读根目录 `AGENTS.md`（低 token 入口，含目录地图、运行验证、硬规则、当前状态）。细节按需读 `HANDOFF.md`（接手长文）、`web/README.md`（前端约定）、`web/tools/design-language/DESIGN.md`（设计规范）。

要点：
- 项目：Cloudflare Pages（Vue3 无构建 SPA + Functions + KV），线上 light-field.pages.dev，push main 即部署。
- 2027-01 起转向游戏化：规范已定（顶部驻站工牌 + 底部四舱门：画室/委托/展厅/工坊；小镇下线换委托；光尘→像素币 + 星币；主题改为可解锁涂装），**站内代码尚未实施**，详见 `DESIGN.md` 与 `INSTANCE.md`。
- 验证：`node web/tools/screenshot/server.mjs`（mock 8791，游客态加 `?guest=1`）→ chromium 截图/console 检查；Functions 用假 env 单测；`web/tools/design-language/nav-game.html` 为导航设计稿。
- 红线：保留模板里所有 JS 挂载的 id/class；新增静态文件要加 `sw.js` 的 SHELL 并升 VERSION；`index.html` 与 `404.html` 保持同步；密钥不落盘；不要读/提交 `ui-shots`（已 ignore）、`.lw-dev`、`build` 等大目录。
- 收尾：追加 `.workbuddy/memory/YYYY-MM-DD.md`，必要时同步 `AGENTS.md`；给用户汇报只讲改动/验证/风险/下一步。
