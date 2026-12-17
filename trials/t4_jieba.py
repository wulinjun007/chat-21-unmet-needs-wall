# t4：SQLite FTS 默认分词搜不到中文词（t1 里搜「菜单」0 条），用 jieba 先分词再建索引。运行：trials/.venv/bin/python trials/t4_jieba.py
import json, os, sqlite3, jieba, logging
jieba.setLogLevel(logging.WARNING)
here = os.path.dirname(os.path.abspath(__file__))
rows = json.load(open(os.path.join(here, "out/issues.json")))
con = sqlite3.connect(":memory:")
con.execute("create virtual table t using fts5(id, seg)")
for r in rows:
    con.execute("insert into t values (?, ?)", (r["id"], " ".join(jieba.cut_for_search(r["text"]))))
hits = {q: [x[0] for x in con.execute("select id from t where t match ?", (q,))] for q in ["菜单", "售后", "电池", "兼容"]}
out = {"jieba": jieba.__version__, "F4_tokens": list(jieba.cut(rows[[r["id"] for r in rows].index("F4")]["text"])), "hits": hits}
json.dump(out, open(os.path.join(here, "t4_result.json"), "w"), ensure_ascii=False, indent=1)
print(json.dumps(out, ensure_ascii=False))
