# 验证

验证时间：2026-12-17 17:31（上海时间）

## 自动化测试

| 测试 | 结果 |
|---|---|
| 核心计算 `node tests/core.test.js` | 22/22 通过 |
| 界面 `node tests/ui.mjs`（本地 127.0.0.1） | 36/36 通过 |
| 界面 `node tests/ui.mjs`（线上 GitHub Pages） | 36/36 通过 |

界面测试覆盖：两张 AI 图加载、10 个章节、仓库表 20 行、需求墙 22 张卡、类别 / 跨品牌筛选（耐用性 5 张、跨品牌 F3/D1/C1）、便利贴高度随内容、词典未命中提示、贴自己的卡（自动归类、手机号拦截、刷新保留、撕掉）、需求墙 CSV、载入对话原句（耐用性跨 7 个品牌、价格类 0）、自填评论归类、评论 CSV、样本量 369 / 637、Wilson 判定（支持 / 不支持 / 命中数超限报错）、机会打分排序与保留、对话自检 8 条、标签键盘切换、axe WCAG A/AA 0 违规、390px 无横向溢出、手机先显示 6 张 + 展开、无脚本报错。

## Top 3 试跑

| 仓库 | 结果 | 证据 |
|---|---|---|
| simonw/datasette | 实测通过 | trials/t1_result.json：0.65.7，22 行；分面 功能缺失 5、耐用性 5、其余各 3；品类 耳机 5、车机 5、全品类 5、智能家居 4、闲鱼二手 2、小家电 1 |
| doccano/doccano | 实测通过（只到服务启动） | trials/t2_result.json：1.8.6，首页 200，未登录 /v1/projects 403；标注流程未实测 |
| simonw/sqlite-utils | 实测通过 | trials/t1_result.json：4.4，FTS 搜「Matter」命中 C1，搜「菜单」0 条；配 jieba（trials/t4_result.json）后命中 F4、O2 |

## 线上 HEAD 检查

| 路径 | 状态 |
|---|---|
| / | 200 |
| report.md | 200 |
| app.js | 200 |
| lib/core.js | 200 |
| data/seed.js | 200 |
| assets/img-data.js | 200 |
| media/branches.svg | 200 |
| media/repos/01.svg | 200 |
| .nojekyll | 200 |

## 部署说明

- GitHub Pages 只从 gh-pages 分支托管，没有使用 Actions；根目录有 .nojekyll。
- 首次部署提交：2d4a05a（main 与 gh-pages 同一提交）。本页是第二次推送，加入了本验证结果。
- 对话里的百分比、品牌点名、93 个来源都没有独立核验；关键词词典、跨品牌阈值、机会打分默认值均为建议值。
