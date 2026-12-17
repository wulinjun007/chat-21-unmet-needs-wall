# chat-21-unmet-needs-wall · 消费者未满足需求墙

线上：https://wulinjun007.github.io/chat-21-unmet-needs-wall/

把对话 21 的六类消费者痛点拆成 22 张便签，配一个评论归类器（多标签 + 品牌识别 + 跨品牌判定）、抽样核验计算器（样本量 + Wilson 区间）和机会打分。来源：用户 Grok 对话，未独立核验。

## 这一版做了什么

- 视觉换成「Keynote 黑场 + 六色便签」：纯黑底、iOS 深色分层（`#1c1c1e` / `#2c2c2e` / `#3a3a3c`）、系统字体栈、17px 正文、44px 点击区；彩色只表示六类问题这一个含义
- 首屏阈值条形图、一眼看完矩阵、样本量、仓库评分条都在构建时算好，输出成静态 HTML
- 新增「延伸：这次新核实的项目」（24 个仓库）、「全球相关资料」（24 条，链接逐条访问过）、Top 50 设计系统参考表
- 动效只在首屏加载时进场一次，其余全是指针反馈；`prefers-reduced-motion` 下全部取消
- 去掉了两张 AI 配图和 180KB 的旧素材

## 文件

- `build.mjs` + `data/content.mjs` → 生成 `index.html`、`report.md`、`iterations/ROUND_LOG.md`
- `styles.css` — 设计令牌与全部样式
- `app.js` — 需求墙与四个工具（归类 / 抽样 / 打分 / 自检）
- `data/seed.js` 对话原句与词典（建议值）；`lib/core.js` 计算逻辑（浏览器与 Node 共用）
- `data/repos-ranked.json` 20 个评分仓库（分数是本站判断）；`data/github-snapshot.json` 130 个仓库的 GitHub API 快照（2026-12-17）
- `trials/` Top3 试跑脚本与结果；`tests/core.test.js` 核心测试；`tests/ui.mjs` 界面测试（Playwright + axe-core）

## 构建与测试

```sh
node build.mjs                       # 重新生成页面与报告
python3 -m http.server 8941          # 本地预览 http://127.0.0.1:8941/
node tests/core.test.js              # 22 项
NODE_PATH=/tmp/pw/node_modules node tests/ui.mjs http://127.0.0.1:8941/ tests/screenshots   # 50 项
```

- 纯静态页面，数据只存在本机浏览器（localStorage）
- 更新 GitHub 数据：`_tools/fetch_repos.mjs` + `_tools/make_snapshot.mjs`（在仓库上一级目录，用已登录的 `gh`）

## 设计依据

Apple HIG（字号阶梯、对比度、44pt 点击区、动效三原则）、apple.com 样式表实测、以及 GitHub 上星标最高的 50 个设计系统/组件库的令牌源码（Ant Design、Carbon、Fluent 2、Primer、Tailwind v4 等）。逐项出处见页面第 09 节与 `report.md`。

代码 MIT。
