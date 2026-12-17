# PROGRESS · chat-21-unmet-needs-wall（时间均为上海时间）

## 2026-12-18 改版
- [x] 读首版全部源码、内容与测试；用无头 Chrome 截图对照 appleslides.com 与线上旧版
- [x] `gh api` 核实 130 个仓库（20 个评分仓库 + 24 个延伸项目 + 50 个设计系统 + 候选），写入 `data/github-snapshot.json`
- [x] 读规范源码：Apple HIG（typography / motion）、apple.com 导航样式表实测、Ant Design / Carbon / Fluent 2 / Primer / Tailwind / shadcn / Radix / Open Props
- [x] 访问 24 条全球资料链接（2 条 DOI 出版社页拦截脚本，浏览器可开）
- [x] 重写 `styles.css`（Keynote 黑场令牌）、`build.mjs`（Node 生成器）、`app.js`、`tests/ui.mjs`（50 项）
- [x] 逐屏截图修掉 10 个视觉/交互问题，记入 `iterations/ROUND_LOG.md` 第 6–15 轮
- [x] 删除旧生成器 `_content.py` / `_template.html` / `_tool.html`、`assets/img-data.js`、`media/`
- [x] 测试：core 22/22，UI 50/50（本地），axe WCAG A/AA 0 违规，390px 溢出 0
- [x] 推送 main、gh-pages（a487a82）并验证线上：UI 50/50、HEAD 全部 200

## 首版（2026-12-17，保留存档）
- [x] 读对话 21、复算数字；20 个仓库核验与评分
- [x] Top3 试跑：datasette+sqlite-utils（t1）、doccano（t2）、jieba（t4）
- [x] 首版页面与 5 轮去 AI 味（见 `iterations/ROUND_LOG.md` 第 1–5 轮）
- [x] 测试：core 22/22，UI 36/36（本地与线上）
- [x] main 与 gh-pages 首版部署：2d4a05a、9af2c43
