# chat-21-unmet-needs-wall · 消费者未满足需求墙

线上：https://wulinjun007.github.io/chat-21-unmet-needs-wall/

把对话 21 的六类消费者痛点拆成 22 张便利贴，配一个评论归类器（多标签 + 品牌识别 + 跨品牌判定）、抽样核验计算器（样本量 + Wilson 区间）和机会打分。来源：用户 Grok 对话，未独立核验。

- 纯静态页面，数据只存在本机浏览器（localStorage）
- `data/seed.js` 对话原句与词典（建议值），`lib/core.js` 计算逻辑
- `node tests/core.test.js` 核心测试；`node tests/ui.mjs <url>` 界面测试（Playwright）
- `trials/` Top3 试跑脚本与结果；`report.md` 完整报告
- 页面里标「AI 生成」的两张图由 AI 生成

代码 MIT。
