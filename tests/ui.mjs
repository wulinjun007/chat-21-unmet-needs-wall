// 界面测试：NODE_PATH=/tmp/pw/node_modules node tests/ui.mjs [url] [outdir]
import { createRequire } from "node:module"; import fs from "node:fs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright"); const axeSrc = require("axe-core").source;
const url = process.argv[2] || "http://127.0.0.1:8941/", out = process.argv[3] || "tests/screenshots"; fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: "chrome", headless: true });
const res = []; const t = (n, ok, info = "") => res.push({ name: n, ok: !!ok, info: String(info) });
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, acceptDownloads: true }); const errs = [];
p.on("pageerror", e => errs.push(String(e))); p.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
await p.goto(url, { waitUntil: "networkidle" }); await p.evaluate(() => localStorage.clear()); await p.reload({ waitUntil: "networkidle" });

/* ---- 首屏 ---- */
const heroRows = await p.locator(".xb .xb-row").count();
const heroOn = await p.locator(".xb .xb-row:not(.off)").count();
const heroBars = await p.$$eval(".xb .xb-row:not(.off) .xb-bar", els => els.every(e => e.getBoundingClientRect().width > 40));
t("首屏阈值图 6 行，其中 4 行有彩色条（功能缺失 / 耐用性 / 兼容性 / 售后）", heroRows === 6 && heroOn === 4 && heroBars, `${heroRows} 行 / ${heroOn} 过线`);
t("阈值图两行斜纹标「判断不了」：操作复杂、价格", await p.$eval(".xb .xb-row.off .xb-lab", e => e.textContent.includes("操作复杂")) && (await p.locator(".xb .xb-row.off").count()) === 2);
t("首屏 4 个统计数字：22 张 / 6 类 / 3 张 / 369 条", await p.$$eval(".stat b", els => els.map(e => e.textContent.replace(/\s+/g, "")).join("|")) === "22张|6类|3张|369条", await p.$$eval(".stat b", els => els.map(e => e.textContent.replace(/\s+/g, "")).join("|")));
t("首屏进场元素带 enter 动画（标题、阈值图）", (await p.locator(".enter").count()) >= 6 && (await p.locator(".xb.enter").count()) === 1);
await p.screenshot({ path: out + "/01-hero.png" });

/* ---- 章节 ---- */
t("10 个正文章节都在，最后一节 id=verify；另有「一眼看完」", await p.evaluate(() => { const ids = [...document.querySelectorAll("main > section.sec")].map(s => s.id); return ids.length === 11 && ids[0] === "overview" && ids[ids.length - 1] === "verify"; }));
t("仓库列表 20 个（Top3 高亮）", (await p.locator(".repo").count()) === 20 && (await p.locator(".repo.top").count()) === 3);
t("仓库列表的星标与最新提交来自快照（datasette 11,823 星，2026-12-16）", /11,823/.test(await p.locator("#repo-1").textContent()) && /2026-12-16/.test(await p.locator("#repo-1").textContent()));
t("延伸项目卡片 ≥ 20 个，全部标「未试跑」", (await p.locator(".ei").count()) >= 20 && (await p.locator(".ei .tag").allTextContents()).every(x => x === "未试跑"));
t("全球资料 ≥ 20 条，链接都有 https", (await p.locator(".refs .ref").count()) >= 20 && await p.$$eval(".refs .ref a", as => as.every(a => /^https:\/\//.test(a.href))));

/* ---- 需求墙 ---- */
const cnt = async () => (await p.textContent("#w-count")).trim(); const cards = () => p.locator("#w-board .pn").count();
t("需求墙 22 张卡", (await cards()) === 22 && /22 \/ 22/.test(await cnt()), await cnt());
t("六类便签底色各不相同（取计算后的背景色去重 = 6）", await p.evaluate(() => [...new Set([...document.querySelectorAll("#w-board .pn")].map(e => getComputedStyle(e).backgroundColor))].length === 6));
await p.click('#w-facets [data-f=cat][data-v=dur]'); t("筛「耐用性」→ 5 张", (await cards()) === 5);
await p.click('#w-facets [data-f=cross]'); t("耐用性 + 只看跨品牌 → 只剩 D1", (await cards()) === 1 && await p.locator('#w-board .pn[data-id="D1"]').count() === 1);
await p.click('#w-facets [data-f=cat][data-v=dur]'); const ids = await p.$$eval("#w-board .pn", e => e.map(x => x.dataset.id).join(","));
t("只看跨品牌 → F3、D1、C1", ids === "F3,D1,C1", ids);
await p.click('#w-facets [data-f=cross]');
t("便签高度随内容，不被同行拉齐", await p.evaluate(() => { const h = [...document.querySelectorAll("#w-board .pn")].slice(0, 4).map(e => Math.round(e.getBoundingClientRect().height)); return new Set(h).size > 1; }));
t("D2 卡显示「词典没归到耐用性」", /词典没归到「耐用性」/.test(await p.textContent('#w-board .pn[data-id="D2"]')));
t("便签不倾斜（没有旋转）", await p.evaluate(() => [...document.querySelectorAll("#w-board .pn")].every(e => getComputedStyle(e).transform === "none")));
await p.locator("#wall").scrollIntoViewIfNeeded(); await p.screenshot({ path: out + "/02-wall.png" });

/* ---- 矩阵 / 迷你便签联动 ---- */
await p.click('.mx button[data-cat="func"][data-prod="车机"]'); await p.waitForTimeout(200);
t("点矩阵格「功能缺失 × 车机」→ 墙只留 F3、F4 两张", (await cards()) === 2 && (await p.$$eval("#w-board .pn", e => e.map(x => x.dataset.id).join(","))) === "F3,F4" && /2 \/ 22/.test(await cnt()), await cnt());
await p.click('.mx button[data-cat="func"][data-prod="车机"]'); await p.waitForTimeout(200);
t("再点一次同一个矩阵格 → 取消筛选，回到 22 张", (await cards()) === 22 && (await p.locator('#w-facets [data-f][aria-pressed=true]').count()) === 0, await cnt());
await p.click('.mini-pn[data-cat="ops"][data-prod="车机"]'); await p.waitForTimeout(200);
t("点「O2」迷你便签 → 墙只留 O2 一张", (await cards()) === 1 && await p.locator('#w-board .pn[data-id="O2"]').count() === 1);
t("筛选生效时出现「清除筛选」按钮", (await p.locator('#w-facets [data-clear]').count()) === 1);
await p.click('#w-facets [data-clear]');
t("点「清除筛选」→ 回到 22 张", (await cards()) === 22); await p.locator("#wall").scrollIntoViewIfNeeded();

/* ---- 贴自己的卡 ---- */
await p.click(".add summary");
await p.fill("#w-text", "车机语音识别不了方言，导航设置很繁琐"); await p.selectOption("#w-prod", "车机"); await p.click("#w-add button[type=submit]");
t("贴自己的卡：自动归到操作复杂，编号 U1", /U1（操作复杂/.test(await p.textContent("#w-msg")) && (await cards()) === 23, await p.textContent("#w-msg"));
await p.fill("#w-text", "联系我 13812345678"); await p.click("#w-add button[type=submit]"); t("含手机号的内容被拦下", /手机号/.test(await p.textContent("#w-msg")) && (await cards()) === 23);
await p.fill("#w-text", "");
await p.reload({ waitUntil: "networkidle" }); t("刷新后自己的卡还在", await p.locator('#w-board .pn[data-id="U1"]').count() === 1);
const [d1] = await Promise.all([p.waitForEvent("download"), p.click("#w-csv")]); const csvTxt = fs.readFileSync(await d1.path(), "utf8");
t("导出需求墙 CSV：23 行数据 + 表头，含来源列", d1.suggestedFilename() === "需求墙.csv" && csvTxt.trim().split("\n").length === 24 && /未独立核验/.test(csvTxt), d1.suggestedFilename());
await p.click('#w-board [data-rm="U1"]'); t("撕掉自己的卡后回到 22", (await cards()) === 22);

/* ---- 评论归类 ---- */
await p.click("#t-tag"); await p.click("#g-load");
t("载入对话原句：22 条", /22 条/.test(await p.textContent("#g-sum")), await p.textContent("#g-sum"));
t("耐用性跨 7 家，标为跨品牌重复", await p.$eval("#g-cross li[data-cat=dur]", e => /7 家/.test(e.textContent) && e.classList.contains("yes")));
t("价格类 0 家，不算跨品牌", await p.$eval("#g-cross li[data-cat=price]", e => /0 家/.test(e.textContent) && !e.classList.contains("yes")));
t("矩阵里有小米列", /小米/.test(await p.textContent("#g-mx thead")));
await p.fill("#g-in", "左耳先没电了\n颜色好看"); await p.click("#g-run");
const sumTxt = (await p.textContent("#g-sum")).replace(/\s+/g, " ");
t("自填两条：一条耐用性、一条未归类", /2 条/.test(sumTxt) && /未归类 1/.test(sumTxt), sumTxt);
const [d2] = await Promise.all([p.waitForEvent("download"), p.click("#g-csv")]); t("评论归类 CSV 可下载", d2.suggestedFilename() === "评论归类.csv");
await p.screenshot({ path: out + "/03-tag.png" });

/* ---- 抽样核验 ---- */
await p.click("#t-sample"); t("Q1（60%）±5% 95% → 至少 369 条", /369/.test(await p.textContent("#s-n")), await p.textContent("#s-n"));
await p.selectOption("#s-conf", "99"); t("改 99% 置信 → 637 条", /637/.test(await p.textContent("#s-n")), await p.textContent("#s-n")); await p.selectOption("#s-conf", "95");
await p.fill("#s-total", "369"); await p.fill("#s-k", "240"); t("240/369 → 支持", /支持/.test(await p.textContent("#s-out .vd")) && !/不支持/.test(await p.textContent("#s-out .vd")));
await p.fill("#s-k", "200"); t("200/369 → 不支持", /不支持/.test(await p.textContent("#s-out .vd")), await p.textContent("#s-out"));
await p.fill("#s-k", "400"); t("命中数大于抽样数时报错", /不能大于/.test(await p.textContent("#s-out")));
await p.fill("#s-k", "220"); await p.screenshot({ path: out + "/04-sample.png" });

/* ---- 机会打分 ---- */
await p.click("#t-opp"); t("默认打分：OP1（HMI 5 分）排第一", await p.getAttribute("#o-rank li:first-child", "data-id") === "OP1");
t("得分单元格不再套用行样式（背景透明）", await p.$eval("#o-tab td.score", e => getComputedStyle(e).backgroundColor === "rgba(0, 0, 0, 0)"));
await p.selectOption('select[data-o=OP2][data-k=hmi]', "5"); await p.selectOption('select[data-o=OP2][data-k=sev]', "5");
t("把 OP2 的 HMI、严重度改成 5 → OP2 排第一", await p.getAttribute("#o-rank li:first-child", "data-id") === "OP2", await p.textContent("#o-rank li:first-child"));
await p.reload({ waitUntil: "networkidle" }); t("刷新后打分和当前标签页都保留", await p.getAttribute("#o-rank li:first-child", "data-id") === "OP2" && !(await p.isHidden("#p-opp")));

/* ---- 对话自检 ---- */
await p.click("#t-aud"); t("自检 8 条，分类复核一条为红", await p.locator("#a-out li").count() === 8 && await p.$eval("#a-out li[data-id=CLS]", e => e.classList.contains("bad")));
await p.focus("#t-aud"); await p.keyboard.press("ArrowRight"); t("键盘右键从最后一个标签回到第一个（t-tag）", await p.evaluate(() => document.activeElement.id === "t-tag" && !document.getElementById("p-tag").hidden));

/* ---- 无障碍 ---- */
await p.evaluate(axeSrc); const ax = await p.evaluate(async () => (await axe.run(document, { runOnly: ["wcag2a", "wcag2aa"] })).violations.map(v => v.id + ":" + v.nodes.length + ":" + v.nodes.slice(0, 2).map(n => n.target.join(" ")).join("|")));
t("axe WCAG A/AA 无违规", ax.length === 0, ax.join(" "));

/* ---- 移动端 ---- */
const m = await b.newPage({ viewport: { width: 390, height: 844 } }); await m.goto(url, { waitUntil: "networkidle" });
const ov = await m.evaluate(() => document.documentElement.scrollWidth - innerWidth); t("390px 宽无横向溢出", ov <= 1, "溢出 " + ov + "px");
await m.screenshot({ path: out + "/05-mobile.png" }); await m.locator("#wall").scrollIntoViewIfNeeded(); await m.screenshot({ path: out + "/06-mobile-wall.png" });
t("手机上先显示 6 张 + 展开按钮", await m.locator("#w-board .pn").count() === 6 && /展开其余 16 张/.test(await m.textContent("#w-more")));
await m.click("#w-more"); t("点展开后 22 张全出来", await m.locator("#w-board .pn").count() === 22);
t("手机上便利贴单列", await m.evaluate(() => { const c = [...document.querySelectorAll("#w-board .pn")].slice(0, 2).map(e => e.getBoundingClientRect().left); return Math.abs(c[0] - c[1]) < 2; }));
await m.evaluate(() => document.querySelector("#overview").scrollIntoView()); await m.waitForTimeout(200); await m.screenshot({ path: out + "/07-mobile-overview.png" });
t("无脚本报错", errs.length === 0, errs.join(" | ").slice(0, 200));
await b.close(); const pass = res.filter(r => r.ok).length; fs.writeFileSync(out + "/ui_result.json", JSON.stringify({ url, pass, total: res.length, res }, null, 1));
res.forEach(r => console.log((r.ok ? "PASS " : "FAIL ") + r.name + (r.info !== "" ? "  · " + r.info : ""))); console.log(pass + "/" + res.length);
