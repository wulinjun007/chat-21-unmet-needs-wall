/* 对话 21 的原始材料。来源：用户 Grok 对话，未独立核验。关键词词典与阈值为建议值。 */
(function (root) {
  var CATS = [
    { id: "func", name: "功能缺失", color: "yellow", kw: ["缺失", "没有", "不支持", "阉割", "失效", "不兑现", "用不了", "无法", "不能用", "伪智能", "失灵", "不更新"] },
    { id: "dur", name: "耐用性", color: "pink", kw: ["坏", "衰减", "断连", "开裂", "氧化", "寿命", "几周", "数月", "先死", "故障", "爆雷", "暗病", "短命", "没电", "续航", "不耐用", "掉电"] },
    { id: "compat", name: "兼容性", color: "green", kw: ["兼容", "互通", "协议", "生态", "桥接", "非原生", "Matter", "多个App", "封闭", "跨品牌使用"] },
    { id: "ops", name: "操作复杂", color: "orange", kw: ["繁琐", "菜单", "设置", "配网", "步骤", "难用", "误唤醒", "识别", "分心", "不友好", "时灵时不灵"] },
    { id: "price", name: "价格", color: "teal", kw: ["不值", "价格", "太贵", "性价比", "worth", "低于行情", "价"] },
    { id: "after", name: "售后", color: "lilac", kw: ["售后", "维修", "客服", "退款", "退货", "保修", "转人工", "拒修", "投诉", "丢件", "过保", "举证", "响应拖延"] }
  ];
  var BRANDS = [
    { name: "华为", alias: ["华为", "鸿蒙", "FreeClip"] },
    { name: "小米", alias: ["小米", "米家", "红米", "Redmi"] },
    { name: "苹果", alias: ["苹果", "AirPods"] },
    { name: "漫步者", alias: ["漫步者"] },
    { name: "松下", alias: ["松下"] },
    { name: "绿联", alias: ["绿联"] },
    { name: "长安福特", alias: ["长安福特"] },
    { name: "吉利", alias: ["吉利"] },
    { name: "红旗", alias: ["红旗"] },
    { name: "奇瑞", alias: ["奇瑞"] },
    { name: "天猫精灵", alias: ["天猫精灵"] },
    { name: "Aqara", alias: ["Aqara"] },
    { name: "京东京造", alias: ["京东京造"] }
  ];
  // 对话原句拆成的问题卡（cat = 对话把它放在哪一类；product = 品类）
  var ISSUES = [
    { id: "F1", cat: "func", product: "智能家居", text: "宣传“全屋智能”，实际核心联动缺失；扫地机/洗地机、智能门锁、灯具、音箱等多品牌设备无法协同" },
    { id: "F2", cat: "func", product: "智能家居", text: "“伪智能”功能堆砌但日常使用失效（自动冲水、翻盖、场景触发失灵）", claim: "近六成用户遇过问题" },
    { id: "F3", cat: "func", product: "车机", text: "手机互联功能缺失或不稳（CarPlay/HiCar 被阉割或用不稳定的替代方案）、地图版本长期不更新、承诺的 OTA 功能不兑现", brands: "投诉集中在长安福特、吉利、红旗、奇瑞等品牌，问题模式高度相似" },
    { id: "F4", cat: "func", product: "车机", text: "空调、后视镜、导航等核心操作被多层菜单隐藏" },
    { id: "F5", cat: "func", product: "耳机", text: "跨品牌使用时高级功能（无损协议、智能交互、多设备切换）直接失效" },
    { id: "D1", cat: "dur", product: "耳机", text: "TWS 耳机 1–2 年电池大幅衰减（左耳优先“先死”）、触点氧化导致断连/充电异常、结构件开裂", brands: "华为 FreeClip、小米/红米 Buds、苹果 AirPods、漫步者、松下、绿联" },
    { id: "D2", cat: "dur", product: "耳机", text: "过保后官方维修报价常 ≥ 新机价格（以换代修或直接拒修）" },
    { id: "D3", cat: "dur", product: "小家电", text: "京东京造等自有品牌扩张后品控波动，短期故障（数月内损坏）在中差评中常见" },
    { id: "D4", cat: "dur", product: "全品类", text: "Amazon 低评分品类集中在“用几周就坏”" },
    { id: "D5", cat: "dur", product: "闲鱼二手", text: "翻新机/硬解机/暗病（主板维修史、进水、隐藏 ID 锁）短期爆雷，成色描述与实物严重不符" },
    { id: "C1", cat: "compat", product: "智能家居", text: "小米米家、华为鸿蒙、天猫精灵、Aqara 等协议不互通，需多个App，桥接方案门槛高且不稳定；Matter 标准落地缓慢", claim: "超60%用户因不兼容放弃扩展" },
    { id: "C2", cat: "compat", product: "耳机", text: "耳机与非原生手机：连接稳定性下降、功能阉割、APP 体验差" },
    { id: "C3", cat: "compat", product: "车机", text: "老硬件架构无法支持新软件/互联，“买时宣传智能，用时封闭卡顿”" },
    { id: "O1", cat: "ops", product: "智能家居", text: "配网与场景自动化设置步骤繁琐（“安装半小时，设置两小时”），语音识别对方言、噪音、复杂指令失效，误唤醒多；老人/儿童极不友好" },
    { id: "O2", cat: "ops", product: "车机", text: "实体按键被取消后，简单操作需多级菜单，行车分心风险高；语音控制时灵时不灵；“越智能越难用”" },
    { id: "O3", cat: "ops", product: "全品类", text: "售后流程：AI 客服循环应答、难转人工、承诺不作数（对话称中消协明确点名）" },
    { id: "P1", cat: "price", product: "全品类", text: "中差评高频“不值这个价”“和图片/描述不符”，质量落差导致期望值崩塌", claim: "占比常超35%" },
    { id: "P2", cat: "price", product: "全品类", text: "Amazon 低评分产品中 “not worth the price” “smaller/broke sooner than expected” 反复出现" },
    { id: "P3", cat: "price", product: "闲鱼二手", text: "明显低于行情价多为翻新/假货陷阱；价格与成色描述模糊是纠纷源头" },
    { id: "A1", cat: "after", product: "耳机", text: "过保难修：维修价倒挂，第三方换电有风险" },
    { id: "A2", cat: "after", product: "全品类", text: "平台差异：淘宝第三方质量波动大；Amazon 退款/退货流程慢、丢件多；闲鱼举证要求高，卖家失联后平台处理乏力" },
    { id: "A3", cat: "after", product: "车机", text: "车企与家电：承诺功能/OTA 不兑现、响应拖延；大牌“短命”后售后无兜底" }
  ];
  var OPPS = [
    { id: "OP1", text: "简化核心操作路径、回归易达性（物理 + 虚拟混合，减少多层菜单）", links: ["F4", "O2"], hmi: 5 },
    { id: "OP2", text: "可维修设计（电池可换、模块化）或延长保修承诺", links: ["D1", "D2", "A1"], hmi: 1 },
    { id: "OP3", text: "跨生态轻量兼容方案或统一控制层", links: ["F1", "C1", "C2"], hmi: 3 },
    { id: "OP4", text: "适老化、低学习成本的真实智能（而非功能堆砌）", links: ["F2", "O1"], hmi: 3 }
  ];
  var SEED = { source: "来源：用户 Grok 对话，未独立核验", cats: CATS, brands: BRANDS, issues: ISSUES, opps: OPPS, crossMin: 3,
    platformsAsked: ["京东", "淘宝", "Amazon", "闲鱼"],
    claims: [
      { id: "Q1", text: "智能家居：近六成用户遇过问题", p: 0.6 },
      { id: "Q2", text: "智能家居：超60%用户因不兼容放弃扩展", p: 0.6 },
      { id: "Q3", text: "价格类：“不值/不符”占比常超35%", p: 0.35 }
    ] };
  if (typeof module !== "undefined" && module.exports) module.exports = SEED; else root.SEED = SEED;
})(this);
