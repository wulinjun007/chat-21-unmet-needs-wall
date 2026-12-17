/* 未满足需求墙 · 核心（浏览器与 Node 共用） */
(function (root) {
  function r2(x) { return Math.round(x * 100) / 100; }
  function classify(text, S) {
    var t = String(text);
    return S.cats.filter(function (c) { return c.kw.some(function (k) { return t.indexOf(k) >= 0; }); }).map(function (c) { return c.id; });
  }
  function brands(text, S) {
    var t = String(text);
    return S.brands.filter(function (b) { return b.alias.some(function (a) { return t.indexOf(a) >= 0; }); }).map(function (b) { return b.name; });
  }
  // 批量归类：lines → rows
  function tag(lines, S, product) {
    return lines.map(function (l) { return String(l).trim(); }).filter(Boolean).map(function (l, i) {
      return { n: i + 1, text: l, cats: classify(l, S), brands: brands(l, S), product: product || "" };
    });
  }
  // 类别 × 品牌计数
  function matrix(rows, S) {
    var m = {}, bset = {};
    S.cats.forEach(function (c) { m[c.id] = {}; });
    rows.forEach(function (r) { r.brands.forEach(function (b) { bset[b] = 1; r.cats.forEach(function (c) { m[c][b] = (m[c][b] || 0) + 1; }); }); });
    return { brands: Object.keys(bset), cells: m };
  }
  // 跨品牌重复：同一类别下出现的不同品牌数 ≥ min
  function crossBrand(rows, S, min) {
    var M = matrix(rows, S);
    return S.cats.map(function (c) { var bs = Object.keys(M.cells[c.id]); return { cat: c.id, name: c.name, brands: bs, n: bs.length, cross: bs.length >= min }; });
  }
  var Z = { 90: 1.6449, 95: 1.96, 99: 2.5758 };
  // 估计比例所需样本量（可选有限总体修正）
  function sampleSize(p, e, conf, N) {
    var z = Z[conf] || 1.96, n0 = z * z * p * (1 - p) / (e * e);
    var n = N ? n0 / (1 + (n0 - 1) / N) : n0;
    return Math.ceil(n - 1e-9);
  }
  // Wilson 区间
  function wilson(k, n, conf) {
    if (!n) return { lo: 0, hi: 0, p: 0 };
    var z = Z[conf] || 1.96, p = k / n, d = 1 + z * z / n;
    var c = (p + z * z / (2 * n)) / d, h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d;
    return { p: r2(p * 100), lo: r2((c - h) * 100), hi: r2((c + h) * 100) };
  }
  // 判断一个「X% 以上」的说法：区间完全高于阈值 = 支持；完全低于 = 不支持；跨过 = 样本不够
  function judge(k, n, threshold, conf) {
    var w = wilson(k, n, conf), t = threshold * 100;
    return { ci: w, verdict: !n ? "还没有样本" : w.lo > t ? "支持" : w.hi < t ? "不支持" : "样本不够，区间跨过阈值" };
  }
  // 机会打分：每项 1–5，权重为建议值
  function scoreOpp(o, w) {
    var s = o.freq * w.freq + o.sev * w.sev + o.fix * w.fix + o.hmi * w.hmi, max = 5 * (w.freq + w.sev + w.fix + w.hmi);
    return r2(s / max * 100);
  }
  function audit(S) {
    var f = [];
    var D1 = S.issues.find(function (i) { return i.id === "D1"; });
    var names = ["华为", "小米", "红米", "苹果", "漫步者", "松下", "绿联"];
    var parents = brands(D1.brands, S);
    f.push({ id: "TWS", ok: true, text: "TWS 耐用性一条点名 " + names.length + " 个品牌名，其中红米属于小米，按公司去重是 " + parents.length + " 家（" + parents.join("、") + "）；跨品牌重复成立" });
    var F3 = S.issues.find(function (i) { return i.id === "F3"; });
    var car = brands(F3.brands, S);
    f.push({ id: "CAR", ok: car.length >= S.crossMin, text: "车机点名 " + car.length + " 个品牌（" + car.join("、") + "）。对话没给每个品牌的投诉条数，「高度相似」无法复核" });
    var mis = S.issues.filter(function (i) { var c = classify(i.text, S); return c.indexOf(i.cat) < 0; });
    f.push({ id: "CLS", ok: mis.length === 0, text: "用本站关键词词典复核对话自己的分类：" + S.issues.length + " 条里有 " + mis.length + " 条没命中对话给的类别（" + mis.map(function (i) { return i.id; }).join("、") + "）" });
    f.push({ id: "O3", ok: false, text: "「售后流程：AI 客服循环应答」被对话放在「操作复杂」，内容其实属于「售后」；「闲鱼翻新机暗病、成色不符」放在「耐用性」，更接近描述不符" });
    S.claims.forEach(function (c) {
      f.push({ id: c.id, ok: false, text: c.text + "：对话没给样本量和出处。要把 " + Math.round(c.p * 100) + "% 估到 ±5 个百分点（95% 置信），至少要 " + sampleSize(c.p, 0.05, 95) + " 条随机抽样的评论" });
    });
    f.push({ id: "SRC", ok: false, text: "对话末尾标了 93 个来源，但正文没有列任何一条；它自己也写明「非实时全量爬取」" });
    return f;
  }
  var API = { classify: classify, brands: brands, tag: tag, matrix: matrix, crossBrand: crossBrand, sampleSize: sampleSize, wilson: wilson, judge: judge, scoreOpp: scoreOpp, audit: audit, r2: r2 };
  if (typeof module !== "undefined" && module.exports) module.exports = API; else root.UN = API;
})(this);
