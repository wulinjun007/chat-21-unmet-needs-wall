# 对话 21｜消费者未满足需求墙：六类差评贴上墙，找跨品牌重复的问题 — 完整报告

> 22 张便利贴 + 评论归类器 + 抽样核验 + 机会打分；对话里的百分比没有样本量，这里先算清要抽多少条才能下结论

线上地址：https://wulinjun007.github.io/chat-21-unmet-needs-wall/　仓库：https://github.com/wulinjun007/chat-21-unmet-needs-wall

## 一眼看完

- 类别 × 品类（张数）：功能缺失 5（车机 2、耳机 1、智能家居 2）；耐用性 5（耳机 2、全品类 1、闲鱼二手 1、小家电 1）；兼容性 3（车机 1、耳机 1、智能家居 1）；操作复杂 3（车机 1、全品类 1、智能家居 1）；价格 3（全品类 2、闲鱼二手 1）；售后 3（车机 1、耳机 1、全品类 1）
- 跨品牌重复（按词典归类 + 品牌别名表）：耐用性 7 家（华为、小米、苹果、漫步者、松下、绿联、京东京造）；功能缺失 4 家（长安福特、吉利、红旗、奇瑞）；兼容性 4 家（华为、小米、天猫精灵、Aqara）；售后 4 家（长安福特、吉利、红旗、奇瑞）；操作复杂 0 家（对话没点名品牌）；价格 0 家（对话没点名品牌）
- 点名了 ≥3 个品牌的卡：F3（长安福特、吉利、红旗、奇瑞）、D1（华为、小米、苹果、漫步者、松下、绿联）、C1（华为、小米、天猫精灵、Aqara）
- 对话里的百分比至少要抽多少条（±5 个百分点，95% 置信）：60% → 369 条；60% → 369 条；35% → 350 条

## 01 专家 4 问，重写需求

先弄清这份数据库给谁用、口径怎么定、数字从哪来、数据怎么合规，再把需求重写一遍。

> 原始需求（对话 21）：做「资产49｜消费者未满足需求数据库」，从京东、淘宝、Amazon、闲鱼的差评里归出功能缺失、耐用性、兼容性、操作复杂、价格、售后六类问题，找跨品牌重复出现的需求。来源：用户 Grok 对话，未独立核验。

### 这份数据库给谁用、拿来做什么决定？

对话没说。对你来说，最有价值的用途是给 HMI 作品集找「真实痛点 → 设计方案」的起点，而不是卖数据（推断）。

### 「跨品牌重复」怎么算？

对话只写「问题模式高度相似」。这里定成：同一类问题在 ≥3 个不同品牌的评论里出现（阈值是建议值），子品牌按母公司合并（红米 → 小米）。

### 对话里的百分比从哪来？

「近六成」「超 60%」「常超 35%」都没有样本量和出处；对话标了 93 个来源却一条没列，自己也承认「非实时全量爬取」。这些数字只能当假设。

### 数据怎么来才合规？

电商评论大多要登录、条款禁止抓取。本站不爬，只提供手工抄录后的归类工具，抄录时删掉昵称和联系方式。

### 重写后的需求

1. **目标**：从差评里找出 ≥3 个品牌重复出现的问题，每条附原文和品类，供 HMI 选题用。
2. **输入**：对话里的 22 条问题描述（已拆成卡片）+ 你手工抄录的评论，一行一条。
3. **处理**：六类关键词词典多标签归类、品牌识别（含子品牌合并），类别 × 品牌计数，标出跨品牌重复。
4. **核验**：每个百分比说法先算需要随机抽多少条（±5%、95% 置信），抽完用 Wilson 区间判「支持 / 不支持 / 样本不够」。
5. **产出**：一面可筛选的需求墙、可导出的 CSV、机会点排序，以及一份列出对话哪些地方对不上的自检表。

## 02 四档年薪的 AI 思维（推断）

同一件事，不同段位的人会怎么用 AI。以下全部是推断，不是调研结论。

| 段位 | 怎么提需求 | 评估闭环 | 对抗检查 | 目标函数 |
|---|---|---|---|---|
| 30–80 万 | 「帮我整理六类差评」，收下 AI 给的清单直接用 | 看起来完整就算完 | 很少；百分比照抄 | 交付一份表 |
| 100–300 万（对你最实用） | 先定「跨品牌」的口径、抽样方法，再让 AI 归类 | 抽 50 条人工复核，算词典的准确率 | 让 AI 扮演「品牌方」反驳：这是不是个别批次问题 | 找到 3 个能做成方案的痛点 |
| 500 万–千万 | 把痛点和自家产品路线图对齐，只看能改变决策的那几条 | 每季度重抽一次，看痛点有没有被行业解决 | 用退货率、维修单等第二来源交叉验证评论 | 痛点 → 产品改进 → 复购或口碑的变化 |
| 上亿 | 问「哪些痛点是结构性的、三年内没人能解决」 | 看行业格局：标准（如 Matter）、供应链、法规 | 假设自己判断错，最大损失是多少 | 押注一个结构性缺口，建立长期壁垒 |

第二档最实用：先定口径，再让工具干活，最后人工抽查。本站的「抽样核验」和「对话自检」就是按这个思路做的（推断）。

## 03 20 个真实仓库：评分、三分支、Top3 试跑

20 个经过试跑或查证的仓库，加上这次新核实的延伸项目与全球资料。

> 评分：业务适配 40 + 协同 30 + 追踪恢复 20 + 维护许可 10，分数是本站判断。星标、许可、默认分支最新提交时间取自 GitHub API（快照 2026-12-17，UTC）。UKPLab/sentence-transformers 首版没核实，这次已核实，列在延伸项目里。

| # | 仓库 | ★ | 许可 | 最新提交 | 适配40 | 协同30 | 追踪20 | 维护10 | 总分 | 状态 | 可移植机制 | 备注 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [simonw/datasette](https://github.com/simonw/datasette) | 11823 | Apache-2.0 | 2026-12-16 | 30 | 26 | 16 | 10 | 82 | 实测通过 | 分面（facet）：任意字段一键出计数，用来看「类别 × 品类」哪里扎堆 | t1：0.65.7 版加载 22 张卡，分面 JSON 返回 功能缺失 5、耐用性 5、价格/兼容/售后/操作各 3；品类 耳机 5、车机 5、全品类 5、智能家居 4 |
| 2 | [doccano/doccano](https://github.com/doccano/doccano) | 10831 | MIT | 2026-12-08 | 30 | 24 | 16 | 9 | 79 | 实测通过 | 多人文本标注：多标签分类，适合把抽到的评论交给两个人分别标，再比一致性 | t2：pip 装 1.8.6，init 后首页 200，未登录访问 /v1/projects 返回 403（权限正常）；管理员密码随机生成、未保存 |
| 3 | [simonw/sqlite-utils](https://github.com/simonw/sqlite-utils) | 2292 | Apache-2.0 | 2026-12-14 | 28 | 24 | 16 | 10 | 78 | 实测通过 | 一条命令把 JSON 写进 SQLite 并建全文索引 | t3：写入 22 行，FTS 搜英文「Matter」命中 C1；搜中文「菜单」0 条——默认分词不切中文，要配 jieba |
| 4 | [HumanSignal/label-studio](https://github.com/HumanSignal/label-studio) | 28893 | Apache-2.0 | 2026-12-17 | 28 | 24 | 16 | 10 | 78 | 源码或文档可见 | 可配置的标注界面，文本、图片、音频都能标 | 比 doccano 重 |
| 5 | [fxsjy/jieba](https://github.com/fxsjy/jieba) | 35272 | MIT | 2020-02-15 | 34 | 24 | 14 | 5 | 77 | 实测通过 | 中文分词：先切词再建索引，补上 SQLite 搜不到中文的问题 | t4：0.42.1 版切 F4 得到「多层 / 菜单 / 隐藏」；FTS 搜「菜单」命中 F4、O2，搜「售后」命中 O3、A3 |
| 6 | [hankcs/HanLP](https://github.com/hankcs/HanLP) | 36555 | Apache-2.0 | 2026-12-12 | 32 | 22 | 14 | 9 | 77 | 源码或文档可见 | 中文分词、词性、情感等全套；比 jieba 准但更重 |  |
| 7 | [MaartenGr/BERTopic](https://github.com/MaartenGr/BERTopic) | 8013 | MIT | 2026-08-27 | 32 | 20 | 14 | 9 | 75 | 源码或文档可见 | 评论聚类出主题，可发现词典之外的新问题类 | 要下载向量模型，本机未跑 |
| 8 | [rapidfuzz/RapidFuzz](https://github.com/rapidfuzz/RapidFuzz) | 4250 | MIT | 2026-12-17 | 28 | 22 | 14 | 10 | 74 | 源码或文档可见 | 模糊匹配：合并「红米 Buds」「Redmi Buds」这类写法不同的品牌名 |  |
| 9 | [yangheng95/PyABSA](https://github.com/yangheng95/PyABSA) | 1105 | MIT | 2025-08-11 | 34 | 18 | 12 | 7 | 71 | 源码或文档可见 | 方面级情感：一句话里分别判断「电池差」「音质好」 |  |
| 10 | [argilla-io/argilla](https://github.com/argilla-io/argilla) | 5235 | Apache-2.0 | 2025-08-05 | 26 | 22 | 14 | 7 | 69 | 源码或文档可见 | 数据标注与人工反馈平台 |  |
| 11 | [cleanlab/cleanlab](https://github.com/cleanlab/cleanlab) | 11792 | Apache-2.0 | 2026-01-13 | 24 | 18 | 16 | 9 | 67 | 源码或文档可见 | 找出可能标错的样本 | 适合两人标注后查分歧 |
| 12 | [shibing624/text2vec](https://github.com/shibing624/text2vec) | 4968 | Apache-2.0 | 2026-02-14 | 26 | 18 | 12 | 9 | 65 | 源码或文档可见 | 中文句向量，相似评论去重 |  |
| 13 | [explosion/spaCy](https://github.com/explosion/spaCy) | 34152 | MIT | 2026-12-09 | 20 | 20 | 12 | 10 | 62 | 源码或文档可见 | 工业级 NLP 流水线 | 中文要额外模型 |
| 14 | [ddangelov/Top2Vec](https://github.com/ddangelov/Top2Vec) | 3115 | BSD-3-Clause | 2024-11-14 | 26 | 16 | 12 | 6 | 60 | 源码或文档可见 | 主题模型，自动定主题数 |  |
| 15 | [isnowfy/snownlp](https://github.com/isnowfy/snownlp) | 6644 | MIT | 2020-01-19 | 26 | 18 | 12 | 4 | 60 | 源码或文档可见 | 中文情感极性，训练语料是商品评论 |  |
| 16 | [project-chip/connectedhomeip](https://github.com/project-chip/connectedhomeip) | 9034 | Apache-2.0 | 2026-12-17 | 22 | 14 | 10 | 10 | 56 | 源码或文档可见 | Matter 标准的参考实现；可查兼容问题的根 | 对应对话「Matter 落地缓慢」 |
| 17 | [scrapy/scrapy](https://github.com/scrapy/scrapy) | 65919 | BSD-3-Clause | 2026-12-16 | 18 | 16 | 12 | 9 | 55 | 源码或文档可见 | 爬虫框架 | 电商评论多数需要登录且条款限制抓取，本站不用 |
| 18 | [home-assistant/core](https://github.com/home-assistant/core) | 92964 | Apache-2.0 | 2026-12-17 | 20 | 14 | 10 | 10 | 54 | 源码或文档可见 | 开源家居中枢，可桥接多品牌设备 | 对应对话的「统一控制层」机会点 |
| 19 | [flairNLP/flair](https://github.com/flairNLP/flair) | 14402 | MIT（LICENSE 原文；GitHub 显示 NOASSERTION） | 2025-06-12 | 18 | 16 | 12 | 7 | 53 | 源码或文档可见 | 序列标注 / 文本分类框架 |  |
| 20 | [goto456/stopwords](https://github.com/goto456/stopwords) | 5556 | 待核验（仓库未声明许可） | 2024-01-25 | 22 | 18 | 8 | 2 | 50 | 待核验 | 中文停用词表（哈工大、百度、川大等） | 仓库没有声明许可，使用前要核实 |

### 延伸：这次新核实的项目

下面这些只核实了仓库信息，**都没有试跑**。按用在哪个环节分组；星标和最新提交同样来自 GitHub API 快照。

**数据来源**

- [hyp1231/AmazonReviews2023](https://github.com/hyp1231/AmazonReviews2023)（★ 323，MIT，最新提交 2025-03-11，未试跑）：Amazon Reviews 2023 公开数据集的处理脚本（McAuley-Lab）。想做大规模验证时的评论来源；使用前自行核对数据许可
- [jiegzhan/multi-class-text-classification-cnn](https://github.com/jiegzhan/multi-class-text-classification-cnn)（★ 424，Apache-2.0，最新提交 2026-06-02，未试跑）：把 Kaggle 上的消费金融投诉分成 11 类。公开投诉数据的分类练手项目，数据来自美国 CFPB 投诉库

**归类与去重**

- [huggingface/sentence-transformers](https://github.com/huggingface/sentence-transformers)（★ 19398，Apache-2.0，最新提交 2026-12-17，未试跑）：句向量库（原 UKPLab/sentence-transformers）。相似评论聚类、去重时用它算向量；BERTopic 也依赖它
- [piskvorky/gensim](https://github.com/piskvorky/gensim)（★ 16523，LGPL-2.1，最新提交 2025-10-16，未试跑）：LDA 主题模型（原 RaRe-Technologies/gensim）。比 BERTopic 轻，不用下载大模型；许可是 LGPL-2.1，引用前看清条款
- [songyouwei/ABSA-PyTorch](https://github.com/songyouwei/ABSA-PyTorch)（★ 2113，MIT，最新提交 2021-08-05，未试跑）：方面级情感分析（ABSA）的经典模型实现。最近一次提交在 2021 年，适合读代码，不适合直接上生产
- [HIT-SCIR/ltp](https://github.com/HIT-SCIR/ltp)（★ 5273，未声明，最新提交 2026-03-11，未试跑）：哈工大的中文分词、词性、命名实体识别工具。jieba 之外的另一个选择；GitHub 没识别出许可，使用前核实
- [mattilyra/LSH](https://github.com/mattilyra/LSH)（★ 289，MIT，最新提交 2023-06-11，未试跑）：MinHash + LSH 近重复检测。抄录的评论里同一条被贴两遍时，用它找出来

**隐私**

- [data-privacy-stack/presidio](https://github.com/data-privacy-stack/presidio)（★ 12375，MIT，最新提交 2026-12-17，未试跑）：识别并打码个人信息（原 microsoft/presidio）。对应「100 倍放大」里隐私一行：入库前自动去掉昵称、手机号

**抽样核验**

- [statsmodels/statsmodels](https://github.com/statsmodels/statsmodels)（★ 11818，BSD-3-Clause，最新提交 2026-12-17，未试跑）：Python 统计库，含比例置信区间。用来对照本站 core.js 里自己算的 Wilson 区间
- [simple-statistics/simple-statistics](https://github.com/simple-statistics/simple-statistics)（★ 3533，ISC，最新提交 2026-11-30，未试跑）：纯 JavaScript 统计函数。想在浏览器里做更多统计量时可以直接引

**便签墙与亲和图**

- [excalidraw/excalidraw](https://github.com/excalidraw/excalidraw)（★ 137584，MIT，最新提交 2026-12-17，未试跑）：手绘风白板。自己在线下做亲和图时，可以用它画便签、连线、分组
- [toeverything/AFFiNE](https://github.com/toeverything/AFFiNE)（★ 83035，NOASSERTION，最新提交 2026-12-16，未试跑）：白板 + 文档一体的开源工具。放便签、写结论都在一个画布里；许可不是标准 SPDX 名称，引用前核对
- [tldraw/tldraw](https://github.com/tldraw/tldraw)（★ 51889，NOASSERTION，最新提交 2026-12-11，未试跑）：无限画布 SDK。想给自己做一个可拖动的需求墙时可以从它开始；许可不是标准 SPDX 名称，引用前核对
- [mattermost-community/focalboard](https://github.com/mattermost-community/focalboard)（★ 26591，NOASSERTION，最新提交 2025-06-11，未试跑）：开源看板（Trello / Notion 的替代）。最近一次提交在 2025 年，功能稳定但更新慢
- [ParabolInc/parabol](https://github.com/ParabolInc/parabol)（★ 2021，NOASSERTION，最新提交 2026-12-17，未试跑）：开源回顾会议工具：多人贴便签、分组、投票。线上做亲和图的流程可以直接照它来

**智能家居兼容性**

- [homebridge/homebridge](https://github.com/homebridge/homebridge)（★ 25595，Apache-2.0，最新提交 2026-11-28，未试跑）：把不支持 HomeKit 的设备桥接进苹果生态。它有 2.5 万星，本身就是「各生态不互通」这个需求的证据
- [rytilahti/python-miio](https://github.com/rytilahti/python-miio)（★ 4348，GPL-3.0，最新提交 2026-07-25，未试跑）：小米 / 米家设备的本地接口库。绕开官方 App 直接控设备的社区方案；GPL-3.0
- [openhab/openhab-addons](https://github.com/openhab/openhab-addons)（★ 2065，EPL-2.0，最新提交 2026-12-17，未试跑）：openHAB 的多品牌绑定集合。想数清「一家中枢要兼容多少品牌」，看这个目录最直接

**车机与 CarPlay**

- [shihabal3amri/DiPlay](https://github.com/shihabal3amri/DiPlay)（★ 14753，GPL-3.0，最新提交 2026-11-30，未试跑）：给安卓车机用的第三方 CarPlay 接收端。这么多人自己给车机补 CarPlay，和对话里「互联被阉割、替代方案不稳」对得上
- [andreknieriem/open-headunit](https://github.com/andreknieriem/open-headunit)（★ 3813，AGPL-3.0，最新提交 2026-12-17，未试跑）：在车机上运行 CarPlay / Android Auto 的开源应用。同上，是车机互联需求的侧面证据

**可视化**

- [apache/echarts](https://github.com/apache/echarts)（★ 67973，Apache-2.0，最新提交 2026-12-15，未试跑）：Apache 的图表库。想给需求墙加更多图（趋势、矩阵）时够用
- [d3/d3](https://github.com/d3/d3)（★ 114149，ISC，最新提交 2026-12-12，未试跑）：数据驱动文档的基础库。本站首页的阈值条形图是手写的 HTML/CSS，没有用它；图一多再考虑
- [observablehq/plot](https://github.com/observablehq/plot)（★ 5464，ISC，最新提交 2026-12-12，未试跑）：十几行代码出一张图。适合写报告时快速配图
- [chartjs/Chart.js](https://github.com/chartjs/Chart.js)（★ 67869，MIT，最新提交 2026-12-06，未试跑）：常见的轻量图表库。画区间、趋势线都方便

### 三分支流程：一条评论进来之后

| 分支 | 条件 | 去向 |
|---|---|---|
| 正常 | 命中 ≥1 类，品牌已识别 | 进入类别 × 品牌矩阵，计数加一 |
| 超时 | 抽样计划到期（建议 7 天）仍未抽够 | 先按已抽样本出区间，明确标「样本不够」，不下结论 |
| 人工退回 | 一类都没命中 / 归类明显不对 | 人工看原文，补词或改类别，记进词典修订记录 |

### Top3 试跑

| 仓库 | 做了什么 | 结果 | 状态 |
|---|---|---|---|
| datasette 0.65.7 + sqlite-utils 4.4 | trials/t1_datasette.sh：把 22 张卡写进 SQLite，起 datasette，取分面 JSON | 22 行；类别分面 功能缺失 5、耐用性 5、其余各 3；品类分面 耳机 5、车机 5、全品类 5、智能家居 4、闲鱼二手 2、小家电 1。与本站 seed 统计一致 | 实测通过 |
| sqlite-utils 全文索引 | 同一脚本 enable-fts 后搜「Matter」和「菜单」 | 「Matter」命中 C1；「菜单」0 条：SQLite 默认分词不切中文。用 jieba 先分词（trials/t4_jieba.py）后「菜单」命中 F4、O2 | 实测通过（发现限制） |
| doccano 1.8.6 | trials/t2_doccano.sh：init、建临时管理员、起 Web 服务 | 首页 HTTP 200；未登录访问 /v1/projects 返回 403。没有建项目，标注流程未实测 | 实测通过（只到服务启动） |

### 复现命令

```
python3 -m venv trials/.venv && trials/.venv/bin/pip install datasette sqlite-utils jieba
bash trials/t1_datasette.sh
trials/.venv/bin/python trials/t4_jieba.py
python3 -m venv trials/.venv-doccano && trials/.venv-doccano/bin/pip install doccano
bash trials/t2_doccano.sh
```

### 最值得移植的机制

**datasette 的分面计数。** 任意一个字段点一下就出现「值 → 条数」，再点一个值就在这个子集上继续分面。需求墙的类别 / 品类筛选按钮上的数字就是照这个做的；评论归类页的「类别 × 品牌」矩阵是把两个分面交叉。

第二个值得移植的是试跑里踩到的坑：**中文全文检索必须先分词**。

### 全球相关资料

按用途分组。链接都在 2026-12-17 访问过；标「拦截脚本」的出版社页面用浏览器可以打开。

**找需求的方法**

- **Affinity Diagramming for Sorting UX Findings and Ideas**（NN/g）https://www.nngroup.com/articles/affinity-diagram/
  亲和图：把零散观察写成便签，按相似度聚类，再给每一组起名。本站的需求墙就是它的数字化版。
- **Affinity diagram（KJ 法）**（Wikipedia）https://en.wikipedia.org/wiki/Affinity_diagram
  川喜田二郎提出的 KJ 法是亲和图的源头：先事实、后分组、再归纳结论。
- **Marketing Malpractice: The Cause and the Cure**（Clayton Christensen, Scott Cook, Taddy Hall · Harvard Business Review, 2005）https://hbr.org/2005/12/marketing-malpractice-the-cause-and-the-cure
  Jobs-to-be-Done 的出处：用户是「雇」产品来完成任务。对应模型表里的「待办任务」。
- **Opportunity Solution Trees: Visualize Your Discovery to Stay Aligned and Drive Outcomes**（Teresa Torres · Product Talk）https://www.producttalk.org/opportunity-solution-tree/
  机会点 → 方案的树状梳理。本站「机会打分」之前，可以先用它把 4 个机会点和对应的卡连起来。
- **The Mom Test**（Rob Fitzpatrick）https://momtestbook.com/
  访谈时别问「你会买吗」，问具体经历。和本站「评论只用来找问题，不用来估比例」是同一个思路。
- **Kano model**（Wikipedia（原始论文：Kano et al., 1984））https://en.wikipedia.org/wiki/Kano_model
  基本型、期望型、兴奋型三类需求。电池耐用是基本型：做到了没人夸，做不到才被骂。

**统计与抽样**

- **Probable Inference, the Law of Succession, and Statistical Inference · Journal of the American Statistical Association, 22(158), 1927**（Edwin B. Wilson）https://doi.org/10.1080/01621459.1927.10502953
  Wilson 区间的原文。本站「抽样核验」里判「支持 / 不支持 / 样本不够」用的就是它。出版社页面拦截脚本。
- **What are confidence intervals?**（NIST/SEMATECH e-Handbook of Statistical Methods）https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm
  置信区间的入门解释，写给非统计专业的人看。
- **S.2 Confidence Intervals**（Penn State STAT ONLINE）https://online.stat.psu.edu/statprogram/reviews/statistical-concepts/confidence-intervals
  含「估比例要抽多少」的公式。本站算出的 369、350 条可以用它手算复核。
- **Determining Sample Size for Research Activities · Educational and Psychological Measurement, 30(3), 1970**（Robert V. Krejcie, Daryle W. Morgan）https://doi.org/10.1177/001316447003000308
  按总体规模查样本量的表。出版社页面拦截脚本。

**可视化与快速识别**

- **Dashboards: Making Charts and Graphs Easier to Understand**（NN/g）https://www.nngroup.com/articles/dashboards-preattentive/
  前注意属性（颜色、位置、长度）让眼睛不用逐个读就能认出差别。本站的六色便签和矩阵热力格按这个原则做。
- **Perception in Visualization**（Christopher Healey · NC State）https://www.csc2.ncsu.edu/faculty/healey/PP/PP.html
  前注意属性的参考页：哪些视觉特征能在 200 毫秒内被人眼察觉。
- **Graphical Perception · Journal of the American Statistical Association, 79(387), 1984**（William S. Cleveland, Robert McGill）https://doi.org/10.1080/01621459.1984.10478080
  位置和长度读得最准，角度、面积其次，颜色饱和度最差。所以首页用条形长度表示品牌数，颜色只区分类别。出版社页面拦截脚本。
- **Color Universal Design (CUD) / Colorblind Barrier Free**（Okabe & Ito · 東京大学）https://jfly.uni-koeln.de/color/
  色盲友好的调色板。本站每张便签都写了类别名，矩阵每格都写了数字，不靠颜色单独传达信息。

**评论挖掘**

- **SemEval-2014 Task 4: Aspect Based Sentiment Analysis**（SemEval）https://alt.qcri.org/semeval2014/task4/
  方面级情感分析的标准评测任务（笔记本电脑、餐厅评论）。想试「一句话里分别判断电池差、音质好」，从这里的数据开始。

**投诉数据与渠道**

- **Consumer Complaint Database**（美国消费者金融保护局（CFPB））https://www.consumerfinance.gov/complaint/
  公开的消费者投诉数据，可以下载。英文；适合练归类流程，不覆盖国内的京东、淘宝。
- **Complaints about consumer products and services**（USAGov）https://www.usa.gov/consumer-complaints
  美国消费者投诉的官方入口汇总。
- **Consumer rights and complaints**（European Commission）https://ec.europa.eu/info/live-work-travel-eu/consumer-rights-and-complaints_en
  欧盟的消费者权益与投诉入口。
- **2026 年上半年全国消协组织受理投诉情况分析**（中国消费者协会）https://cca.org.cn/single/11186/69866.html
  核对对话里「中消协明确点名」这类说法时，从这里查原始报告；本站没有核对对话引用的是哪一份。

**车机与分心**

- **Visual-Manual NHTSA Driver Distraction Guidelines for In-Vehicle Electronic Devices（最终版，78 FR 24818）**（美国国家公路交通安全管理局（NHTSA）· 2013）https://www.federalregister.gov/documents/2013/04/26/2013-09883/visual-manual-nhtsa-driver-distraction-guidelines-for-in-vehicle-electronic-devices
  建议：单次离路看屏不超过 2 秒，累计不超过 12 秒。车机「核心操作藏进多层菜单」的批评，可以用这两条时限来量化。
- **Visual-Manual NHTSA Driver Distraction Guidelines for Portable and Aftermarket Electronic Devices**（NHTSA · 2014）https://www.federalregister.gov/documents/2014/02/12/2014-03064/visual-manual-nhtsa-driver-distraction-guidelines-for-portable-and-aftermarket-electronic-devices
  把带进车里的手机、后装设备也纳入同一套判据。

**标准与维修权**

- **Matter（Connectivity Standards Alliance）**（CSA）https://csa-iot.org/all-solutions/matter/
  Matter 标准的官方页面。参考实现见上方仓库 project-chip/connectedhomeip。
- **Directive (EU) 2024/1799 on common rules promoting the repair of goods**（欧盟 · 2024）https://eur-lex.europa.eu/eli/dir/2024/1799/oj
  欧盟维修权指令。「可维修设计」这个机会点在法规上已经有了依据。
- **AirPods Teardown**（iFixit）https://www.ifixit.com/Teardown/AirPods+Teardown/75578
  可维修性评分 0 / 10，外壳和耳机只用胶固定。耐用性一类里「坏了想自己拆修」的结构证据。

### 没核实到链接、暂不引用的

下面几条凭印象知道存在，但这次没找到稳定的官方链接。按本站「数字当事实」这条风险的对策，找到并读过原文之前，不当论据用。

- AAA 交通安全基金会 2017 年的车机分心研究（Strayer 等，比较 CarPlay、Android Auto 与五套原生车机）
- 瑞典汽车杂志 Vi Bilägare 2022 年的触屏与实体按键对比测试
- 欧洲车载信息系统人机界面原则（ESoP）
- 美国 FTC Consumer Sentinel 投诉数据
- 「写差评的买家占全部买家的比例」的基础比率数据

## 04 第一性原理 7 问

七个问题，从「未满足需求到底是什么」问到「最小能做什么」。

未满足需求到底是什么？

用户想做到、但现有产品普遍做不到的事。一家做不到是品控，多家都做不到才是需求。

怎么证明「多家都做不到」？

同一类问题在 ≥3 个品牌的评论里独立出现（建议值）。所以品牌识别比情感分析更重要。

评论能代表用户吗？

不能完全代表：写差评的人偏向不满意的人。评论适合找「有哪些问题」，不适合估「多少人有问题」。

那百分比怎么来？

要随机抽样并给出区间。对话的 60%、35% 都没给样本量，按 ±5% 精度至少要 369 / 350 条。

归类靠什么？

先用透明的关键词词典，错了能看懂为什么错；词典漏掉的再交给人工或主题模型。

哪些痛点跟你有关？

车机多层菜单、语音时灵时不灵、实体按键取消——直接落在 HMI 范围；耳机电池衰减与 HMI 无关。

最小能做什么？

一面墙 + 一个归类器 + 一个抽样计算器，不需要服务器和爬虫。

**结论与行动**：先把车机三条（F3、F4、O2）当作作品集选题，用本站抽样计划自己抄 50–100 条车机差评验证（数量为建议值）；其余品类只保留在墙上备查。

## 05 工具：归类、抽样、打分、自检

需求墙在页首。这里是另外四个工具；数据只存在本机浏览器。

五个工具：**需求墙**（页首，22 张卡，按类别 / 品类 / 跨品牌筛选，能贴自己的卡、导出 CSV）、**评论归类**（粘贴评论 → 多标签归类、品牌识别、跨品牌判定、矩阵）、**抽样核验**（样本量 + Wilson 区间判定）、**机会打分**（4 个机会点按 4 个维度加权）、**对话自检**。数据只存在本机浏览器。

## 06 100 倍放大（只分析，不改代码）

假设从你一个人抄几百条评论，放大到 100 个品类、每月几万条（推断场景）。

| 环节 | 现在 | 放大后会坏在哪 | 需要的改变 |
|---|---|---|---|
| 数据来源 | 手工抄录 | 人工抄不过来；平台条款限制抓取 | 改用平台开放接口、合作数据或问卷，不爬 |
| 归类 | 六类关键词词典 | 词典漏词和误判按比例放大（试跑已见「隐藏」误判） | 词典 + 人工抽检 + 主题模型发现新类 |
| 品牌识别 | 13 个品牌的别名表 | 新品牌、型号写法变化 | 模糊匹配（RapidFuzz 机制）+ 别名表版本化 |
| 检索 | 浏览器内存 | 几万条要能全文搜 | SQLite + jieba 分词索引（试跑已验证） |
| 百分比 | 单次抽样 | 不同时间段结论不同 | 按月重抽，画趋势 |
| 标注一致性 | 一个人 | 多人标注口径不一 | 两人独立标、算一致性（doccano + cleanlab 机制） |
| 隐私 | 抄录时手动删昵称 | 批量数据混入手机号、地址 | 入库前自动打码，原文不出本机 |

**结论**：先坏的是「数据来源」和「归类准确率」（橙框两行），不是性能。数据来源一旦不合规就没有后面的事（推断）。

## 07 对照 HMI 主线的 20 项风险

按数据、判断、执行、表达四组排列；编号沿用首版，每条带对策。

**数据：来源与样本**

| # | 风险 | 表现 | 对 HMI 主线的影响 | 对策 |
|---|---|---|---|---|
| 4 | 抽样偏差 | 只看首页「最有帮助」 | 比例被高估 | 按序号随机抽 |
| 5 | 差评偏向 | 写评论的多是不满意的人 | 高估问题普遍性 | 评论只用来找问题，不估比例 |
| 8 | 平台条款 | 爬取被禁止 | 账号或法律风险 | 不爬，只手工抄录 |
| 9 | 隐私 | 评论里带昵称、手机号 | 个人信息暴露 | 贴入前删除；工具拦截手机号格式 |
| 10 | 车机数据稀缺 | 车机评论比耳机少 | 样本不够 | 补充车主论坛（遵守 robots 与条款） |
| 13 | 时效 | OTA 后问题已修 | 选题过时 | 只用近 12 个月评论（建议值） |
| 16 | 对话来源缺失 | 93 个来源未列 | 无法复核 | 全部按未核验处理 |
| 19 | 许可风险 | 停用词表无许可 | 不能随作品发布 | 使用前核实，或自建词表 |

**判断：口径与分析**

| # | 风险 | 表现 | 对 HMI 主线的影响 | 对策 |
|---|---|---|---|---|
| 3 | 数字当事实 | 引用「近六成」 | 面试被追问出处答不上 | 只说「对话称」，或用自己的抽样结果 |
| 6 | 词典误判 | 「隐藏」把暗病归成操作复杂 | 结论跑偏 | 每次改词典都跑一遍自检 |
| 7 | 品牌合并口径 | 红米算不算小米 | 跨品牌计数变化 | 按母公司合并并写明 |
| 11 | 自我确认 | 只找支持自己选题的评论 | 痛点被夸大 | 先定抽样规则再看内容 |
| 12 | 跨品牌≠行业空白 | 可能是同一供应商 | 机会判断错 | 查供应链或方案商是否相同 |
| 14 | 机会打分主观 | 默认分被当成结论 | 排序失真 | 默认分标建议值，按自己判断改 |
| 18 | 情感分析误用 | 把「不错，就是电池差」判成正面 | 漏掉问题 | 按方面判断（PyABSA 机制）或人工 |

**执行：时间与范围**

| # | 风险 | 表现 | 对 HMI 主线的影响 | 对策 |
|---|---|---|---|---|
| 1 | 时间被吃掉 | 抄评论、调词典 | 挤占作品集时间 | 只做车机一类，限定 50–100 条（建议值） |
| 2 | 主线偏移 | 做成通用消费数据库 | 与 HMI 无关的品类占大头 | 墙上只深挖 HMI 相关卡 |
| 15 | 工具依赖 | 过度追求自动化 | 做工具多于做设计 | 工具够用即停 |

**表达：叙事与面试**

| # | 风险 | 表现 | 对 HMI 主线的影响 | 对策 |
|---|---|---|---|---|
| 17 | 作品集叙事 | 数据和方案脱节 | 讲不清从痛点到方案 | 每个方案对应墙上卡号 |
| 20 | 面试表述 | 说成「我做了用户研究」 | 被追问方法 | 如实说是桌面研究 + 小样本验证 |

## 08 思维模型

20 个思维模型，按用途分组，各配一句在这里怎么用。

**找需求的方法**

| # | 模型 | 在这里怎么用 |
|---|---|---|
| 1 | 亲和图 | 零散意见按相似性分组，本站的便利贴墙就是它 |
| 7 | 待办任务（JTBD） | 用户要「开空调」，不是要「菜单」 |
| 8 | 卡诺模型 | 电池耐用是基本型，坏了才被注意 |
| 10 | 根因分析（5 Why） | 菜单深 → 实体键取消 → 成本与造型 → … |
| 16 | 最小可行 | 一面墙 + 一个计算器先跑起来 |

**统计与抽样**

| # | 模型 | 在这里怎么用 |
|---|---|---|
| 2 | 基础比率 | 先问「写差评的人占多少」，再看差评里的比例 |
| 3 | 幸存者偏差 | 能看到的评论是留下来的、没被折叠的 |
| 4 | 抽样误差 | 没有区间的百分比不是结论 |
| 5 | 贝叶斯更新 | 对话的 60% 当先验，自己抽样后更新 |
| 12 | 信号与噪声 | 单条极端差评是噪声，重复出现才是信号 |

**判断与决策**

| # | 模型 | 在这里怎么用 |
|---|---|---|
| 6 | 可证伪 | 「跨品牌」写成 ≥3 个品牌，才能被检验 |
| 9 | 帕累托 | 少数几类问题占了大多数差评 |
| 11 | 系统性 vs 个别 | 多家都犯是结构问题，一家犯是品控 |
| 13 | 二阶效应 | 取消实体键省了成本，换来行车分心 |
| 17 | 机会成本 | 抄评论的时间也可以画方案 |
| 20 | 第一性原理 | 回到「多家都做不到」这个定义 |

**偏误**

| # | 模型 | 在这里怎么用 |
|---|---|---|
| 14 | 锚定 | 对话给出 60%，后面看数据容易往它靠 |
| 15 | 确认偏误 | 只找支持选题的证据 |

**结构与生态**

| # | 模型 | 在这里怎么用 |
|---|---|---|
| 18 | 网络效应 | 生态越封闭，跨生态需求越强（推断） |
| 19 | 标准之争 | Matter 落地慢说明协调成本高 |

### 额外

- **双人背靠背标注**：两个人各自给同一批评论归类，不一致的地方往往就是词典要补的地方。
- **反面搜索**：专门搜「好评里提到的同一个功能」，看问题是不是只在部分批次出现。

## 09 去 AI 味：内容与视觉

每轮先找一个真实问题，再改，再验证。这一版新增视觉与动效上的处理，并记下取了哪些规范的什么。

首版 5 轮针对内容和工具逻辑；第 6 轮起是这次改版。完整记录在 `iterations/ROUND_LOG.md`。

| 轮 | 发现的问题 | 怎么发现的 | 改动 | 验证 |
|---|---|---|---|---|
| 1 | 关键词「隐藏」把 D5「隐藏 ID 锁」误归到「操作复杂」，跨品牌统计跟着错 | 写完 core.js 后用对话 22 条原句跑自检，D5 出现在操作复杂 | 从「操作复杂」词典删掉「隐藏」；F4「多层菜单隐藏」仍靠「菜单」命中 | core 测试「D5 不再被误归操作复杂」通过 |
| 2 | 口语「左耳先没电了」一类都没命中，词典只收了书面词（衰减、寿命） | UI 测试自填评论时失败（32/33） | 耐用性词典补「没电、续航、不耐用、掉电」 | UI 测试「一条耐用性、一条未归类」通过；对话原句的跨品牌数不变（耐用性仍是 7） |
| 3 | 便利贴在网格里被同一行拉成一样高，短卡片下半截空着，像模板卡片而不是便利贴 | 看 1360px 截图 02-wall | 网格 align-items:start，卡片高度随内容 | UI 测试「便利贴高度随内容」通过 |
| 4 | 「跨品牌 4」徽标在行尾被拆成两行 | 同一张截图里 F3 卡 | 徽标 nowrap + inline-block | 截图复查 |
| 5 | 手机上 22 张卡单列排下去，要滑十几屏才到「贴自己的卡」和其他标签 | 看 390px 截图 06-mobile-wall | 窄屏先显示 6 张，加「展开其余 N 张」按钮；筛选后少于 8 张不折叠 | UI 测试「手机上先显示 6 张 + 展开按钮」「点展开后 22 张全出来」通过 |
| 6 | 视觉语言和内容对不上：米色墙 + 手写体 + 2px 黑框像手工博客，22 张卡和 20 个仓库的信息层级弱 | 对比 appleslides.com（黑场 + 便当格 + 小圆角）和 HIG 深色分层 | 重做视觉：纯黑舞台、#101012 / #1c1c1e / #2c2c2e 深色分层、17px 正文、44px 点击区；六色只表示类别 | 逐屏截图复查首屏、墙、仓库、工具；对比度脚本核过 |
| 7 | 新版颜色类名改成 k-func…，JS 还在拼旧调色板名 k-yellow…，首屏条形图、22 张便签、归类标签全没底色 | 看 01-hero、02-wall 截图发现条形和便签是黑的 | 颜色类一律用类别 id；UI 测试「六类便签底色去重 = 6」 | UI 测试 49/50 到 50/50 通过；截图复查 |
| 8 | 「一眼看完」的矩阵每行多写一个 </div>，第一行之后 5 行掉出网格、变成竖条 | 看 1440px 截图发现「耐用性」行错位 | 删掉多余的闭合标签；UI 测试逐格核对「功能缺失 × 车机 = 2 张」 | 矩阵 6 行 × 7 列对齐，点格能筛出 F3、F4 |
| 9 | 便当格卡片的 .bt 和便签品牌说明 p.bt 重名，F3、D1 卡里冒出一块黑色圆角方块 | 看 02-wall 截图发现 | 便当格改名 .tile | 截图复查，便签恢复浅色底 |
| 10 | 机会打分的得分格 .sc 和「100 倍放大」的 .sc 行重名，得分被套上深色方块 | 看机会打分截图发现得分列有底色 | 得分格改名 .score；UI 测试检查背景透明 | UI 测试通过 |
| 11 | 点矩阵格或迷你便签会同时套上类别 + 品类两个筛选，却没看到清除入口 | UI 测试里只取消类别后仍剩 5 张车机卡，两张计数测试跟着失败 | 加「清除筛选」按钮；再点同一格取消筛选 | UI 测试「清除筛选」与「再点同一格回到 22 张」通过 |
| 12 | axe 报 link-in-text-block：正文里的内联链接只靠蓝色和周围文字区分 | 跑 axe WCAG A/AA 扫描 | 正文、列表、注释里的链接加下划线（颜色不变） | axe 0 违规 |
| 13 | 新版 .board 漏了 align-items:start，便签又被同一行拉成等高（第 3 轮的老问题复发） | 看 02-wall 截图发现卡片底部空出一截 | 网格补回 align-items:start，保留「便签高度随内容」测试 | UI 测试通过 |
| 14 | 390px 宽横向溢出 446px：轮次记录表的滚动容器自己吃了 min-width:820px | 390px 溢出检查脚本定位到 .rd 行 | 宽度改由内层 .rd-in 撑开，外层 .rd 只负责横向滚动 | 390px 溢出 0px；UI 测试通过 |
| 15 | 动效初稿打算让每个区块随滚动淡入；读 taste-skill 禁用清单与 HIG Motion 后推翻 | 对照 Leonxlnx/taste-skill 的 Never 清单和 Apple HIG Motion 原文 | 删掉滚动进场，只在首屏加载时进场一次；其余全是指针反馈；减少动效时全部取消 | 代码审查 + reduced-motion 下元素直接显示终态 |

### 视觉上的 AI 味：不做什么

| 不做什么 | 为什么 | 这次怎么做 |
|---|---|---|
| 紫色、淡紫做强调色、底色或渐变 | Leonxlnx/taste-skill 的禁用清单里单列了这一条；它也是模板站最常见的默认色 | 页面自身的强调色只有 Apple 蓝；六类问题里保留一个紫色，只作「操作复杂」的数据色 |
| 毛玻璃卡片一层套一层 | Apple HIG：材质是给控件和导航层用的，不给内容层 | 只有顶部导航用 backdrop-filter，内容区是实色 |
| 发光描边、光晕背景、渐变标题 | 装饰性发光和渐变是模板生成的典型外观，也让文字对比度不可控 | 全页没有装饰渐变；黑底 + 实色色块 |
| 卡片、区块随滚动淡入；每屏都来一次 | taste-skill 的禁用清单第一条；Apple HIG Motion：不要为了动而动，高频交互一般不加动效 | 只在首屏加载时进场一次；滚动后出现的图全部静态呈现 |
| 卡片倾斜、轮播、定时切换的标签 | taste-skill：不倾斜、不轮播、不定时切换 | 便签全部对齐；标签页只响应用户点击 |
| emoji 当图标 | 各平台字形不一样，和正文的字重对不齐 | 图标全部用手写的 SVG 或纯 CSS |
| 每个区块都是三栏等宽卡片 + 居中图标 | 信息量被强行拉平，读者分不出主次 | 区块按信息定形状：阈值图、矩阵、阶梯、流程图各不相同 |
| 数字从 0 滚动到目标值 | 拖慢阅读，对理解没有帮助 | 数字直接显示终值，用等宽数字对齐 |
| 一个以上的强调按钮、成串的行动入口 | taste-skill：首屏最多两个行动 | 首屏只有「打开需求墙」和「先看结论」 |

### 动效：每个动作用多久、怎么缓

| 用途 | 时长 | 缓动 / 做法 | 出处 |
|---|---|---|---|
| 指针悬停（按钮、链接、便签、矩阵格） | 150–250 ms | ease（CSS 默认 cubic-bezier(.25,.1,.25,1)）；便签抬 3px | Primer `ease` 令牌注明「用于 hover」；Tailwind 默认过渡 150ms；taste-skill：链接卡片抬 2px |
| 筛选标签、标签页的状态切换 | 150 ms | 底色与文字色渐变 | Ant Design motionDurationFast 0.1s；Fluent durationFast 150ms |
| 首屏进场（标题、说明、按钮、阈值图） | 560 ms，只此一次 | ease；条形图从左向右长出，比文字晚 120 ms | Carbon moderate-02 240ms 到 slow-02 700ms 之间；Fluent 说明大批量元素进场可以错开 |
| 导航栏底部分隔线 | 300 ms | 滚动 8px 后出现 | Fluent durationSlow 300ms |
| 面板切换（工具的四个标签） | 180 ms | 内容淡入 | 本站自定，介于 Ant 的 Fast 与 Mid 之间 |
| 筛选后便签重排 | 180 ms | 整块轻微淡入，不做位移 | Apple HIG Motion：别让人等动画播完才能操作；所以不逐张错开 |
| 减少动效时 | 0 | 全部位移与过渡取消，终态直接显示 | Ant Design 的 motion:false 把三档时长设为 0s；CSS prefers-reduced-motion |

### Apple 侧的取值与出处

| 项目 | 取值 | 出处 | 性质 |
|---|---|---|---|
| 正文字号 | 17px | HIG Typography：iOS 默认字号 17pt，1pt = 1px；apple.com 实测 body 17px | Apple 原文 + 实测 |
| 字号阶梯 | 11 / 12 / 13 / 15 / 16 / 17 / 20 / 22 / 28 / 34 | HIG Typography 的 Dynamic Type 尺寸表（Large，默认档） | Apple 原文 |
| 小字对比度 | 17pt 以下 4.5:1 | HIG Accessibility；Dark Mode 页建议深色小字目标 7:1 | Apple 原文 |
| 点击区域 | 44×44pt | HIG Accessibility | Apple 原文 |
| 导航栏 | 高 44px（窄屏 48px）；saturate(180%) blur(20px)；底色 rgba(22,22,23,.8) | apple.com 样式表 ac-globalnav.built.css 与实测 | 实测 |
| 内容层底色 | 卡片 #1c1c1e，分组底 #000 | HIG 语义色名（secondarySystemGroupedBackground / systemGroupedBackground） | 名称是 Apple 原文；色值 Apple 以图片公布，这里取 apple-design-skill 的整理 |
| 强调蓝 | #0a84ff；强调按钮底 #0974df；强调文字 #3f9eff | systemBlue 的深色值 | apple-design-skill 推算（为让白字和蓝字都到 4.5:1） |
| 圆角嵌套 | 内层圆角 = 外层圆角 − 间距 | HIG（Live Activities 一节提出） | Apple 原文；用在网页容器上是推演 |
| 首屏与区块标题 | 68px / 48px | 超出 HIG 最大档 34pt | 本站自定，按网页营销页的做法 |
| 字重 | 只用 400 / 500 / 600 | HIG Typography：优先 Regular、Medium、Semibold、Bold；小字不用 Ultralight、Thin、Light | Apple 原文 |
| 动效原则 | 为目的而动；高频交互不加；不让人等动画 | HIG Motion 的三条原则 | Apple 原文 |

### 参考了 GitHub 上星标最高的 50 个设计系统与组件库

口径：GitHub 上星标最高的 50 个设计系统、组件库、设计令牌与样式基础设施仓库，按星标排序，不含 awesome 清单、教程和 AI 设计技能包。星标、许可、最新提交是 2026-12-17 的 API 快照。「取用什么」是本站读文档或源码后的概括，标 ✓ 的直接读过源码。

| # | 仓库 | ★ | 许可 | 最新提交 | 取用什么 |
|---|---|---|---|---|---|
| 1 | [twbs/bootstrap](https://github.com/twbs/bootstrap) | 175211 | MIT | 2026-12-15 | 变量化的间距与字号阶梯；组件默认样式克制 |
| 2 | [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | 130873 | MIT | 2026-12-16 | ✓ 组件源码直接拷进项目、无运行时依赖；样式绑定在一组语义 CSS 变量上（bg-primary、bg-accent…） |
| 3 | [ant-design/ant-design](https://github.com/ant-design/ant-design) | 100628 | MIT | 2026-12-17 | ✓ 动效 0.1 / 0.2 / 0.3s 三档；motion:false 一键归零；4px 栅格；断点 480 / 576 / 768 / 992 / 1200 / 1600 / 1920 |
| 4 | [mui/material-ui](https://github.com/mui/material-ui) | 99501 | MIT | 2026-12-17 | 调色板、字号、间距、形状集中成一份主题配置的思路 |
| 5 | [tailwindlabs/tailwindcss](https://github.com/tailwindlabs/tailwindcss) | 99216 | MIT | 2026-12-09 | ✓ 圆角档位 0.125–2rem；默认过渡 150ms cubic-bezier(.4,0,.2,1)；行高用 calc 绑定字号 |
| 6 | [storybookjs/storybook](https://github.com/storybookjs/storybook) | 91981 | MIT | 2026-12-17 | 组件按状态单独展示、逐一文档化的工作台思路 |
| 7 | [ionic-team/ionic-framework](https://github.com/ionic-team/ionic-framework) | 52818 | MIT | 2026-12-17 | 同一套组件提供 iOS 与 Material 两种平台外观 |
| 8 | [Semantic-Org/Semantic-UI](https://github.com/Semantic-Org/Semantic-UI) | 50974 | MIT | 2024-11-27 | 界面元素和状态按语义命名 |
| 9 | [jgthms/bulma](https://github.com/jgthms/bulma) | 50014 | MIT | 2026-11-24 | 只用 CSS 变量、不带脚本也能用的组件库 |
| 10 | [saadeghi/daisyui](https://github.com/saadeghi/daisyui) | 43212 | MIT | 2026-12-10 | 基于 Tailwind 的组件，靠 CSS 变量切主题 |
| 11 | [vuetifyjs/vuetify](https://github.com/vuetifyjs/vuetify) | 41058 | NOASSERTION | 2026-12-16 | 主题与断点集中写在一份配置里 |
| 12 | [chakra-ui/chakra-ui](https://github.com/chakra-ui/chakra-ui) | 40806 | MIT | 2026-12-13 | 语义化令牌（底色 / 填充 / 次级文字分层） |
| 13 | [heroui-inc/heroui](https://github.com/heroui-inc/heroui) | 31450 | Apache-2.0 | 2026-12-08 | Tailwind 之上的 React 组件库 |
| 14 | [layui/layui](https://github.com/layui/layui) | 30601 | MIT | 2026-12-16 | 国产的原生 UI 组件库 |
| 15 | [tailwindlabs/headlessui](https://github.com/tailwindlabs/headlessui) | 28864 | MIT | 2026-04-13 | 无样式、可访问的交互组件；Tab 的键盘行为（左右方向键切换）照它来 |
| 16 | [element-plus/element-plus](https://github.com/element-plus/element-plus) | 27903 | MIT | 2026-12-15 | 样式靠 CSS 变量覆盖 |
| 17 | [quasarframework/quasar](https://github.com/quasarframework/quasar) | 27198 | MIT | 2026-12-12 | 一套代码多端运行 |
| 18 | [angular/components](https://github.com/angular/components) | 25057 | MIT | 2026-12-17 | Angular 官方的 Material 组件 |
| 19 | [youzan/vant](https://github.com/youzan/vant) | 24432 | MIT | 2026-12-07 | 移动端组件的紧凑间距 |
| 20 | [microsoft/fluentui](https://github.com/microsoft/fluentui) | 20474 | NOASSERTION | 2026-12-17 | ✓ 时长 50–500ms 八档；加速 / 减速 / 缓入缓出三类曲线；圆角 2–40px、间距 2–32px 档位 |
| 21 | [radix-ui/primitives](https://github.com/radix-ui/primitives) | 19829 | MIT | 2026-12-17 | 用 data-state 属性把开 / 关状态交给 CSS 做过渡 |
| 22 | [unocss/unocss](https://github.com/unocss/unocss) | 18992 | NOASSERTION | 2026-12-17 | 按需生成的原子 CSS |
| 23 | [framework7io/framework7](https://github.com/framework7io/framework7) | 18807 | MIT | 2026-12-02 | iOS 风格的移动端组件 |
| 24 | [tusen-ai/naive-ui](https://github.com/tusen-ai/naive-ui) | 18644 | MIT | 2026-11-14 | 主题变量全部走 CSS 变量 |
| 25 | [uikit/uikit](https://github.com/uikit/uikit) | 18536 | MIT | 2026-12-14 | 轻量、模块化的组件 |
| 26 | [adobe/react-spectrum](https://github.com/adobe/react-spectrum) | 16144 | Apache-2.0 | 2026-12-17 | 焦点管理与键盘交互按可访问性要求设计 |
| 27 | [primefaces/primevue](https://github.com/primefaces/primevue) | 14448 | MIT | 2026-12-03 | 可切换的预设主题 |
| 28 | [stenciljs/core](https://github.com/stenciljs/core) | 13168 | NOASSERTION | 2026-12-09 | 组件编译成 Web Components 的工具链 |
| 29 | [primer/css](https://github.com/primer/css) | 13065 | MIT | 2026-12-16 | GitHub 设计系统：功能色令牌与布局工具类 |
| 30 | [segmentio/evergreen](https://github.com/segmentio/evergreen) | 12427 | MIT | 2025-06-11 | 按 intent 区分语义色 |
| 31 | [mui/base-ui](https://github.com/mui/base-ui) | 11667 | MIT | 2026-12-17 | 无样式组件与设计系统底座 |
| 32 | [material-components/material-web](https://github.com/material-components/material-web) | 11551 | Apache-2.0 | 2026-12-17 | Material Design 的 Web Components 实现 |
| 33 | [unovue/shadcn-vue](https://github.com/unovue/shadcn-vue) | 10921 | MIT | 2026-12-11 | shadcn/ui 的 Vue 移植 |
| 34 | [DouyinFE/semi-design](https://github.com/DouyinFE/semi-design) | 10849 | NOASSERTION | 2026-11-24 | 抖音前端的设计系统 |
| 35 | [MudBlazor/MudBlazor](https://github.com/MudBlazor/MudBlazor) | 10686 | MIT | 2026-12-17 | Blazor 的 Material 组件 |
| 36 | [vanilla-extract-css/vanilla-extract](https://github.com/vanilla-extract-css/vanilla-extract) | 10459 | MIT | 2026-12-15 | 零运行时、类型安全的样式；令牌落成 CSS 变量 |
| 37 | [themesberg/flowbite](https://github.com/themesberg/flowbite) | 9419 | MIT | 2026-12-17 | 基于 Tailwind 的组件库 |
| 38 | [NG-ZORRO/ng-zorro-antd](https://github.com/NG-ZORRO/ng-zorro-antd) | 9202 | MIT | 2026-12-16 | Ant Design 的 Angular 实现 |
| 39 | [uber/baseweb](https://github.com/uber/baseweb) | 9047 | MIT | 2026-09-25 | Uber 的 Base 设计语言 |
| 40 | [radix-ui/themes](https://github.com/radix-ui/themes) | 8937 | MIT | 2026-04-11 | 配色基于 12 级色阶（应用底、细微底、悬停、选中、描边、实色、低对比与高对比文字） |
| 41 | [grommet/grommet](https://github.com/grommet/grommet) | 8350 | Apache-2.0 | 2026-12-16 | 以主题和可访问性为核心的组件框架 |
| 42 | [unovue/reka-ui](https://github.com/unovue/reka-ui) | 7011 | MIT | 2026-12-14 | 无样式的可访问组件 |
| 43 | [jd-opensource/nutui](https://github.com/jd-opensource/nutui) | 6514 | MIT | 2026-12-03 | 京东风格的移动端组件 |
| 44 | [elastic/eui](https://github.com/elastic/eui) | 6391 | NOASSERTION | 2026-12-17 | Elastic 的界面框架 |
| 45 | [chakra-ui/panda](https://github.com/chakra-ui/panda) | 6276 | MIT | 2026-12-15 | 为设计系统生成的类型安全样式 |
| 46 | [skeletonlabs/skeleton](https://github.com/skeletonlabs/skeleton) | 6101 | MIT | 2026-12-09 | 基于 Tailwind 的自适应设计系统 |
| 47 | [arco-design/arco-design](https://github.com/arco-design/arco-design) | 5787 | MIT | 2026-12-16 | 字节跳动的 React 组件库 |
| 48 | [argyleink/open-props](https://github.com/argyleink/open-props) | 5626 | MIT | 2026-10-11 | 以 CSS 自定义属性给出的令牌库（颜色、尺寸、缓动、阴影） |
| 49 | [chakra-ui/ark](https://github.com/chakra-ui/ark) | 5517 | MIT | 2026-12-17 | 跨框架的无样式可访问组件 |
| 50 | [system-ui/theme-ui](https://github.com/system-ui/theme-ui) | 5410 | MIT | 2026-03-05 | 约束式的主题（scales + 变体） |

另外读了 dickwu/apple-design-skill（按 Apple HIG 审查界面，附来源分级的令牌表）和 Leonxlnx/taste-skill（反模板化设计技能，13 万星）；它们不在上面 50 个的口径里，但「视觉上的 AI 味」一张表里的两条禁令来自后者。

## 10 验证

自动化测试、Top 3 试跑、线上 HEAD 检查与部署说明。

# 验证

验证时间：2026-12-18（上海时间）

## 自动化测试

| 测试 | 结果 |
|---|---|
| 核心计算 `node tests/core.test.js` | 22/22 通过 |
| 界面 `NODE_PATH=/tmp/pw/node_modules node tests/ui.mjs`（本地 127.0.0.1） | 50/50 通过 |
| 界面（线上 GitHub Pages，`https://wulinjun007.github.io/chat-21-unmet-needs-wall/`） | 50/50 通过 |

界面测试覆盖：首屏阈值图 6 行（4 行过线、2 行「判断不了」）、4 个统计数字、10 个正文章节 + 一眼看完、仓库列表 20 个（Top3 高亮、星标与提交日期来自快照）、延伸项目 ≥20 全部标未试跑、全球资料 ≥20 条均为 https、需求墙 22 张、六类便签底色 6 种、类别 / 跨品牌筛选（耐用性 5 张、跨品牌 F3/D1/C1）、便签高度随内容且不倾斜、矩阵格联动（点「功能缺失 × 车机」留 F3/F4，再点还原）、迷你便签跳转、贴自己的卡（自动归类、手机号拦截、刷新保留、撕掉）、清除筛选、需求墙 CSV、对话原句归类（耐用性跨 7 家、价格 0 家）、评论 CSV、样本量 369 / 637、Wilson 判定（支持 / 不支持 / 命中数超限报错）、机会打分排序与保留、得分格样式、对话自检 8 条、标签键盘切换、axe WCAG A/AA 0 违规、390px 无横向溢出、手机先显示 6 张 + 展开、无脚本报错。

## 数据与链接核实

| 项目 | 结果 |
|---|---|
| GitHub API 快照（2026-12-17，UTC） | 130 个仓库：星标、许可、默认分支最新提交 |
| 评分仓库 20 个 | 星标与最新提交全部按 API 更新；分数沿用首版（本站判断） |
| 延伸项目 24 个 | 只核实仓库信息，均未试跑，页面逐张标注 |
| 设计系统 Top 50 | 按口径名单核实，第 50 名 5,410 星；紧随其后 3 个未列入 |
| 全球资料 24 条 | 2026-12-17 逐条访问：22 条 HTTP 200，2 条 DOI 解析正常但出版社页拦截脚本（已在页面注明） |

## 对比度（WCAG AA）

- 正文 17px 与小字 12–13px：全部 ≥ 4.5:1
- 便签次要文字（68% 墨色）在六种便签底色上最低 5.48:1；便签正文 `#111` 最低 12.64:1
- 深底上的最浅文字 `#86868b` 在 `#1c1c1e` 上 4.70:1，在 `#101012` 上 5.25:1；次要文字 `#a1a1a6` 在 `#1c1c1e` 上 6.61:1
- 强调蓝 `#2997ff` 在 `#101012` 上 6.30:1；蓝底白字 `#0974df` 4.59:1

## Top 3 试跑（首版实测，沿用）

| 仓库 | 结果 | 证据 |
|---|---|---|
| simonw/datasette | 实测通过 | trials/t1_result.json：0.65.7，22 行；分面 功能缺失 5、耐用性 5、其余各 3；品类 耳机 5、车机 5、全品类 5、智能家居 4、闲鱼二手 2、小家电 1 |
| doccano/doccano | 实测通过（只到服务启动） | trials/t2_result.json：1.8.6，首页 200，未登录 /v1/projects 403；标注流程未实测 |
| simonw/sqlite-utils | 实测通过 | trials/t1_result.json：4.4，FTS 搜「Matter」命中 C1，搜「菜单」0 条；配 jieba（trials/t4_result.json）后命中 F4、O2 |

## 线上 HEAD 检查

| 路径 | 状态 |
|---|---|
| / | 200 |
| /report.md | 200 |
| /app.js | 200 |
| /styles.css | 200 |
| /build.mjs | 200 |
| /lib/core.js | 200 |
| /data/seed.js | 200 |
| /data/content.mjs | 200 |
| /data/github-snapshot.json | 200 |
| /data/repos-ranked.json | 200 |
| /trials/VERIFY.md | 200 |
| /iterations/ROUND_LOG.md | 200 |
| /.nojekyll | 200 |

## 部署说明

- 仓库：https://github.com/wulinjun007/chat-21-unmet-needs-wall
- 分支：main 与 gh-pages 同内容；GitHub Pages 只从 gh-pages 根目录托管，根目录有 .nojekyll
- 首次部署提交：2d4a05a（main 与 gh-pages 同一提交）；9af2c43 / 9290633 首版验证；本次改版 a487a82（main 与 gh-pages 同一提交），随后一次提交只更新本验证页
- 对话里的百分比、品牌点名、93 个来源都没有独立核验；关键词词典、跨品牌阈值、机会打分默认值均为建议值
