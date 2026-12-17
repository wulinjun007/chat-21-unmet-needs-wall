/* 需求墙与四个工具。计算逻辑都在 lib/core.js；这里只管渲染和交互。 */
(function () {
  var S = window.SEED, U = window.UN;
  function $(s) { return document.querySelector(s); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var LS = "un21-";
  function load(k, d) { try { var v = JSON.parse(localStorage.getItem(LS + k)); return v == null ? d : v; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(LS + k, JSON.stringify(v)); } catch (e) {} }
  function download(name, text, type) {
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: type })); a.download = name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }
  function csv(rows) { return "\ufeff" + rows.map(function (r) { return r.map(function (c) { c = String(c == null ? "" : c); return /[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(","); }).join("\n"); }
  var catBy = {}; S.cats.forEach(function (c) { catBy[c.id] = c; });
  var reduced = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };

  // ---------- 导航栏：滚动后出现底部分隔线 ----------
  var nav = $("#nav");
  function navState() { if (nav) nav.classList.toggle("on", (window.scrollY || 0) > 8); }
  window.addEventListener("scroll", navState, { passive: true }); navState();

  // ---------- 需求墙 ----------
  var own = load("own", []), f = { cat: null, prod: null, cross: false }, expanded = false;
  var narrow = window.matchMedia ? window.matchMedia("(max-width: 480px)") : { matches: false };
  var board = $("#w-board"), facets = $("#w-facets");
  function allCards() {
    return S.issues.map(function (i) {
      return { id: i.id, cat: i.cat, product: i.product, text: i.text, brandText: i.brands || "", brands: U.brands((i.brands || "") + " " + i.text, S), claim: i.claim, src: "dialog", auto: U.classify(i.text, S) };
    }).concat(own.map(function (o) { return { id: o.id, cat: o.cat, product: o.product, text: o.text, brands: U.brands(o.text, S), src: "own", auto: U.classify(o.text, S) }; }));
  }
  function products(cards) { var p = []; cards.forEach(function (c) { if (p.indexOf(c.product) < 0) p.push(c.product); }); return p; }
  function chip(k, v, label, n, on, cls) { return '<button type="button" class="chip' + (cls ? " " + cls : "") + '" data-f="' + k + '" data-v="' + esc(v) + '" aria-pressed="' + on + '">' + (k === "cross" ? '<i class="dot ring"></i>' : cls ? '<i class="dot"></i>' : '') + esc(label) + (n != null ? " <b>" + n + "</b>" : "") + "</button>"; }
  function renderWall() {
    var cards = allCards(), prods = products(cards);
    var h = '<div class="fg"><span class="lg">类别</span><div class="chips">' + S.cats.map(function (c) { return chip("cat", c.id, c.name, cards.filter(function (x) { return x.cat === c.id; }).length, f.cat === c.id, "k-" + c.id); }).join("") + "</div></div>";
    h += '<div class="fg"><span class="lg">品类</span><div class="chips">' + prods.map(function (p) { return chip("prod", p, p, cards.filter(function (x) { return x.product === p; }).length, f.prod === p); }).join("") + "</div></div>";
    h += '<div class="fg"><span class="lg">其他</span><div class="chips">' + chip("cross", "1", "只看跨品牌（≥" + S.crossMin + " 个品牌）", null, f.cross) + (f.cat || f.prod || f.cross ? '<button type="button" class="chip clear" data-clear="1">清除筛选</button>' : "") + "</div></div>";
    facets.innerHTML = h;
    var shown = cards.filter(function (c) { return (!f.cat || c.cat === f.cat) && (!f.prod || c.product === f.prod) && (!f.cross || c.brands.length >= S.crossMin); });
    $("#w-count").textContent = "显示 " + shown.length + " / " + cards.length + " 张" + (own.length ? "（其中你贴的 " + own.length + " 张）" : "");
    var total = shown.length, cut = narrow.matches && !expanded && total > 8;
    if (cut) shown = shown.slice(0, 6);
    board.innerHTML = shown.map(function (c, i) {
      var miss = c.auto.indexOf(c.cat) < 0;
      return '<article class="pn k-' + catBy[c.cat].id + (c.src === "own" ? " own" : "") + '" data-id="' + esc(c.id) + '">' +
        '<header><b>' + esc(c.id) + "</b><span>" + esc(catBy[c.cat].name) + " · " + esc(c.product) + "</span></header>" +
        '<p class="t">' + esc(c.text) + "</p>" +
        (c.brandText ? '<p class="bt">' + esc(c.brandText) + "</p>" : "") +
        (c.brands.length ? '<p class="br">品牌：' + esc(c.brands.join("、")) + (c.brands.length >= S.crossMin ? ' <span class="x">跨品牌 ' + c.brands.length + "</span>" : "") + "</p>" : "") +
        (c.claim ? '<p class="cl">对话数字：' + esc(c.claim) + "（未核验）</p>" : "") +
        (miss ? '<p class="wn">词典没归到「' + esc(catBy[c.cat].name) + "」" + (c.auto.length ? "，归到了：" + esc(c.auto.map(function (a) { return catBy[a].name; }).join("、")) : "，一类都没命中") + "</p>" : "") +
        (c.src === "own" ? '<button type="button" class="rm" data-rm="' + esc(c.id) + '">撕掉</button>' : "") +
        "</article>";
    }).join("") + (cut ? '<button type="button" class="btn ghost more" id="w-more">展开其余 ' + (total - 6) + " 张</button>" : "") || '<p class="empty">这个组合下没有卡片。</p>';
    if (!reduced.matches) { board.classList.remove("fade"); void board.offsetWidth; board.classList.add("fade"); }
    var ps = $("#w-prod"), cur = ps.value; ps.innerHTML = prods.concat(prods.indexOf("其他") < 0 ? ["其他"] : []).map(function (p) { return "<option>" + esc(p) + "</option>"; }).join(""); if (cur) ps.value = cur;
  }
  function setWall(cat, prod, scroll) {
    f.cat = cat || null; f.prod = prod || null; f.cross = false; expanded = true; renderWall();
    if (scroll) { var el = document.getElementById("wall"); if (el) el.scrollIntoView({ behavior: reduced.matches ? "auto" : "smooth", block: "start" }); }
  }
  $("#w-cat").insertAdjacentHTML("beforeend", S.cats.map(function (c) { return '<option value="' + c.id + '">' + esc(c.name) + "</option>"; }).join(""));
  facets.addEventListener("click", function (e) {
    if (e.target.closest("[data-clear]")) { f = { cat: null, prod: null, cross: false }; renderWall(); var fb = facets.querySelector("[data-f]"); if (fb) fb.focus({ preventScroll: true }); return; }
    var b = e.target.closest("[data-f]"); if (!b) return; var k = b.dataset.f, v = b.dataset.v;
    if (k === "cross") f.cross = !f.cross; else f[k] = f[k] === v ? null : v; renderWall();
    var nb = facets.querySelector('[data-f="' + k + '"][data-v="' + v + '"]'); if (nb) nb.focus({ preventScroll: true });
  });
  board.addEventListener("click", function (e) {
    if (e.target.id === "w-more") { expanded = true; renderWall(); return; }
    var b = e.target.closest("[data-rm]"); if (!b) return; own = own.filter(function (o) { return o.id !== b.dataset.rm; }); save("own", own); renderWall();
  });
  $("#w-add").addEventListener("submit", function (e) {
    e.preventDefault(); var t = $("#w-text").value.trim(), msg = $("#w-msg");
    msg.classList.remove("bad");
    if (!t) { msg.textContent = "先写问题原文。"; return; }
    if (/1[3-9][0-9]{9}/.test(t)) { msg.textContent = "里面像是有手机号，删掉再贴。"; msg.classList.add("bad"); return; }
    var auto = U.classify(t, S), cat = $("#w-cat").value || auto[0];
    if (!cat) { msg.textContent = "词典归不了类，请手动选一个类别。"; msg.classList.add("bad"); return; }
    var n = 1; while (own.some(function (o) { return o.id === "U" + n; })) n++;
    own.push({ id: "U" + n, cat: cat, product: $("#w-prod").value, text: t }); save("own", own);
    $("#w-text").value = ""; msg.textContent = "已贴上：U" + n + "（" + catBy[cat].name + (auto.length > 1 ? "；词典同时命中 " + auto.map(function (a) { return catBy[a].name; }).join("、") : "") + "）"; renderWall();
  });
  $("#w-csv").addEventListener("click", function () {
    var rows = [["编号", "类别", "品类", "识别出的品牌", "原文", "来源"]].concat(allCards().map(function (c) { return [c.id, catBy[c.cat].name, c.product, c.brands.join("、"), c.text, c.src === "own" ? "自己记录" : "用户 Grok 对话，未独立核验"]; }));
    download("需求墙.csv", csv(rows), "text/csv;charset=utf-8");
  });
  // 矩阵格、迷你便签：点一下，墙只留这几张
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-cat][data-prod]"); if (!a) return;
    e.preventDefault();
    var same = f.cat === a.dataset.cat && f.prod === a.dataset.prod && !f.cross;
    if (same) setWall(null, null, true); else setWall(a.dataset.cat, a.dataset.prod, true);
  });
  renderWall();

  // ---------- 工具标签页 ----------
  var tabs = Array.prototype.slice.call(document.querySelectorAll("#wt [role=tab]"));
  function sel(t, focus) {
    tabs.forEach(function (b) { var on = b === t; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; document.getElementById(b.getAttribute("aria-controls")).hidden = !on; });
    if (focus) t.focus(); save("tab", t.id);
  }
  tabs.forEach(function (b, i) {
    b.addEventListener("click", function () { sel(b); });
    b.addEventListener("keydown", function (e) {
      var j = e.key === "ArrowRight" ? (i + 1) % tabs.length : e.key === "ArrowLeft" ? (i - 1 + tabs.length) % tabs.length : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : -1;
      if (j >= 0) { e.preventDefault(); sel(tabs[j], true); }
    });
  });
  var lastTab = document.getElementById(load("tab", "t-tag")); if (lastTab) sel(lastTab);

  // ---------- 评论归类 ----------
  var tagRows = [];
  function runTag() {
    var lines = $("#g-in").value.split("\n"); save("tagin", $("#g-in").value);
    tagRows = U.tag(lines, S, $("#g-prod").value.trim());
    if (!tagRows.length) { $("#g-sum").innerHTML = "<p>还没有内容。</p>"; $("#g-cross").innerHTML = ""; $("#g-mx").innerHTML = ""; $("#g-rows").innerHTML = ""; return; }
    var none = tagRows.filter(function (r) { return !r.cats.length; }).length;
    $("#g-sum").innerHTML = "<b>" + tagRows.length + " 条</b>" + S.cats.map(function (c) { return '<span class="tg k-' + c.id + '"><i class="dot"></i>' + esc(c.name) + " <b>" + tagRows.filter(function (r) { return r.cats.indexOf(c.id) >= 0; }).length + "</b></span>"; }).join("") + '<span class="tg none">未归类 <b>' + none + "</b></span>" + (none ? '<span class="fine">未归类的条目说明词典缺词，值得人工看一遍再补词。</span>' : "");
    var cb = U.crossBrand(tagRows, S, S.crossMin), xmax = Math.max(Math.max.apply(null, cb.map(function (c) { return c.n; })), S.crossMin) + 1;
    $("#g-cross").innerHTML = cb.map(function (c) {
      return '<li class="' + (c.cross ? "yes " : "") + "k-" + catBy[c.cat].id + '" data-cat="' + c.cat + '"><b>' + esc(c.name) + '</b><span class="tr"><i style="width:' + (c.n / xmax * 100).toFixed(1) + '%"></i><i class="th" style="left:' + (S.crossMin / xmax * 100).toFixed(1) + '%"></i></span><span class="v">' + c.n + ' 家</span><span>' + (c.n ? esc(c.brands.join("、")) + (c.cross ? " → 跨品牌重复" : " → 没到门槛") : "没认出品牌，判断不了") + "</span></li>";
    }).join("");
    var M = U.matrix(tagRows, S);
    $("#g-mx").innerHTML = M.brands.length ? "<table><thead><tr><th>类别</th>" + M.brands.map(function (b) { return "<th>" + esc(b) + "</th>"; }).join("") + "</tr></thead><tbody>" + S.cats.map(function (c) { return '<tr class="k-' + c.id + '"><th>' + esc(c.name) + "</th>" + M.brands.map(function (b) { var v = M.cells[c.id][b] || 0; return "<td" + (v ? ' class="hit"' : "") + ">" + (v || "") + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>" : "<table><tbody><tr><td>没认出品牌（品牌表见 data/seed.js）</td></tr></tbody></table>";
    $("#g-rows").innerHTML = "<table><thead><tr><th>#</th><th>原文</th><th>类别</th><th>品牌</th></tr></thead><tbody>" + tagRows.map(function (r) { return "<tr><td>" + r.n + "</td><td>" + esc(r.text) + "</td><td>" + (r.cats.map(function (c) { return '<span class="tg k-' + catBy[c].id + '"><i class="dot"></i>' + esc(catBy[c].name) + "</span>"; }).join("") || '<span class="tg none">未归类</span>') + "</td><td>" + esc(r.brands.join("、")) + "</td></tr>"; }).join("") + "</tbody></table>";
  }
  $("#g-in").value = load("tagin", "");
  $("#g-run").addEventListener("click", runTag);
  $("#g-load").addEventListener("click", function () { $("#g-in").value = S.issues.map(function (i) { return i.text + (i.brands ? " " + i.brands : ""); }).join("\n"); runTag(); });
  $("#g-csv").addEventListener("click", function () {
    if (!tagRows.length) runTag(); if (!tagRows.length) return;
    download("评论归类.csv", csv([["#", "原文", "品类", "类别", "品牌"]].concat(tagRows.map(function (r) { return [r.n, r.text, r.product, r.cats.map(function (c) { return catBy[c].name; }).join("、"), r.brands.join("、")]; }))), "text/csv;charset=utf-8");
  });
  if ($("#g-in").value.trim()) runTag();

  // ---------- 抽样核验 ----------
  $("#s-claim").innerHTML = S.claims.map(function (c) { return '<option value="' + c.id + '">' + esc(c.text) + "</option>"; }).join("") + '<option value="custom">自己的说法</option>';
  function claim() { return S.claims.filter(function (c) { return c.id === $("#s-claim").value; })[0]; }
  function setP() { var c = claim(); if (c) $("#s-p").value = Math.round(c.p * 100); calcN(); calcCI(); }
  function calcN() {
    var p = +$("#s-p").value / 100, e = +$("#s-e").value / 100, N = +$("#s-N").value || 0, conf = +$("#s-conf").value;
    if (!(p > 0 && p < 1 && e > 0)) { $("#s-n").textContent = "比例要在 1–99 之间，误差要大于 0"; return; }
    var n = U.sampleSize(p, e, conf, N);
    $("#s-n").innerHTML = "至少随机抽 " + n + "<small>条</small>" + (N ? '<span class="fine" style="display:block;font-size:13px;letter-spacing:0">总数 ' + N + " 条，已做有限总体修正</span>" : "");
  }
  function calcCI() {
    var n = +$("#s-total").value, k = +$("#s-k").value, conf = +$("#s-conf").value, t = +$("#s-p").value / 100, out = $("#s-out");
    if (!n) { out.innerHTML = '<p class="fine">填上抽了几条、命中几条。</p>'; return; }
    if (k > n || k < 0) { out.innerHTML = '<p class="msg bad" style="margin:0">命中数不能大于抽样数。</p>'; return; }
    var j = U.judge(k, n, t, conf), w = j.ci, x = function (v) { return (20 + v * 3.2).toFixed(1); };
    var svg = '<svg class="ci" viewBox="0 0 360 72" role="img" aria-label="区间 ' + w.lo + "% 到 " + w.hi + "%，阈值 " + Math.round(t * 100) + '%"><line x1="20" y1="40" x2="340" y2="40" stroke="rgba(255,255,255,.35)" stroke-width="1"/>' +
      [0, 25, 50, 75, 100].map(function (v) { return '<text x="' + x(v) + '" y="66" font-size="11" text-anchor="middle" fill="#a1a1a6">' + v + "%</text>"; }).join("") +
      '<rect x="' + x(w.lo) + '" y="31" width="' + Math.max(2, x(w.hi) - x(w.lo)).toFixed(1) + '" height="18" rx="5" fill="#2997ff"/><line x1="' + x(w.p) + '" y1="26" x2="' + x(w.p) + '" y2="54" stroke="#f5f5f7" stroke-width="2" stroke-linecap="round"/>' +
      '<line x1="' + x(t * 100) + '" y1="12" x2="' + x(t * 100) + '" y2="56" stroke="#ff453a" stroke-width="2" stroke-dasharray="4 3"/><text x="' + x(t * 100) + '" y="10" font-size="11" text-anchor="middle" fill="#ff6961">阈值 ' + Math.round(t * 100) + "%</text></svg>";
    out.innerHTML = "<p class='fine' style='margin-top:12px'>命中率 <b style='color:var(--label);font-size:20px'>" + w.p + "%</b>，" + conf + "% 区间 <b style='color:var(--label);font-size:20px'>" + w.lo + "–" + w.hi + "%</b></p>" + svg + '<p class="vd ' + (j.verdict === "支持" ? "ok" : j.verdict === "不支持" ? "bad" : "mid") + '">对「' + Math.round(t * 100) + "% 以上」：" + j.verdict + "</p>";
  }
  ["#s-p", "#s-e", "#s-N", "#s-conf"].forEach(function (s) { $(s).addEventListener("input", function () { calcN(); calcCI(); }); });
  ["#s-total", "#s-k"].forEach(function (s) { $(s).addEventListener("input", calcCI); });
  $("#s-claim").addEventListener("change", setP); setP();

  // ---------- 机会打分 ----------
  var WN = { freq: "频次", sev: "严重度", fix: "可解决性", hmi: "HMI 相关" };
  var opp = load("opp", null) || { w: { freq: 3, sev: 3, fix: 2, hmi: 2 }, s: {} };
  S.opps.forEach(function (o) { if (!opp.s[o.id]) opp.s[o.id] = { freq: 3, sev: 3, fix: 3, hmi: o.hmi }; });
  function opts(v) { return [1, 2, 3, 4, 5].map(function (i) { return "<option" + (i === v ? " selected" : "") + ">" + i + "</option>"; }).join(""); }
  var maxScore = U.scoreOpp({ freq: 5, sev: 5, fix: 5, hmi: 5 }, opp.w) || 100;
  function renderOpp() {
    $("#o-w").innerHTML = "<span class='fine'>权重（建议值）</span>" + Object.keys(WN).map(function (k) { return '<label>' + WN[k] + ' <input type="number" min="0" max="5" step="1" data-w="' + k + '" value="' + opp.w[k] + '" aria-label="' + WN[k] + '权重"></label>'; }).join("");
    $("#o-tab").innerHTML = "<table><thead><tr><th>机会点（对话原文）</th><th>关联卡</th>" + Object.keys(WN).map(function (k) { return "<th>" + WN[k] + "</th>"; }).join("") + "<th>得分</th></tr></thead><tbody>" +
      S.opps.map(function (o) { var s = opp.s[o.id]; return '<tr data-id="' + o.id + '"><td>' + esc(o.text) + "</td><td>" + o.links.map(function (l) { return '<a href="#wall" class="lk" data-goto="' + l + '">' + l + "</a>"; }).join(" ") + "</td>" + Object.keys(WN).map(function (k) { return '<td><select aria-label="' + esc(o.text).slice(0, 12) + "…" + WN[k] + '" data-o="' + o.id + '" data-k="' + k + '">' + opts(s[k]) + "</select></td>"; }).join("") + '<td class="score num">' + U.scoreOpp(s, opp.w) + "</td></tr>"; }).join("") + "</tbody></table>";
    rank();
  }
  function rank() {
    var wsum = opp.w.freq + opp.w.sev + opp.w.fix + opp.w.hmi;
    if (!wsum) { $("#o-rank").innerHTML = "<li>权重全为 0，没法排序。</li>"; return; }
    $("#o-rank").innerHTML = S.opps.map(function (o) { return { o: o, v: U.scoreOpp(opp.s[o.id], opp.w) }; }).sort(function (a, b) { return b.v - a.v; }).map(function (x, i) {
      return '<li data-id="' + x.o.id + '"><span class="r"><i>' + (i + 1) + "</i></span><span>" + esc(x.o.text) + '</span><span class="tr"><i style="width:' + Math.max(2, x.v / maxScore * 100).toFixed(1) + '%"></i></span><span class="v">' + x.v + "</span></li>";
    }).join("");
    document.querySelectorAll("#o-tab tr[data-id]").forEach(function (tr) { tr.querySelector(".score").textContent = U.scoreOpp(opp.s[tr.dataset.id], opp.w); });
  }
  $("#p-opp").addEventListener("input", function (e) {
    var t = e.target;
    if (t.dataset.w) { var v = Math.max(0, Math.min(5, Math.round(+t.value || 0))); opp.w[t.dataset.w] = v; }
    else if (t.dataset.o) opp.s[t.dataset.o][t.dataset.k] = +t.value; else return;
    save("opp", opp); rank();
  });
  renderOpp();
  // 关联卡：点一下在墙上只留这一张所在的类别与品类
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-goto]"); if (!a) return;
    var i = S.issues.filter(function (x) { return x.id === a.dataset.goto; })[0]; if (!i) return;
    e.preventDefault(); setWall(i.cat, i.product, true);
  });

  // ---------- 对话自检 ----------
  $("#a-out").innerHTML = U.audit(S).map(function (x) { return '<li data-id="' + x.id + '" class="' + (x.ok ? "ok" : "bad") + '"><span></span><div><b>' + esc(x.id) + "</b>" + esc(x.text) + "</div></li>"; }).join("");
})();
