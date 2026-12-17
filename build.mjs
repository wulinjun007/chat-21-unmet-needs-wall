#!/usr/bin/env node
// 生成器：node build.mjs
// 输出 index.html、report.md、iterations/ROUND_LOG.md。
// 首屏阈值图、矩阵、样本量、仓库评分条都在这里算好、输出成静态 HTML；计算逻辑与浏览器共用 lib/core.js。
import fs from "node:fs";
import { createRequire } from "node:module";
import * as C from "./data/content.mjs";

const require = createRequire(import.meta.url);
const S = require("./data/seed.js"), U = require("./lib/core.js");
const read = p => fs.readFileSync(new URL(p, import.meta.url), "utf8");
const write = (p, s) => fs.writeFileSync(new URL(p, import.meta.url), s);
const SNAP = JSON.parse(read("data/github-snapshot.json"));
const RANKED = JSON.parse(read("data/repos-ranked.json"));
const gh = Object.fromEntries(SNAP.repos.map(r => [r.full_name.toLowerCase(), r]));

/* ---------- 小工具 ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// 行内标记：**粗体**、`代码`、[文字](链接)
const inl = s => esc(s)
  .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
  .replace(/`([^`]+)`/g, "<code>$1</code>")
  .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2">$1</a>');
const k = id => "k-" + id;
const stars = n => n == null ? "" : n.toLocaleString("en-US");
const day = iso => (iso || "").slice(0, 10);
const ageMonths = iso => (Date.parse("2026-12-17T00:00:00Z") - Date.parse(iso)) / (365.25 / 12 * 86400000);
const live = iso => { const m = ageMonths(iso); return m <= 6 ? ["ok", "半年内有提交"] : m <= 24 ? ["warn", "超过半年没提交"] : ["bad", "超过两年没提交"]; };

/* ---------- 数据：与页面工具共用 core.js ---------- */
const cards = S.issues.map(i => ({ ...i, found: U.brands((i.brands || "") + " " + i.text, S) }));
const crossCards = cards.filter(c => c.found.length >= S.crossMin);
const tagRows = U.tag(S.issues.map(i => i.text + (i.brands ? " " + i.brands : "")), S);
const cross = U.crossBrand(tagRows, S, S.crossMin).slice().sort((a, b) => b.n - a.n);
const XMAX = Math.max(...cross.map(c => c.n)) + 1; // 阈值图的刻度上限，给阈值线右侧留一格
const prodN = {}; S.issues.forEach(i => prodN[i.product] = (prodN[i.product] || 0) + 1);
const prods = Object.keys(prodN).sort((a, b) => prodN[b] - prodN[a] || a.localeCompare(b, "zh"));
const mx = S.cats.map(c => [c, prods.map(p => S.issues.filter(i => i.cat === c.id && i.product === p).length)]);
const claims = S.claims.map(c => ({ ...c, n: U.sampleSize(c.p, 0.05, 95) }));
const NMAX = Math.max(...claims.map(c => c.n));
const AUDIT = U.audit(S);
const HMI = ["F3", "F4", "O2"].map(id => cards.find(c => c.id === id));

/* ---------- 首屏 ---------- */
function heroStats() {
  const st = [
    [S.issues.length, "张", "问题卡，全部来自对话原句"],
    [S.cats.length, "类", "功能缺失、耐用性、兼容性、操作复杂、价格、售后"],
    [crossCards.length, "张", `点名了 ≥${S.crossMin} 个品牌：${crossCards.map(c => c.id).join("、")}`],
    [claims[0].n, "条", "把 60% 估到 ±5 个百分点，至少要随机抽这么多评论"],
  ];
  return '<div class="stats">' + st.map(([n, u, t]) => `<div class="stat"><b>${n}<small>${u}</small></b><span>${esc(t)}</span></div>`).join("") + "</div>";
}
function heroChart() {
  const pos = v => (v / XMAX * 100).toFixed(1) + "%";
  const rows = cross.map(c => {
    const on = c.n > 0;
    return `<div class="xb-row${on ? "" : " off"} ${k(c.cat)}">
      <span class="xb-lab"><i class="dot" style="--c:var(--c)"></i>${esc(c.name)}</span>
      <span class="xb-track">${on ? `<i class="xb-bar" style="width:${pos(c.n)}"></i>` : '<i class="xb-bar"></i>'}<i class="xb-th" style="left:${pos(S.crossMin)}" data-t="门槛 ≥${S.crossMin}"></i></span>
      <span class="xb-val">${on ? `${c.n}<small>家</small>` : "判断不了"}</span>
      <span class="xb-brands">${on ? esc(c.brands.join("、")) : "对话没点名品牌"}</span>
    </div>`;
  }).join("");
  return `<figure class="tray xb hero-viz" aria-labelledby="xb-t">
    <div class="xb-title"><h2 id="xb-t">哪几类问题跨了品牌</h2><span>同一类问题被几个品牌点名</span></div>
    ${rows}
    <figcaption class="xb-foot fine">竖线是门槛：同一类问题被 ${S.crossMin} 个及以上品牌点名，才算跨品牌重复。斜纹表示对话没点名品牌，是「判断不了」，不是「没有」。一张卡可以同时算进多类；品牌按别名表识别，红米并入小米。</figcaption>
  </figure>`;
}

/* ---------- 需求墙（外壳；便签由 app.js 渲染） ---------- */
function wall() {
  return `<div class="wrap wall" id="wall">
  <h2 class="wall-t">需求墙：${S.issues.length} 张卡</h2>
  <p class="cnt0">点类别、品类筛选。来源：用户 Grok 对话，未独立核验。</p>
  <div class="wall-bar"><div id="w-facets"></div><button type="button" class="btn ghost sm" id="w-csv">导出 CSV</button></div>
  <p class="cnt" id="w-count" aria-live="polite"></p>
  <div class="board" id="w-board"></div>
  <noscript><p class="empty">需求墙需要开启 JavaScript 才能筛选。${S.issues.length} 张卡的文字和归类见 <a href="report.md">完整报告</a>。</p></noscript>
  <details class="add">
    <summary>贴一张你自己看到的</summary>
    <div class="in"><form id="w-add">
      <label class="field" for="w-text">问题原文（自己从评论区抄，删掉买家昵称和联系方式）</label>
      <textarea id="w-text" rows="3"></textarea>
      <div class="row">
        <div><label class="field" for="w-prod">品类</label><select id="w-prod"></select></div>
        <div><label class="field" for="w-cat">类别</label><select id="w-cat"><option value="">按词典自动归</option></select></div>
        <button type="submit" class="btn blue">贴上墙</button>
      </div>
      <p class="msg" id="w-msg" role="status"></p>
    </form></div>
  </details>
</div>`;
}

/* ---------- 一眼看完 ---------- */
function overview() {
  const head = `<div class="mx-h" aria-hidden="true"></div>` + prods.map(p => `<div class="mx-h">${esc(p)}</div>`).join("") + `<div class="mx-h">合计</div>`;
  const body = mx.map(([c, ns]) => `<div class="mx-r ${k(c.id)}"><i class="dot" style="--c:var(--c)"></i>${esc(c.name)}</div>` + ns.map((v, i) => v
    ? `<button type="button" class="mx-c ${k(c.id)}${v >= 3 ? " hi" : ""}" style="--a:${[0, 20, 38, 56, 76, 96][v]}" data-cat="${c.id}" data-prod="${esc(prods[i])}" data-v="${v}" aria-label="${esc(c.name)} × ${esc(prods[i])}，${v} 张，在墙上看这几张">${v}</button>`
    : `<span class="mx-c" data-v="0" aria-hidden="true"></span>`).join("") + `<div class="mx-t">${ns.reduce((a, b) => a + b, 0)}</div>`).join("");
  const tot = `<div class="mx-r">合计</div>` + prods.map(p => `<div class="mx-t">${prodN[p]}</div>`).join("") + `<div class="mx-t">${S.issues.length}</div>`;
  const A = [20, 38, 56, 76, 96];
  return `<section id="overview" class="sec overview" aria-labelledby="h-ov">
  <div class="wrap">
    <header class="sec-head"><p class="eyebrow"><span class="num">看</span>一眼看完</p><h2 id="h-ov">读完墙，记住这四件事</h2></header>
    <div class="bento">
      <div class="tile b-8 keep">
        <h3>22 张卡落在哪里</h3><p class="sub">行是类别，列是品类，格子里是卡的数量。点一格，上面的墙只留这几张。</p>
        <div class="mx" style="--n:${prods.length}">${head}${body}${tot}</div>
        <div class="mx-legend"><span>同一行里颜色越深，卡越多：</span>${A.map((a, i) => `<span><i style="background:rgba(10,132,255,${a / 100})"></i>${i + 1}</span>`).join("")}</div>
      </div>
      <div class="tile b-4 keep">
        <h3>对话里的三个百分比，要先抽多少条</h3><p class="sub">±5 个百分点，95% 置信，按比例估样本量的公式</p>
        ${claims.map(c => { const [a, b] = c.text.split("："); return `<div class="ss-row"><div class="ss-q"><b>${esc(a)}</b>${esc(b || "")}</div><span class="ss-p">${Math.round(c.p * 100)}%</span><span class="ss-arrow" aria-hidden="true">→</span><div class="ss-n"><b>${c.n}<small>条</small></b><span class="ss-bar"><i style="width:${(c.n / NMAX * 100).toFixed(1)}%"></i></span></div></div>`; }).join("")}
        <p class="fine" style="margin-top:12px">对话三个数字都没有给样本量，也没有出处。按抽样结果，每个说法至少要抽这么多条才能下结论。</p>
        <p class="fine" style="margin-top:8px">每天抄 10 条，一条 369 大约要抄 37 天。</p>
      </div>
      <div class="tile b-4 keep">
        <h3>跟你（HMI）直接相关的三张</h3><p class="sub">都在车机。建议当作作品集选题（推断）</p>
        ${HMI.map(c => `<a class="mini-pn ${k(c.cat)}" href="#wall" data-cat="${c.cat}" data-prod="${esc(c.product)}"><b>${c.id} · ${esc(catName(c.cat))}</b><span>${esc(c.text)}</span></a>`).join("")}
      </div>
      <div class="tile b-8 keep">
        <p class="big-quote">评论用来找「<em>有哪些问题</em>」，不用来估「<em>多少人有问题</em>」。一家做不到是品控，多家都做不到才是需求。</p>
        <p class="fine" style="margin-top:12px">写差评的人偏向不满意的人，所以评论里的比例会偏高。跨品牌的判定看「几个品牌被点名」，不看「多少条评论」。</p>
      </div>
    </div>
  </div>
</section>`;
}
const catName = id => S.cats.find(c => c.id === id).name;

/* ---------- 区块 ---------- */
const table = (head, rows, cls = "") => `<div class="tbl ${cls}"><table><thead><tr>${head.map(h => `<th>${inl(h)}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${inl(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const mdTable = (head, rows) => `| ${head.join(" | ")} |\n|${head.map(() => "---").join("|")}|\n${rows.map(r => `| ${r.join(" | ")} |`).join("\n")}`;

function repoList() {
  return '<div class="repos">' + RANKED.map(r => {
    const g = gh[r.name.toLowerCase()]; if (!g) throw new Error("快照里没有 " + r.name);
    const [lv, lt] = live(g.head_date); const lic = C.LICENSE_OVERRIDE[r.name] || g.license || "未声明";
    const dims = [["适配", r.fit, 40], ["协同", r.col, 30], ["追踪", r.run, 20], ["维护", r.mt, 10]];
    return `<article class="repo${r.rank <= 3 ? " top" : ""}" id="repo-${r.rank}">
    <div class="rk"><b>${r.rank}</b><span>${r.total}<small>/100</small></span></div>
    <div class="main">
      <a class="nm" href="https://github.com/${r.name}">${r.name.split("/")[0]}<span>/${r.name.split("/")[1]}</span></a>
      <div class="meta"><span class="tag ${r.status === "实测通过" ? "ok" : r.status === "待核验" ? "warn" : "info"}">${esc(r.status)}</span><span>★ ${stars(g.stars)}</span><span>${esc(lic)}</span><span><i class="dot" style="--c:var(--${lv})"></i>最新提交 ${day(g.head_date)}</span></div>
      <p class="mech">${inl(r.mech)}</p>
      ${r.note ? `<details><summary>试跑记录与备注</summary><p>${inl(r.note)}</p></details>` : ""}
    </div>
    <div class="bars grow" style="--c-rgb:10,132,255">${dims.map(([n, v, m]) => `<div class="bar"><span>${n}</span><span class="tr"><i class="bar-i" style="width:${v / m * 100}%"></i></span><span class="v">${v}/${m}</span></div>`).join("")}</div>
  </article>`;
  }).join("") + "</div>";
}
const mdRepos = () => mdTable(["#", "仓库", "★", "许可", "最新提交", "适配40", "协同30", "追踪20", "维护10", "总分", "状态", "可移植机制", "备注"],
  RANKED.map(r => { const g = gh[r.name.toLowerCase()]; return [r.rank, `[${r.name}](https://github.com/${r.name})`, g.stars, C.LICENSE_OVERRIDE[r.name] || g.license || "未声明", day(g.head_date), r.fit, r.col, r.run, r.mt, r.total, r.status, r.mech, r.note]; }));

function extraList() {
  return C.EXTRA_GROUPS.map(([name, items]) => `<h4 class="eg-h">${esc(name)}</h4><div class="egrid">${items.map(([n, use]) => {
    const g = gh[n.toLowerCase()]; if (!g) throw new Error("快照里没有 " + n);
    const [lv, lt] = live(g.head_date);
    return `<div class="ei"><div class="t"><a href="https://github.com/${g.full_name}">${g.full_name.replace("/", "/\u200b")}</a><span class="tag info">未试跑</span></div><p>${inl(use)}</p><div class="m">★ ${stars(g.stars)} · ${esc(g.license || "未声明")} · <i class="dot" style="--c:var(--${lv})" title="${lt}"></i>${day(g.head_date)}</div></div>`;
  }).join("")}</div>`).join("");
}
const mdExtra = () => C.EXTRA_GROUPS.map(([name, items]) => `**${name}**\n\n` + items.map(([n, use]) => { const g = gh[n.toLowerCase()]; return `- [${g.full_name}](https://github.com/${g.full_name})（★ ${g.stars}，${g.license || "未声明"}，最新提交 ${day(g.head_date)}，未试跑）：${use}`; }).join("\n")).join("\n\n");

function flow() {
  const F = C.FLOW;
  return `<div class="flow">
    <div class="fnode"><b>${esc(F.in[0])}</b><span>${esc(F.in[1])}</span></div>
    <div class="farr" aria-hidden="true"></div>
    <div class="fnode"><b>${esc(F.mid[0])}</b><span>${esc(F.mid[1])}</span></div>
    <div class="farr" aria-hidden="true"></div>
    <div class="fout">${F.out.map(([cls, st, cond, act]) => `<div class="fo ${cls}"><div class="st">${esc(st)}<small>${esc(cond)}</small></div><p>${esc(act)}</p></div>`).join("")}</div>
  </div>`;
}
const mdFlow = () => mdTable(["分支", "条件", "去向"], C.FLOW.out.map(([c, st, cond, act]) => [st, cond, act]));

function designList() {
  const rows = C.DESIGN_SCOPE.map(n => { const g = gh[n.toLowerCase()]; return { n, g }; }).sort((a, b) => b.g.stars - a.g.stars);
  if (rows.length !== 50) throw new Error("Top 50 名单数量不对：" + rows.length);
  return `<details class="ds"><summary>展开 50 个仓库：星标、许可、最新提交、取用了什么</summary>
    ${table(["#", "仓库", "★", "许可", "最新提交", "取用什么"], rows.map((r, i) => [
      String(i + 1), `[${r.n}](https://github.com/${r.n})`, stars(r.g.stars), r.g.license || "未声明", day(r.g.head_date), C.DESIGN_TAKE[r.n],
    ]), "compact ds-t")}
  </details>`;
}
const mdDesign = () => mdTable(["#", "仓库", "★", "许可", "最新提交", "取用什么"],
  C.DESIGN_SCOPE.map(n => ({ n, g: gh[n.toLowerCase()] })).sort((a, b) => b.g.stars - a.g.stars).map((r, i) => [i + 1, `[${r.n}](https://github.com/${r.n})`, r.g.stars, r.g.license || "未声明", day(r.g.head_date), C.DESIGN_TAKE[r.n]]));

// 极简 Markdown → HTML（只用于 trials/VERIFY.md）：标题、段落、表格、列表、行内标记
function mdHtml(src) {
  const out = []; let mode = null, buf = [];
  const flush = () => {
    if (!buf.length) return;
    if (mode === "table") {
      const rows = buf.map(l => l.trim().replace(/^\||\|$/g, "").split("|").map(c => c.trim()));
      const body = rows.filter(r => !/^:?-+:?$/.test(r[1] || ""));
      out.push(`<div class="tbl compact"><table><thead><tr>${body[0].map(c => `<th>${inl(c)}</th>`).join("")}</tr></thead><tbody>${body.slice(1).map(r => `<tr>${r.map(c => `<td>${inl(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
    } else if (mode === "ul") out.push(`<ul class="lst">${buf.map(l => `<li>${inl(l.replace(/^- /, ""))}</li>`).join("")}</ul>`);
    else if (mode === "h") out.push(buf.map(l => { const m = /^(#{1,6}) (.*)$/.exec(l); return `<h3 class="h3">${inl(m[2])}</h3>`; }).join(""));
    else out.push(buf.map(l => `<p class="prose-p">${inl(l)}</p>`).join(""));
    buf = [];
  };
  for (const line of src.split("\n")) {
    const t = line.trim();
    let m = t.startsWith("|") ? "table" : /^- /.test(t) ? "ul" : /^#{1,6} /.test(t) ? "h" : t === "" ? null : "p";
    if (m !== mode) { flush(); mode = m; }
    if (m) buf.push(t);
  }
  flush();
  return out.join("\n");
}

function tool() {
  return `<div class="wt" id="wt">
  <p class="note" style="margin-bottom:16px">需求墙在<a href="#wall">页首</a>。下面四个工具的数据只存在本机浏览器。</p>
  <div class="seg" role="tablist" aria-label="工具">
    <button type="button" role="tab" id="t-tag" aria-controls="p-tag" aria-selected="true">评论归类</button>
    <button type="button" role="tab" id="t-sample" aria-controls="p-sample" aria-selected="false" tabindex="-1">抽样核验</button>
    <button type="button" role="tab" id="t-opp" aria-controls="p-opp" aria-selected="false" tabindex="-1">机会打分</button>
    <button type="button" role="tab" id="t-aud" aria-controls="p-aud" aria-selected="false" tabindex="-1">对话自检</button>
  </div>

  <div role="tabpanel" id="p-tag" aria-labelledby="t-tag" class="pane">
    <div class="tool-card">
      <p class="src">把评论一行一条贴进来，按六类关键词词典（建议值，可在 data/seed.js 里改）多标签归类，同时认出品牌，再看哪一类问题在 3 个以上品牌重复出现。本站不附带任何评论样本。</p>
      <label class="field" for="g-in">评论，一行一条</label>
      <textarea id="g-in" rows="7" placeholder="例：用了一年左耳先没电了"></textarea>
      <div class="row">
        <div><label class="field" for="g-prod">品类</label><input id="g-prod" type="text" placeholder="如：TWS 耳机"></div>
        <button type="button" class="btn blue" id="g-run">归类</button>
        <button type="button" class="btn ghost" id="g-load">载入对话原句（${S.issues.length} 条）</button>
        <button type="button" class="btn ghost" id="g-csv">导出 CSV</button>
      </div>
      <div id="g-sum" class="sum" aria-live="polite"></div>
    </div>
    <div class="grid2" style="margin-top:16px">
      <div class="tool-card"><h3 class="legend">跨品牌重复：每类被几个品牌点名</h3><p class="fine" style="margin-bottom:8px">竖线是门槛（≥${S.crossMin} 家）。颜色条过了线才算跨品牌重复。</p><ul id="g-cross" class="xl"></ul></div>
      <div class="tool-card"><h3 class="legend">类别 × 品牌</h3><div class="mxt" id="g-mx"></div></div>
    </div>
    <div class="tool-card" style="margin-top:16px"><h3 class="legend">逐条结果</h3><div class="mxt" id="g-rows"></div></div>
  </div>

  <div role="tabpanel" id="p-sample" aria-labelledby="t-sample" class="pane" hidden>
    <p class="src">对话里的「近六成」「超 60%」「常超 35%」都没有样本量。这里先算要抽多少条，抽完再填命中数，看区间能不能撑住这个说法。</p>
    <div class="grid2">
      <div class="tool-card"><h3 class="legend">① 要抽多少条</h3>
        <label class="field" for="s-claim">要核验的说法</label><select id="s-claim"></select>
        <div class="row">
          <div><label class="field" for="s-p">预估比例 %</label><input id="s-p" type="number" min="1" max="99" step="1"></div>
          <div><label class="field" for="s-e">允许误差 ±%</label><input id="s-e" type="number" min="1" max="20" step="0.5" value="5"></div>
        </div>
        <div class="row">
          <div><label class="field" for="s-conf">置信度</label><select id="s-conf"><option value="90">90%</option><option value="95" selected>95%</option><option value="99">99%</option></select></div>
          <div><label class="field" for="s-N">评论总数（不知道就留空）</label><input id="s-N" type="number" min="1" step="1"></div>
        </div>
        <p class="bignum" id="s-n" aria-live="polite"></p>
        <p class="hint fine">「随机」指按评论列表的序号抽，不是只看首页的「最有帮助」。</p>
      </div>
      <div class="tool-card"><h3 class="legend">② 抽完了，看结果</h3>
        <div class="row">
          <div><label class="field" for="s-total">实际抽了几条</label><input id="s-total" type="number" min="0" step="1"></div>
          <div><label class="field" for="s-k">其中提到这个问题的</label><input id="s-k" type="number" min="0" step="1"></div>
        </div>
        <div id="s-out" aria-live="polite"></div>
      </div>
    </div>
  </div>

  <div role="tabpanel" id="p-opp" aria-labelledby="t-opp" class="pane" hidden>
    <div class="tool-card">
      <p class="src">对话列了 ${S.opps.length} 个机会点。每项按 1–5 打分，权重和默认分都是建议值，改成你自己的判断；「HMI 相关」是相对你的座舱转型主线打的。</p>
      <div class="row wts" id="o-w"></div>
      <div class="mxt" id="o-tab"></div>
      <h3 class="legend" style="margin-top:18px">排序</h3>
      <ol id="o-rank" class="rank"></ol>
    </div>
  </div>

  <div role="tabpanel" id="p-aud" aria-labelledby="t-aud" class="pane" hidden>
    <p class="src">用本站的词典和公式复算对话里的说法。绿色 = 对得上，红色 = 对不上或无法复核。</p>
    <ul id="a-out" class="aud"></ul>
  </div>
</div>`;
}

function block(b) {
  switch (b.t) {
    case "p": return `<p class="prose-p">${inl(b.s)}</p>`;
    case "note": return `<p class="note">${inl(b.s)}</p>`;
    case "h3": return `<h3 class="h3">${inl(b.s)}</h3>`;
    case "list": return `<${b.ol ? "ol" : "ul"} class="lst">${b.items.map(i => `<li>${inl(i)}</li>`).join("")}</${b.ol ? "ol" : "ul"}>`;
    case "table": return table(b.head, b.rows, b.cls || "");
    case "qa": return b.one
      ? `<div class="qa one">${b.items.map(([q, a], i) => `<div class="qa-i"><span class="n">${i + 1}</span><h3>${inl(q)}</h3><p>${inl(a)}</p></div>`).join("")}</div>`
      : `<div class="qa">${b.items.map(([q, a], i) => `<div class="qa-i"><span class="n">${i + 1}</span><h3>${inl(q)}</h3><p>${inl(a)}</p></div>`).join("")}</div>`;
    case "steps": return `<ol class="steps">${b.items.map(([t, d]) => `<li class="step"><b>${inl(t)}</b><span>${inl(d)}</span></li>`).join("")}</ol>`;
    case "tiers": return `<div class="tiers-h"><span>段位</span>${b.head.map(h => `<span>${inl(h)}</span>`).join("")}</div><div class="tiers">${b.rows.map(([lv, sub, cells], i) => `<div class="tier${i === b.pick ? " pick" : ""}"><div class="lv">${inl(lv)}${sub ? `<small>${inl(sub)}</small>` : ""}</div>${cells.map(c => `<div>${inl(c)}</div>`).join("")}</div>`).join("")}</div>`;
    case "repos": return repoList();
    case "extra": return extraList();
    case "flow": return flow();
    case "trials": return `<div class="grid3">${b.rows.map(([n, what, res, st]) => `<div class="card"><span class="tag ${st === "实测通过" ? "ok" : "warn"}">${esc(st)}</span><h4>${inl(n)}</h4><p>${inl(what)}</p><p style="margin-top:8px"><b>结果</b> ${inl(res)}</p></div>`).join("")}</div>`;
    case "pre": return `<pre><code>${esc(b.s)}</code></pre>`;
    case "callout": return `<div class="callout">${b.ps.map(p => `<p>${inl(p)}</p>`).join("")}</div>`;
    case "scale": return `<div class="sc-h"><span>环节</span><span>现在</span><span>放大后会坏在哪 → 需要的改变</span></div><div class="scale">${b.rows.map((r, i) => `<div class="sc${b.hot.includes(i) ? " hot" : ""}"><div class="st">${inl(r[0])}</div><div>${inl(r[1])}</div><div class="bad"><b>${inl(r[2])}</b><br>${inl(r[3])}</div></div>`).join("")}</div>`;
    case "risks": return C.RISK_GROUPS.map(g => `<div class="rk-g"><h3>${esc(g.name)}<small>${g.items.length} 项</small></h3><div>${g.items.map(([n, r, x, im, fix]) => `<div class="rk"><span class="n">${n}</span><b>${inl(r)}</b><span class="fx">${inl(x)}<i>→</i>${inl(im)}</span><span class="do">${inl(fix)}</span></div>`).join("")}</div></div>`).join("");
    case "models": return C.MODEL_GROUPS.map(g => `<h4 class="eg-h">${esc(g.name)}</h4><div class="md-grid">${g.items.map(([n, m, u]) => `<div class="md"><b>${inl(m)}</b><span>${inl(u)}</span></div>`).join("")}</div>`).join("");
    case "rounds": return `<div class="rd"><div class="rd-in"><div class="rd-h"><span>#</span><span>发现的问题</span><span>怎么发现的</span><span>改动</span><span>验证</span></div>` + C.ROUNDS.map((r, i) => `<div class="rd-r${i >= 5 ? " new" : ""}"><span class="n">${i + 1}</span><div>${inl(r[0])}</div><div>${inl(r[1])}</div><div>${inl(r[2])}</div><div>${inl(r[3])}</div></div>`).join("") + `</div></div>`;
    case "aivisual": case "motion": case "apple": return table(b.t === "aivisual" ? ["不做什么", "为什么", "这次怎么做"] : b.t === "motion" ? ["用途", "时长", "缓动 / 做法", "出处"] : ["项目", "取值", "出处", "性质"], b.t === "aivisual" ? C.AIVISUAL : b.t === "motion" ? C.MOTION : C.APPLE);
    case "design": return designList();
    case "refs": return C.REF_GROUPS.map(([name, items]) => `<h4 class="eg-h">${esc(name)}</h4><div class="refs">${items.map(r => `<div class="ref"><span class="ty">${esc(r.ty)}</span><div><b><a href="${r.url}" rel="noopener">${inl(r.title)}</a></b><p>${inl(r.note)}</p><p class="who">${inl(r.by)}</p></div></div>`).join("")}</div>`).join("");
    case "unverified": return `<ul class="lst unv">${C.UNVERIFIED.map(u => `<li>${inl(u)}</li>`).join("")}</ul>`;
    case "tool": return tool();
    case "md_file": return mdHtml(read(b.s));
    default: throw new Error("未知区块类型 " + b.t);
  }
}

function blockMd(b) {
  switch (b.t) {
    case "p": return b.s;
    case "note": return "> " + b.s;
    case "h3": return "### " + b.s;
    case "list": return b.items.map(i => (b.ol ? "1. " : "- ") + i).join("\n");
    case "table": return mdTable(b.head, b.rows);
    case "qa": return b.items.map(([q, a]) => `${b.one ? "" : "### "}${q}\n\n${a}`).join("\n\n");
    case "steps": return b.items.map(([t, d], i) => `${i + 1}. **${t}**：${d}`).join("\n");
    case "tiers": return mdTable(["段位", ...b.head], b.rows.map(r => [r[0] + (r[1] ? `（${r[1]}）` : ""), ...r[2]]));
    case "repos": return mdRepos();
    case "extra": return mdExtra();
    case "flow": return mdFlow();
    case "trials": return mdTable(["仓库", "做了什么", "结果", "状态"], b.rows);
    case "pre": return "```\n" + b.s + "\n```";
    case "callout": return b.ps.join("\n\n");
    case "scale": return mdTable(["环节", "现在", "放大后会坏在哪", "需要的改变"], b.rows);
    case "risks": return C.RISK_GROUPS.map(g => `**${g.name}**\n\n` + mdTable(["#", "风险", "表现", "对 HMI 主线的影响", "对策"], g.items)).join("\n\n");
    case "models": return C.MODEL_GROUPS.map(g => `**${g.name}**\n\n` + mdTable(["#", "模型", "在这里怎么用"], g.items)).join("\n\n");
    case "rounds": return mdTable(["轮", "发现的问题", "怎么发现的", "改动", "验证"], C.ROUNDS.map((r, i) => [i + 1, ...r]));
    case "aivisual": case "motion": case "apple": return mdTable(b.t === "aivisual" ? ["不做什么", "为什么", "这次怎么做"] : b.t === "motion" ? ["用途", "时长", "缓动 / 做法", "出处"] : ["项目", "取值", "出处", "性质"], b.t === "aivisual" ? C.AIVISUAL : b.t === "motion" ? C.MOTION : C.APPLE);
    case "design": return mdDesign();
    case "refs": return C.REF_GROUPS.map(([name, items]) => `**${name}**\n\n` + items.map(r => `- **${r.title}**（${r.by}）${r.url}\n  ${r.note}`).join("\n")).join("\n\n");
    case "unverified": return C.UNVERIFIED.map(u => "- " + u).join("\n");
    case "tool": return `五个工具：**需求墙**（页首，${S.issues.length} 张卡，按类别 / 品类 / 跨品牌筛选，能贴自己的卡、导出 CSV）、**评论归类**（粘贴评论 → 多标签归类、品牌识别、跨品牌判定、矩阵）、**抽样核验**（样本量 + Wilson 区间判定）、**机会打分**（${S.opps.length} 个机会点按 4 个维度加权）、**对话自检**。数据只存在本机浏览器。`;
    case "md_file": return read(b.s).trim();
    default: return "";
  }
}

/* ---------- 页面 ---------- */
const nav = `<div class="nav" id="nav"><div class="nav-in">
  <a class="brand" href="#top"><span class="mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span>需求墙<small>对话 21</small></a>
  <div class="nav-links" aria-label="章节">
    <a href="#wall">需求墙</a><a href="#overview">一眼看完</a>
    ${C.SECTIONS.map(s => `<a href="#${s.id}"><i>${s.num}</i>${esc(s.nav)}</a>`).join("")}
  </div>
  <a class="nav-gh" href="${C.META.gh}" rel="noopener">GitHub ↗</a>
</div></div>`;

const hero = `<header class="hero" id="top">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow enter" style="--d:0ms">${esc(C.HERO.eyebrow)}</p>
      <h1 class="enter" style="--d:40ms">${C.HERO.h1}</h1>
      <p class="deck enter" style="--d:120ms">${esc(C.HERO.deck)}</p>
      <div class="cta-row enter" style="--d:200ms"><a class="btn" href="#wall">打开需求墙</a><a class="link" href="#overview">先看结论</a></div>
      <p class="fine enter" style="--d:260ms">${esc(C.HERO.src)}</p>
    </div>
    ${heroChart().replace('class="tray xb hero-viz"', 'class="tray xb hero-viz enter" style="--d:160ms"')}
  </div>
  <div class="wrap">${heroStats()}</div>
  ${wall()}
</header>`;

const main = C.SECTIONS.map(s => `<section id="${s.id}" class="sec" aria-labelledby="h-${s.id}">
  <div class="wrap">
    <header class="sec-head"><p class="eyebrow"><span class="num">${s.num}</span>${esc(s.nav)}</p><h2 id="h-${s.id}">${inl(s.title)}</h2>${s.deck ? `<p class="deck">${inl(s.deck)}</p>` : ""}</header>
    ${s.blocks.map(block).join("\n    ")}
  </div>
</section>`).join("\n");

const footer = `<footer><div class="foot">
  <span>对话 21 · 消费者未满足需求墙 · 代码 MIT</span>
  <span><a href="report.md">完整报告</a> · <a href="${C.META.gh}">GitHub</a> · <a href="#top">回到顶部</a></span>
</div></footer>`;

const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(C.META.title)}</title>
<meta name="description" content="${esc(C.META.desc)}">
<meta name="theme-color" content="#000000">
<meta property="og:title" content="${esc(C.META.title)}">
<meta property="og:description" content="${esc(C.META.desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${C.META.url}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%231c1c1e'/%3E%3Crect x='7' y='7' width='8' height='8' rx='2' fill='%230a84ff'/%3E%3Crect x='17' y='7' width='8' height='8' rx='2' fill='%23ff9f0a'/%3E%3Crect x='7' y='17' width='8' height='8' rx='2' fill='%2330d158'/%3E%3Crect x='17' y='17' width='8' height='8' rx='2' fill='%23ff375f'/%3E%3C/svg%3E">
<link rel="stylesheet" href="styles.css">
</head>
<body>
<a class="skip" href="#main">跳到正文</a>
${nav}
${hero}
<main id="main">
${overview()}
${main}
</main>
${footer}
<script src="data/seed.js"></script>
<script src="lib/core.js"></script>
<script src="app.js"></script>
</body>
</html>
`;

/* ---------- report.md ---------- */
const report = `# ${C.META.reportTitle}

> ${C.META.subtitle}

线上地址：${C.META.url}　仓库：${C.META.gh}

## 一眼看完

- 类别 × 品类（张数）：${mx.map(([c, ns]) => `${c.name} ${ns.reduce((a, b) => a + b, 0)}（${prods.map((p, i) => ns[i] ? `${p} ${ns[i]}` : "").filter(Boolean).join("、")}）`).join("；")}
- 跨品牌重复（按词典归类 + 品牌别名表）：${cross.map(c => `${c.name} ${c.n} 家${c.n ? `（${c.brands.join("、")}）` : "（对话没点名品牌）"}`).join("；")}
- 点名了 ≥${S.crossMin} 个品牌的卡：${crossCards.map(c => `${c.id}（${c.found.join("、")}）`).join("、")}
- 对话里的百分比至少要抽多少条（±5 个百分点，95% 置信）：${claims.map(c => `${Math.round(c.p * 100)}% → ${c.n} 条`).join("；")}

${C.SECTIONS.map(s => `## ${s.num} ${s.title}

${s.deck ? s.deck + "\n\n" : ""}${s.blocks.map(blockMd).join("\n\n")}`).join("\n\n")}
`;

/* ---------- iterations/ROUND_LOG.md ---------- */
const roundLog = `# 去 AI 味记录（${C.ROUNDS.length} 轮）

每轮：找到一个真实问题 → 改 → 用测试或截图验证。第 1–5 轮是首版，针对内容和工具逻辑；第 6 轮起是改版，针对视觉与动效。

${mdTable(["轮", "发现的问题", "怎么发现的", "改动", "验证"], C.ROUNDS.map((r, i) => [i + 1, ...r]))}
`;

write("index.html", html);
write("report.md", report);
write("iterations/ROUND_LOG.md", roundLog);
console.log(`index.html ${(html.length / 1024).toFixed(1)} KB · report.md ${(report.length / 1024).toFixed(1)} KB · ROUND_LOG.md ${C.ROUNDS.length} 轮`);
console.log(`跨品牌：${cross.map(c => c.cat + c.n).join(" ")} · 点名≥${S.crossMin} 家的卡：${crossCards.map(c => c.id).join(",")} · 样本量：${claims.map(c => c.n).join("/")}`);
