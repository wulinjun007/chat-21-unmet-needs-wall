#!/usr/bin/env bash
# t1 + t3：sqlite-utils 把对话里的 22 张问题卡写进 SQLite，datasette 起服务并用分面（facet）查询。运行：bash trials/t1_datasette.sh
set -e; cd "$(dirname "$0")"; V=./.venv/bin
node -e 'const S=require("../data/seed.js");const C=require("../lib/core.js");console.log(JSON.stringify(S.issues.map(i=>({id:i.id,cat:S.cats.find(c=>c.id===i.cat).name,product:i.product,text:i.text,brands:C.brands((i.brands||"")+" "+i.text,S).join("、"),source:"用户 Grok 对话，未独立核验"}))))' > out/issues.json
rm -f out/needs.db
$V/sqlite-utils insert out/needs.db issues out/issues.json --pk id
$V/sqlite-utils enable-fts out/needs.db issues text
$V/sqlite-utils query out/needs.db "select cat, count(*) n from issues group by cat order by n desc" > out/by_cat.json
$V/sqlite-utils search out/needs.db issues "菜单" > out/fts_menu.json
$V/sqlite-utils search out/needs.db issues "Matter" > out/fts_matter.json
($V/datasette out/needs.db -p 8931 > out/datasette.log 2>&1 &) ; sleep 4
curl -s "http://127.0.0.1:8931/needs/issues.json?_facet=cat&_facet=product&_shape=objects&_size=0" > out/facets.json
pkill -f "datasette out/needs.db -p 8931" || true
node -e 'const f=require("./out/facets.json");const r={sqlite_utils:require("child_process").execSync("./.venv/bin/sqlite-utils --version").toString().trim(),datasette:require("child_process").execSync("./.venv/bin/datasette --version").toString().trim(),rows:f.filtered_table_rows_count,facet_cat:f.facet_results.results?f.facet_results.results.cat.results.map(x=>x.value+":"+x.count):f.facet_results.cat.results.map(x=>x.value+":"+x.count),facet_product:(f.facet_results.results||f.facet_results).product.results.map(x=>x.value+":"+x.count),fts_menu:require("./out/fts_menu.json").map(x=>x.id),fts_matter:require("./out/fts_matter.json").map(x=>x.id),by_cat:require("./out/by_cat.json")};require("fs").writeFileSync("t1_result.json",JSON.stringify(r,null,1));console.log(JSON.stringify(r))'
