// 只需修改这个对象，就能更新页面中的品牌、介绍和站点信息。
const siteConfig = {
  brand: "公益中转分享",
  eyebrow: "PUBLIC BENEFIT DIRECTORY",
  title: "公益 AI API 导航",
  intro: "整理 Claude、GPT、Gemini 等 AI API 中转站的免费额度、注册条件、每日签到与风险提示，区分公益、半公益和付费服务，方便按需查找。",
  githubUrl: "https://github.com/ytzzjx",
  lastUpdated: "2026-12-30",
  // 时效性公告：只放会过期、需要及时看到的事，渲染在首页顶部「公告提醒」。
  // 过了 expiresOn（本地日期）就不再展示，不用等下次改代码。
  announcements: [
    {
      site: "鸡蛋交流群",
      text: "鸡蛋交流群：QQ 1127560013，TG 频道 https://t.me/free_ai_eggs。",
      // 只在中文版展示：英文用户用不上 QQ 群。
      zhOnly: true,
    },
    {
      site: "慧慧云",
      text: "慧慧云注册开放到 11 月 11 日，要注册的抓紧。",
      textEn: "HuiHuiYun registration is open until November 11 — register soon.",
      expiresOn: "2026-11-11",
    },
    {
      site: "晚晚舟",
      text: "晚晚舟晚上关闭注册，并清理僵尸用户，记得及时调用。",
      textEn: "Wanwanzhou closes registration at night and purges zombie accounts — remember to keep calling it.",
      expiresOn: "2026-11-18",
    },
  ],
  announcementsEn: { 慧慧云: "HuiHuiYun", 晚晚舟: "Wanwanzhou" },
  disclaimer:
    "以上额度、签到与模型信息仅供参考，各站活动和规则随时可能调整，请以站点内公告和实际使用情况为准，可能存在偏差。",
  displayOrder: [
    "outport.site",
    "DJBapi",
    "mz.rqez.cn",
    "API福利站",
    "Agentied Free",
    "Pirten 开发者计划",
    "浩然AI",
    "Hollow API",
    "羊驼中转站",
    "蚂蚁数科 MaaS",
    "GptHelp",
    "Muse 自助注册",
    "OpenAstra",
    "Sophteam",
    "玻尔科学空间",
    "AGI 公益站",
    "12ZX API公益站",
    "贾维斯公益站",
    "Ninek中转",
    "GameArtAI 公益站",
    "ChatflowsAI 公益站",
    "路明非",
    "KEY RUO 公益站",
    "OpenMinds 公益站",
    "回声API",
    "生图小站",
    "OmniAi",
    "雍和AI",
    "甜橙派",
    "Yezi API",
    "渡舟AI",
    "南源API",
    "TheFirstSnow",
    "Zenshi",
    "Faiths GO",
    "芋头饭 API",
    "kevo",
    "MyAPI公益",
    "少十元",
    "Moto API",
    "Huan api",
    "Axo AI",
    "星驰API公益站",
    "FreeGG",
    "AgentRouter",
    "银杏",
    "ZIFEIYU API",
    "EazyData API",
    "万家灯火",
    "Dubhe Free API",
    "稳token",
    "API 智纽",
    "Jasper",
    "芙卡卡の小食堂",
    "大白饭",
    "tntapi",
    "梦幻API",
    "beiluoxi",
    "玖观API",
    "猫のAPI",
    "Velunqi",
    "ThousandYuan Ai",
    "秋刀鱼",
    "Krisphyn API",
    "HyxAPI",
    "长春叙",
    "狸猫 AI",
    "汐のAPI",
    "晚晚舟",
    "星云智联API",
    "OmniRush",
    "风绘 API",
    "慧慧云",
    "大肥鱼公益站",
    "Axis AI 公益站",
    "xxzl 公益站",
    "Artbloom 公益站",
    "星桥 公益站",
    "玖时API 半公益站",
    "Camila 公益站",
    "Ovo 半公益站",
    "星见雅",
    "墨白公益站",
    "hiyo",
    "Piu酱",
    "GcmodAi",
    "StarBridge 公益站",
    "Orevx Engine 半公益站",
    "Hyper 公益站",
    "ze（芙芙中转站）",
    "sunapi 公益站",
    "Ksir的小饭锅",
    "奶酪公益站",
    "SharedChat 公益站",
    "XXS 公益站",
    "Txcxgzs 公益站",
    "咕嘎咕嘎",
    "AnyRouter",
    "TokenForge（tokengate）",
    "DZH Smart AI",
    "Prime Relay",
    "STA1N API",
    "Aotera",
    "Edge API",
    "SheApi",
    "zquant",
    "Nofx",
    "AbinAPI",
    "ArityFlow",
    "Sulmate 半公益站",
    "1412's API",
    "Xingya",
    "Rinko NAI 生图公益站",
    "北执半公益站",
    "Jasperio",
    "PAI 生图公益站",
    "GemAI（哈基米公益站）",
    "Hubway",
    "AIHub",
    "Joja Token",
    "SeekAI",
  ],
  // 「公益 / 付费」两个分区靠条目上的 pricing 字段区分：
  // 只有纯付费站要写 pricing: "paid"，不写就是公益区。半公益站（有免费额度、也能充值）
  // 归公益区，因为大家找它们是为了免费额度；但要在文案里说清充值部分。
  // 鸡蛋站（egg: true）本质是付费站，同样写 pricing: "paid" 记录属性，
  // 但展示分区由 entryPricing 强制归公益区，不按付费区渲染。
  // 已失效的站点搬到这里：页面不再渲染，但数据完整保留，万一恢复就把对象移回 entries
  // 并把名字加回 displayOrder。英文文案仍留在 entryTranslations 里，不用来回搬。
  archivedEntries: [
    {
      archivedAt: "2026-12-18",
      archivedReason: "活动已结束（用户提供）；已从在线列表下架并移入失效区。",
      publishedAt: "2026-12-12 00:00",
      addedAt: "2026-12-12",
      updatedAt: "2026-12-18",
      updateNote: "活动已结束（用户提供），已从在线列表下架并移入失效区。",
      kind: "已下架 / 活动结束",
      name: "DSH API",
      egg: true,
      pricing: "paid",
      summary: "活动已结束（用户提供），已从在线列表下架并移入失效区。此前为付费站（鸡蛋，展示在公益区）：注册获赠 2.50 亿 Tokens、可用逆向分组，国模邀请 1 人送 5.5 亿；仅限 QQ 邮箱注册（均为用户提供）。",
      details:
        "站内名称 DSH API（api.dshapi.icu）。活动已结束（用户提供），已从在线列表下架并移入失效区；站点当前是否仍可注册、赠送是否仍有效、模型是否仍可调用未核实。下线前的历史信息：注册获赠 2.50 亿 Tokens，可使用逆向分组；国模邀请再次加码，邀请 1 人送 5.5 亿（均为用户提供，邀请奖励的单位未注明）；仅限 @qq.com 邮箱注册，需邮箱验证与 Turnstile 人机验证，无 GitHub / Linux DO 等第三方登录，未开放密码找回；支付入口开启；额度按人民币（¥）显示；接入地址 https://api.dshapi.icu/v1；官方 QQ 群 1005310288。下线前还提示过赠送与活动有时间限制，建议先建 Key 再看活动页 https://api.dshapi.icu/activities（用户提供）。模型清单、签到与倍率未核实。",
      registration: "活动已结束；原为仅限 QQ 邮箱注册（@qq.com），需邮箱验证与人机验证，走邀请链接。",
      signupBonus: "原为 2.50 亿 Tokens，可使用逆向分组（用户提供）",
      dailyCheckin: "原为待确认",
      models: "下线前为用户提供：可用逆向分组、有国模分组；完整清单与倍率未核实",
      experience: "活动已结束，已下架；原为注册送 2.50 亿 Tokens + 邀请 1 人送 5.5 亿（均为用户提供）",
      caveat: "活动已结束（用户提供），此前的注册赠送与活动页福利只作历史参考；站点当前的注册状态、赠送是否仍有效与模型清单未核实，恢复推荐前需重新确认。",
      benefits: ["已下架", "活动已结束", "原注册送 2.50 亿 Tokens", "原邀请 1 人送 5.5 亿"],
      url: "https://api.dshapi.icu/register?aff=MWQE2EBPLT3V",
      tone: "caution",
    },
    {
      archivedAt: "2026-12-18",
      archivedReason: "活动已结束（用户提供），注册赠送与每日签到福利都没有了；已从在线列表下架并移入失效区。",
      publishedAt: "2026-12-11 00:00",
      addedAt: "2026-12-11",
      updatedAt: "2026-12-18",
      updateNote: "活动已结束（用户提供），已从在线列表下架并移入失效区。",
      kind: "已下架 / 活动结束",
      name: "Penguin Go",
      summary: "活动已结束（用户提供），已从在线列表下架并移入失效区。此前为公益站：链接注册送 50 元通用额度（审核后送 50、注册先送 5），每日签到送 100 元 Gemini 专用额度（均为用户提供）。",
      details:
        "站内名称 Penguin Go（go.penguin.ooo）。活动已结束（用户提供）：注册赠送与每日签到福利都没有了，已从在线列表下架并移入失效区；站点当前是否仍可注册、有无其他免费额度未核实。下线前的历史信息：链接注册送 50 元通用模型额度、审核之后送 50、注册先送 5，每日签到送 100 元 Gemini 专用额度（均为用户提供，通用/Gemini 为站内双余额体系）；邮箱和 GitHub 登录（用户提供）；站方提供 Magpie 反代插件 github.com/codeXz001/magpie-plugin-penguin-go；站方公告默认仅支持 PenguinHarness 客户端接入；货币按美元显示。模型清单与倍率未核实。",
      registration: "活动已结束；原为邮箱或 GitHub 登录并走邀请链接（用户提供）。",
      signupBonus: "原为 50 元通用额度（审核后到账，注册先送 5）（用户提供）",
      dailyCheckin: "原为 100 元 Gemini 专用额度（用户提供）",
      models: "下线前公开价目为用户提供：DeepSeek 工具按次计费、DeepSeek 与 Gemini 系有折扣；完整清单与倍率未核实",
      experience: "活动已结束，已下架；原为注册送 50 元通用额度 + 每日签到 100 元 Gemini 专用额度（均为用户提供）",
      caveat: "活动已结束（用户提供），注册赠送与签到福利均已取消，此前的额度与价目只作历史参考；站点当前的注册状态、其他福利与模型清单未核实，恢复推荐前需重新确认。",
      benefits: ["已下架", "活动已结束", "原注册送 50 元（审核后）", "原签到 100 元 Gemini 专用"],
      url: "https://go.penguin.ooo/?invite=tK4Z5xOIB2Wq",
      tone: "caution",
    },
    {
      archivedAt: "2026-12-12",
      archivedReason: "站点已下线（用户提供）；已从在线列表下架并移入失效区，恢复后需重新核实。",
      publishedAt: "2026-12-11 00:00",
      addedAt: "2026-12-11",
      updatedAt: "2026-12-12",
      updateNote: "站点已下线（用户提供），已从在线列表下架并移入失效区。",
      kind: "已下架 / 等待恢复",
      name: "Solare",
      summary: "站点已下线（用户提供），已移入失效区。此前为免费 VPS / 云服务器站点：每日签到 5，签到满 20 天能换一台免费 VPS（均为用户提供）。",
      details: "站内名称 Solare（me.solare.cc，标题「Solare Console」）。站点已下线（用户提供），恢复时间未知。下线前的历史信息：免费 VPS / 云服务器，每日签到 5，签到满 20 天能换一台免费 VPS（均为用户提供）；站方页面显示免费服务器「无需银行卡」「永久免费」，免费套餐含 2 个服务器槽位、每槽位 5 GB 内存 / 25 GB 磁盘与 1 个额外端口，额度货币为 Sun，可用于升级配置（站方页面）。恢复后需重新核实签到、兑换与套餐。",
      registration: "站点已下线；原为走邀请链接注册（邀请路径 /r/）。",
      signupBonus: "原为待确认",
      dailyCheckin: "原为 5（用户提供）；签到满 20 天能换一台免费 VPS",
      models: "原为不适用（VPS / 云服务器站点，提供服务器而非 AI 模型）；当前站点已下线",
      experience: "站点已下线，恢复时间未知；原为每日签到 5、攒 20 天换一台免费 VPS",
      caveat: "站点已下线（用户提供），恢复时间未知；已从在线列表下架并移入失效区，恢复后需重新核实。此前的签到与兑换信息均为下线前口径。",
      benefits: ["已下线", "原签到 5", "原满 20 天换免费 VPS"],
      url: "https://me.solare.cc/r/kjz3vecv",
      tone: "caution",
    },
    {
      archivedAt: "2026-12-11",
      archivedReason: "站点要关闭了（用户提供）；已从在线列表下架并移入失效区，恢复后需重新核实。",
      publishedAt: "2026-10-16 00:00",
      addedAt: "2026-10-16",
      updatedAt: "2026-12-11",
      updateNote: "站点要关闭了（用户提供），已从在线列表下架并移入失效区。",
      kind: "已下架 / 站点将关闭",
      name: "10API",
      summary: "站点要关闭了（用户提供），已从在线列表下架并移入失效区。原为公益站，每日签到可得 10M token，可用 deepseek-v4.1-flash 与 glm-5.3-flash（均为用户提供）。",
      details: "站内页面标题为 10API（nextapi.store）。站点要关闭了（用户提供），已下架。下线前的历史信息：每日签到可得 10M token，可用模型有 deepseek-v4.1-flash 与 glm-5.3-flash（均为用户提供），其余以站内显示为准；QQ 群 1085268015（用户提供）。恢复后需重新核实注册、福利和模型。",
      registration: "站点将关闭；原为通过邀请链接注册；QQ 群 1085268015。",
      signupBonus: "未提供（原口径）",
      dailyCheckin: "原为 10M token（用户提供）",
      models: "原为 deepseek-v4.1-flash / glm-5.3-flash（用户提供）",
      experience: "站点要关闭了；原为每日签到 10M token（用户提供）",
      caveat: "站点要关闭了（用户提供），已从在线列表下架并移入失效区；恢复后需重新核实。此前的签到额度与可用模型均为用户提供口径。",
      benefits: ["已下架", "站点将关闭", "原签到 10M token", "原 deepseek-v4.1-flash / glm-5.3-flash"],
      url: "https://nextapi.store/login?inv=INVY5KXY1ZN",
      tone: "caution",
    },
    {
      archivedAt: "2026-12-10",
      archivedReason: "进群邀请双方各送 5 的活动已取消（用户提供），站点可下线；已从在线列表下架并移入失效区，恢复后需重新核实。",
      publishedAt: "2026-12-09 00:00",
      addedAt: "2026-12-09",
      updatedAt: "2026-12-10",
      updateNote: "进群邀请得 5 的活动已取消（用户提供），已从在线列表下架并移入失效区。",
      kind: "已下架 / 活动已取消",
      name: "墨航",
      egg: true,
      pricing: "paid",
      summary: "活动已取消：进 QQ 群邀请双方各送 5 的福利没有了（用户提供），已从在线列表下架并移入失效区。原为付费站（鸡蛋，展示在公益区），1:1 充值、GPT 倍率 0.06-0.2、有降智检测（均为用户提供）。",
      details: "站内名称墨航（mohang.cc），站方标题「墨航 - AI API Gateway」（公开首页）。原为付费站，按鸡蛋对待、展示在公益区：1:1 充值，GPT 倍率 0.06-0.2，有降智检测（均为用户提供）；邮箱注册，GitHub 注册可能有问题（均为用户提供），额度原为要进群才有：进 QQ 群 1081941852 后邀请人与被邀请人各送 5、联系管理员领取。该活动已取消（用户提供），站点可下线，已下架；签到、模型清单与货币单位未核实。恢复后需重新核实现行福利与注册状态。",
      registration: "原为邮箱注册（用户提供；GitHub 注册可能有问题），走邀请链接。",
      signupBonus: "原为无自动赠送、要进群才有额度（用户提供；进群活动已取消）",
      dailyCheckin: "待确认（原口径）",
      models: "原为 GPT 倍率 0.06-0.2（用户提供）；完整清单未核实",
      experience: "已下架；原为 1:1 充值、GPT 倍率 0.06-0.2、有降智检测（均为用户提供）",
      caveat: "进群邀请双方各送 5 的活动已取消（用户提供），站点已下架；恢复或重新核实时需确认现行福利。付费体验此前未验证，充值请谨慎；模型清单与货币单位未核实。",
      benefits: ["已下架", "活动已取消", "原 1:1 充值", "原 GPT 倍率 0.06-0.2"],
      url: "https://mohang.cc/register?aff=NWFQC7NP4LE8",
      tone: "caution",
    },
    {
      archivedAt: "2026-12-08",
      archivedReason: "站点已下线（用户提供），恢复时间未知；已从在线列表下架并移入失效区，恢复后需重新核实。",
      publishedAt: "2026-11-26 00:00",
      addedAt: "2026-11-22",
      updatedAt: "2026-12-08",
      updateNote: "站点已下线（用户提供），已从在线列表下架并移入失效区。",
      kind: "已下线 / 等待恢复",
      name: "风辞云",
      summary: "站点已下线（用户提供），已移入失效区。此前为公益站，注册送 13.7、签到 0.1-0.6，仅有 kimi 模型（均为用户提供）。",
      details: "站点已下线（用户提供），恢复时间未知。下线前的历史信息：站内名称风辞云（ezch.xydaim.cn），AI API Gateway 中转；首页公开配置显示邮箱注册需验证、无 GitHub / Linux DO / Google 登录、无 Turnstile 验证，模型广场已开启、支付入口开启，邀请返利开启。注册送 13.7，签到 0.1-0.6，现在只有 kimi 模型（均为用户提供）；本站由易辞寻（acf.xydaim.cn）更名并更换域名而来，原域名已停用。完整模型清单与倍率待确认。 恢复后需重新核实注册、福利和模型。",
      registration: "站点已下线；原为邮箱注册，需邮箱验证（走邀请链接）。",
      signupBonus: "原为 13.7（用户提供）",
      dailyCheckin: "原为 0.1-0.6（用户提供）",
      models: "原为仅有 kimi 模型（用户提供）；当前站点已下线，恢复后需重新核实",
      experience: "站点已下线，恢复时间未知",
      caveat: "站点已下线（用户提供），恢复时间未知；已从在线列表下架并移入失效区，恢复后需重新核实。 此前的注册赠送、签到与模型信息均为下线前口径。",
      benefits: ["已下线", "原注册送 13.7", "原签到 0.1-0.6", "原仅 kimi 模型"],
      url: "https://ezch.xydaim.cn/register?aff=2C2NQZ3PEQ7F",
      tone: "caution",
    },
    {
      archivedAt: "2026-09-09",
      archivedReason: "站点暂时无法使用，已从在线推荐下架并移入失效区；恢复后需重新核实注册、福利、模型与倍率。",
      publishedAt: "2026-08-24 00:00",
      updatedAt: "2026-09-09",
      updateNote: "站点暂时失效，已从在线推荐下架并移入失效区。",
      kind: "暂时失效 / 等待恢复",
      name: "Fate New API",
      summary: "站点目前暂时失效。此前通过 NodeLoc 注册，注册送 150 刀，有每日签到并支持全模型。",
      details:
        "站点目前暂时无法使用，恢复时间未知。此前通过 NodeLoc 注册，注册送 150 刀，有每日签到并支持全模型；账号若长期不调用好像会被删除，本人已遇到两次，删号后重新走注册链接即可再注册。以上均为失效前的历史信息，恢复后的注册、福利和模型情况需要重新核实。",
      registration: "站点暂时失效；原为通过 NodeLoc 注册，删号后可重新走注册链接注册。",
      signupBonus: "原为 150 刀",
      dailyCheckin: "原为有签到，金额待确认",
      models: "原为全模型；当前站点暂时失效",
      experience: "站点暂时失效，等待恢复",
      caveat: "站点目前暂时失效，恢复时间未知。此前不使用好像会被删号，恢复后仍建议保持调用；注册门槛、赠送、签到、模型和倍率届时都需以站内实际显示为准。",
      benefits: ["站点暂时失效", "等待恢复", "原 NodeLoc 注册", "原注册送 150 刀", "原每日签到", "原全模型", "原删号后可重新注册"],
      url: "https://fatenewapi.xxxxo.bond/sign-up?aff=eZHA",
      tone: "caution",
    },
    {
      archivedAt: "2026-09-09",
      archivedReason: "上游账号池全部被封，公益服务已停止；已从在线推荐下架并移入失效区。",
      publishedAt: "2026-08-31 00:00",
      addedAt: "2026-08-31",
      updatedAt: "2026-09-02",
      updateNote: "上游号池全部被封，公益服务已停，已从在线推荐下架。",
      kind: "公益服务已停 / 上游号池被封",
      name: "Denxio",
      summary: "上游号池全部被封，公益服务已经停止。原本主打 GPT，仙池活动每天 20 仙缘（仙缘与刀等值），签到另得 0.5-1 仙缘；注册需先去 Telegram 领登仙令。",
      details:
        "有人拿这个站做涩情内容和模型蒸馏，站方买来做上游的 Pro 号因此全部被封，公益服务随之停止。注册页仍可访问。原有机制：注册要两个码，邀请码已经带在注册链接里，注册码（登仙令）要自己去 Telegram 领——进频道 t.me/denxio_free 的登仙令分区，向 @JieYin_bot 发送「登仙令」即可拿到，再回注册页填上完成注册。额度主要来自仙池活动，每天 20 仙缘；开放通知发在 Telegram 频道和 QQ 群。",
      registration: "注册链接已含邀请码；另需去 Telegram 频道 t.me/denxio_free 的登仙令分区向 @JieYin_bot 发送「登仙令」领取注册码。",
      signupBonus: "原为仙池活动每天 20 仙缘（与刀等值）",
      dailyCheckin: "原为 0.5-1 仙缘",
      models: "原为 GPT",
      experience: "上游号池被封，公益服务已停",
      caveat: "有人用这个站做涩情内容和蒸馏，把站方的上游 Pro 号全搞封了，公益服务已停，恢复情况请看 Telegram 频道和 QQ 群公告。原有门槛：注册码（登仙令）必须去 Telegram 领，没有就注册不了；仙池的开放通知也只发在 Telegram 频道和 QQ 群。",
      benefits: ["公益服务已停", "上游号池被封", "GPT", "原仙池每天 20 仙缘", "原签到 0.5-1 仙缘", "需 TG 领登仙令"],
      url: "https://api.denxio.top/register?invite_code=YP9XP5EMB68Q",
      tutorialUrl: "https://t.me/denxio_free",
      tutorialLabel: "进 Telegram 频道看恢复公告、领登仙令注册码",
      tone: "caution",
    },
    {
      archivedAt: "2026-09-09",
      archivedReason: "模型已连续多日无法调用，已从在线推荐下架并移入失效区，等待恢复。",
      publishedAt: "2026-08-28 00:00",
      updatedAt: "2026-09-02",
      updateNote: "模型已连续多日不可用，已从在线推荐下架。",
      kind: "模型不可用 / 等待恢复",
      name: "BaaaAI 公益站",
      summary: "站内模型已经连续几天调不通。原本主打较少见的 GPT 模型，每日可在控制台申请 20 额度，需至少调用一次，并发 2。",
      details:
        "模型不可用已经持续几天。原有机制：通过邀请链接注册后，可在控制台自行申请每日 20 额度，为保持每日权益需要至少完成一次调用；站内包含较少见的 GPT 模型，具体可用列表以控制台为准。",
      registration: "通过邀请链接注册。",
      dailyCheckin: "每日控制台申请 20（需至少调用一次）",
      models: "原为少见的 GPT 模型，当前调不通",
      experience: "模型已连续几天不可用",
      caveat: "模型已经几天调不通，恢复时间未知。每日额度需在控制台自行申请且要至少调用一次；并发只有 2。模型列表、额度与使用规则可能调整，请以控制台实际显示为准。",
      benefits: ["模型当前不可用", "每日申请 20 额度", "需至少调用一次", "并发 2", "少见 GPT 模型"],
      url: "https://baaaai.com/register?aff=MDTFQQRGCR2X",
      tone: "caution",
    },
    {
      archivedAt: "2026-09-09",
      archivedReason: "站内已无可用模型，已从在线推荐下架并移入失效区，等待恢复。",
      publishedAt: "2026-08-28 17:39",
      updatedAt: "2026-09-07",
      updateNote: "站内已无可用模型，已从在线推荐下架。",
      kind: "无可用模型 / 等待恢复",
      name: "KKToken",
      summary: "站内已经没有模型可用。原本是 JustWoker 站长的新站，注册送 100 刀、每日签到 20 刀，主打 Claude Opus 4.8 与 Opus 5。",
      details:
        "站点现在没有模型可调。与 JustWoker 公益站为同一站长；两个站此前一起没了模型，但目前只有 JustWoker 以 GPT 线路恢复，KKToken 仍不可用。原有福利为注册送 100 刀、每日签到 20 刀，可用 Claude Opus 4.8 和 Opus 5；注册需要 GitHub 账号，具体门槛以注册页提示为准。恢复后仍可能遇到 Claude Code CLI 报「Attention Required! | Cloudflare」，那是出网线路被挡：开代理，并把 HTTPS_PROXY / HTTP_PROXY 写进 ~/.claude/settings.json 的 env，或者直接开代理客户端的 TUN 模式。",
      registration: "需要 GitHub 账号，有账号限制，具体门槛以注册页提示为准；注册状态以注册页实际显示为准。",
      signupBonus: "原为 100 刀",
      dailyCheckin: "原为 20 刀",
      models: "原为 Claude Opus 4.8 / Opus 5，当前没有可用模型",
      experience: "站内已无模型可调，等待恢复",
      caveat: "站内没有模型可用，恢复时间未知。恢复后若在 Claude Code CLI 报「Attention Required! | Cloudflare」，开代理并把 HTTPS_PROXY / HTTP_PROXY 写进 ~/.claude/settings.json 的 env（或改用 TUN 模式）即可。",
      benefits: ["当前无可用模型", "等待恢复", "JustWoker 同站长", "原注册送 100 刀", "原每日签到 20 刀", "原 Claude Opus 4.8 / Opus 5", "GitHub 限制"],
      url: "https://kktoken.cc/sign-up?aff=vrZc",
      tone: "caution",
    },
    {
      archivedAt: "2026-09-09",
      archivedReason: "站内已无可用模型，已从在线推荐下架并移入失效区，等待恢复。",
      publishedAt: "2026-08-20 18:05",
      updatedAt: "2026-09-07",
      updateNote: "站内已无可用模型，已从在线推荐下架。",
      kind: "无可用模型 / 等待恢复",
      name: "TabiToken",
      summary: "站内已经没有模型可用。原本注册送 120 刀、每日签到 5-10 刀，主打 Claude Opus 4.8 与 Opus 5。",
      details:
        "站点现在没有模型可调。原有福利为邀请注册 120 刀、每日签到 5-10 刀，主打 Claude Opus 4.8 和 Opus 5，此前速度快、连接稳定。签到入口：点击右上角个人头像，进入个人资料后签到。恢复后仍可能在 Claude Code CLI 里报「Attention Required! | Cloudflare」，那是出网线路被 CF 挡了：开代理，并把 HTTPS_PROXY / HTTP_PROXY 写进 ~/.claude/settings.json 的 env，或者直接开代理客户端的 TUN 模式。",
      registration: "注册窗口此前随时可能关闭，当前状态以注册页实际显示为准。",
      signupBonus: "原为 120 刀",
      dailyCheckin: "原为 5-10 刀",
      models: "原为 Claude Opus 4.8 / Opus 5，当前没有可用模型",
      experience: "站内已无模型可调，等待恢复",
      caveat: "站内没有模型可用，恢复时间未知。注册窗口可能随时关闭；恢复后若报「Attention Required! | Cloudflare」，开代理即可：把 HTTPS_PROXY / HTTP_PROXY 写进 ~/.claude/settings.json 的 env，或改用 TUN 模式。",
      benefits: ["当前无可用模型", "等待恢复", "原注册送 120 刀", "原每日签到 5-10 刀", "个人资料内签到", "原 Claude Opus 4.8 / Opus 5"],
      url: "https://tabitoken.com/sign-up?aff=AQDR",
      tone: "caution",
    },
    {
      archivedAt: "2026-09-09",
      archivedReason: "站内已无可用模型且此前稳定性已下降，已从在线推荐下架并移入失效区。",
      publishedAt: "2026-08-19 20:26",
      updatedAt: "2026-09-07",
      updateNote: "站内已无可用模型，已从在线推荐下架。",
      kind: "无可用模型 / 等待恢复",
      name: "GoRouter",
      summary: "站内已经没有模型可用。原本注册送 70 刀、每日签到 5-10 刀，主打 Claude Opus 4.8 与 Opus 5，且 8 月末起稳定性就已经在下降。",
      details:
        "站点现在没有模型可调。原有福利为邀请注册 70 刀、每日签到 5-10 刀，主打 Claude Opus 4.8 和 Opus 5；速度此前尚可，但 2026 年 8 月 29 日起稳定性已经明显不如更早的时候，这次直接没了模型。签到入口：点击右上角个人头像，进入个人资料后签到。恢复后仍可能在 Claude Code CLI 里报「Attention Required! | Cloudflare」，那是出网线路被 CF 挡了：开代理，并把 HTTPS_PROXY / HTTP_PROXY 写进 ~/.claude/settings.json 的 env，或者直接开代理客户端的 TUN 模式。",
      registration: "注册窗口此前随时可能关闭，当前状态以注册页实际显示为准。",
      signupBonus: "原为 70 刀",
      dailyCheckin: "原为 5-10 刀",
      models: "原为 Claude Opus 4.8 / Opus 5，当前没有可用模型",
      experience: "站内已无模型可调，等待恢复；此前稳定性已在下降",
      caveat: "站内没有模型可用，恢复时间未知；这个站在没模型之前稳定性就已经在下降。注册窗口可能随时关闭；恢复后若报「Attention Required! | Cloudflare」，开代理即可：把 HTTPS_PROXY / HTTP_PROXY 写进 ~/.claude/settings.json 的 env，或改用 TUN 模式。",
      benefits: ["当前无可用模型", "等待恢复", "原注册送 70 刀", "原每日签到 5-10 刀", "个人资料内签到", "原 Claude Opus 4.8 / Opus 5", "此前稳定性下降"],
      url: "https://gorouter.app/sign-up?aff=e9NL",
      tone: "caution",
    },
    {
      archivedAt: "2026-08-29",
      archivedReason: "站点已失效，域名无法正常使用；若恢复再移回 entries。",
      publishedAt: "2026-08-15 10:38",
      kind: "公益新站",
      name: "Zynk 公益站",
      summary: "注册后联系群主可领取 200 额度；支持每日签到，签到金额随机，8 月 14 日和 8 月 15 日实测均为 15。",
      details:
        "新站目前暂不稳定，适合作为备用。账号每个月必须使用超过 100 额度，未达到使用要求可能会被删除。",
      registration: "通过邀请链接注册，进入后联系群主领取 200 额度。",
      signupBonus: "联系群主送 200",
      dailyCheckin: "随机；最近两次均为 15",
      experience: "新站暂不稳定，建议先小量使用",
      caveat: "每个月必须使用超过 100 额度，否则可能删号；签到金额为随机值。",
      benefits: ["联系群主送 200", "每日随机签到", "8 月 14 日签到 15", "8 月 15 日签到 15"],
      url: "https://gy.leyanshi.me/sign-up?aff=lorI",
      tone: "closed",
    },
    {
      archivedAt: "2026-10-26",
      archivedReason: "站点已无法访问，按用户要求从在线推荐下架并移入失效区；恢复后需重新核实注册、福利、模型与倍率。",
      publishedAt: "2026-09-02 00:00",
      addedAt: "2026-09-02",
      updatedAt: "2026-10-26",
      updateNote: "站点无法访问，已从在线推荐下架并移入失效区。",
      kind: "站点失效 / 等待恢复",
      name: "MotoMoto",
      summary: "站点目前无法访问。此前注册送 50 刀（注册 30 + 邀请码 20），倍率 1x，每日签到约 50；密码注册已关闭，改用 GitHub 注册。OpenAI 模型限 Codex 内使用。",
      details:
        "站点目前无法访问，恢复时间未知。此前 OpenAI 兼容接口 base 地址 https://motomoto.lol/v1；注册即送 30，走邀请链接再加 20，合计 50；倍率 1x，每日签到约 50。注册方式已于 2026-09-07 改为 GitHub 授权注册，密码注册关闭，老账号可用原密码登录但须绑定 GitHub。站方规定 OpenAI 模型只能在 Codex 内使用，接到其他智能体按违规处理。以上均为失效前的历史信息，恢复后的注册、福利和模型情况需要重新核实。",
      registration: "站点失效；原为 GitHub 授权注册（密码注册已于 2026-09-07 关闭）。",
      signupBonus: "原为 50 刀（注册 30 + 邀请码 20）",
      dailyCheckin: "原为约 50",
      models: "原为 gpt-5.5、gpt-5.6-sol（OpenAI 兼容，倍率 1x）；当前站点失效",
      experience: "站点失效，等待恢复",
      caveat: "站点目前无法访问，恢复时间未知。此前 OpenAI 模型仅限 Codex 内使用、严禁多开与刷额度、闲置余额清零等规定恢复后仍需以站内实际显示为准。",
      benefits: ["站点失效", "等待恢复", "原 GitHub 注册", "原注册送 50 刀", "原签到约 50", "原 OpenAI 仅限 Codex 内使用"],
      url: "https://motomoto.lol/sign-up?aff=91Tp",
      tutorialUrl: "https://motomoto.lol/privacy",
      tutorialLabel: "先看隐私政策里的训练数据授权条款",
      tone: "caution",
    },
    {
      archivedAt: "2026-11-01",
      archivedReason: "服务器无响应：域名仍在解析，但 80/443 端口均超时、ping 不通，站点已无法访问；已从在线推荐下架并移入失效区，恢复后需重新核实注册、福利、模型与倍率。",
      publishedAt: "2026-10-18 00:00",
      addedAt: "2026-10-18",
      updatedAt: "2026-11-01",
      updateNote: "服务器无响应，站点无法访问，已从在线推荐下架并移入失效区。",
      kind: "站点失效 / 等待恢复",
      name: "421-API",
      summary:
        "站点目前无法访问：域名 421api.xyz 仍在解析，但服务器 80/443 端口均无响应。此前为公益站，QQ 邮箱注册，新用户注册送 0.5 元试用额度，签到 0.5 左右（用户提供）。",
      details:
        "站点目前无法访问，恢复时间未知。经 DoH 解析确认域名仍指向 43.132.226.44（腾讯云），但本机直连、真实 IP 直连和服务端远程抓取三条路径均超时，80/443 端口不通，ping 全部丢包。失效前情况：站内名称 421-API，New API 程序，额度按人民币（¤）显示；QQ 邮箱注册，需邮箱验证，没有 GitHub / Linux DO 登录；新用户注册送 0.5 元试用额度，每日签到 0.5 左右（均为用户提供）。以上均为失效前的历史信息，恢复后的注册、福利和模型情况需要重新核实。",
      registration: "站点失效；原为 QQ 邮箱注册，需邮箱验证（走邀请链接）。",
      signupBonus: "原为 0.5 元试用额度（用户提供）",
      dailyCheckin: "原为 0.5 左右（用户提供）",
      models: "原以站内模型广场为准；当前站点失效",
      experience: "站点失效，等待恢复",
      caveat: "站点目前无法访问，恢复时间未知。注册赠送与签到金额为失效前用户提供的历史口径；站点恢复后，注册方式、赠送、签到、模型和倍率都需以站内实际显示为准。",
      benefits: ["站点失效", "等待恢复", "原 QQ 邮箱注册", "原注册送 0.5 元", "原签到 0.5 左右"],
      url: "https://421api.xyz/sign-up?aff=sOMa",
      tone: "caution",
    },
    {
      archivedAt: "2026-11-02",
      archivedReason: "站点无法访问（Cloudflare 522，回源超时），已从在线推荐下架并移入失效区；恢复后需重新核实注册、福利、模型与倍率。",
      publishedAt: "2026-08-20 10:15",
      updatedAt: "2026-11-02",
      updateNote: "站点无法访问，已从在线推荐下架并移入失效区。",
      kind: "站点失效 / 等待恢复",
      name: "JustWoker 公益站",
      summary:
        "站点目前无法访问（Cloudflare 522，回源超时）。失效前为公益站，模型为 Claude Opus 4.8（Kiro 渠道，调用走 /v1/messages）；有部分用户反馈该渠道存在偷数据和注入问题。",
      details:
        "站点目前无法访问，恢复时间未知。失效前情况：站内模型为 Claude Opus 4.8，渠道是 Kiro，调用站内模型请使用兼容接口的 /v1/messages 路径；有部分用户反馈该渠道存在偷数据和注入问题，不要用在隐私场景，使用时盯着提示词。此前已知注册需要 GitHub 账号且账号注册时间满 1 年；注册赠送、每日签到和倍率以站内实际显示为准。以上均为失效前的历史信息，恢复后的注册、福利和模型情况需要重新核实。",
      registration: "站点失效；原为需使用注册满 1 年的 GitHub 账号，具体门槛以注册页提示为准。",
      signupBonus: "原以站内显示为准",
      dailyCheckin: "原以站内显示为准",
      models: "原为 Claude Opus 4.8（Kiro 渠道，调用使用 /v1/messages）；当前站点失效",
      experience: "站点失效，等待恢复",
      caveat: "站点目前无法访问，恢复时间未知。失效前该 Kiro 渠道有用户反馈偷数据和注入问题，恢复后仍建议不要用在隐私场景、使用时盯着提示词；注册门槛、赠送、签到、倍率和稳定性都需以站内届时实际显示为准。",
      benefits: ["站点失效", "等待恢复", "原 Claude Opus 4.8", "原 Kiro 渠道", "调用使用 /v1/messages", "恢复后勿用于隐私场景"],
      url: "https://api.justwoker.icu/sign-up?aff=T5tm",
      tone: "caution",
    },

    {
      archivedAt: "2026-11-02",
      archivedReason: "据用户提供的消息，该站于 2026-11-02 20:00 关站；已从在线推荐下架并移入失效区，恢复后需重新核实。",
      publishedAt: "2026-10-31 00:00",
      addedAt: "2026-10-31",
      updatedAt: "2026-11-02",
      updateNote: "今晚 20:00 关站，已从在线推荐下架并移入失效区。",
      kind: "已关站 / 等待恢复",
      name: "公益中转api",
      summary:
        "站点已于 2026-11-02 20:00 关站。此前注册送 2，签到 0.7 左右；35 个模型 5 个分组，倍率公开：deepseek 与 kimi/glm 分组 0.2、gpt 与 gemini 分组 20、default 1。",
      details:
        "站点已于 2026-11-02 20:00 关站，恢复时间未知。此前信息：站内名称公益中转api（ces.ddddai.xyz），New API 程序，额度按美元显示。注册为邮箱注册，需邮箱验证，无 GitHub / Linux DO / Telegram 登录，无 Turnstile 人机验证；注册送 2，每日签到 0.7 左右（均为用户提供）。模型广场公开 35 个模型，5 个分组：deepseek分组 0.2、default 1、gemini分组 20、gpt分组 20、kimi/glm分组 0.2。覆盖 DeepSeek（v4-pro、v4.1-flash-1017、v4.1-flash、v4-flash）、GLM（5、5.1、5.2、5.3 及 flashx / flash / turbo / 5v-turbo、glm-asr）、Kimi（k3、k2.7-code、k2.6、k2.5）、GPT（6-astra、5.6-luna / sol / terra）、Gemini（3.5-flash、3.1-pro-preview）、Qwen、MiniMax（m3、m2.7、m2.5、h3）、mimo 与 hy 系列等。以上均为关站前的历史信息，恢复后需重新核实。",
      registration: "站点已关站；原为邮箱注册，需邮箱验证（走邀请链接）。",
      signupBonus: "原为 2（用户提供）",
      dailyCheckin: "原为 0.7 左右（用户提供）",
      models: "原为 35 个模型：DeepSeek（v4-pro、v4.1-flash-1017）/ GLM（5、5.1-5.3 及 flash 系列）/ Kimi（k3、k2.7-code、k2.6）/ GPT（6-astra、5.6 系列）/ Gemini（3.5-flash、3.1-pro）/ MiniMax / Qwen 等；当前已关站",
      experience: "站点已关站，等待恢复",
      caveat: "站点已于 2026-11-02 20:00 关站（据用户提供的消息），恢复时间未知。此前的分组倍率差异（deepseek / kimi-glm 0.2，gpt / gemini 20）等信息为关站前口径，恢复后需全部重新核实。",
      benefits: ["已关站", "等待恢复", "原注册送 2", "原签到 0.7 左右", "原 35 个模型", "原倍率公开"],
      url: "https://ces.ddddai.xyz/sign-up?aff=hlgS",
      tone: "caution",
    },
    {
      archivedAt: "2026-11-22",
      archivedReason: "站点已下线（用户提供），恢复时间未知；已从在线列表下架并移入失效区，恢复后需重新核实。",
      publishedAt: "2026-10-27 00:00",
      addedAt: "2026-10-27",
      updatedAt: "2026-11-22",
      updateNote: "站点已下线，从在线列表下架并移入失效区。",
      kind: "已关站 / 等待恢复",
      name: "Nini-API",
      summary:
        "站点已下线（用户提供），恢复时间未知。此前为付费站，注册进群绑定送 10 刀；分组倍率公开，低价组多为按次计费（deepseek-v4.1-flash、glm-5.2 均 0.015/次）；站方公告 kiro 特价号池已死并已调价。",
      details:
        "站点已下线（用户提供），恢复时间未知。此前信息：站内名称 Nini-API（x1.ninijoker-api.com），New API 程序，额度按人民币（¤）显示。注册为邮箱注册，需邮箱验证，无 GitHub / Linux DO / Telegram 登录；注册进群绑定送 10 刀（用户提供）。模型广场分组倍率公开：Qwen 官方 0.3、anti claude 0.5、ccmax 20x 0.95、deepseek官方 0.3、gemini ultra20x 0.3、glm官方 0.3、gpt pro20x 96攒 0.18、gpt pro20x企业组 0.26、gpt 官切 ×1、gpt 混合池 0.23、gpt 混合池 自营 0.12、gpt 特惠组 0.1、gpt 福利组 0.05、grok heavy 0.15、kimi 官方 0.3、kiro claude 96攒 0.12、kiro claude 正价 0.5。低价组按次计费：deepseek-v4-pro 0.015/次、deepseek-v4.1-flash 0.015/次、glm-5.2 0.03/次、glm-5.3 与 glm-5.3-flash 0.01-0.03/次、kimi-k2.7 与 kimi-k2.6 0.02/次、minimax-m3、qwen3.8-max 等。站方公告：kiro 特价号池已死，已经调价。",
      registration: "站点已下线；原为邮箱注册，需邮箱验证（走邀请链接），注册后进群绑定送 10 刀（用户提供）。",
      signupBonus: "原为注册进群绑定送 10 刀（用户提供）",
      dailyCheckin: "未提供",
      models: "原为低价组按次计费：deepseek-v4-pro 与 v4.1-flash 0.015/次、glm-5.2 0.03/次、glm-5.3 / 5.3-flash 0.01-0.03/次、kimi-k2.7 / k2.6 0.02/次、minimax-m3、qwen3.8-max；另有 Claude / GPT / Gemini / Grok 等分组",
      experience: "站点已下线，等待恢复",
      caveat: "站点已下线（用户提供），恢复时间未知。站方公告 kiro 特价号池已死并已调价，倍率随时可能变，以站内模型广场为准。",
      benefits: ["已下线", "等待恢复", "原注册送 10 刀（进群绑定）", "原低价组按次计费", "原分组倍率公开"],
      url: "https://x1.ninijoker-api.com/sign-up?aff=2856",
      tone: "caution",
    },
    {
      archivedAt: "2026-11-25",
      archivedReason: "站点已下线（用户提供），恢复时间未知；已从在线列表下架并移入失效区，恢复后需重新核实。",
      publishedAt: "2026-11-02 00:00",
      addedAt: "2026-11-02",
      updatedAt: "2026-11-25",
      updateNote: "站点已下线，从在线列表下架并移入失效区。",
      kind: "已关站 / 等待恢复",
      name: "ZOO API",
      summary:
        "站点已下线（用户提供），恢复时间未知。此前为公益站，注册送 0.5、签到 0.1-1；全站 1 元 = 1 🐱 无隐藏倍率，45 个模型按次计费，太子（argon）0.04-0.08/次、3.8 flash 0.01-0.02/次。",
      details:
        "站点已下线（用户提供），恢复时间未知。此前信息：站内名称 ZOO API（zooapi.gfkfqtcx.com），New API 程序，额度按自定义货币 🐱 显示，站方称全站 1:1（1 元 = 1 🐱）无隐藏倍率。邮箱注册，需邮箱验证，无 GitHub / Linux DO / Telegram 登录，无 Turnstile 人机验证；注册送 0.5，每日签到 0.1-1（均为用户提供）。模型广场公开 45 个模型，分 default 与普通按次两组，另有公益折、九五折、七八折、七折、日卡、promo 等分组；按次计费为主：太子（gemini-4-argon）0.04/次（活动价，需邀请 3 人解锁 promo 渠道）或 0.08/次（原价）、gemini-3.8-flash 0.01/次（活动价）或 0.02/次（原价）、claude-opus-4-6~5-5 0.06/次、claude-sonnet-4-6~5-5 0.035/次、deepseek-v4-pro 0.04/次、deepseek-v4.1-flash-1017 0.025/次、gemini-3.1-pro 0.04/次、gemini-2.5-flash 与 flash-lite 0.009/次。官方交流群 QQ 963359239。以上均为下线前的历史信息，恢复后需重新核实。",
      registration: "站点已下线；原为邮箱注册，需邮箱验证（走邀请链接）。",
      signupBonus: "原为 0.5（用户提供）",
      dailyCheckin: "原为 0.1-1（用户提供）",
      models: "原为 45 个模型按次计费：太子 gemini-4-argon 0.04-0.08/次、gemini-3.8-flash 0.01-0.02/次、claude-opus 4-6~5-5 0.06/次、deepseek-v4-pro 0.04/次、deepseek-v4.1-flash 0.025/次、gemini-3.1-pro 0.04/次；当前已下线",
      experience: "站点已下线，等待恢复",
      caveat: "站点已下线（用户提供），恢复时间未知。此前的注册赠送、签到金额、按次价与活动规则均为下线前口径，恢复后需全部重新核实。",
      benefits: ["已下线", "等待恢复", "原注册送 0.5", "原签到 0.1-1", "原 45 个模型", "原按次计费"],
      url: "https://zooapi.gfkfqtcx.com/sign-up?aff=UpPk",
      tone: "caution",
    },
    {
      archivedAt: "2026-11-26",
      archivedReason: "站点更名为风辞云并更换域名至 ezch.xydaim.cn；原 acf.xydaim.cn 已停用，已从在线列表下架并移入失效区。",
      publishedAt: "2026-11-22 00:00",
      addedAt: "2026-11-22",
      updatedAt: "2026-11-26",
      updateNote: "站点更名为风辞云并更换域名至 ezch.xydaim.cn，已从在线列表下架并移入失效区。",
      kind: "已更名 / 见风辞云",
      name: "易辞寻",
      summary:
        "站点已更名为风辞云并更换域名至 ezch.xydaim.cn，原 acf.xydaim.cn 已停用，从在线列表下架并移入失效区。此前为公益站，走邀请链接注册送 4.2、签到 2，gpt-6.2-astra 按次 0.021（均为用户提供）。",
      details:
        "站点已更名并更换域名（用户提供），恢复时间未知。此前信息：站内名称易辞寻（acf.xydaim.cn），页面标题为「辞拙中转站」，New API 程序，额度按人民币显示。邮箱注册，需邮箱验证，无 GitHub / Linux DO / Telegram 登录，无人机验证；走邀请链接注册送 4.2，签到 2（均为用户提供）。用户点名 gpt-6.2-astra 按次 0.021（用户提供）。站方公告：进群领试吃 QQ 群 1135761090；模型广场地址 acf.xydaim.cn/pricing；禁止对接其他中转站、禁止同一 IP 多账号（后果为删除封禁）、禁止破甲本站模型、禁止违法用途。以上均为更名前的历史信息，恢复后需重新核实。",
      registration: "站点已更名并更换域名；原为邮箱注册，需邮箱验证（走邀请链接）。",
      signupBonus: "原为走邀请链接注册送 4.2（用户提供）",
      dailyCheckin: "原为 2（用户提供）",
      models: "原为 gpt-6.2-astra 按次 0.021（用户提供）；当前已更名并更换域名",
      experience: "站点已更名并更换域名，见风辞云",
      caveat: "站点已更名为风辞云并更换域名至 ezch.xydaim.cn（用户提供），原域名 acf.xydaim.cn 已停用，从在线列表下架并移入失效区。此前的注册赠送、签到金额、模型与公告均为更名前口径，恢复或更名后需重新核实。",
      benefits: ["已更名", "见风辞云", "原注册送 4.2", "原签到 2", "原 gpt-6.2-astra 0.021/次"],
      url: "https://acf.xydaim.cn/sign-up?aff=NzsO",
      tone: "caution",
    },
  ],
  entries: [
    {
      publishedAt: "2026-12-30 00:00",
      addedAt: "2026-12-30",
      updatedAt: "2026-12-30",
      updateNote: "新收录：公益站，用 Discord 登录并确认已加入其 Discord 服务器，每 6 分钟可领取 2000 万 tokens、每账号每天最高 2 亿（站方页面）；每日积分 UTC 00:00 重置、已兑换的推荐奖励代币一直有效直至使用；可用 deepseek/deepseek-v4.1-flash-1214-free（均为用户提供）。",
      kind: "公益站 / Discord 登录 / 每 6 分钟领 2000 万 tokens / 每日上限 2 亿",
      name: "outport.site",
      summary: "公益站：用 Discord 登录并确认已加入其 Discord 服务器（站方页面）；每 6 分钟可领取 2000 万 tokens，每账号每天最高 2 亿（站方页面）；每日积分在 UTC 00:00 重置，已兑换的推荐奖励代币一直有效直至使用（用户提供）。可用模型 deepseek/deepseek-v4.1-flash-1214-free（用户提供）；站方页面显示共 35 个模型、一个 API key 通用。",
      details:
        "注册方式（站方页面）：用 Discord 登录（Continue with Discord），并确认已加入其 Discord 服务器（discord.gg/ZT5hgQA8R）；一个 Discord 账号对应一个公网 IP，永久严格执行以防刷号。福利（站方页面）：每 6 分钟可领取 2000 万 tokens，每账号每天最高 2 亿；领取即时到账、无需看广告；邀请好友，好友完成首次领取后邀请人得 5000 万 tokens。用户提供：每日积分在 UTC 00:00 重置，已兑换的推荐奖励代币一直有效直至使用；每日所有密钥最高可领取 2 亿。可用模型 deepseek/deepseek-v4.1-flash-1214-free（用户提供）；站方页面显示共 35 个模型（GLM 7、GPT 5、NVIDIA 4、Recursive 3、Provider 3、Upstage 2），一个 API key 通用。是否有充值或付费入口、额度有效期、速率限制与条款未核实，待确认。",

      registration: "Discord 登录（站方页面：Continue with Discord），需先加入其 Discord 服务器 discord.gg/ZT5hgQA8R 并确认服务器访问；一个 Discord 账号对应一个公网 IP，永久严格执行（站方页面）。走邀请链接注册。",
      signupBonus: "待确认（用户未说明注册赠送；站方页面只写邀请好友得 5000 万 tokens）",
      dailyCheckin: "每 6 分钟可领取 2000 万 tokens，每账号每天最高 2 亿（站方页面）；每日积分 UTC 00:00 重置（用户提供）",
      models: "deepseek/deepseek-v4.1-flash-1214-free（用户提供）；站方页面显示共 35 个模型（GLM 7、GPT 5、NVIDIA 4、Recursive 3、Provider 3、Upstage 2），一个 API key 通用；倍率与完整清单未核实",
      experience: "每 6 分钟领 2000 万 tokens、每日上限 2 亿，领取即时到账、无需看广告（站方页面）；deepseek-v4.1-flash-1214-free 可用（用户提供）",
      caveat: "一个 Discord 账号对应一个公网 IP，站方称永久严格执行以防刷号（站方页面）：同一 IP 下换 Discord 账号注册可能被拒，不要用代理或共享出口反复注册。站方页面有赞助广告位。领取规则、UTC 重置与代币有效期为站方页面或用户提供口径，以站内实际显示为准；是否有充值或付费入口、额度有效期、速率限制与条款未核实。",
      benefits: ["公益站", "Discord 登录", "每 6 分钟领 2000 万 tokens", "每日上限 2 亿", "邀请好友得 5000 万 tokens", "deepseek-v4.1-flash-1214-free"],
      url: "https://outport.site/signup?ref=2f8kUeSdR_o",
      tone: "active",
    },
    {
      publishedAt: "2026-12-30 00:00",
      addedAt: "2026-12-30",
      updatedAt: "2026-12-30",
      updateNote: "新收录：付费站（鸡蛋，展示在公益区），新用户注册获 $0.50 站内余额（站方页面），注册时在「邀请码」填 T42XJG5XKQYM；开了 0.0001 的 gpt；邀请好友可抽最高 $100 永久余额（每天最多领取 100 次、未用机会自动保留），有效好友用付费兑换码充值邀请人最高得 20% 站内余额分成（均为用户提供）。",
      kind: "付费站 / 鸡蛋 / 注册送 $0.50 站内余额 / gpt 倍率 0.0001 / 邀请抽奖最高 $100",
      name: "DJBapi",
      egg: true,
      pricing: "paid",
      summary: "付费站（鸡蛋，展示在公益区）：新用户注册获 $0.50 站内余额（站方页面）；注册时在「邀请码」填写 T42XJG5XKQYM（用户提供）。开了 0.0001 的 gpt（用户提供）。邀请好友可抽最高 $100 永久余额，每天最多领取 100 次、未用机会自动保留；有效好友用付费兑换码充值，邀请人最高得 20% 站内余额分成（均为用户提供）。",
      details:
        "站内名称 DJBapi（djb.400djb.site），注册页标题「注册账号 · DJBapi」（站方页面）。新用户注册获 $0.50 余额（站方页面）。注册方式（站方页面）：邮箱地址 + 6 位邮箱验证码（15 分钟内有效）+ 密码（至少 8 个字符），页面带验证码环节，注册页会动态检查注册状态；邀请码选填，仅注册时可填。站方页面提示：你首次成功调用模型后，邀请人可抽奖 1 次，此后可从你的充值中获得最高 20% 的站内余额奖励。推广文案（用户提供）：注册时在「邀请码」填写 T42XJG5XKQYM；开了 0.0001 的 gpt；邀请好友抽最高 $100 永久余额，每天最多领取 100 次、未用机会自动保留；有效好友用付费兑换码充值，邀请人可获最高 20% 站内余额分成。模型清单、倍率细节、$0.50 余额的使用限制与有效期、抽奖与分成的具体规则未核实，待确认。",

      registration: "邮箱注册：邮箱地址 + 6 位邮箱验证码（15 分钟内有效）+ 密码（至少 8 个字符），页面带验证码（站方页面）；注册时在「邀请码」填写 T42XJG5XKQYM（邀请码选填，仅注册时可填）。",
      signupBonus: "$0.50 站内余额（站方页面：新用户获 $0.50 余额）",
      dailyCheckin: "待确认（用户未说明；站方注册页未提签到）",
      models: "gpt（用户提供：开了 0.0001 的 gpt）；完整清单与倍率未核实",
      experience: "新用户注册 $0.50 站内余额；gpt 倍率 0.0001；邀请抽奖最高 $100 永久余额、每天最多领 100 次；好友付费兑换码充值最高 20% 分成（均为用户提供）",
      caveat: "按鸡蛋对待：只薅注册送的 $0.50 站内余额，付费体验没验证过，充值请谨慎。注册赠送、0.0001 的 gpt、抽奖与分成规则均为用户提供或站方页面口径，以站内实际显示为准；模型清单、倍率细节、余额使用限制与有效期、抽奖与分成细则未核实。邀请码 T42XJG5XKQYM 只在注册时可填。",
      benefits: ["付费站（鸡蛋）", "注册送 $0.50 站内余额", "gpt 倍率 0.0001", "邀请码 T42XJG5XKQYM", "邀请抽奖最高 $100 永久余额", "好友充值最高 20% 分成"],
      url: "https://djb.400djb.site/register",
      tone: "active",
    },
    {
      publishedAt: "2026-12-30 00:00",
      addedAt: "2026-12-30",
      updatedAt: "2026-12-30",
      updateNote: "新收录：付费站（鸡蛋，展示在公益区），注册页左下角有每天领 1 亿 token 的 ds（DeepSeek）活动；不能开代理访问（均为用户提供）。",
      kind: "付费站 / 鸡蛋 / 每天领 1 亿 token（ds） / 不能开代理访问",
      name: "mz.rqez.cn",
      egg: true,
      pricing: "paid",
      summary: "付费站（鸡蛋，展示在公益区）：注册页左下角有每天领 1 亿 token 的 ds（DeepSeek）活动（用户提供）。不能开代理访问（用户提供），打开注册页前先关掉代理。站内名称、模型清单与倍率未核实。",
      details:
        "注册页左下角有每天领 1 亿 token 的 ds（DeepSeek）活动（用户提供）。不能开代理访问（用户提供），需要关掉代理直连才能打开注册页。站内名称、注册方式细节、是否需要邮箱验证、模型清单与倍率、token 有效期均未核实，待确认（站点限制代理访问，未抓取页面核对）。",

      registration: "网页注册（走邀请链接）；注册页左下角有每天领 1 亿 token 的 ds 活动入口（用户提供）。不能开代理访问（用户提供），请关闭代理后直连打开。",
      signupBonus: "待确认（用户未说明注册赠送；已知活动是每天领 1 亿 token）",
      dailyCheckin: "每天领 1 亿 token（ds / DeepSeek），活动入口在注册页左下角（用户提供）",
      models: "ds（DeepSeek）（用户提供）；完整清单与倍率未核实",
      experience: "注册页左下角每天领 1 亿 token 的 ds 活动；不能开代理访问（均为用户提供）",
      caveat: "按鸡蛋对待：只薅每天领的免费 token，付费体验没验证过，充值请谨慎。不能开代理访问（用户提供）：打开注册页前先关代理，直连访问。每天 1 亿 token 的活动规则、领取方式与额度有效期均为用户提供口径，以站内实际显示为准；站内名称、模型清单与倍率未核实。",
      benefits: ["付费站（鸡蛋）", "每天领 1 亿 token（ds）", "活动入口在注册页左下角", "注意：不能开代理访问"],
      url: "https://mz.rqez.cn/register?aff=2CD3NNQEE27C",
      tone: "active",
    },
    {
      publishedAt: "2026-12-30 00:00",
      addedAt: "2026-12-30",
      updatedAt: "2026-12-30",
      updateNote: "新收录：公益站，注册即得 $10，首次成功调用任意模型再 +$10；累计消费满 $5 再 +$10，满 $10 / $30 / $100 / $300 再 +$10 / +$20 / +$40 / +$80；每天签到 $0.5 起、第 7 天 $1.1，满勤 7 天 +$3、连续满 30 天一次性 +$10；每周有过调用 +$2（均为用户提供；用户说明该站是免费的公益站）。",
      kind: "公益站 / 注册 $10 + 首调 $10 / 消费满额分档再送 / 签到 $0.5 起",
      name: "API福利站",
      summary: "公益站：注册即得 $10，首次成功调用任意模型再 +$10；累计消费满 $5 再 +$10，满 $10 / $30 / $100 / $300 再 +$10 / +$20 / +$40 / +$80；每天签到 $0.5 起、第 7 天 $1.1，满勤 7 天 +$3、连续满 30 天一次性 +$10；每周有过调用 +$2（均为用户提供，单位按美元额度计）。模型清单与倍率未核实。",
      details:
        "站内名称 API福利站（apixu.online），OpenAI 兼容接入地址 https://apixu.online/v1（站方页面）。福利（均为用户提供，单位按美元额度计）：注册即得 $10；首次成功调用任意模型再 +$10；累计消费满 $5 再 +$10，累计消费满 $10 / $30 / $100 / $300 分别再 +$10 / +$20 / +$40 / +$80；每天签到 $0.5 起，第 7 天 $1.1，满勤 7 天 +$3，连续满 30 天一次性 +$10；每周有过调用 +$2。注册条件（站方页面当前配置）：注册开放，无需邮箱验证、无人机验证，邮箱后缀需在白名单内（QQ / 163 / Gmail / Outlook / edu.cn 等），不支持密码找回。模型清单、倍率、额度有效期，以及消费满额赠送是否要求真实充值未核实，待确认。",

      registration: "网页注册（走邀请链接）；注册开放，无需邮箱验证与人机验证，邮箱后缀需在白名单内（QQ / 163 / Gmail / Outlook / edu.cn 等）（站方页面当前配置）。",
      signupBonus: "注册即得 $10，首次成功调用任意模型再 +$10；累计消费满 $5 再 +$10，满 $10 / $30 / $100 / $300 再 +$10 / +$20 / +$40 / +$80（用户提供）",
      dailyCheckin: "每天签到 $0.5 起，第 7 天 $1.1；满勤 7 天 +$3，连续满 30 天一次性 +$10；每周有过调用 +$2（用户提供）",
      models: "待确认（用户未说明；站方页面只显示 OpenAI 兼容接入，完整清单与倍率未核实）",
      experience: "注册 $10 + 首次调用再 +$10，消费满额分档再送；签到 $0.5 起，满勤 7 天与连续 30 天另有奖励，每周调用 +$2（均为用户提供）",
      caveat: "用户说明这是免费的公益站（用户提供）。赠送金额、档位与签到规则均为用户提供，以站内实际发放为准；模型清单、倍率、额度有效期，以及消费满额赠送是否要求真实充值均未核实。",
      benefits: ["公益站", "注册即得 $10", "首次调用再 +$10", "消费满 $5 / $10 / $30 / $100 / $300 分档再送", "签到 $0.5 起（第 7 天 $1.1）", "满勤 7 天 +$3、连续 30 天 +$10", "每周调用 +$2"],
      url: "https://apixu.online/register?aff=WLLXXJ7N99KR",
      tone: "active",
    },
    {
      publishedAt: "2026-12-25 00:00",
      addedAt: "2026-12-25",
      updatedAt: "2026-12-25",
      updateNote: "新收录：付费站（鸡蛋，展示在公益区），走邀请注册给 10 国模 + 10 元 gpt-6.2-sol；每日签到给几元（用户实测今日 9 元）；进群再给 10 元（均为用户提供）。",
      kind: "付费站 / 鸡蛋 / 注册送 10 国模 + 10 元 6.2sol / 签到约几元 / 进群 10 元",
      name: "Agentied Free",
      egg: true,
      pricing: "paid",
      summary: "付费站（鸡蛋，展示在公益区）：走邀请链接注册给 10 国模 + 10 元 gpt-6.2-sol（用户提供）；每日签到给几元钱，用户实测今日签到给 9 元；进群再给 10 元（用户提供，站方页面 QQ 群 871964362）。",
      details:
        "站内名称 Agentied Free（free.agentied.top）。走邀请链接注册给 10 国模额度 + 10 元 gpt-6.2-sol 额度（用户提供）；每日签到给几元钱，用户实测今日签到到账 9 元；进群再给 10 元（用户提供；群号取自站方页面：QQ 群 871964362，是否为同一福利群未核实）。注册方式、签到金额是否浮动、模型清单与倍率未核实，待确认。",

      registration: "网页注册（走邀请链接，注册给 10 国模 + 10 元 6.2sol）；进 QQ 群 871964362 再给 10 元（用户提供，群号站方页面）。",
      signupBonus: "10 元国模额度 + 10 元 gpt-6.2-sol 额度（用户提供）；进群再给 10 元（用户提供）",
      dailyCheckin: "每日签到给几元钱，用户实测今日到账 9 元（金额是否浮动未核实）",
      models: "国模、gpt-6.2-sol（用户提供）；完整清单与倍率未核实",
      experience: "邀请注册送 10 国模 + 10 元 6.2sol；每日签到约几元（今日实测 9 元）；进群 10 元（均为用户提供）",
      caveat: "按鸡蛋对待：只薅注册、签到和进群送的免费额度，付费体验没验证过，充值请谨慎。注册赠送、进群奖励与签到金额（今日实测 9 元）均为用户提供或用户实测，以站内和群内实际发放为准；签到金额是否浮动、模型清单与倍率未核实。",
      benefits: ["付费站（鸡蛋）", "注册送 10 国模 + 10 元 6.2sol", "每日签到约几元（实测 9 元）", "进群再给 10 元", "QQ 群 871964362"],
      url: "https://free.agentied.top/?aff=ySEo",
      tone: "active",
    },
    {
      publishedAt: "2026-12-25 00:00",
      addedAt: "2026-12-25",
      updatedAt: "2026-12-30",
      updateNote: "注册方式已更新：需使用注册满 180 天的 GitHub 账号，再用站方规定的邮箱账号或正规的海外教育邮箱注册（用户提供）；此前口径为 QQ 注册。",
      kind: "付费站 / 鸡蛋 / GitHub 满 180 天 + 规定邮箱或海外教育邮箱 / 无限量 gpt-6.3-astra 编程算力 / 卖数据蒸馏站",
      name: "Pirten 开发者计划",
      egg: true,
      pricing: "paid",
      summary: "付费站（鸡蛋，展示在公益区）：注册方式已更新，需使用注册满 180 天的 GitHub 账号，再用站方规定的邮箱账号或正规的海外教育邮箱注册（用户提供）。免费使用 gpt-6.3-astra 编程算力，用户称无限量；支持 Responses 协议，可一键配好 Codex CLI（均为用户提供）。用户提醒这是卖数据的蒸馏站，谨慎喂数据（用户提供）。",
      details:
        "站内名称 Pirten 开发者计划（free.pirten.com）。免费的编程算力站：无限量免费使用 gpt-6.3-astra 编程算力，支持 Responses 协议，可一键配好 Codex CLI，用户称跑真实多轮开发项目体验很顺（均为用户提供、主观体验）。注册方式（用户提供，已更新）：需使用注册满 180 天的 GitHub 账号，再用站方规定的邮箱账号或正规的海外教育邮箱注册；站方规定的邮箱具体是哪些未说明，待确认；此前口径为 QQ 注册。走邀请链接注册后需开启编程对话（用户提供）。用户提醒：这是卖数据的蒸馏站，对话数据可能被用于蒸馏/售卖（用户提供）。赠送额度、签到、速率限制与条款未核实，待确认。",

      registration: "需使用注册满 180 天的 GitHub 账号，再用站方规定的邮箱账号或正规的海外教育邮箱注册（用户提供；站方规定的邮箱具体范围未说明，待确认）；走邀请链接注册后，需要开启编程对话才算上车（用户提供）。",
      signupBonus: "待确认（用户未说明赠送额度；用户称 gpt-6.3-astra 编程算力无限量免费）",
      dailyCheckin: "待确认（用户未说明）",
      models: "gpt-6.3-astra 编程算力（用户提供）；支持 Responses 协议、可一键配 Codex CLI；其他模型与速率限制未核实",
      experience: "无限量免费 gpt-6.3-astra 编程算力，支持 Responses 协议与一键配 Codex CLI，多轮开发体验顺畅（均为用户提供）",
      caveat: "用户提醒这是卖数据的蒸馏站（用户提供）：对话数据可能被拿去蒸馏或售卖，不要喂敏感代码、密钥和隐私信息，只当免费薅算力用。注册需 GitHub 账号满 180 天，并使用站方规定的邮箱账号或正规的海外教育邮箱（用户提供），规定的邮箱范围未说明。无限量免费、模型、速率与体验均为用户提供或主观感受，未核实；服务条款与数据用途未确认。",
      benefits: ["付费站（鸡蛋）", "GitHub 账号需满 180 天", "规定邮箱或正规海外教育邮箱注册", "gpt-6.3-astra 编程算力", "Responses 协议", "一键配 Codex CLI", "注意：卖数据蒸馏站"],
      url: "https://free.pirten.com/?ref=YM45N923",
      tone: "active",
    },
    {
      publishedAt: "2026-12-22 00:00",
      addedAt: "2026-12-22",
      updatedAt: "2026-12-22",
      updateNote: "新收录：付费站（鸡蛋，展示在公益区），注册送 100，模型 ds / kimi / glm，可破甲（均为用户提供）。",
      kind: "付费站 / 鸡蛋 / 注册送 100 / ds·kimi·glm 可破甲",
      name: "浩然AI",
      egg: true,
      pricing: "paid",
      summary: "付费站（鸡蛋，展示在公益区）：注册送 100 额度，模型有 ds、kimi、glm，可破甲（均为用户提供）。",
      details:
        "站内名称浩然AI（sub1.12300.top）。注册送 100 额度，可破甲；模型有 ds、kimi、glm（均为用户提供）。注册方式、签到、完整模型清单、分组倍率与货币单位未核实，待确认。",

      registration: "网页注册（走邀请链接）。",
      signupBonus: "100（用户提供）",
      dailyCheckin: "待确认（用户未说明）",
      models: "ds、kimi、glm，可破甲（用户提供）；完整清单与倍率未核实",
      experience: "注册送 100；ds / kimi / glm 可破甲（均为用户提供）",
      caveat: "按鸡蛋对待：只薅注册送的免费额度，付费体验没验证过，充值请谨慎。注册赠送、可用模型与「可破甲」均为用户提供，以站内实际显示为准；注册方式、签到、完整模型清单与货币单位未核实。",
      benefits: ["付费站（鸡蛋）", "注册送 100", "ds / kimi / glm", "可破甲"],
      url: "https://sub1.12300.top/register?aff=9J9SAEX3BSCX",
      tone: "active",
    },
    {
      publishedAt: "2026-12-22 00:00",
      addedAt: "2026-12-22",
      updatedAt: "2026-12-24",
      updateNote: "已换新域名 hollowapi.cv（原 hollow.kz.ci），12-24 核对注册开放；21 号刚开站，目前只开放 gpt，后续有 OpenAI / Claude / Gemini / DeepSeek / Qwen / Kimi / MiniMax / Meta / 腾讯等模型（均为用户提供）。",
      kind: "付费站 / 鸡蛋 / 注册送 $500 / 已换域名 hollowapi.cv / 目前仅 gpt",
      name: "Hollow API",
      egg: true,
      pricing: "paid",
      summary: "付费站（鸡蛋，展示在公益区）：已换新域名 hollowapi.cv，12-24 核对注册开放（用户提供）。注册并验证 TG 得 $500，走邀请链接额外 +$25（用户提供）。21 号刚开站，目前只开放 gpt；规划模型有 OpenAI、Claude、Gemini、DeepSeek、Qwen、Kimi、MiniMax、Meta、腾讯等（均为用户提供）。",
      details:
        "站内名称 Hollow API（hollowapi.cv，原域名 hollow.kz.ci 已换）。12-24 核对：已换新域名、注册开放；21 号刚开站（用户提供）。注册并验证 TG 得 $500，走邀请链接额外 +$25（用户提供）。目前只开放 gpt（此前用户提到 gpt-6.2-sol、gpt-6.1-sol）；后续将有 OpenAI、Claude、Gemini、DeepSeek、Qwen、Kimi、MiniMax、Meta、腾讯等模型（均为用户提供）。分组倍率、签到与额度有效期未核实，待确认。",

      registration: "网页注册（走邀请链接）；注册后需验证 TG 才能拿到 $500（用户提供）。",
      signupBonus: "$500（注册并验证 TG），走邀请额外 +$25（均用户提供）",
      dailyCheckin: "待确认（用户未说明）",
      models: "目前只开放 gpt（用户提供；此前提到 gpt-6.2-sol、gpt-6.1-sol）；规划有 OpenAI、Claude、Gemini、DeepSeek、Qwen、Kimi、MiniMax、Meta、腾讯等；倍率与完整清单未核实",
      experience: "注册 + 验证 TG 得 $500；走邀请再 +$25；21 号开站，目前只有 gpt（均为用户提供）",
      caveat: "按鸡蛋对待：只薅注册与 TG 验证送的免费额度，付费体验没验证过，充值请谨慎。域名已从 hollow.kz.ci 换成 hollowapi.cv（用户 12-24 核对），别访问旧域名。$500、+$25、开站时间与模型范围均为用户提供，以站内实际为准；签到、倍率与额度有效期未核实。",
      benefits: ["付费站（鸡蛋）", "注册+验证 TG 送 $500", "邀请额外 +$25", "新域名 hollowapi.cv", "目前仅 gpt"],
      url: "https://hollowapi.cv/sign-up?aff=Vy2t",
      tone: "active",
    },
    {
      publishedAt: "2026-12-22 00:00",
      addedAt: "2026-12-22",
      updatedAt: "2026-12-22",
      updateNote: "新收录：付费站（鸡蛋，展示在公益区），注册给 10、进群再给 5，签到每天从 1 递增到 7，邀请 38（被邀请人用满 2 才到账）；有 GPT 与 DS 分组（均为用户提供）。",
      kind: "付费站 / 鸡蛋 / 注册 10 + 进群 5 / 签到 1→7 递增 / 邀请 38",
      name: "羊驼中转站",
      egg: true,
      pricing: "paid",
      summary: "付费站（鸡蛋，展示在公益区）：注册给 10，进群再给 5，签到每天从 1 递增到 7；邀请 38，需被邀请人用满 2 才到账（均为用户提供，单位未注明）。有 GPT 与 DS（DeepSeek）分组（用户提供）。平台会定期删除 0 调用记录的账号（用户提供）。",
      details:
        "站内名称羊驼中转站（a.yt8.top），页面标题「羊驼中转站 - AI API Gateway」。注册给 10，进群再给 5，签到每天从 1 递增到 7；邀请 38，需被邀请人用满 2 才到账（均为用户提供，单位未注明，进群指哪个群、群号未说明）。有 GPT 与 DS（DeepSeek）分组（用户提供）。平台会定期删除 0 调用记录的账号（用户提供），注册后记得至少调用几次。注册方式、模型清单、分组倍率与签到规则细节未核实，待确认。",

      registration: "网页注册（走邀请链接）；进群再给 5（用户提供，群号未说明）。",
      signupBonus: "10，进群再给 5（用户提供；单位未注明）",
      dailyCheckin: "每天从 1 递增到 7（用户提供）",
      models: "有 GPT 与 DS（DeepSeek）分组（用户提供）；完整清单与倍率未核实",
      experience: "注册给 10、进群再给 5，签到每天递增到 7；邀请 38 需被邀请人用满 2 才到账（均为用户提供）",
      caveat: "按鸡蛋对待：只薅注册、进群与签到的免费额度，付费体验没验证过，充值请谨慎。平台会定期删除 0 调用记录的账号（用户提供），注册后记得调用几次，否则可能被清号。注册赠送、进群奖励、签到递增与邀请 38 均为用户提供、单位未注明，以站内和群内实际发放为准；模型清单与倍率未核实。",
      benefits: ["付费站（鸡蛋）", "注册 10", "进群再给 5", "签到 1→7 递增", "邀请 38", "GPT / DS 分组"],
      url: "https://a.yt8.top/register?aff=4PFD3EDTZWH4",
      tone: "active",
    },
    {
      publishedAt: "2026-12-18 00:00",
      addedAt: "2026-12-18",
      updatedAt: "2026-12-18",
      updateNote: "新收录：支付宝登录领一个月免费 Coding Plan（1000 Credits，填邀请码再送 2000），有 DeepSeek V4.1 Flash 1214 / GLM 5.4 / Kimi K3.1 Pro（均为用户提供）。",
      kind: "付费站 / 鸡蛋 / 1 个月免费 Coding Plan / 1000 Credits",
      name: "蚂蚁数科 MaaS",
      egg: true,
      pricing: "paid",
      summary: "付费站（鸡蛋，展示在公益区）：蚂蚁数科官方 MaaS 平台，只需支付宝登录即可，可领一个月免费 Coding Plan，含 1000 Credits，填邀请码再送 2000（均为用户提供）。有 DeepSeek V4.1 Flash 1214（用户实测平均约 200 tok/s）、GLM 5.4、Kimi K3.1 Pro（用户提供）。",
      details:
        "站内名称 DTMaaS（蚂蚁数科 MaaS，maas.antdigital.com；邀请链接 /invite/3H4RHFG2）。只需支付宝登录即可注册（用户提供）；可领一个月免费 Coding Plan，含 1000 Credits，填邀请码再送 2000 Credits；领取路径：注册成功后左侧「我的订阅」→ 找到免费版 → 领取（均为用户提供）。模型有 DeepSeek V4.1 Flash 1214（用户实测平均约 200 tok/s）、GLM 5.4、Kimi K3.1 Pro（用户提供）。用户称可直接接入自己的 Agent 使用、暂未发现限制（用户主观判断，未核实）。Credits 计价、免费版到期后是否收费、官方限流与条款未核实，待确认。",

      registration: "支付宝登录即可（用户提供），无需其他注册资料；走邀请链接，填邀请码 3H4RHFG2 再送 2000 Credits。",
      signupBonus: "1000 Credits，填邀请码再送 2000（用户提供）",
      dailyCheckin: "待确认（用户未说明）",
      models: "DeepSeek V4.1 Flash 1214（用户实测平均约 200 tok/s）、GLM 5.4、Kimi K3.1 Pro（均为用户提供）；完整清单与倍率未核实",
      experience: "支付宝登录 → 左侧「我的订阅」→ 免费版领取：一个月 Coding Plan、1000 Credits，填邀请码再送 2000；可接入自己的 Agent（均为用户提供）",
      caveat: "按鸡蛋对待：这是蚂蚁数科官方的 MaaS 平台，免费版只有一个月的 Coding Plan 试用，到期后是否收费、Credits 如何计价均未核实，不要当成长期公益站。「可直接接入 Agent、没有限制」是用户的主观判断，官方限流与条款未核实；200 tok/s 为用户实测。",
      benefits: ["付费站（鸡蛋）", "支付宝登录", "1 个月免费 Coding Plan", "1000 Credits", "邀请码再送 2000", "DeepSeek V4.1 Flash 1214", "GLM 5.4 / Kimi K3.1 Pro"],
      url: "https://maas.antdigital.com/invite/3H4RHFG2",
      tone: "active",
    },
    {
      publishedAt: "2026-12-18 00:00",
      addedAt: "2026-12-18",
      updatedAt: "2026-12-18",
      updateNote: "新收录：付费站（鸡蛋，展示在公益区），进 QQ 群 773605855 绑定邮箱领 111 额度，有 gpt-6.3-astra、倍率 1.25（均为用户提供）。",
      kind: "付费站 / 鸡蛋 / 进群绑定邮箱领 111 / gpt-6.3-astra 1.25",
      name: "GptHelp",
      egg: true,
      pricing: "paid",
      summary: "付费站（鸡蛋，展示在公益区），进 QQ 群 773605855 绑定邮箱领 111 额度（用户提供，按美元额度计）。有 gpt-6.3-astra，倍率 1.25（均为用户提供）。",
      details:
        "站内名称 GptHelp（gpthelp.live），页面标题「GptHelp - AI API Gateway」，站点为前端单页应用，价格接口未公开。进 QQ 群 773605855 绑定邮箱领 111 额度（用户提供，按美元额度计）；有 gpt-6.3-astra，倍率 1.25（均为用户提供）。注册方式、签到、其他模型清单、额度有效期与是否需充值未核实，待确认。",

      registration: "网页注册（走邀请链接）；注册后进 QQ 群 773605855 绑定邮箱领 111 额度（用户提供）。",
      signupBonus: "进群绑定邮箱领 111（用户提供，按美元额度计）",
      dailyCheckin: "待确认（用户未说明）",
      models: "gpt-6.3-astra，倍率 1.25（均为用户提供）；其他模型清单与分组倍率未核实",
      experience: "进 QQ 群 773605855 绑定邮箱领 111 额度；有 gpt-6.3-astra，倍率 1.25（均为用户提供）",
      caveat: "按鸡蛋对待：只薅进群绑定的免费额度，付费体验没验证过，充值请谨慎。111 额度与 gpt-6.3-astra 倍率 1.25 均为用户提供，以站内和群内实际发放为准；注册方式、签到与其他模型未核实。站点是前端单页应用，价格接口未公开。",
      benefits: ["付费站（鸡蛋）", "鸡蛋福利", "进群绑定邮箱领 111", "gpt-6.3-astra", "倍率 1.25"],
      url: "https://gpthelp.live/register?aff=UASJLDGT74JG",
      tone: "active",
    },
    {
      publishedAt: "2026-12-18 00:00",
      addedAt: "2026-12-18",
      updatedAt: "2026-12-18",
      updateNote: "新收录：两个自助注册 muse.ai 账号的入口（用户提供）。",
      kind: "公益站 / 自助注册 muse.ai 账号",
      name: "Muse 自助注册",
      summary: "两个自助注册 muse.ai 账号的入口（用户提供）：填邮箱收 6 位验证码即可，注册完成后用该邮箱在 muse.ai 登录。邮箱仅支持 Gmail / Outlook / Hotmail / 163 / 126 / QQ（站方页面）。",
      details:
        "两个自助注册入口（用户提供）：https://zhuce.baihui0314.com 与 https://musezc.baihui0314.com。流程（站方页面）：排队进注册通道 → 填邮箱 → 收到 6 位验证码后提交，注册完成后直接用该邮箱在 muse.ai 登录；邮箱仅支持 Gmail、Outlook、Hotmail、163、126、QQ。站点会不定时关站维护，维护期间暂停新注册；页面旁有公开聊天室和邀请码墙。muse.ai 侧的赠送额度、可用模型与是否收费未核实，待确认。",

      registration: "网页自助注册：排队进通道 → 填邮箱 → 填 6 位验证码；邮箱仅支持 Gmail / Outlook / Hotmail / 163 / 126 / QQ（站方页面）。",
      signupBonus: "待确认（muse.ai 侧的赠送额度未说明）",
      dailyCheckin: "不适用（自助注册入口，无签到）",
      models: "待确认（muse.ai 可用模型未说明）",
      experience: "两个自助注册入口，填邮箱 + 6 位验证码即可；注册完用该邮箱登录 muse.ai",
      caveat: "自助注册入口为用户提供，注册流程与邮箱白名单来自站方页面；站点会不定时关站维护，维护时暂停新注册。muse.ai 侧的赠送额度、可用模型与收费情况未核实，请以 muse.ai 站内实际显示为准。",
      benefits: ["公益/免费入口", "两个自助注册网址", "邮箱 + 6 位验证码", "限 Gmail / Outlook / 163 / 126 / QQ"],
      url: "https://zhuce.baihui0314.com",
      altUrl: "https://musezc.baihui0314.com/",
      altLabel: "第二个注册入口",
      tone: "active",
    },
    {
      publishedAt: "2026-12-16 00:00",
      addedAt: "2026-12-16",
      updatedAt: "2026-12-16",
      updateNote: "注册不定时开放，改回开放注册状态（用户提供），平时可以多试。",
      kind: "公益站 / 注册不定时开放 / 注册送 15 / 签到随机 1-25",
      name: "OpenAstra",
      summary: "公益站，注册不定时开放（用户提供），没开就隔段时间再试。注册送 15，签到额度随机 1-25（均为用户提供，单位未注明）。",
      details:
        "站内域名 openastra.cloud（用户提供注册链接）。注册不定时开放（用户提供），遇到关闭或打不开属正常，隔段时间再试即可。注册送 15，签到额度随机 1-25（均为用户提供，单位未注明）。注册方式、模型清单、倍率与签到细则未核实，待确认。",

      registration: "注册不定时开放（用户提供），没开就过段时间再试；走邀请链接。",
      signupBonus: "15（用户提供；单位未注明）",
      dailyCheckin: "随机 1-25（用户提供）",
      models: "待确认（用户未说明）；完整清单与倍率未核实",
      experience: "注册不定时开放，平时可以多试；注册送 15、签到额度随机 1-25（均为用户提供）",
      caveat: "注册不定时开放（用户提供），遇到关闭属正常，过段时间再看。注册赠送 15 与签到随机 1-25 为用户提供、单位未注明，以站内实际显示为准；模型清单与倍率未核实。",
      benefits: ["公益站", "注册不定时开放", "注册送 15", "签到随机 1-25"],
      url: "https://www.openastra.cloud/sign-up?aff=K6Zh",
      tone: "active",
    },
    {
      publishedAt: "2026-12-16 00:00",
      addedAt: "2026-12-16",
      updatedAt: "2026-12-16",
      kind: "注册送 130 元 token / 可用 DS 1214",
      name: "Sophteam",
      egg: true,
      pricing: "paid",
      summary: "注册就送 130 元 token：走邀请链接双方各得 30，不用邀请只有 100、没有那 30（用户提供）。一定使用手机号注册，邮箱注册也没有 30（用户提供）。可以用 DS 1214，API 领 KEY 页面 https://www.sophnet.com/organization/overview（用户提供）。",
      details:
        "站内名称 Sophteam（sophteam.sophnet.com），页面描述「分组聊天、人与 Agent 协作、任务与文件、智能体管理」（站方页面）。注册就送 130 元 token：使用邀请链接注册双方各得 30，不使用邀请只有 100、没有送的 30；一定使用手机号注册，邮箱注册也没有 30（均为用户提供）。可以用 DS 1214，API 领 KEY 页面 https://www.sophnet.com/organization/overview（用户提供）。注册方式（手机号之外）、模型清单、倍率、额度有效期与后续是否需充值未核实，待确认。",

      registration: "必须使用手机号注册（用户提供）；邮箱注册拿不到邀请的 30（用户提供）；走邀请链接。",
      signupBonus: "130 元 token（走邀请，用户提供；含 30 邀请奖励）；不用邀请只有 100",
      dailyCheckin: "待确认",
      models: "DS 1214（用户提供）；完整清单与倍率未核实",
      experience: "注册送 130 元 token（邀请双方各得 30，不用邀请只有 100）；一定使用手机号，邮箱注册没有 30；可用 DS 1214，API 领 KEY 页面 https://www.sophnet.com/organization/overview（均为用户提供）",
      caveat: "只薅注册赠送与邀请奖励等免费额度，付费体验未验证，充值请谨慎。注册赠送与邀请奖励为用户提供，以站内实际显示为准；必须手机号注册，邮箱注册没有邀请的 30。模型清单、倍率与额度有效期未核实。",
      benefits: ["注册送 130 元 token", "邀请双方各得 30", "必须手机号注册", "可用 DS 1214", "API 领 KEY：sophnet.com/organization/overview"],
      url: "https://sophteam.sophnet.com/?invite=UVGKMT",
      tone: "active",
    },
    {
      publishedAt: "2026-12-15 00:00",
      addedAt: "2026-12-15",
      updatedAt: "2026-12-15",
      updateNote: "新收录：领 3 万积分（对话 6 次 10000 光子 + 学术写作 20000 光子），送一个月会员，可 API 调用 DS4.1F1214（均为用户提供）。",
      kind: "领 3 万积分 / 可 API 调用 DS4.1F1214",
      name: "玻尔科学空间",
      egg: true,
      pricing: "paid",
      summary: "领 3 万积分（光子）（用户提供）：对话 6 次最高得 10000 光子、点一下【左边学术】写作得 20000 光子，送一个月会员；邀请对话 6 次各得 10000 光子，邀请光子有效期 90 天（均为用户提供）。可 API 调用 DS4.1F1214 模型，API 领 KEY 页面 https://coding-plan.dp.tech/（用户提供）。",
      details:
        "站内名称玻尔科学空间（bohrium.com；邀请链接 l.dp-lib.com 跳转 www.bohrium.com/bohrscience/invite，站方页面），邀请页标题「邀请好友一起做科研」。新用户活动（用户提供）：对话 6 次最高得 10000 光子（积分），记得对话 6 次才能拿到 10000 光子；送一个月会员；点一下【左边学术】写作得 20000 光子；邀请对话 6 次各得 10000 光子，邀请光子有效期 90 天。可 API 调用 DS4.1F1214 模型，API 调用领 KEY 页面 https://coding-plan.dp.tech/（标题「模型网关 · Bohrium」，站方页面）。邀请页文案（站方页面）：双方最高各得 10000 光子，受邀后完成 1 次有效对话各得 5000，7 天内累计 6 次再各得 5000。注册方式、模型清单、倍率与光子计价未核实，待确认。",

      registration: "待确认（用户未说明注册方式）；走邀请链接。",
      signupBonus: "待确认",
      dailyCheckin: "待确认",
      models: "DS4.1F1214（用户提供，可 API 调用）；完整清单与倍率未核实",
      experience: "对话 6 次最高得 10000 光子（记得对话 6 次才能拿到）；送一个月会员；点一下【左边学术】写作得 20000 光子；邀请对话 6 次各得 10000 光子，邀请光子有效期 90 天；可 API 调用 DS4.1F1214，领 KEY 页面 https://coding-plan.dp.tech/（均为用户提供）",
      caveat: "只薅活动赠送的免费光子，付费体验未验证，充值请谨慎。活动奖励（对话 6 次 10000 光子、学术写作 20000 光子、送一个月会员、邀请各 10000 光子）为用户提供，以站内实际显示为准；邀请光子有效期 90 天。注册方式、模型清单与倍率未核实。",
      benefits: ["领 3 万积分", "对话 6 次得 10000 光子", "学术写作得 20000 光子", "送一个月会员", "可 API 调用 DS4.1F1214"],
      url: "https://l.dp-lib.com/8yfb2Tcm",
      tone: "active",
    },
    {
      publishedAt: "2026-12-14 00:00",
      addedAt: "2026-12-14",
      updatedAt: "2026-12-14",
      updateNote: "新收录：公益站（原域名 agi.zyxzy.top，已换至 api.duduplus.cv），绑定 TG 送 100 额度，目前只有国模（均为用户提供）。",
      kind: "公益站 / 绑定 TG 送 100 额度 / 目前只有国模",
      name: "AGI 公益站",
      summary: "公益站，已换域名至 api.duduplus.cv（原 agi.zyxzy.top，用户提供）。绑定 TG 送 100 额度（用户提供）。目前只有国模（用户提供）。邮箱注册，需邮箱验证；支付入口关闭（站方页面）。",
      details:
        "站内名称 AGI（api.duduplus.cv；原域名 agi.zyxzy.top，已更换，用户提供），Sub2API 程序。绑定 TG 送 100 额度（用户提供）：TG 群 https://t.me/+PunrWW9FypYwNmIx。目前只有国模（用户提供）。公开配置（站方页面）：注册开启、邮箱注册需验证、无 Turnstile、无 GitHub / Linux DO 等第三方登录、支付入口关闭；副标题「防失联https://t.me/iosiosai」，联系方式 TG https://t.me/iosiosa；接入地址 https://api.duduplus.cv；低余额提示跳转 https://yun.zyxzy.top。模型清单、签到与倍率未核实，待确认。",

      registration: "邮箱注册，需邮箱验证（站方页面）；走邀请链接。绑定 TG 送 100 额度（用户提供）。",
      signupBonus: "绑定 TG 送 100 额度（用户提供）",
      dailyCheckin: "待确认",
      models: "目前只有国模（用户提供）；完整清单未核实",
      experience: "绑定 TG 送 100 额度；目前只有国模（均为用户提供）",
      caveat: "绑定 TG 送 100 额度与「目前只有国模」为用户提供，以站内实际显示为准；原域名已由 agi.zyxzy.top 换至 api.duduplus.cv（用户提供）。模型清单、倍率与签到未核实。",
      benefits: ["公益站", "绑定 TG 送 100 额度", "目前只有国模", "邮箱注册"],
      url: "https://api.duduplus.cv/register?aff=RWL4HDMD48G4",
      tone: "active",
    },
    {
      publishedAt: "2026-12-14 00:00",
      addedAt: "2026-12-14",
      updatedAt: "2026-12-15",
      updateNote: "补充注册路径：需从 zx 社区（www.12zx.net）注册，推荐第三方注册以便签到；之后用 zx 社区第三方登录在 api.12zx.net 绑定；额度与兑换在 www.12zx.net/products/exchange（用户提供）。",
      kind: "公益站 / 签到送 600 / 只有 6.3",
      name: "12ZX API公益站",
      summary: "公益站，签到送 600（用户提供）。目前只有 6.3（用户提供）。需从 www.12zx.net 注册（推荐第三方注册以便签到），之后用 zx 社区第三方登录在 api.12zx.net 绑定；额度与兑换在 www.12zx.net/products/exchange（均为用户提供）。",
      details:
        "站内名称 12ZX API公益站（api.12zx.net），页面标题「12ZX AI中转 - 聚合全球顶尖大模型」，New API 程序。签到送 600（用户提供）；目前只有 6.3（用户提供）。注册需走 zx 社区「十二在线」（www.12zx.net）的注册页，提供邮箱验证码、Google、GitHub、Telegram 登录（站方页面）；推荐第三方注册以便签到（用户提供）。之后使用 zx 社区第三方登录在 https://api.12zx.net/ 进行绑定，额度与额度兑换都在 https://www.12zx.net/products/exchange（用户提供）。API 站公开 status（站方页面）：注册开启、邮箱验证、Turnstile 人机验证、签到功能开启，无 GitHub / Telegram OAuth；额度按货币显示；站方公告显示站点于 12.5 开放测试。模型清单与倍率未核实，待确认。",
      registration: "需从 zx 社区（www.12zx.net）注册页注册，推荐第三方注册（Google / GitHub / Telegram）以便签到（用户提供）；之后使用 zx 社区第三方登录在 https://api.12zx.net/ 绑定（用户提供）；走邀请链接。",
      signupBonus: "待确认",
      dailyCheckin: "600（用户提供）",
      models: "只有 6.3（用户提供）；完整清单未核实",
      experience: "签到送 600；目前只有 6.3（均为用户提供）；需从 zx 社区注册并推荐第三方注册以便签到，之后在 api.12zx.net 绑定，额度与兑换在 www.12zx.net/products/exchange（用户提供）",
      caveat: "签到 600 与「只有 6.3」为用户提供，以站内实际显示为准。注册需从 www.12zx.net 注册（推荐第三方），之后用 zx 社区第三方登录在 api.12zx.net 绑定，额度与兑换在 www.12zx.net/products/exchange（均为用户提供）。模型清单与倍率未核实。",
      benefits: ["公益站", "签到送 600", "只有 6.3", "需从 zx 社区注册（推荐第三方）"],
      url: "https://www.12zx.net/auth?mode=register&ref=KFZDWAR8&via=main",
      tone: "active",
    },
    {
      publishedAt: "2026-12-13 00:00",
      addedAt: "2026-12-13",
      updatedAt: "2026-12-13",
      updateNote: "新收录：公益站，签到送 300，有 gpt-6.3-astra，注意上下文限制 27w（均为用户提供）。",
      kind: "公益站 / 签到送 300 / gpt-6.3-astra / 上下文 27w",
      name: "贾维斯公益站",
      summary:
        "公益站，签到送 300（用户提供）。有 gpt-6.3-astra，注意上下文限制 27w（用户提供）。邮箱注册需验证，仅限白名单邮箱后缀，有 Turnstile 验证；支付入口关闭。",
      details:
        "站内名称贾维斯公益站（jarvisai.to），副标题「Jarvis · AI 编程助手公益额度」。签到送 300，有 gpt-6.3-astra，上下文限制 27w（均为用户提供）；站方福利页写有「今日 Astra 额度（含 6.3）」。公开首页配置（站方页面）：邮箱注册需验证，仅限 16 个邮箱后缀白名单（Gmail、QQ、163、126、yeah.net、Foxmail、Outlook、Hotmail、Live、iCloud、me、Yahoo、Proton、新浪、阿里云），有 Turnstile 人机验证，无 GitHub / Linux DO 等第三方登录，未开放密码找回；支付入口关闭，模型广场未开启。站方福利：每日签到，连签越久越多；多用返还，每用满 $100 返 $50（每天最多 10 次）；当天用满 $50 / $200 / $500 各得一个补给箱，可攒不过期，首页称最高开出 $2000；邀请一人得 $200 加一个 Mark II 补给箱。Codex 命令行和桌面版可直接接入。TG 频道 t.me/jarvisai_do，交流群 t.me/jarvisai_do_group，邮箱 admin@jarvisai.to。",

      registration: "邮箱注册，需邮箱验证，仅限 16 个白名单邮箱后缀，有 Turnstile 验证（站方页面）；走邀请链接。",
      signupBonus: "待确认",
      dailyCheckin: "300（用户提供）；站方首页称连签越久越多",
      models: "gpt-6.3-astra（用户提供；站方称 Astra 额度含 6.3）；上下文限制 27w（用户提供）；模型广场未开启，完整清单未核实",
      experience: "签到送 300；有 gpt-6.3-astra，注意上下文限制 27w（均为用户提供）",
      caveat: "签到 300、gpt-6.3-astra 与上下文限制 27w 为用户提供，以站内实际显示为准。站方用户守则：账号和密钥只限本人写代码用，不得转卖、出租或分享；不得用脚本或小号批量刷签到、刷补给箱、刷邀请，查实后封号并收回额度；同一个人只保留最早注册的账号，后注册的会被停用。站方数据条款：会记录发给模型的内容和模型的回复，并用于研究和提升 AI 模型的表现，请勿贴密码、密钥、证件号码或无权外传的代码资料。",
      benefits: ["公益站", "签到送 300", "gpt-6.3-astra", "多用返还", "邀请得 $200"],
      url: "https://jarvisai.to/register?aff=UG6TBW3X6KHR",
      tone: "active",
    },
{
      publishedAt: "2026-12-11 00:00",
      addedAt: "2026-12-11",
      updatedAt: "2026-12-11",
      updateNote:
        "新收录：付费站（鸡蛋，展示在公益区），GitHub 与 linux.sb 登录；注册送 5；签到每天 1-5，活动有效期 15 天、持续到周日结束，之后恢复日常签到额度；最近是无限使用，没额度了可以找站长加；记得调用，小心删额度（均为用户提供）。",
      kind: "付费站 / 鸡蛋 / 注册送 5 / 签到 1-5",
      name: "Ninek中转",
      egg: true,
      pricing: "paid",
      summary:
        "付费站（鸡蛋，展示在公益区），GitHub 与 linux.sb 登录（用户提供）。注册送 5；签到每天 1-5：签到活动有效期 15 天，持续到周日结束，之后恢复日常签到额度（均为用户提供）。最近是无限使用，没额度了可以找站长加（用户提供）。",
      details:
        "站内名称 Ninek中转（ninek.eu.cc，公开首页标题）。付费站，按鸡蛋对待、展示在公益区（用户点名鸡蛋分区）。GitHub 与 linux.sb 登录（用户提供）。注册送 5（用户提供）。签到：每天签到 1-5，签到活动有效期 15 天、持续到周日结束，之后恢复日常签到额度（均为用户提供）。最近是无限使用，没额度了可以找站长加（用户提供）。用户提醒：记得调用，小心删额度（用户提供）。模型清单、倍率与货币单位未核实，待确认。",

      registration: "GitHub 与 linux.sb 登录（用户提供），走邀请链接（邀请参数 inviteCode）。",
      signupBonus: "5（用户提供）",
      dailyCheckin: "每天 1-5（用户提供）；签到活动有效期 15 天、持续到周日结束，之后恢复日常签到额度",
      models: "待确认（用户提供：最近是无限使用）",
      experience: "注册送 5；签到每天 1-5；最近是无限使用，没额度了可以找站长加；记得调用，小心删额度（均为用户提供）",
      caveat: "鸡蛋分组（用户点名）：只薅注册赠送与签到等免费额度，付费体验没验证过，充值请谨慎。注册赠送、签到额度与「无限使用」均为用户提供，以站内实际显示为准；签到活动有效期 15 天且周日截止，恢复后的日常签到额度未说明。用户提醒：记得调用，小心删额度（用户提供）。模型清单、倍率与货币单位未核实。",
      benefits: ["付费站（鸡蛋）", "鸡蛋福利", "注册送 5", "签到 1-5", "无限使用（用户提供）"],
      url: "https://ninek.eu.cc/register?inviteCode=EA7G0R",
      tone: "active",
    },
    {
      publishedAt: "2026-12-10 00:00",
      addedAt: "2026-12-10",
      updatedAt: "2026-12-10",
      updateNote:
        "新收录：公益站，注册送 50（用户提供），每日签到一次得 50 额度，邀请加并发（第 1 人 +1、第 2 人 +3，单账号上限 16）；页面示例模型 gpt-6.2-astra 倍率 0.01x；严禁破甲与越界使用（超限封号）；数据会被记录并拟用于训练授权（签到、邀请、倍率、须知均为站方公开页面）。",
      kind: "公益站 / 注册送 50 / 每日签到 50 / 邀请加并发",
      name: "GameArtAI 公益站",
      summary:
        "公益站，注册送 50（用户提供），每日签到一次得 50 额度（站方页面）。邀请好友注册提升并发上限（第 1 人 +1、第 2 人 +3，单账号上限 16）；页面示例模型 gpt-6.2-astra 倍率 0.01x。仅支持 /v1/responses 端点，接入地址 https://gameartai.top/v1。严禁破甲与越界使用。",
      details:
        "站内名称 GameArtAI（gameartai.top，标题「GameArtAI · 开发者工作台」）。注册送 50（用户提供）。注册：用户名 + 邮箱，需邮箱验证码与人机验证，邀请人选填，或用 Zenshi 账户登录（均为公开页面）。每日签到一次获得 50 额度；邀请第 1 人 +1 并发、第 2 人 +3 并发，单账号并发上限 16（站方页面）。1000 额度 = 3 商城点数；额度兑换码由商城或管理员发放；仅支持 /v1/responses 端点，API Base URL https://gameartai.top/v1。站方须知：严禁破甲、政治/黄赌毒/涉密（超 2 次封号）、纯聊天（超 10 次未编程封号）及鹈鹕测试；通过本站的请求与响应数据会被完整记录并上传，请勿提交隐私或机密信息，GameArtAI 拟将获批数据用于模型训练（需单独授权，默认未授权）。页面示例：gpt-6.2-astra，倍率 0.01x。",

      registration: "用户名 + 邮箱注册，需邮箱验证码与人机验证，邀请人选填（走邀请链接）；或用 Zenshi 账户登录。",
      signupBonus: "50（用户提供）",
      dailyCheckin: "每天签到一次，获得 50 额度（站方页面）",
      models: "页面示例 gpt-6.2-astra（倍率 0.01x）；完整清单首页未公开，待确认",
      experience: "注册送 50；每日签到 50；示例模型 gpt-6.2-astra 倍率 0.01x（签到、倍率为站方页面）",
      caveat: "严禁破甲、政治/黄赌毒/涉密（超 2 次封号）、纯聊天（超 10 次未编程封号）及鹈鹕测试（站方须知，违规封号）。请求与响应数据会被完整记录并上传，勿提交隐私或机密信息；站长拟将数据用于模型训练，需单独授权（默认未授权）。仅支持 /v1/responses 端点，接入前注意客户端兼容性。注册赠送为用户提供，以站内实际显示为准；完整模型清单未核实。",
      benefits: ["公益站", "注册送 50", "每日签到 50", "邀请加并发", "gpt-6.2-astra 0.01x 示例", "/v1/responses 接入"],
      url: "https://gameartai.top/?invite=requiem",
      tone: "active",
    },
    {
      publishedAt: "2026-12-10 00:00",
      addedAt: "2026-12-10",
      updatedAt: "2026-12-10",
      updateNote:
        "新收录：公益站，TG 注册，每日签到 50 额度、TG 群另有定时签到 3 额度/小时（一天 24 次）、新人进群一键到账，倍率 0.05；模型为 gpt-6-astra、gpt-6.1-sol（均 272K 上下文、推理与图片）；不准破甲，破甲会封号（均为用户提供）。",
      kind: "公益站 / TG 注册 / 每日签到 50 / 倍率 0.05",
      name: "ChatflowsAI 公益站",
      summary:
        "公益站，TG 注册（用户提供）。每日签到 50 额度；TG 群福利：新人进群一键到账、定时签到 3 额度/小时、一天可签 24 次（均为用户提供）。倍率 0.05（用户提供）。模型：gpt-6-astra、gpt-6.1-sol（均 272K 上下文、支持推理与图片，openai 端点，用户提供）。不准破甲，破甲会封号（用户提供）。",
      details:
        "站内名称 ChatflowsAI（ai.chatflowsai.com），副标题「Subscription to API Conversion Platform」，Sub2API 程序。TG 注册（用户提供）；每日签到 50 额度（用户提供）。TG 群（https://t.me/+FSgo-MTBEN5hNGY0）福利（均为用户提供）：领取额度——新人进群一键到账；立即签到——定时签到持续加额度，3 额度/一小时，一天签到 24 次。倍率 0.05（用户提供）。模型广场（用户提供截图）：gpt-6-astra、gpt-6.1-sol，均标注 272K 上下文、推理、图片能力，openai 端点。不准破甲，破甲会封号（用户提供）。公开 settings 接口：注册开启、无 Turnstile 验证、支付入口关闭，支持 Linux DO 登录、邀请码注册开启。",

      registration: "TG 注册（用户提供），走邀请链接。",
      signupBonus: "新人进 TG 群一键到账（用户提供，金额未说明）",
      dailyCheckin: "每天 50 额度（用户提供）；TG 群定时签到 3 额度/小时、一天可签到 24 次（用户提供）",
      models: "gpt-6-astra、gpt-6.1-sol（均 272K 上下文、推理、图片，openai 端点，均为用户提供）；倍率 0.05（用户提供）",
      experience: "每日签到 50；TG 群新人一键到账、定时签到 3 额度/小时；倍率 0.05（均为用户提供）",
      caveat: "不准破甲，破甲会封号（用户提供，请遵守）。每日签到金额、TG 群福利与倍率均为用户提供，以站内实际显示为准；新人进群到账的金额未说明。公开 settings 未提供模型广场与价目，完整模型清单未核实。",
      benefits: ["公益站", "TG 注册", "每日签到 50", "TG 签到 3 额度/小时", "新人进群一键到账", "gpt-6-astra / 6.1-sol"],
      url: "https://ai.chatflowsai.com/register?aff=YS7T2GKQZH6P",
      tone: "active",
    },
    {
      publishedAt: "2026-12-10 00:00",
      addedAt: "2026-12-10",
      updatedAt: "2026-12-10",
      updateNote:
        "新收录：公益站，现已开放注册，每日签到固定 5 额度、每月可免费领取一次救济粮 10 额度，充值比例 1:10，4 个按次模型价位（均为用户提供）。",
      kind: "公益站 / 每日签到 5 / 每月救济粮 10 / 充值 1:10",
      name: "路明非",
      summary:
        "公益站，现已开放注册（用户提供）。每日签到固定 5 额度，每月可免费领取一次救济粮 10 额度；充值比例 1:10。按次模型：3.8 0.2 额度/次（0.02 RMB）、4h 0.3 额度/次（0.03 RMB）、满血官逆 4a4c4n 0.35 额度/次（0.035 RMB）、满血企业 ent4a 0.6 额度/次（0.06 RMB）（均为用户提供）。",
      details:
        "站内名称路明非（lumingfei.cc）。现已开放注册（用户提供）。每日签到固定 5 额度，每月可免费领取一次救济粮 10 额度（均为用户提供）；充值比例 1:10（用户提供）。按次计费的模型价位（均为用户提供）：3.8 0.2 额度/次、0.02 RMB/次；4h 0.3 额度/次、0.03 RMB/次；满血官逆 4a4c4n 0.35 额度/次、0.035 RMB/次；满血企业 ent4a 0.6 额度/次、0.06 RMB/次。注册方式、注册赠送、签到条件、模型广场完整清单与货币单位均未核实，待确认。",

      registration: "现已开放注册（用户提供），走邀请链接；具体注册方式未核实。",
      signupBonus: "待确认",
      dailyCheckin: "固定 5 额度（用户提供）；另有每月一次的救济粮 10 额度",
      models: "按次计费（均为用户提供）：3.8 0.2 额度/次（0.02 RMB）、4h 0.3 额度/次（0.03 RMB）、满血官逆 4a4c4n 0.35 额度/次（0.035 RMB）、满血企业 ent4a 0.6 额度/次（0.06 RMB）",
      experience: "每日签到 5、每月救济粮 10；最低 0.02 RMB/次（均为用户提供）",
      caveat: "签到 5、救济粮 10、充值比例与模型价格均为用户提供，以站内实际显示为准。救济粮每月一次、非每日可领。注册方式与完整模型清单未核实。",
      benefits: ["公益站", "每日签到 5", "每月救济粮 10", "充值 1:10", "0.02 RMB/次起"],
      url: "https://lumingfei.cc/sign-up?aff=Rncv",
      tone: "active",
    },
    {
      publishedAt: "2026-12-09 00:00",
      addedAt: "2026-12-09",
      updatedAt: "2026-12-09",
      updateNote:
        "新收录：公益站，l站完整版登录送 100 积分（青春版不能登录），进 TG 群签到并领取 100 积分可兑换额度，邮箱注册不自动赠送，可用 gpt 和 Claude-opus-5.5（均为用户提供）。",
      kind: "公益站 / 登录送 100 积分 / TG 群签到领 100 / gpt 与 Claude-opus-5.5",
      name: "KEY RUO 公益站",
      summary:
        "公益站，l站完整版登录送 100 积分（青春版不能登录），进 TG 群可签到并领取 100 积分兑换额度（均为用户提供）；邮箱注册本身不自动赠送（用户提供）。可用 gpt 和 Claude-opus-5.5（用户提供）。邮箱注册、无需邮箱验证，支持 Linux DO 登录，无 Turnstile 人机验证，支付入口关闭；接入地址 https://api.keyruo.com。",
      details:
        "站内名称 KEY RUO（keyruo.com，用户口中的 l站），副标题「Public AI Gateway」，Sub2API 程序，接入地址 https://api.keyruo.com。青春版是 l站的 lite 版本，OA 权限有阉割，l站登录送 100 积分仅限完整版，青春版不能登录；有的站点允许青春版接入，所以特此区分（均为用户提供）。邮箱注册，注册不会自动赠送（用户提供）；再通过 TG 群链接进群组签到并领取 100 积分兑换额度，领取不一定需要 l站（用户提供）。可用 gpt 和 Claude-opus-5.5（用户提供）。公开首页配置：注册开启、邮箱注册无需邮箱验证、无 Turnstile 验证、无密码找回，支持 Linux DO 登录；支付入口关闭。TG 群：https://t.me/+uaOHemKMxUhkZTkx（用户提供）。",

      registration: "邮箱注册，无需邮箱验证（注册不自动赠送）；支持 Linux DO 登录。",
      signupBonus: "无自动赠送（用户提供：注册不会自动赠送）",
      dailyCheckin: "进 TG 群签到并领取 100 积分，可兑换额度（用户提供）",
      models: "gpt 和 Claude-opus-5.5（用户提供）；模型广场未公开，完整清单与倍率待确认",
      experience: "邮箱注册不自动赠送；l站完整版登录送 100 积分（青春版不能登录）；进 TG 群签到再领 100 积分可兑换额度（均为用户提供）",
      caveat: "登录送 100 积分、TG 群签到 100 积分与可用模型均为用户提供，以站内实际显示为准。青春版是 l站的 lite 版本，OA 权限有阉割，不是所有站点都允许青春版接入；登录赠送仅限完整版，青春版不能登录（用户提供）。邮箱注册不自动赠送（用户提供）。公开配置未提供模型广场与价目，模型清单、倍率与积分兑换比例未核实。",
      benefits: ["公益站", "登录送 100 积分", "TG 群签到领 100", "gpt", "Claude-opus-5.5", "Linux DO 登录"],
      url: "https://keyruo.com",
      tone: "active",
    },
    {
      publishedAt: "2026-12-06 00:00",
      addedAt: "2026-12-06",
      updatedAt: "2026-12-06",
      updateNote: "新收录：公益站，每日额度 $200，可用 gpt-6.1-sol、gpt-6-astra（均为用户提供）。",
      kind: "公益站 / 每日额度 $200 / GPT",
      name: "OpenMinds 公益站",
      summary:
        "公益站，每日额度 $200，可用 gpt-6.1-sol、gpt-6-astra（均为用户提供）。邮箱注册，需邮箱验证，仅限白名单邮箱后缀，有 Turnstile 验证；支付入口关闭。",
      details:
        "站内名称 OpenMinds 公益站（openminds.one），副标题「Codex（GPT）每日免费额度」；公开配置显示支付、订阅入口关闭，模型广场未公开。每日额度 $200，可用 gpt-6.1-sol、gpt-6-astra（均为用户提供）。站内设有「每日领取」页（登录后可见）；站方条款写每人每天有免费额度，用完次日 0 点（北京时间）恢复。邮箱注册，需邮箱验证，仅限白名单邮箱后缀（Gmail、QQ、163、126、yeah.net、Foxmail、Outlook、Hotmail、Live、iCloud、me、Yahoo、Proton、新浪、阿里云），有 Turnstile 人机验证，无 GitHub / Linux DO 等第三方登录，未开放密码找回。站方条款：仅供个人使用 Codex CLI、Claude Code、Gemini CLI 编程，禁止倒卖、共享 key、批量或自动化刷量。TG 频道 t.me/openminds_one，站长邮箱 admin@openminds.one。",

      registration: "邮箱注册，需邮箱验证，仅限白名单邮箱后缀（Gmail、QQ、163、Outlook、iCloud 等常见邮箱），有 Turnstile 验证（走邀请链接）。",
      signupBonus: "待确认",
      dailyCheckin: "每日额度 $200（用户提供）",
      models: "gpt-6.1-sol、gpt-6-astra（用户提供）；模型广场未公开",
      experience: "每日额度 $200；gpt-6.1-sol、gpt-6-astra（均为用户提供）",
      caveat: "每日额度与模型为用户提供，以站内实际显示为准。额度每天 0 点（北京时间）恢复，服务按现状免费提供，可能调整、限量或停止。站方隐私说明会保存你发出的请求与模型返回内容并用于评估、改进模型效果，请求里不要放密钥、密码等敏感信息。条款限定个人编程使用，禁止倒卖、共享 key 与刷量。",
      benefits: ["公益站", "每日额度 $200", "gpt-6.1-sol", "gpt-6-astra", "邮箱注册", "支付入口关闭"],
      url: "https://openminds.one/register?aff=A5AUQBJN3W7C",
      tone: "active",
    },
    {
      publishedAt: "2026-12-05 00:00",
      addedAt: "2026-12-05",
      updatedAt: "2026-12-05",
      updateNote: "新收录：公益站，注册送 20、签到 1，gemini-3.8-flash 0.2 一次（均为用户提供，与站方公告和公开价目一致）。",
      kind: "公益站 / 注册送 20 / 签到 1 / gemini-3.8-flash",
      name: "回声API",
      summary:
        "公益站，注册送 20、每日签到 1，gemini-3.8-flash 0.2 一次（均为用户提供，与站方公告、公开价目一致）。额度按自定义货币小海螺 🐚 显示；仅限邀请链接注册，需邮箱验证。",
      details:
        "站内名称回声（echoapi.net，公告自称回声⭑API），New API 程序，额度按自定义货币小海螺 🐚 显示（站内 10 🐚 = 1 美元额度）。注册送 20、每日签到 1、gemini-3.8-flash 0.2 一次均为用户提供，与站方公告和公开价目一致：公开价目里 [官逆]gemini-3.8-flash 按次计费 0.2 🐚/次，同价的还有 [抗截断][官逆]gemini-3.8-flash。邮箱注册，需邮箱验证，仅限邀请链接注册，无 GitHub / Linux DO / Telegram 登录，无 Turnstile 人机验证。站方公告：每邀请一位，对方首次成功调用后可在「签到抽奖」页领 15 🐚 和 5 积分；Q 群 1138661745；接入地址 https://api.echoapi.net/v1。公开价目共 107 个模型（Gemini 3.x / 4.x、GPT-6.x、grok-4.x、kiro Claude、DeepSeek 及生图、视频模型），公开可见的分组只有回声标准（1 倍），公告称试用可走「公益」线路。",

      registration: "邮箱注册，需邮箱验证，仅限邀请链接注册（走邀请链接）。",
      signupBonus: "20（用户提供）",
      dailyCheckin: "1（用户提供）",
      models: "gemini-3.8-flash 0.2 一次（用户提供；公开价目为 [官逆]gemini-3.8-flash 按次 0.2）；公开价目共 107 个模型，回声标准组 1 倍",
      experience: "注册送 20、签到 1；gemini-3.8-flash 0.2 一次（均为用户提供），注册送的 20 够调用 100 次",
      caveat: "注册赠送、签到与模型价格为用户提供，以站内实际显示为准。额度是站内自定义货币小海螺 🐚，10 🐚 = 1 美元额度（站内汇率设置）。按次价与邀请奖励为站方口径，可能随时调整。",
      benefits: ["公益站", "邮箱注册", "注册送 20", "每日签到 1", "gemini-3.8-flash 0.2 一次", "邀请得 15"],
      url: "https://echoapi.net/sign-up?aff=obUx",
      tone: "active",
    },
    {
      publishedAt: "2026-12-04 00:00",
      addedAt: "2026-12-04",
      updatedAt: "2026-12-04",
      updateNote: "新收录：公益生图站，注册送 10，gpt-image-2 0.002/次、2.5 0.003/次、2.6 0.0035/次（模型价格为站内公开价目，注册赠送为用户提供）。",
      kind: "公益生图 / 注册送 10 / 3 个生图模型",
      name: "生图小站",
      summary:
        "公益生图站，注册送 10（用户提供）。只有 3 个生图模型，按次计费：gpt-image-2 0.002/次、gpt-image-2.5 0.003/次、gpt-image-2.6 0.0035/次（站内公开价目）。仅限 QQ 邮箱注册（站方公告），额度按人民币显示。",
      details:
        "站内名称生图小站（llm.lyzm.xyz），New API 程序，公益生图站，额度按人民币显示。注册送 10（用户提供）。模型广场公开 3 个生图模型，全部按次计费：gpt-image-2 ¥0.002/次、gpt-image-2.5 ¥0.003/次、gpt-image-2.6 ¥0.0035/次，default 组 1 倍，端点支持 image-generation 与 openai 协议（/v1/images/generations 与 /v1/chat/completions）。站方公告：仅开放 QQ 邮箱注册；每邀请一位返 5 额度（可生成约 2500 张图），邀请链接在控制台-钱包；QQ 交流群 1128392648。注册有 Turnstile 人机验证，无 GitHub / Linux DO / Telegram 登录。",

      registration: "仅限 QQ 邮箱注册，需邮箱验证，有 Turnstile 验证（走邀请链接）。",
      signupBonus: "10（用户提供）",
      dailyCheckin: "待确认",
      models: "3 个生图模型按次计费：gpt-image-2 ¥0.002/次、gpt-image-2.5 ¥0.003/次、gpt-image-2.6 ¥0.0035/次（站内公开价目）",
      experience: "注册送 10；3 个生图模型，最低 0.002/次（注册赠送为用户提供）",
      caveat: "注册赠送 10 为用户提供，以站内实际显示为准。仅限 QQ 邮箱注册（站方公告）。按次价为站内公开价目，可能随时调整。邀请返利 5 额度与可生成张数为站方口径。",
      benefits: ["公益生图", "QQ 邮箱注册", "注册送 10", "gpt-image-2 0.002/次", "邀请返 5 额度"],
      url: "https://llm.lyzm.xyz/sign-up?aff=T3T2",
      tone: "active",
    },
    {      publishedAt: "2026-12-02 00:00",
      addedAt: "2026-12-02",
      updatedAt: "2026-12-06",
      updateNote: "注册链接改为带邀请码的注册链接（用户提供）；站内设有「每日签到」页，金额待确认。",
      kind: "公益站 / 注册送 1888 额度 / 1x GPT",
      name: "OmniAi",
      summary:
        "公益站，注册送 1888 额度（用户提供）。1x 的 GPT 为 gpt-6.2-astra 与 gpt-6.2-sol，智力正常，除了慢没有区别（均为用户提供）。邮箱注册，无需邮箱验证；支付入口关闭。",
      details:
        "站内名称 OmniAi（sub.omniai.cc），站方副标题为 Telegram@OmniAI_cc_Assistant_Bot，Sub2API 程序；公开配置显示邮箱注册无需验证、无第三方登录、无 Turnstile、支付入口关闭、模型广场未公开，站内设有「每日签到」页。注册送 1888 额度，1x 的 GPT 为 gpt-6.2-astra 与 gpt-6.2-sol，智力正常，除了慢没有区别（均为用户提供）。邀请码获取地址：https://t.me/OmniAI_cc_Assistant_Bot?start=ref_8653517481。",

      registration: "邮箱注册，无需邮箱验证；邀请码从 TG 机器人获取（走邀请链接）。",
      signupBonus: "1888 额度（用户提供）",
      dailyCheckin: "站内设有「每日签到」页（登录后可见），金额待确认",
      models: "1x GPT：gpt-6.2-astra 与 gpt-6.2-sol，智力正常，除了慢没有区别（均为用户提供）；模型广场未公开",
      experience: "1x GPT，只有 gpt-6.2-astra 与 gpt-6.2-sol；智力正常，除了慢没有区别（用户提供）",
      caveat: "注册赠送、倍率与模型体验均为用户提供，以站内实际显示为准。模型调用较慢（用户提供）。模型广场未公开；站内设有「每日签到」页，签到金额待确认。",
      benefits: ["公益站", "邮箱注册", "注册送 1888 额度", "1x GPT", "gpt-6.2-astra / 6.2-sol", "智力正常"],
      url: "https://sub.omniai.cc/register?aff=5KXXJPVT9LY9",
      tone: "active",
    },
    {      publishedAt: "2026-11-30 00:00",
      addedAt: "2026-11-30",
      updatedAt: "2026-11-30",
      updateNote: "新收录：付费站（鸡蛋，展示在公益区），注册送 100，ds 0.3 破甲、0.3 倍 Kimi、0.3 倍 GLM 模型（均为用户提供）。",
      kind: "付费站 / 鸡蛋 / 注册送 100 / 0.3 倍低价组",
      name: "雍和AI",
      egg: true,
      pricing: "paid",
      summary:
        "付费站（鸡蛋，展示在公益区），注册送 100（用户提供）。ds 0.3 破甲、0.3 倍 Kimi、0.3 倍 GLM 模型（均为用户提供）。邮箱注册，需邮箱验证；接入地址 https://a.12300.top/v1，模型广场已开启。",
      details:
        "站内名称雍和AI（a.12300.top），站方副标题「智汇AI旗下中转站」，AI API Gateway 中转。邮箱注册，需邮箱验证，无 GitHub / Linux DO / Google 登录，无 Turnstile 验证；注册送 100（用户提供）。ds 0.3 破甲、0.3 倍 Kimi、0.3 倍 GLM 模型（均为用户提供）。模型广场已开启但需登录，完整清单与倍率待确认；公开 status/pricing/notice 接口均 404。接入地址 https://a.12300.top/v1，联系 QQ 2161674593（站点公开联系方式）。",

      registration: "邮箱注册，需邮箱验证（走邀请链接）。",
      signupBonus: "100（用户提供）",
      dailyCheckin: "待确认",
      models: "ds 0.3 破甲、0.3 倍 Kimi、0.3 倍 GLM 模型（均为用户提供）；完整清单与倍率待确认",
      experience: "注册送 100；ds 0.3 破甲、0.3 倍 Kimi、0.3 倍 GLM（均为用户提供）",
      caveat: "鸡蛋分组（用户点名）：只薅注册送的免费额度，付费体验没验证过，充值请谨慎。注册赠送与分组倍率均为用户提供，以站内实际显示为准。公开接口 404，完整模型清单与货币单位未核实，待确认。",
      benefits: ["付费站（鸡蛋）", "鸡蛋福利", "邮箱注册", "注册送 100", "ds 0.3 破甲", "0.3 倍 Kimi / GLM"],
      url: "https://a.12300.top/register?aff=DDCLFK5ECQPK",
      tone: "active",
    },
    {      publishedAt: "2026-11-27 00:00",
      addedAt: "2026-11-27",
      updatedAt: "2026-11-27",
      updateNote: "新收录：付费站（鸡蛋，展示在公益区，用完就丢），注册 100 额度，无签到，[曲奇]gemini-4-hydrogen 4 额度一次（均为用户提供）。",
      kind: "付费站 / 鸡蛋 / 注册 100 额度 / 曲奇 gemini-4-hydrogen",
      name: "甜橙派",
      egg: true,
      pricing: "paid",
      summary:
        "付费站（鸡蛋，展示在公益区），按鸡蛋对待，用完就丢。注册送 100 额度，无签到；[曲奇]gemini-4-hydrogen 4 额度一次（均为用户提供）。邮箱注册，需邮箱验证；额度按自定义货币 🍊 显示。",
      details:
        "站内名称 🍊甜橙派🍊（i.orangepie.org），New API 程序，额度按自定义货币 🍊 显示，站方公告充值比例为 1:100 🍊。邮箱注册，需邮箱验证，无 GitHub / Linux DO / Telegram 登录，无 Turnstile 人机验证。注册送 100 额度，无签到，用户点名 [曲奇]gemini-4-hydrogen 4 额度一次（均为用户提供）；当鸡蛋用，用完就丢。模型广场公开 95 个模型、14 个分组（曲奇、松饼、国王饼、树莓费南雪等），分组倍率均为 1 倍，公开价目中 [曲奇]gemini-4-hydrogen 标为按次计费。",
      registration: "邮箱注册，需邮箱验证（走邀请链接）。",
      signupBonus: "100 额度（用户提供）",
      dailyCheckin: "无（用户提供）",
      models: "[曲奇]gemini-4-hydrogen 4 额度一次（用户提供）；广场共 95 个模型、14 个分组均 1 倍",
      experience: "注册送 100 额度、无签到；[曲奇]gemini-4-hydrogen 4 额度一次（均为用户提供），当鸡蛋用完就丢",
      caveat: "按鸡蛋对待：只薅注册送的免费额度，用完就丢，付费体验没验证过，充值请谨慎。注册赠送、无签到与模型价格均为用户提供，以站内实际显示为准；公开价目里 [曲奇]gemini-4-hydrogen 标为按次计费，与用户口径 4 额度一次不一致时以站内为准。分组倍率均为 1 倍，可能随时调整。",
      benefits: ["付费站（鸡蛋）", "鸡蛋福利", "邮箱注册", "注册送 100 额度", "无签到", "曲奇 gemini-4-hydrogen"],
      url: "https://i.orangepie.org/sign-up?aff=dHKQ",
      tone: "active",
    },
    {
      publishedAt: "2026-11-25 00:00",
      addedAt: "2026-11-25",
      updatedAt: "2026-11-25",
      updateNote: "新收录：公益站，GitHub 注册，注册送 3、签到 3-6，不准破甲（均为用户提供）。",
      kind: "公益站 / GitHub 注册 / 注册送 3 / 签到 3-6",
      name: "Yezi API",
      summary:
        "公益站，GitHub 注册，注册送 3，签到 3-6（均为用户提供）。不准破甲（用户提供）。公开接口 404，货币单位、模型清单与倍率未核实。",
      details:
        "站内名称按域名暂记 Yezi API（ai.yezi.help:2053），Sub2API 程序，页面标题为 Sub2API - AI API Gateway。GitHub 注册（用户提供）；注册送 3，签到 3-6（均为用户提供）；不准破甲（用户提供）。首页与 /api/status、/api/pricing、/api/notice 等常见公开接口均返回 404，站内配置、货币单位、模型清单与分组倍率未核实，待确认。",
      registration: "GitHub 注册（走邀请链接，用户提供）。",
      signupBonus: "3（用户提供）",
      dailyCheckin: "3-6（用户提供）",
      models: "待确认（公开接口 404，模型清单未获取）",
      experience: "注册送 3、签到 3-6；不准破甲（均为用户提供）",
      caveat: "注册赠送、签到金额与 GitHub 注册均为用户提供，以站内实际显示为准。不准破甲（用户提供）。公开接口 404，货币单位、模型清单与分组倍率未核实，待确认。",
      benefits: ["公益站", "GitHub 注册", "注册送 3", "签到 3-6", "不准破甲"],
      url: "https://ai.yezi.help:2053/register?lottery_invite=b298cb1d22459ccfb2bbaddd218cb115f32605e9592f5b5275c5fa50f7da1207",
      tone: "active",
    },
    {
      publishedAt: "2026-11-24 00:00",
      addedAt: "2026-11-24",
      updatedAt: "2026-11-27",
      updateNote: "新福利公告：注册送 5 刀（每账号限领一次）、邀请有效用户送 3 刀（被邀请人充值满 1 刀或实际用满 1 刀，同步到账，仅限活动期间）；此前进群送 30、邀请送 10 等口径待核实（用户提供）。",
      kind: "付费站 / 鸡蛋 / 注册送 5 刀 / 邀请有效用户送 3 刀",
      name: "渡舟AI",
      egg: true,
      pricing: "paid",
      summary:
        "付费站（鸡蛋，展示在公益区），超级大鸡蛋（用户提供）。新福利公告：注册送 5 刀（每个账号限领一次），邀请有效用户送 3 刀（被邀请人充值满 1 刀及以上或实际使用额度满 1 刀，赠送额度同步到账，仅限活动期间）。此前进群送 30、邀请送 10、拉 5 人有签到、开业充一送一等口径待核实。GitHub 注册。",
      details:
        "站内名称渡舟AI（duzhouai.ccwu.cc），AI API Gateway 中转；首页公开配置显示仅支持 GitHub 注册（github_only_auth_enabled=true），邀请奖励、签到功能、兑换码功能与支付入口均已开启，模型广场未公开。新福利公告（用户提供）：福利一，注册送 5 刀，新用户注册后即可领取，每个账号限领一次；福利二，邀请一个有效用户送 3 刀，有效用户条件为被邀请用户充值满 1 刀及以上或实际使用额度满 1 刀，赠送额度同步到账，仅限活动期间。此前口径为注册送 5、进群送 30（站长说明早起来发）、邀请送 10、GPT 倍率 0.05、拉 5 人有签到、开业充一送一，与新公告不一致的部分待核实。联系 QQ 202227370（站点公开联系方式）。模型广场与价格接口未公开，模型清单待确认。",
      registration: "仅 GitHub 注册（走邀请链接）；进群联系站长领 30。",
      signupBonus: "注册送 5 刀（每账号限领一次），邀请有效用户送 3 刀（用户提供）",
      dailyCheckin: "拉 5 人后有签到（用户提供）",
      models: "GPT 倍率 0.05（用户提供）；模型广场与价格接口未公开，模型清单待确认",
      experience: "注册送 5 刀、邀请有效用户送 3 刀（用户提供）；GPT 0.05 倍",
      caveat: "超级大鸡蛋（用户提供）：只薅免费额度，付费体验没验证过，充值请谨慎。新福利公告：注册送 5 刀每账号限领一次，邀请有效用户送 3 刀（被邀请人充值满 1 刀或实际用满 1 刀），赠送额度同步到账、仅限活动期间，以站内实际发放为准。此前进群送 30、邀请送 10、拉 5 人有签到、开业充一送一等口径与新公告不一致，待核实。模型广场与价格接口未公开，GPT 0.05 倍为用户提供，以站内实际显示为准。",
      benefits: ["付费站（鸡蛋）", "鸡蛋福利", "注册送 5 刀", "邀请有效用户送 3 刀", "同步到账", "GPT 0.05 倍"],
      url: "https://duzhouai.ccwu.cc/register?aff=UXDLBD783ZYB",
      tone: "active",
    },
    {
      publishedAt: "2026-11-24 00:00",
      addedAt: "2026-11-24",
      updatedAt: "2026-11-24",
      updateNote: "新收录：公益站，注册送 40，每日签到 10-30，ds4.1 按次 0.2；注册比较麻烦（均为用户提供）。",
      kind: "公益站 / 注册送 40 / 签到 10-30 / ds4.1 0.2 一次",
      name: "南源API",
      summary:
        "公益站，注册送 40，每日签到 10-30，ds4.1 按次 0.2（均为用户提供）。注册比较麻烦（用户提供）。公开接口返回 403，注册方式、模型清单与倍率未核实。",
      details:
        "站内名称南源API（api.nanyuanapi.com）。注册送 40，每日签到 10-30，ds4.1（deepseek-v4.1）按次 0.2（均为用户提供）；注册比较麻烦（用户提供，具体流程以站内为准）。首页与 /api/status、/api/pricing 直连及走代理均返回 403（nginx Forbidden），未能读取站内名称、注册方式、货币单位、模型清单与分组倍率，相关信息待确认。",
      registration: "邀请链接注册，需以站内实际流程为准（用户提供注册比较麻烦，具体门槛待确认）。",
      signupBonus: "40（用户提供）",
      dailyCheckin: "10-30（用户提供）",
      models: "ds4.1（deepseek-v4.1）按次 0.2（用户提供）；完整模型清单待确认（接口 403）",
      experience: "注册送 40、签到 10-30、ds4.1 0.2/次；注册比较麻烦（均为用户提供）",
      caveat: "注册赠送、签到金额与 ds4.1 价格均为用户提供，以站内实际显示为准。注册比较麻烦（用户提供），具体流程与门槛待确认。公开接口返回 403，模型清单、分组倍率与货币单位未核实，待确认。",
      benefits: ["公益站", "注册送 40", "签到 10-30", "ds4.1 0.2/次", "注册较麻烦"],
      url: "https://api.nanyuanapi.com/sign-up?aff=iAy9",
      tone: "active",
    },
    {
      publishedAt: "2026-11-24 00:00",
      addedAt: "2026-11-24",
      updatedAt: "2026-11-24",
      updateNote: "新收录：公益站，注册送 2.5 元、签到 0.5（均为用户提供）。站方公告另写注册得 2 元，口径冲突已写 caveat。",
      kind: "公益站 / 注册送 2.5 元 / 签到 0.5",
      name: "TheFirstSnow",
      summary:
        "公益站，注册送 2.5 元、签到 0.5（均为用户提供）。邮箱注册，需邮箱验证，仅限 QQ 邮箱（QQ号@qq.com，站方公告）。公开价目 17 个模型，default 1 倍、开业福利组 0.5 倍，额度按美元显示。",
      details:
        "站内名称 TheFirstSnow（thefirstsnow.top），New API 程序，额度按美元显示，自定义货币符号 ❄️。邮箱注册，需邮箱验证，无 GitHub / Linux DO / Telegram 登录，无人机验证；站方公告要求注册仅限 QQ 邮箱（QQ号@qq.com）。注册送 2.5 元、签到 0.5（均为用户提供；站方公告写注册得 2 元，口径不一致）。邀请用户双方各得 0.5 元、邀请一人再得 0.5 元、上不封顶。模型广场公开 17 个模型，分组 default 1 倍、开业福利 0.5 倍，含 gemini-4-argon / 4-carbon / 4-hydrogen / 3.8-flash、claude-opus-5-5 / 4-6（满血 / kiro 渠道）、gpt-6.2-astra / 6.2-sol / 6-sol / 6.1-sol、deepseek-v4.1-flash。站方公告：售后交流群 1134979274；大额充值私聊站长 QQ 2020979876 享 85 折；累计充值满 50 元可获 vip 分组 95 折；充值链接 wzyp.cn/shop/1GGJ88XO，开业期间九折；小红书推广活动（截止 12 月 5 日 24:00）发帖点赞超 10 人可得 1r，上不封顶。",
      registration: "邮箱注册，需邮箱验证，仅限 QQ 邮箱（QQ号@qq.com，走邀请链接）。",
      signupBonus: "2.5 元（用户提供；站方公告写 2 元）",
      dailyCheckin: "0.5（用户提供）",
      models: "17 个模型，default 1 倍、开业福利组 0.5 倍；含 gemini-4-argon / 3.8-flash、claude-opus-5-5 / 4-6、gpt-6.2-astra / 6.2-sol / 6.1-sol、deepseek-v4.1-flash",
      experience: "注册送 2.5 元、签到 0.5；邀请双方各得 0.5 元、上不封顶；开业福利组 0.5 倍",
      caveat: "注册赠送 2.5 元与签到 0.5 为用户提供，以站内实际发放为准；站方公告写注册得 2 元，与用户口径不一致，以用户为准。站方要求仅限 QQ 邮箱注册（QQ号@qq.com）。分组倍率与推广活动以站内公告为准，可能随时调整。",
      benefits: ["公益站", "注册送 2.5 元", "签到 0.5", "邀请双方各得 0.5", "开业福利 0.5 倍", "17 个模型"],
      url: "https://thefirstsnow.top/sign-up?aff=cUwo",
      tone: "active",
    },
    {
      publishedAt: "2026-11-24 00:00",
      addedAt: "2026-11-24",
      updatedAt: "2026-11-24",
      updateNote: "新收录：Faiths GO 的配套社区，每日登录抽奖、发帖额外额度；页面实测每日首帖 +¥3 发给已绑定的 FaithsGo 账户（均用户提供/实测）。",
      kind: "公益社区 / 每日登录抽奖 / 发帖额外额度",
      name: "Zenshi",
      summary:
        "公益社区，Faiths GO 的配套社区（也列有 LULUX Labs 生态）。每日登录抽奖、发帖额外额度（均为用户提供）；页面实测每日首帖 +¥3，自动发给已绑定的 FaithsGo 账户，每个北京时间自然日限领一次。",
      details:
        "站内名称 Zenshi（zenshi.pages.dev），标语「模型、Agent 与开源社区」，是 Faiths GO 的配套社区站（页面上列有 FaithsGo 与 LULUX Labs 生态入口）。每日登录抽奖、发帖额外额度（均为用户提供）；页面实测「每日首帖 +¥3」：每天发布并审核通过第一条帖子后，自动向已绑定的 FaithsGo 账户发放 ¥3，每个北京时间自然日只能领取一次。奖励需要先绑定 FaithsGo 账户才能到账；抽奖具体金额与规则以站内为准。这是社区站，不直接提供 API 模型调用。",
      registration: "邀请链接登录注册（带邀请参数 invite=HFB6B9DV）；领奖需先绑定 FaithsGo 账户。",
      signupBonus: "每日登录抽奖（用户提供，金额以站内为准）",
      dailyCheckin: "发帖额外额度；页面实测每日首帖 +¥3（用户提供/实测）",
      models: "社区站，不直接提供 API 模型调用；奖励发往已绑定的 FaithsGo 账户",
      experience: "每日登录抽奖、发帖额外额度；每日首帖 +¥3 自动发到 FaithsGo 账户（用户提供/实测）",
      caveat: "每日登录抽奖与发帖额外额度为用户提供，抽奖金额与规则以站内为准。每日首帖 +¥3 为页面实测：需发布并通过审核、且已绑定 FaithsGo 账户，每个北京时间自然日限领一次。奖励细则可能调整，以站内公告为准。",
      benefits: ["公益社区", "Faiths GO 配套社区", "每日登录抽奖", "每日首帖 +¥3", "发帖额外额度"],
      url: "https://zenshi.pages.dev/login?invite=HFB6B9DV&next=/forum",
      tone: "active",
    },
    {
      publishedAt: "2026-11-24 00:00",
      addedAt: "2026-11-24",
      updatedAt: "2026-11-24",
      updateNote: "新收录：公益站，注册送 10，签到 5，抽奖 5-100；国模正价；需加 QQ 群 732249109 绑定（均为用户提供）。",
      kind: "公益站 / 注册送 10 / 签到 5 / 抽奖 5-100 / 加群绑定",
      name: "Faiths GO",
      summary:
        "公益站，注册送 10，签到 5，抽奖 5-100，国模正价（均为用户提供）。需加 QQ 群 732249109 绑定后才能使用（用户提供）。邮箱注册，需邮箱验证；额度按人民币显示。",
      details:
        "站内名称 Faiths GO（faithsgo.pages.dev），社区共同维护的 AI 模型共享入口，额度按人民币显示。邮箱注册，需邮箱验证，无 GitHub / Linux DO / Telegram 登录，无人机验证；走邀请链接注册送 10、签到 5、抽奖 5-100、国模正价（均为用户提供）。需加 QQ 群 732249109 绑定：站内生成验证码后到群里 @FaithsGo 发送完成验证，退群后验证自动失效（群号与绑定流程来自站内页面）。模型广场公开 19 个模型，default 与 vip 两组均 1 倍，含 gpt-6.1-sol / 6-luna、gemini-4-c / 4-h / 3.8-flash、deepseek-v4-pro / v4.1-flash、glm-5.3 / 5.3-flash、kimi-k3 / k3.1-pro、minimax-m3.1-flash、hy4、grok-4.7 / 4.7-fast、step-5-preview、mimo-v2.6-pro、nemotron-3.5-super-vl 与 space-bunny。国模正价（用户提供）。",
      registration: "邮箱注册，需邮箱验证（走邀请链接）；加 QQ 群 732249109 生成验证码后 @FaithsGo 发送完成绑定。",
      signupBonus: "走邀请链接注册送 10（用户提供）",
      dailyCheckin: "5（用户提供）",
      models: "19 个模型，default 与 vip 两组均 1 倍，国模正价（用户提供）；含 gpt-6.1-sol / 6-luna、gemini-4-c / 4-h / 3.8-flash、deepseek-v4-pro / v4.1-flash、glm-5.3 / 5.3-flash、kimi-k3 / k3.1-pro、grok-4.7 等",
      experience: "注册送 10、签到 5、抽奖 5-100；需加群绑定；国模正价（均为用户提供）",
      caveat: "注册赠送、签到、抽奖与国模正价均为用户提供，以站内和群内实际发放为准。站内页面另有「注册送 ¥5、每日签到送 ¥5、邀请 ¥50/人」的口径，与用户提供的 10 不一致，以用户口径为准；抽奖 5-100 的具体规则以站内为准。需加 QQ 群 732249109 完成绑定，退群后验证自动失效。",
      benefits: ["公益站", "邮箱注册", "注册送 10", "签到 5", "抽奖 5-100", "加群绑定", "国模正价"],
      url: "https://faithsgo.pages.dev/?ref=LK1e",
      tone: "active",
    },

    {
      publishedAt: "2026-11-20 00:00",
      addedAt: "2026-11-20",
      updatedAt: "2026-11-20",
      updateNote: "新收录：付费站（鸡蛋，展示在公益区），注册送 150，无签到；[自营]gemini-4-hydrogen-c 4 元一次（均为用户提供）。",
      kind: "付费站 / 鸡蛋 / 注册送 150 / gemini-4-hydrogen-c 4 元一次",
      name: "芋头饭 API",
      egg: true,
      pricing: "paid",
      summary:
        "付费站（鸡蛋，展示在公益区），按鸡蛋对待，注册送 150，无签到（均为用户提供）。[自营]gemini-4-hydrogen-c 4 元一次（用户提供）。公开价目 54 个模型，default 与 vip 两组均 1 倍，额度按美元显示。",
      details:
        "站内名称芋头饭 API（api.yutou.fun），New API 程序，额度按美元显示。邮箱注册，需邮箱验证，无 GitHub / Linux DO / Telegram 登录，无人机验证；注册送 150，无签到（均为用户提供）。用户点名 [自营]gemini-4-hydrogen-c 4 元一次；模型广场公开 54 个模型，default 与 vip 两组均 1 倍，覆盖 [官Key] / [Kiro] Claude 系、[P] / [自营] / [APP] / [E] Gemini 系等，按次与表达式计费并存。",
      registration: "邮箱注册，需邮箱验证（走邀请链接）。",
      signupBonus: "150（用户提供）",
      dailyCheckin: "无（用户提供）",
      models: "[自营]gemini-4-hydrogen-c 4 元一次（用户提供）；广场共 54 个模型，default 与 vip 两组均 1 倍，含 Claude 与 Gemini 多个前缀分组",
      experience: "注册送 150；[自营]gemini-4-hydrogen-c 4 元一次（均为用户提供）",
      caveat: "按鸡蛋对待：只薅注册送的免费额度，付费体验没验证过，充值请谨慎。注册赠送、无签到与模型价格均为用户提供，以站内实际显示为准。倍率为站内公开价目，可能随时调整。",
      benefits: ["付费站（鸡蛋）", "鸡蛋福利", "邮箱注册", "注册送 150", "gemini-4-hydrogen-c 4 元一次", "54 个模型"],
      url: "https://api.yutou.fun/sign-up?aff=Bzvp",
      tone: "active",
    },
    {
      publishedAt: "2026-11-20 00:00",
      addedAt: "2026-11-20",
      updatedAt: "2026-11-20",
      updateNote: "新收录：付费站（鸡蛋，展示在公益区），注册送 5，无签到；GPT 倍率最低 0.05（均为用户提供）。",
      kind: "付费站 / 鸡蛋 / 注册送 5 / GPT 最低 0.05",
      name: "kevo",
      egg: true,
      pricing: "paid",
      summary:
        "付费站（鸡蛋，展示在公益区），按鸡蛋对待，注册送 5，无签到（均为用户提供）。GPT 倍率最低 0.05（用户提供；站方公告称 GPT 特惠不降智分组 0.055x）。仅面向中国大陆以外地区用户（站方公告）。",
      details:
        "站内名称 kevo（ai.xiaowumin.top），New API 程序，额度按美元显示，1 USD = 500,000 quota，充值汇率为 1:1（一元等于一美元）。邮箱注册需邮箱验证，有 Turnstile 验证，支持 GitHub 登录；注册送 5（用户提供；站方公告称注册送 $1 试用额度），进 QQ 群 835662486 绑定再得 5 刀（站方公告）；无签到（用户提供）。GPT 倍率最低 0.05（用户提供；站方公告称 GPT 特惠不降智分组降价 0.055x），gpt 6.2 已上架、价格和官方一样。长上下文请求（输入超过 272,000 token）按官方规则加价：输入 2 倍、输出 1.5 倍。站方公告：充值走 catfk.com/shop/BRJHTAPV 兑换码；智商观测 iq-ai.xiaowumin.top；服务器在中国大陆境外，仅面向中国大陆以外地区用户，不向中国大陆境内提供服务。",
      registration: "邮箱注册，需邮箱验证，有 Turnstile 验证，支持 GitHub 登录（走邀请链接）；进 QQ 群 835662486 绑定再得 5 刀。",
      signupBonus: "5（用户提供；站方公告称注册送 $1 试用、进 QQ 群 835662486 绑定再得 5 刀）",
      dailyCheckin: "无（用户提供）",
      models: "GPT 倍率最低 0.05（用户提供；站方公告称特惠不降智分组 0.055x）；gpt 6.2 已上架、价格同官方；模型广场需登录，清单未公开",
      experience: "注册送 5；GPT 最低 0.05 倍（均为用户提供）",
      caveat: "按鸡蛋对待：只薅注册和进群送的免费额度，付费体验没验证过，充值请谨慎。注册赠送、无签到与 GPT 倍率均为用户提供，以站内和群内实际发放为准；站方公告口径为注册送 $1、进群绑定得 5 刀、GPT 特惠不降智分组 0.055x。站方称仅面向中国大陆以外地区用户，不向中国大陆境内提供服务。",
      benefits: ["付费站（鸡蛋）", "鸡蛋福利", "注册送 5", "GPT 最低 0.05 倍", "进群再得 5 刀", "GitHub 登录"],
      url: "https://ai.xiaowumin.top/sign-up?aff=bWUy",
      tone: "active",
    },
    {
      publishedAt: "2026-11-19 00:00",
      addedAt: "2026-11-19",
      updatedAt: "2026-11-19",
      updateNote: "新收录：公益站，注册送 100，进群 714847682 绑定；分组 10 倍不降智、1 倍降智；群内每天可签到（均为用户提供）。",
      kind: "公益站 / 注册送 100 / 进群绑定 / 10 倍不降智",
      name: "MyAPI公益",
      summary:
        "公益站，注册送 100（用户提供）。进 QQ 群 714847682 绑定；分组 10 倍不降智、1 倍降智（均为用户提供）。群内可每天签到（用户提供）。额度按美元显示。",
      details:
        "站内名称 MyAPI公益（free.myaiapi.site:8080），AI API Gateway 中转，接入地址 http://free.myaiapi.site:8080/v1（仅 HTTP），额度按美元显示。邮箱注册，需邮箱验证，无 GitHub / Linux DO 等第三方登录，无人机验证；注册送 100（用户提供）。需进 QQ 群 714847682 绑定（用户提供，站内副标题同为「加QQ群：714847682」）；分组 10 倍不降智、1 倍降智（用户提供）；群内可每天签到（用户提供）。站内有闲鱼充值、云猫兑换码充值入口与生图工作台；模型广场未公开，模型清单待确认。",
      registration: "邮箱注册，需邮箱验证（走邀请链接）；进群 714847682 绑定。",
      signupBonus: "100（用户提供）",
      dailyCheckin: "群内每天可签到，金额待确认（用户提供）",
      models: "分组 10 倍不降智、1 倍降智（均为用户提供）；模型广场未公开，清单待确认",
      experience: "注册送 100；10 倍不降智分组；群内每天可签到（均为用户提供）",
      caveat: "注册赠送、分组倍率与签到均为用户提供，以站内和群内实际为准。接入地址仅 HTTP（http://free.myaiapi.site:8080/v1），调用时注意。模型广场未公开，模型清单待确认。",
      benefits: ["公益站", "邮箱注册", "注册送 100", "10 倍不降智", "进群绑定", "群内每天签到"],
      url: "http://free.myaiapi.site:8080/register?aff=KNKXN62DPJ98",
      tone: "active",
    },
    {
      publishedAt: "2026-11-17 00:00",
      addedAt: "2026-11-17",
      updatedAt: "2026-11-17",
      updateNote: "补注册流程：注册后必须进 QQ 群 365617773 艾特机器人发「绑定 用户名」，绑定成功后才能登录；签到实为 6666-8888 额度；邀请奖邀请人得 12888（均站方公告）。",
      kind: "公益站 / 注册送 8888 额度 / 进群绑定后登录 / 签到 6666-8888",
      name: "少十元",
      summary:
        "公益站，注册送 8888 额度，签到 6666-8888 额度。注册后必须进 QQ 群 365617773 艾特机器人发「绑定 用户名」，绑定成功后才能登录站点（站方公告）。公开价目 37 个模型，全部按次计费，default 与 vip 两组均 1 倍。",
      details:
        "站内名称少十元（shaoshiyuan.xyz），New API 程序，接入地址 https://shaoshiyuan.xyz/v1，额度按美元显示。邮箱注册，需设置密码，无需邮箱验证，无 GitHub / Linux DO / Telegram 登录，无人机验证；注册送 8888 额度，每天签到 6666-8888 额度（均为站方公告，用户提供口径为 8000 多）。注册后必须进 QQ 群 365617773，艾特机器人发送「绑定 你的用户名」，绑定成功后才能登录站点。邀请奖励：被邀请人得 8888 余额、邀请人得 12888 余额，被邀请人必须完成 QQ 绑定并登录后才发放，后续被邀请好友每次兑换再得 5% 金额奖励。模型广场公开 37 个模型，全部按次计费，default 与 vip 两组均 1 倍；模型名前的 [N] 即每次调用的额度价，从 [5]ywd/nemotron-3-ultra-550b-a55b 到 [3000]manxue/gemini-4-argon / gemini-4-argon-low，含 gemini-3.8-flash、gemini-4-carbon / 4-hydrogen、gpt-6-astra / 6.1-sol、deepseek-v4-pro / v4-flash、glm-5.3、kimi-k3 / k3.1-pro、hy4、minimax-m3.1-flash、grok-4.7、step-5-preview 与 sensenova / spark 等。有问题加 QQ 群 365617773 联系站长。",
      registration: "邮箱注册，需设置密码，无需邮箱验证（走邀请链接）；注册后必须进 QQ 群 365617773 艾特机器人发「绑定 用户名」，绑定成功后才能登录站点。",
      signupBonus: "8888 额度（站方公告，用户提供同口径）",
      dailyCheckin: "6666-8888 额度（站方公告；用户提供口径 8000 多）",
      models: "37 个模型全部按次计费，default 与 vip 两组均 1 倍；按次价 5-3000 额度（模型名 [N] 前缀），含 gemini-3.8-flash、gemini-4-argon / carbon / hydrogen、gpt-6-astra / 6.1-sol、deepseek-v4-pro、glm-5.3、kimi-k3、hy4、grok-4.7 等；可用性看站内「模型状态」",
      experience: "注册送 8888 额度、签到 6666-8888 额度；37 个模型全按次计费；邀请人得 12888 额度",
      caveat: "注册后必须进 QQ 群 365617773 完成绑定才能登录（站方公告）。注册赠送、签到金额与邀请奖励以站内和群内实际发放为准；邀请奖要求被邀请人完成 QQ 绑定并登录后才发放。站方公告：目前还在调整测试，稳定性可能会有点差，实在不行先等等或者先用其他模型。按次价为站内公开价目（模型名 [N] 前缀），可能随时调整；两组倍率均为 1。",
      benefits: ["公益站", "邮箱注册", "注册送 8888 额度", "签到 6666-8888 额度", "进群绑定后登录", "37 个模型"],
      url: "https://shaoshiyuan.xyz/sign-up?aff=asgD",
      tone: "active",
    },
    {
      publishedAt: "2026-11-16 00:00",
      addedAt: "2026-11-16",
      updatedAt: "2026-11-16",
      updateNote: "新收录：付费站（鸡蛋，展示在公益区），进群发 ID 送 1 刀、拉 1 人送 1 刀；GPT 目前 0.01 倍、DeepSeek 免费（均为用户提供）。",
      kind: "付费站 / 鸡蛋 / 进群送 1 刀 / GPT 0.01 倍",
      name: "Moto API",
      egg: true,
      pricing: "paid",
      summary:
        "付费站（鸡蛋，展示在公益区），按鸡蛋对待。进群 1135947685 发 ID 送 1 刀，拉 1 人送 1 刀（均为用户提供）。GPT 目前倍率 0.01x，DeepSeek 免费（用户提供）。额度按美元显示。",
      details:
        "站内名称 Moto API（motoapi.com），New API 程序，额度按美元显示。邮箱注册，需邮箱验证，有 Turnstile 人机验证，无 GitHub / Linux DO / Telegram 登录。进 QQ 群 1135947685 发 ID 送 1 刀，拉 1 人送 1 刀（均为用户提供）；GPT 目前倍率 0.01x，DeepSeek 免费（用户提供）。站方公告：统一接入 OpenAI、Claude、Gemini 等多家模型平台，群号 1135947685；模型广场与价格接口需登录，未公开。",
      registration: "邮箱注册，需邮箱验证，有 Turnstile 验证（走邀请链接）；进群 1135947685 发 ID 领 1 刀。",
      signupBonus: "进群发 ID 送 1 刀，拉 1 人送 1 刀（用户提供）",
      dailyCheckin: "待确认",
      models: "GPT 目前倍率 0.01x，DeepSeek 免费（均为用户提供）；模型广场未公开",
      experience: "进群发 ID 送 1 刀、拉 1 人送 1 刀；GPT 0.01 倍、DeepSeek 免费（均为用户提供）",
      caveat: "按鸡蛋对待：只薅进群和拉新送的免费额度，付费体验没验证过，充值请谨慎。赠送金额、拉新奖励与 GPT / DeepSeek 价格均为用户提供，以站内和群内实际发放为准；GPT 0.01 倍为「目前」口径，可能随时调整。",
      benefits: ["付费站（鸡蛋）", "鸡蛋福利", "进群送 1 刀", "拉 1 人送 1 刀", "GPT 0.01 倍", "DeepSeek 免费"],
      url: "https://motoapi.com/sign-up?aff=JHXX",
      tone: "active",
    },
    {
      publishedAt: "2026-11-14 00:00",
      addedAt: "2026-11-14",
      updatedAt: "2026-11-14",
      updateNote: "新收录：公益站，注册送 40，签到 0.7；站内渠道显示为红是没开定时探针（均为用户提供）。",
      kind: "公益站 / 注册送 40 / 签到 0.7 / 202 个模型",
      name: "Huan api",
      summary:
        "公益站，注册送 40，签到 0.7（均为用户提供）。公开价目 202 个模型，default 组 0.02 倍最低，额度按自定义货币 🍀 显示。",
      details:
        "站内名称 Huan api，页面标题 Novalyte 大模型 API 中转网关（api.novalyte.cn），New API 程序，有皖ICP备2026030679号备案，额度按自定义货币 🍀 显示。邮箱注册，需邮箱验证，无 GitHub / Linux DO / Telegram 登录，无人机验证；注册送 40，签到 0.7（均为用户提供）。模型广场公开 202 个模型，分组倍率 default 0.02、高速日卡 0.2、Gemini 0.25、废物分组 0.5、渠道2 0.56、高速分组 0.8、超高速分组 0.88、硅基流动 / vip 1，含 gpt-6.1-sol / terra / 6-sol、claude-opus-5-5、gemini-3.8-flash / 4-carbon、deepseek-v4.1-flash-1017、glm-5.3、kimi、qwen3.8-max 与大量 Qwen / GLM 开源权重模型。站内渠道显示为红是没开定时探针（用户提供），不代表渠道不可用。",
      registration: "邮箱注册，需邮箱验证（走邀请链接）。",
      signupBonus: "40（用户提供）",
      dailyCheckin: "0.7（用户提供）",
      models: "202 个模型，分组倍率 default 0.02、高速日卡 0.2、Gemini 0.25、废物分组 0.5、渠道2 0.56、高速分组 0.8、超高速分组 0.88、硅基流动 / vip 1；含 gpt-6.1-sol / terra、claude-opus-5-5、gemini-3.8-flash、deepseek-v4.1-flash-1017、glm-5.3 与大量开源权重模型",
      experience: "注册送 40、签到 0.7；202 个模型，default 组 0.02 倍（均为用户提供）",
      caveat: "注册赠送与签到金额为用户提供，以站内实际显示为准。站内渠道显示为红是因为没开定时探针（用户提供），不代表渠道不可用。倍率为站内公开价目，可能随时调整。",
      benefits: ["公益站", "邮箱注册", "注册送 40", "签到 0.7", "202 个模型", "default 0.02 倍"],
      url: "https://api.novalyte.cn/sign-up?aff=aLgj",
      tone: "active",
    },
    {
      publishedAt: "2026-11-14 00:00",
      addedAt: "2026-11-14",
      updatedAt: "2026-11-14",
      updateNote: "新收录：付费站（鸡蛋，展示在公益区），注册送 2，进群联系群主领 3，一共 5；0.03 倍率不降智 GPT；无签到（均为用户提供）。",
      kind: "付费站 / 鸡蛋 / 注册送 5 / 0.03 倍率不降智 GPT",
      name: "Axo AI",
      egg: true,
      pricing: "paid",
      summary:
        "付费站（鸡蛋，展示在公益区），注册送 2，进群联系群主领 3，一共 5（均为用户提供）。有 0.03 倍率不降智 GPT（用户提供，站方公告称「GPT-不降智-特价 0.03x 持续供给」）。无签到。公开价目 25 个模型，额度按人民币显示。",
      details:
        "站内名称 Axo AI（axoai.cc），New API 程序，额度按人民币显示。注册支持邮箱（需邮箱验证）、GitHub 与 Linux DO 登录，无 Turnstile 人机验证；注册送 2，进群联系群主领 3，一共 5（均为用户提供）；无签到（用户提供）。群号 149635520、群主 QQ 1439346723，站方公告称进群或联系 QQ 发 ID 领测试额度。模型广场公开 25 个模型，分组倍率 GPT-不降智-特价 0.03、deepseek 0.12、Claude-Kiro-正价 0.35、Gemini UItra 0.45、Claude-企业 0.5、生图-1k 0.5、CCMax 两组 0.9、GPT-不降智 0.2、GPT-官方 / GPT企业-稳定-不降智 0.3、生图 1，含 gpt-6.1-sol / terra / 6-astra / 6-sol、claude-opus-5-5 / fable-5、gemini-3.8-flash / 4-argon、deepseek-v4.1-flash / v4-pro 与 gpt-image-2 系列生图。站方公告：GPT-不降智-特价 0.03x 持续供给；ccmax 0.9x 目前还算稳定、可上量；上线 Claude Cursor 渠道，满血高智商、不限制 0.2x。",
      registration: "邮箱（需邮箱验证）/ GitHub / Linux DO 登录注册（走邀请链接）；进群 149635520 联系群主领 3。",
      signupBonus: "注册送 2，进群联系群主领 3，一共 5（用户提供）",
      dailyCheckin: "无（用户提供）",
      models: "25 个模型，分组倍率 GPT-不降智-特价 0.03、deepseek 0.12、Claude-Kiro-正价 0.35、Gemini UItra 0.45、Claude-企业 0.5、CCMax 0.9、GPT-不降智 0.2、GPT-官方 / GPT企业-稳定-不降智 0.3、生图 1；含 gpt-6.1-sol / terra、claude-opus-5-5、gemini-3.8-flash / 4-argon、deepseek-v4.1-flash 与生图",
      experience: "注册一共送 5；0.03 倍率不降智 GPT（均为用户提供）",
      caveat: "按鸡蛋对待：只薅注册和进群送的免费额度，付费体验没验证过，充值请谨慎。注册赠送与进群领 3 为用户提供，以站内和群内实际发放为准；群号 149635520 与群主 QQ 1439346723 来自站方公告。0.03 倍率为站内分组价，站方公告称持续供给，可能随时调整。无签到（用户提供）。",
      benefits: ["付费站（鸡蛋）", "鸡蛋福利", "注册一共送 5", "0.03 倍率不降智 GPT", "25 个模型", "GitHub / Linux DO 登录"],
      url: "https://axoai.cc/sign-up?aff=QDqX",
      tone: "active",
    },
    {
      publishedAt: "2026-11-12 00:00",
      addedAt: "2026-11-12",
      updatedAt: "2026-11-12",
      updateNote: "新收录：公益站，先注册站再加 TG 群，首次加群送 1000 元兑换码，邀请上不封顶；现有 gpt-6.1-sol，0.5 倍率（均为用户提供）。",
      kind: "公益站 / 加群送 1000 元兑换码 / 邀请上不封顶",
      name: "星驰API公益站",
      summary:
        "公益站，先注册站再加 TG 群。首次加群送 1000 元兑换码；每邀请一位好友进群再私聊机器人可再领一次，上不封顶；发送 /start 也能再领一次（均为用户提供）。现有 gpt-6.1-sol，0.5 倍率（用户提供）。",
      details:
        "站内名称星驰API公益站（xingchiapi.com，接口 api.xingchiapi.com），Sub2API 程序，支付入口关闭。注册为邮箱注册，无需邮箱验证，有 Turnstile 人机验证，无 GitHub / Linux DO 等第三方登录，兑换码功能开启。福利走 Telegram：先注册站，再加群 t.me/xingchi66bot（邀请链接 t.me/xingchi66bot?start=inv_8653517481），首次加群私聊机器人可领 1000 元兑换码；每邀请一位好友进群，再私聊机器人可再领一次，上不封顶；发送 /start 也能再领一次（均为用户提供）。现有模型 gpt-6.1-sol，0.5 倍率（用户提供）；模型广场未公开。",
      registration: "邮箱注册，无需邮箱验证，有 Turnstile 验证（走邀请链接）；先注册站，再加 TG 群领兑换码。",
      signupBonus: "首次加 TG 群私聊机器人领 1000 元兑换码（用户提供）",
      dailyCheckin: "待确认",
      models: "现有 gpt-6.1-sol，0.5 倍率（用户提供）；模型广场未公开",
      experience: "加群领 1000 元兑换码，邀请上不封顶；gpt-6.1-sol 0.5 倍率（均为用户提供）",
      caveat: "兑换码与邀请规则、gpt-6.1-sol 倍率均为用户提供，以站内和 TG 群实际发放为准。TG 机器人会有点卡（用户提供），领兑换码时多些耐心。模型广场未公开，模型清单与价格待确认。",
      benefits: ["公益站", "邮箱注册", "加群送 1000 元兑换码", "邀请上不封顶", "gpt-6.1-sol 0.5 倍率"],
      url: "https://xingchiapi.com/register?aff=6F9G3HF4B8W6",
      tone: "active",
    },
    {
      publishedAt: "2026-11-12 00:00",
      addedAt: "2026-11-12",
      updatedAt: "2026-12-03",
      updateNote: "注册条件放宽：近 30 天的 GitHub 账号即可注册（用户提供）。",
      kind: "公益站 / GitHub 注册 / 只有 gpt-6.1-sol / 注册送 50",
      name: "FreeGG",
      summary:
        "公益站，GitHub 注册（近 30 天账号即可），只有 gpt-6.1-sol，注册送 50，每天签到 20（均为用户提供）。额度按美元显示。",
      details:
        "站内名称 FreeGG（freegg.app），New API 程序，额度按美元显示，汇率 7.3。注册只走 GitHub OAuth，邮箱注册与密码注册均关闭，有 Turnstile 人机验证；GitHub 账号注册条件已放宽，近 30 天的账号即可注册（用户提供）。只有 gpt-6.1-sol 一个模型（用户提供），动态计费，输入 $1/1M、输出 $1/1M（用户提供）；注册送 50，每天签到 20（均为用户提供）。模型广场与价格接口需登录，未公开。",
      registration: "GitHub 登录注册（近 30 天账号即可，走邀请链接）；邮箱与密码注册均关闭，有 Turnstile 验证。",
      signupBonus: "50（用户提供）",
      dailyCheckin: "每天 20（用户提供）",
      models: "只有 gpt-6.1-sol：动态计费，输入 $1/1M、输出 $1/1M（用户提供）",
      experience: "注册送 50、每天签到 20；只有 gpt-6.1-sol，输入/输出均 $1/1M（均为用户提供）",
      caveat: "注册赠送、签到金额、可用模型与 GitHub 账号注册条件均为用户提供，以站内实际显示为准。模型广场与价格接口需登录，未公开。",
      benefits: ["公益站", "近 30 天 GitHub 账号可注册", "只有 gpt-6.1-sol", "注册送 50", "每天签到 20"],
      url: "https://freegg.app/sign-up?aff=Ynwv",
      tone: "active",
    },
    {
      publishedAt: "2026-11-09 00:00",
      addedAt: "2026-11-09",
      updatedAt: "2026-11-14",
      updateNote: "站点域名更新为 open.taikoapi.com（用户提供），原 svip.katioai.com 已无法连接；公开价目现为 44 个模型。",
      kind: "公益站 / 注册送 11 块 / 邀请送 1",
      name: "银杏",
      summary:
        "公益站，注册送 5 块，进群 1047911746 私聊群主再送 5，邀请送 1，合计新用户注册送 11 块（均为用户提供）。公开价目 44 个模型，分组倍率 0.25-1.8，额度按美元显示。",
      details:
        "站内名称银杏（open.taikoapi.com，原 svip.katioai.com 已无法连接），New API 程序，额度按美元显示，汇率 7.3。邮箱注册，需邮箱验证，无 GitHub / Linux DO / Telegram / 微信登录，无人机验证；注册送 5 块，进 QQ 群 1047911746 私聊群主再送 5，邀请送 1，合计新用户注册送 11 块（均为用户提供），签到待确认。模型广场公开 44 个模型，分组倍率 kiro pro 0.25、grok heavy 0.35、codex 0.3、deepseek 0.3、GLM / codex pro / Image / adobe 0.4、codex ultra 0.5、gemini ant 0.6、gemini ultra 0.8、gemini exp 1、claude max 1.8，含 Claude opus 5-5 / fable-5、gpt-6.1-sol / terra、gemini-3.8-flash / 4-argon / 4-carbon / 4-hydrogen、deepseek-v4.1-flash-1017、glm-5.3-flash 与 gpt-image-2 系列生图。",
      registration: "邮箱注册，需邮箱验证（走邀请链接）；进群 1047911746 私聊群主再送 5。",
      signupBonus: "注册送 5 块，进群私聊群主再送 5，邀请送 1，合计 11 块（用户提供）",
      dailyCheckin: "待确认",
      models: "44 个模型，分组倍率 kiro pro 0.25、grok heavy 0.35、codex 0.3、deepseek 0.3、GLM / codex pro / Image / adobe 0.4、codex ultra 0.5、gemini ant 0.6、gemini ultra 0.8、gemini exp 1、claude max 1.8；含 Claude opus 5-5、gpt-6.1-sol / terra、gemini-3.8-flash / 4-argon、deepseek-v4.1-flash-1017、glm-5.3-flash 与生图",
      experience: "注册合计送 11 块；44 个模型，kiro pro 组 0.25 倍最低",
      caveat: "站点域名已更新为 open.taikoapi.com，原 svip.katioai.com 已无法连接。注册赠送与邀请奖励为用户提供，以站内和群内实际发放为准；进群 1047911746 私聊群主才有额外的 5 块。签到未核实，待确认。分组倍率为站内公开价目，可能随时调整。",
      benefits: ["公益站", "邮箱注册", "注册合计送 11 块", "进群再送 5", "邀请送 1", "44 个模型"],
      url: "https://open.taikoapi.com/sign-up?aff=3dBN",
      tone: "active",
    },
    {
      publishedAt: "2026-11-08 00:00",
      addedAt: "2026-11-08",
      updatedAt: "2026-11-08",
      updateNote: "补模型按次价：gemini-3.8-flash 0.5/次、minimax-m3.1-flash 0.1/次、glm-5.3-flash 0.5/次（用户提供）。",
      kind: "公益站 / Linux DO 登录 / 打游戏赚钱 / 按次计费",
      name: "ZIFEIYU API",
      summary:
        "公益站，Linux DO 登录注册，打游戏赚钱，一天一把，刚刚赚了 12（用户提供）。无签到。按次计费：gemini-3.8-flash 0.5/次、minimax-m3.1-flash 0.1/次、glm-5.3-flash 0.5/次（均为用户提供）；额度按美元显示。",
      details:
        "站内名称 ZIFEIYU API（ai.112102.xyz），New API 开源分支，站方公告称代码开源（github.com/zi-fei-yu-2020/new-api-zifeiyu），额度按美元显示，汇率 7.3。注册走 Linux DO 登录，邮箱注册与密码注册均关闭，无 GitHub / Telegram 登录。站方特色是打游戏赚钱，一天一把，刚刚赚了 12（均为用户提供）；无签到（用户提供）。模型按次计费：gemini-3.8-flash 0.5/次、minimax-m3.1-flash 0.1/次、glm-5.3-flash 0.5/次（均为用户提供）；完整模型清单未公开，pricing 与 models 接口需登录，待确认。",
      registration: "Linux DO 登录注册（走邀请链接）；邮箱与密码注册均关闭。",
      signupBonus: "待确认",
      dailyCheckin: "无（用户提供）",
      models: "按次计费：gemini-3.8-flash 0.5/次、minimax-m3.1-flash 0.1/次、glm-5.3-flash 0.5/次（均为用户提供）；其余模型未公开，待确认",
      experience: "Linux DO 登录；打游戏赚钱，一天一把，刚刚赚了 12；gemini-3.8-flash 0.5/次、minimax-m3.1-flash 0.1/次、glm-5.3-flash 0.5/次（均为用户提供）",
      caveat: "打游戏赚钱一天一把、刚刚赚了 12、无签到与三个模型的按次价均为用户提供，赚取规则、实际到账与价格以站内为准。完整模型清单与倍率未公开，pricing 与 models 接口需登录，待确认。",
      benefits: ["公益站", "Linux DO 登录", "打游戏赚钱", "一天一把", "代码开源", "额度按美元显示"],
      url: "https://ai.112102.xyz/sign-up?aff=94cf",
      tone: "active",
    },
    {
      publishedAt: "2026-11-08 00:00",
      addedAt: "2026-11-08",
      updatedAt: "2026-11-08",
      updateNote: "有模型破甲提示词注入，不要在隐私和安全的场所使用（用户提供）。",
      kind: "公益站 / 注册送 50 / 132 个模型",
      name: "EazyData API",
      summary:
        "公益站，注册送 50（用户提供），可用 gemini-3.8-flash 与 deepseek-v4.1-flash-1017（用户提供）。公开价目 132 个模型，default 1 倍、vip 0.9、svip 0.8，额度按美元显示。",
      details:
        "站内名称 EazyData API（eazydata.org），New API 程序，额度按美元显示。注册为邮箱注册，需邮箱验证，有点选验证码，无 GitHub / Linux DO / Telegram / 微信登录，Turnstile 关闭；注册送 50（用户提供），无签到（用户提供）。模型广场公开 132 个模型，default 1 倍、vip 0.9、svip 0.8；用户点名可用 gemini-3.8-flash（0.375 倍，补全 5 倍、缓存 0.1）与 deepseek-v4.1-flash-1017（0.5 倍，补全 4 倍、缓存 0.02），三组均可用。",
      registration: "邮箱注册，需邮箱验证，有点选验证码（走邀请链接）。",
      signupBonus: "50（用户提供）",
      dailyCheckin: "无（用户提供）",
      models: "用户点名：gemini-3.8-flash 0.375 倍、deepseek-v4.1-flash-1017 0.5 倍，default / vip / svip 三组均可用；广场共 132 个模型，分组 default 1 倍、vip 0.9、svip 0.8",
      experience: "注册送 50，无签到；gemini-3.8-flash 与 deepseek-v4.1-flash-1017 三组均可用（用户提供）",
      caveat: "**有模型破甲提示词注入，不要在隐私和安全的场所使用**（用户提供）。注册赠送 50、可用模型与无签到为用户提供，以站内实际发放和模型广场为准。倍率为站内公开价目，可能随时调整。",
      benefits: ["公益站", "邮箱注册", "注册送 50", "gemini-3.8-flash", "deepseek-v4.1-flash-1017", "132 个模型"],
      url: "https://eazydata.org/sign-up?aff=goIo",
      tone: "active",
    },
    {
      publishedAt: "2026-11-05 00:00",
      addedAt: "2026-11-05",
      updatedAt: "2026-11-06",
      updateNote: "福利缩减：进群绑定由送 5 改为送 2（合计 3 刀），群内签到改为充值 10 刀后解锁（用户提供）。",
      kind: "公益站 / 注册送 3 刀 / 签到需充值 10 刀解锁 / 0.08 倍不降智 GPT",
      name: "万家灯火",
      summary:
        "公益站，用链接注册送 1，进群 1064350952 绑定再送 2，合计 3 刀；群内签到改为充值 10 刀后解锁（均为用户提供）。有 0.08 倍不降智 GPT（用户提供）。公开价目 26 个国产模型，按量与按次两套价格，额度按人民币显示。",
      details:
        "站内名称万家灯火（wjapi.vip），站内自述「全球与国产模型，统一 API 入口」，Sub2API 程序，额度按人民币显示。注册限 QQ / 126 / Gmail 邮箱，需邮箱验证，无 GitHub / Linux DO 登录，无人机验证；用链接注册送 1，进 QQ 群 1064350952 绑定再送 2，合计 3 刀；群内签到需充值满 10 刀才解锁（均为用户提供）。有 0.08 倍不降智 GPT（用户提供）。公开价格清单 26 个模型，覆盖 DeepSeek、智谱 GLM、月之暗面 Kimi、腾讯混元、阿里 Qwen、小米 MiMo、MiniMax 七家，按量与按次两套计价。按量（元/百万 token，平常时段）：deepseek-v4-flash 系列与 v4.1-flash 输入 0.2 / 输出 0.8、deepseek-v4-pro 输入 0.9 / 输出 2.7、glm-5.3 输入 1.6 / 输出 5.6、glm-5.3-flash 输入 0.16 / 输出 0.56、kimi-k3 输入 4 / 输出 20、kimi-k3.1-pro 输入 2.6 / 输出 13.6、qwen3.8-max 输入 2.4 / 输出 7.2、qwen3.8-flash 输入 0.16 / 输出 0.54、hy3 输入 0.096 / 输出 0.4、mimo-v2.5 输入 0.1 / 输出 0.2、MiniMax-M3 输入 0.21 / 输出 0.81。DeepSeek 工作日高峰（北京时间 9–12 时、14–18 时）另有高峰价，周六日全天按平常时段。按次：deepseek-v4-flash 系列 0.01/次、deepseek-v4-pro 0.012/次、glm-5.3 0.012/次、glm-5.3-flash 0.008/次、MiniMax-M3 0.01/次、minimax-m2.7 0.005/次，均按上下文长度分档加价。联系方式 QQ 群 1064350952、Telegram t.me/wanjiaai；支付入口开启，低余额提醒跳转 flytoken.club。",
      registration: "QQ / 126 / Gmail 邮箱注册，需邮箱验证（走邀请链接）；进群 1064350952 绑定再送 2。",
      signupBonus: "链接注册送 1，进群绑定再送 2，合计 3 刀（用户提供）",
      dailyCheckin: "群内签到需充值 10 刀解锁（用户提供）",
      models: "0.08 倍不降智 GPT（用户提供）。公开价目另有 26 个国产模型，按量（元/百万 token）与按次两套：DeepSeek V4 flash 系列输入 0.2/输出 0.8 或 0.01/次、V4 pro 输入 0.9/输出 2.7 或 0.012/次、glm-5.3 输入 1.6/输出 5.6、glm-5.3-flash 输入 0.16/输出 0.56、kimi-k3 输入 4/输出 20、qwen3.8-max 输入 2.4/输出 7.2、qwen3.8-flash 输入 0.16/输出 0.54、hy3 输入 0.096/输出 0.4、mimo-v2.5 输入 0.1/输出 0.2、MiniMax-M3 输入 0.21/输出 0.81 或 0.01/次",
      experience: "链接注册送 1、进群绑定再送 2，合计 3 刀；群内签到需充值 10 刀解锁；0.08 倍不降智 GPT（用户提供）",
      caveat: "0.08 倍不降智 GPT 为用户提供，公开价格清单未列出 GPT，具体模型与开放情况以站内为准。绑定赠送与签到解锁条件为用户提供，以站内和群内实际发放为准：进群 1064350952 绑定才有额外的 2 刀，群内签到需充值 10 刀。DeepSeek 工作日高峰（北京时间 9–12 时、14–18 时）价格上浮，周六日全天按平常时段；按次价格随上下文长度分档加价。价格以站内公开价目为准，可能随时调整。",
      benefits: ["公益站", "QQ / 126 / Gmail 注册", "注册合计送 3 刀", "签到需充值 10 刀解锁", "0.08 倍不降智 GPT", "QQ 群 1064350952", "26 个国产模型"],
      url: "https://wjapi.vip/register?aff=ZJFB7ZVSEMYJ",
      tone: "active",
    },
    {
      publishedAt: "2026-11-05 00:00",
      addedAt: "2026-11-05",
      updatedAt: "2026-11-05",
      updateNote: "新收录：公益站，262 个模型、倍率极低，default 与 vip 两组均 1 倍。注册赠送与签到金额待确认。",
      kind: "公益站 / 模型多 / 倍率低",
      name: "Dubhe Free API",
      summary:
        "公益站，262 个模型，default 与 vip 两组均 1 倍，模型倍率极低。有签到，注册赠送与签到金额待确认。",
      details:
        "站内名称 Dubhe Free API（ai.skill.wales），New API 程序，额度按自定义货币「额度」显示。注册为邮箱注册，需邮箱验证，无 GitHub / Linux DO / Telegram 登录，无 Turnstile 人机验证；注册开放，签到功能开启，注册赠送与签到金额待确认。模型广场公开 262 个模型，全部按量计费，default 与 vip 两组均 1 倍。模型倍率普遍极低：gpt-4o 0.00025、gpt-6-sol / gpt-6.1-sol / gpt-6-astra 0.00375、claude-opus-4-6 / claude-fable-5 0.00375、gemini-4-argon 0.0001、gemini-3.6-flash 0.000025、grok-4.6 0.0001、kimi-k3 0.001、glm-5.3-flash 0.0000075、qwen3.8-flash 0.0000055、deepseek-v4.1-flash-1017 0.00375。另有一批标 [free] 的模型倍率 0.25（[free]glm-5.3、[free]claude-opus-5-5、[free]kimi-k3、[free]gpt-6-astra、[free]gpt-6.1-sol、[free]claude-fable-5-1 等）。站方公告：NOVA API（once.novai.su）对本站进行了渠道资助，共计给予价值 1000 左右的 key，其中约 600 已被批量刷号用掉，正在进行风控建设。页脚称公益项目、非商业服务、不保证 SLA。",
      registration: "邮箱注册，需邮箱验证（走邀请链接）。",
      signupBonus: "待确认",
      dailyCheckin: "有签到，金额待确认",
      models: "262 个模型，全部按量计费，default 与 vip 两组均 1 倍。倍率极低：gpt-6-sol / gpt-6.1-sol / gpt-6-astra 0.00375、claude-opus-4-6 / claude-fable-5 0.00375、gemini-4-argon 0.0001、grok-4.6 0.0001、kimi-k3 0.001、glm-5.3-flash 0.0000075。另有 [free] 前缀模型倍率 0.25",
      experience: "模型多、倍率极低；有签到",
      caveat: "注册赠送与签到金额未核实，待确认。模型倍率以站内模型广场为准，可能随时调整。站方公告称正在进行风控建设（NOVA API 资助的 key 约 600 已被批量刷号用掉）。页脚声明公益项目、非商业服务、不保证 SLA。额度按自定义货币「额度」显示。",
      benefits: ["公益站", "邮箱注册", "262 个模型", "倍率极低", "default 与 vip 均 1 倍", "有签到"],
      url: "https://ai.skill.wales/sign-up?aff=jqc8",
      tone: "active",
    },
    {
      publishedAt: "2026-11-05 00:00",
      addedAt: "2026-11-05",
      updatedAt: "2026-11-05",
      updateNote: "新收录：付费站（鸡蛋，展示在公益区）。注册送 3 米，gemini-3.8-flash 0.0035/次、gemini-4-argon-count 0.08/次；不要使用站内其他模型（用户提供）。",
      kind: "付费站 / 注册送 3 米 / 鸡蛋",
      name: "稳token",
      egg: true,
      pricing: "paid",
      summary:
        "付费站（鸡蛋，展示在公益区），注册送 3 米额度，无签到（用户提供）。只用 gemini-3.8-flash 0.0035/次 与 gemini-4-argon-count 0.08/次，不要使用站内其他模型。",
      details:
        "站内名称稳token（api.wentoken.si），New API 程序，额度按人民币显示。注册为邮箱注册，需邮箱验证，无 GitHub / Linux DO / Telegram 登录，无 Turnstile 人机验证；注册就送 3 米额度（站方公告，与用户口径一致），无签到。模型广场 102 个模型。用户点名只用两个：gemini-3.8-flash 每次调用 ¥0.0035，在 gemini限时超级特惠 组（0.35 倍，站方公告称 11 月 4 日起限时特惠一周）；gemini-4-argon-count 按次 ¥0.08，在 Gemini福利按次 组（1 倍）。站方公告另称 Gemini 3.8flash 和 4a 永久为成本价。其余分组（awsb官key可蒸馏 3.2 倍、cc max企业级稳定 1.5 倍、default 1 倍、gpt企业级稳定 0.3 倍、gpt-image生图 1 倍、旗舰国模等）的外国模型价格按人民币倍率计价，用户明确说不值、不要使用。接入地址 https://wentoken.si/v1；QQ 群 418438107（二群）、1127420849（三群），微信客服 wxai2366。",
      registration: "邮箱注册，需邮箱验证（走邀请链接）。",
      signupBonus: "3 米额度（用户提供，站方公告同口径）",
      dailyCheckin: "无",
      models: "只用两个：gemini-3.8-flash 每次 ¥0.0035（gemini限时超级特惠组，11月4日起限时一周）/ gemini-4-argon-count 每次 ¥0.08（Gemini福利按次组）。广场共 102 个模型，其余不要使用",
      experience: "注册送 3 米；gemini-3.8-flash 0.0035/次、gemini-4-argon-count 0.08/次（用户提供）",
      caveat: "按鸡蛋对待：只薅注册送的免费额度，付费体验没验证过，充值请谨慎。**不要使用站内其他模型**——外国模型价格按人民币倍率计价，不值（用户提供）。3.8-flash 的 0.0035/次是限时特惠（站方公告 11 月 4 日起一周），过期价格以站内为准。额度按人民币显示。",
      benefits: ["鸡蛋福利", "邮箱注册", "注册送 3 米", "无签到", "gemini-3.8-flash 0.0035/次", "gemini-4-argon-count 0.08/次", "不要使用其他模型"],
      url: "https://api.wentoken.si/sign-up?aff=HMTK",
      tone: "active",
    },
    {
      publishedAt: "2026-11-03 00:00",
      addedAt: "2026-11-03",
      updatedAt: "2026-11-05",
      updateNote: "GPT 上下文不双倍计费，目前主力（用户提供）。",
      kind: "付费站 / 目前主力 / 双11活动 / 0.01 不降智 GPT",
      name: "API 智纽",
      recommended: true,
      summary:
        "付费站，目前主力（用户提供）。GPT 上下文不双倍计费。双 11 活动：0.01 倍、100% 不降智、95% 缓存命中、1 秒首字的 GPT，该分组现在就开着（用户提供），持续到 11 月 11 日 23:59。注册不送。",
      details:
        "站内名称 API 智纽（ai.apizn.com），New API 程序，额度按美元显示。注册支持邮箱（需邮箱验证并开 Turnstile 人机验证）、GitHub 与 Linux DO，无 Telegram 登录；注册不送（用户提供），无签到。模型广场公开 46 个模型、9 个分组。双 11 活动（站方公告，与用户口径一致）：「日子不过了 GPT 0.01 炸一波」，100% 不降智、95% 缓存命中率、0.01 倍率、不限模型（不含生图），限个人开发使用、禁止外接、限 10 RPM 3 并发；公告称 11 月 2 日全天不限量、11 月 3 日起每晚供应 1 小时，持续至 11 月 11 日 23:59，但用户反馈该分组现在就开着，不限于晚上。用户补充该时段首字延迟约 1 秒，并补充 GPT 上下文不双倍计费、目前主力。对应分组【GPT】Team5X号池，站方标注自营号池、不降智、限 10 并发 25 RPM、每日 21 点 0.009 福利倍率。其余分组：【GPT】官KEY企业 0.24（站方标注 100% 不降智、企业级稳定）、【GPT】Team5X企业 0.18（不限并发不限 RPM）、【Claude】CC满血满智 1.35、【Gemini】反重力 0.5、【Grok】Heavy号池 0.2、【Deepseek】官方API 1、【生图】GPT生图专用 0.1。另有 VIP 会员：累计充值 500 / 2000 / 5000 元享钱包消费 9.8 / 9.5 / 9 折。",
      registration: "邮箱注册（需邮箱验证与 Turnstile）、GitHub 或 Linux DO（走邀请链接）；注册不送。",
      signupBonus: "无（用户提供）",
      dailyCheckin: "无",
      models: "46 个模型。活动分组【GPT】Team5X号池：0.01 倍（站方标注每日 21 点 0.009 福利倍率）、100% 不降智、95% 缓存、1 秒首字（用户提供），含 gpt-6-sol / 6.1-sol / 6-astra / 6-luna、gpt-5.6-luna / sol / terra、gpt-5.5、gpt-image-2 系列。其余：官KEY企业 0.24、Team5X企业 0.18、CC满血满智 1.35、Gemini 反重力 0.5、Grok Heavy 0.2、Deepseek 官方 1、GPT 生图 0.1",
      experience: "目前主力；GPT 上下文不双倍计费；双 11 活动 0.01 倍不降智、95% 缓存、1 秒首字的 GPT，该分组现在就开着（用户提供）",
      caveat: "付费站，注册不送（用户提供）。活动限个人开发使用、禁止外接，限 10 RPM 3 并发（站方公告）。公告写的是 11 月 3 日起每晚只供应 1 小时，但用户反馈该分组现在就开着、不限于晚上，实际开放时段以站内为准；活动持续至 11 月 11 日 23:59，过期即恢复原价。1 秒首字为用户提供，以实际调用为准。站方标注的不降智与 95% 缓存命中率为活动口径，以实际调用为准。",
      benefits: ["付费站", "目前主力", "GPT 上下文不双倍计费", "注册不送", "双11活动至11月11日", "0.01 倍不降智 GPT", "95% 缓存", "1 秒首字", "46 个模型"],
      url: "https://ai.apizn.com/sign-up?aff=AFT4",
      pricing: "paid",
      tone: "active",
    },
    {
      publishedAt: "2026-11-02 00:00",
      addedAt: "2026-11-02",
      updatedAt: "2026-11-02",
      updateNote: "新收录：公益站，免费模型多（用户提供）；Unlimited 组 0 倍 59 个、Free 组 0.01 倍 9 个。注册赠送与签到金额待确认。",
      kind: "公益站 / 免费模型多",
      name: "Jasper",
      summary:
        "公益站，免费模型多（用户提供）。149 个模型，Unlimited 组 0 倍 59 个、Free 组 0.01 倍 9 个。额度按自定义货币 ✦ 显示。",
      details:
        "站内名称 Jasper（api.yjs.im），New API 程序，额度按自定义货币 ✦ 显示，站方公告充值比例 ✦10 = $1.6 = ¥10。注册为邮箱注册并需邮箱验证，同时支持 GitHub 登录，无 Linux DO / Telegram 登录，无 Turnstile 人机验证；注册开放（站方公告）。模型广场公开 149 个模型、20 余个分组。免费模型集中在两组：Unlimited 组 0 倍、59 个（站方标注不限制二次转发与使用量，含 nvidia/deepseek-v4.1-flash、amd/deepseek-v4-flash、nvidia/glm-5.3-flash、nvidia/glm-5.3、nvidia/step-5-preview、sensenova-6.8-flash-lite、kilo-auto/free、openrouter/free 等）；Free 组 0.01 倍、9 个（deepseek-v4-flash、deepseek-v4-pro、deepseek-v4.1-flash、glm-5.3、glm-5.3-flash、glm-5.2、step-5-preview、claude-opus-5-5-web），站方标注免费模型随时调整、禁止转发。其余分组为付费倍率，如 DeepSeek 0.06、OpenModels 0.15、Codex-Budget 0.07、Gpt-Undegraded 0.12（站方标注不降智但不稳定）、Claude-Kiro-Discount 0.06、Gemini 0.25。站方页脚声明仅面向海外华人、中国大陆地区请勿使用；唯一联系方式 xunqian0818@gmail.com，Telegram 频道 t.me/JasperNotice。",
      registration: "邮箱注册并需邮箱验证，也支持 GitHub 登录（走邀请链接）。",
      signupBonus: "待确认",
      dailyCheckin: "有签到，金额待确认",
      models: "149 个模型。免费：Unlimited 组 0 倍 59 个（nvidia/deepseek-v4.1-flash、amd/deepseek-v4-flash、nvidia/glm-5.3-flash、nvidia/glm-5.3、nvidia/step-5-preview、sensenova-6.8-flash-lite、kilo-auto/free、openrouter/free 等）/ Free 组 0.01 倍 9 个（deepseek-v4-flash、deepseek-v4-pro、deepseek-v4.1-flash、glm-5.3、glm-5.3-flash、glm-5.2、step-5-preview、claude-opus-5-5-web）。付费组：DeepSeek 0.06、OpenModels 0.15、Codex-Budget 0.07、Gpt-Undegraded 0.12、Claude-Kiro-Discount 0.06、Gemini 0.25",
      experience: "免费模型多：Unlimited 组 0 倍 59 个、Free 组 0.01 倍 9 个（用户提供有很多免费模型）",
      caveat: "注册赠送与签到金额未核实，待确认。免费模型以站内为准，站方标注 Free 组随时调整并禁止转发；Unlimited 组标注不限制二次转发与使用量。页脚声明仅面向海外华人、中国大陆地区请勿使用。额度按自定义货币 ✦ 显示，站方公告充值比例 ✦10 = $1.6 = ¥10。",
      benefits: ["公益站", "邮箱或 GitHub 注册", "Unlimited 组 0 倍 59 个", "Free 组 0.01 倍 9 个", "149 个模型", "有签到"],
      url: "https://api.yjs.im/sign-up?aff=5uGC",
      tone: "active",
    },
    {
      publishedAt: "2026-11-02 00:00",
      addedAt: "2026-11-02",
      updatedAt: "2026-11-02",
      updateNote: "新收录：付费站（鸡蛋，展示在公益区），注册送的额度能用 150 次 gemini-3.8-flash、无签到（用户提供），按鸡蛋福利对待、用完就扔。",
      kind: "付费站（鸡蛋） / 能用 150 次 gemini-3.8-flash / 无签到 / 鸡蛋",
      name: "芙卡卡の小食堂",
      egg: true,
      pricing: "paid",
      summary:
        "付费站（鸡蛋，展示在公益区），注册送的额度能用 150 次 gemini-3.8-flash，没有签到（用户提供）。当鸡蛋福利用，用完就扔。额度按自定义货币 🍭 显示。",
      details:
        "站内名称芙卡卡の小食堂（Fukaka AI，api.fuka.win），New API 程序，额度按自定义货币 🍭 显示。注册为邮箱注册，需邮箱验证，无 GitHub / Linux DO / Telegram 登录，无 Turnstile 人机验证；注册送的额度能用 150 次 gemini-3.8-flash，没有签到（均为用户提供）。登录后模型广场 64 个模型（Anthropic 34、Google 20、OpenAI 4、DeepSeek 3、智谱 3），分组有 default、哈基米专享、哈基米按量、小克专享、小克按量，倍率均显示 1 倍；按量计费 26 个、按次计费 38 个。抽看到的价格：百香果+ 的 claude-4.x 6/次、覆盆子的 claude-4.5/4.6 8/次、孤生竹的 claude-4.5 输入 100 / 输出 500 / 缓存 10（每百万）、芙容浦的 gemini-4-argon 输入 140 / 输出 700（每百万）、originali 与 deepseek 1/次。站方页脚称是独立第三方聚合转发，不直接收款，充值只走第三方寄售的兑换码。",
      registration: "邮箱注册，需邮箱验证（走邀请链接）。",
      signupBonus: "能用 150 次 gemini-3.8-flash（用户提供）",
      dailyCheckin: "无（用户提供）",
      models: "注册额度能用 150 次 gemini-3.8-flash（用户提供）。广场共 64 个模型（Anthropic 34、Google 20、OpenAI 4、DeepSeek 3、智谱 3）；分组 default / 哈基米专享 / 哈基米按量 / 小克专享 / 小克按量均 1 倍；按次 38 个、按量 26 个。抽查：claude-4.x 6/次、claude-4.5/4.6 8/次、claude-4.5 按量输入 100/输出 500、gemini-4-argon 输入 140/输出 700、deepseek 1/次",
      experience: "注册额度能用 150 次 gemini-3.8-flash、无签到（用户提供）；当鸡蛋福利，用完就扔",
      caveat: "按鸡蛋福利对待：只薅注册送的免费额度，付费体验没验证过，充值请谨慎，用完就扔。能用 150 次 gemini-3.8-flash 与无签到为用户提供，以站内实际显示为准。其余模型价格为登录后广场抽查，分组与价格随时可能变，以站内为准。额度按自定义货币 🍭 显示。",
      benefits: ["付费站（鸡蛋）", "鸡蛋福利", "邮箱注册", "能用 150 次 gemini-3.8-flash", "无签到", "64 个模型", "用完就扔"],
      url: "https://api.fuka.win/sign-up?aff=Erxa",
      tone: "active",
    },

    {
      publishedAt: "2026-11-01 00:00",
      addedAt: "2026-11-01",
      updatedAt: "2026-11-01",
      updateNote: "新收录：公益站，注册送 1、签到 0.5 左右（用户提供）；最近每天限制 100 个注册（用户提供，站方公告同日提示已达限制）。",
      kind: "公益站 / 注册送 1 / 签到 0.5 左右",
      name: "大白饭",
      summary:
        "公益站，注册送 1，签到 0.5 左右（用户提供）。61 个模型，NIM 英伟达免费模型组 0 倍、default 0.08、gemini 0.12。最近每天限制 100 个注册（用户提供）。",
      details:
        "站内名称大白饭（newapi.hkkkj.qzz.io），New API 程序，额度按美元显示。注册为邮箱注册，需邮箱验证并开 Turnstile 人机验证，无 GitHub / Linux DO / Telegram 登录；注册送 1，每日签到 0.5 左右（均为用户提供）。最近每天限制 100 个注册（用户提供），站方公告同日提示「今日注册达限制，如需注册请明日再来」。模型广场公开 61 个模型，4 个分组：NIM 英伟达免费模型 0 倍（24 个，含 glm-5.3-flash-free、z-ai/glm-5.3-flash、nvidia/nemotron 系列、llama 系列等）、default 0.08 倍（27 个，含 gpt-6-luna、MiniMax-M2.5 / M3.1-Flash、glm-5.3-flash-free、kilo-auto/free 等）、gemini 0.12 倍（7 个，含 gemini-3.5-flash 与 3.6-flash 及其 thinking 版本，站方标注稳定性一般）、image 1 倍（生图分组，hidream、hy-image-3.5 等）。官方交流群 QQ 1078089816；站方提醒创建密钥请自行选择分组。",
      registration: "邮箱注册，需邮箱验证并完成 Turnstile 人机验证（走邀请链接）；最近每天限制 100 个注册。",
      signupBonus: "1（用户提供）",
      dailyCheckin: "0.5 左右（用户提供）",
      models: "61 个模型：NIM 英伟达免费模型组 0 倍（glm-5.3-flash、nemotron、llama 等）/ default 0.08 倍（gpt-6-luna、MiniMax M2.5 与 M3.1-Flash）/ gemini 0.12 倍（3.5 与 3.6-flash 及 thinking 版）/ image 生图组",
      experience: "注册送 1、签到 0.5 左右（用户提供）；NIM 组 0 倍免费模型多",
      caveat: "注册赠送与签到金额为用户提供，以站内实际显示为准。最近每天限制 100 个注册（用户提供），当日满额后需次日再来。创建密钥时需自行选择分组；gemini 分组站方标注稳定性一般。",
      benefits: ["公益站", "邮箱注册", "注册送 1", "签到 0.5 左右", "NIM 免费模型组 0 倍", "61 个模型", "每天限 100 注册"],
      url: "https://newapi.hkkkj.qzz.io/sign-up?aff=SrUj",
      tone: "active",
    },
    {
      publishedAt: "2026-11-01 00:00",
      addedAt: "2026-11-01",
      updatedAt: "2026-11-01",
      updateNote: "新收录：付费站，007 倍 90 缓存，GPT 全模型不降智（用户提供）。",
      kind: "付费站 / 007 / 90 缓存 / GPT 全模型不降智",
      name: "tntapi",
      summary:
        "付费站，007 倍、90 缓存，GPT 全模型不降智（用户提供）。",
      details:
        "站内域名 tntapi.com，走邀请链接注册。007 倍、90 缓存，GPT 全模型不降智（均为用户提供）。公开接口未能访问（站点返回 403），站名与倍率细节以站内实际显示为准。",
      registration: "通过邀请链接注册。",
      signupBonus: "未提供",
      dailyCheckin: "未提供",
      models: "GPT 全模型，不降智（用户提供）",
      experience: "007 倍、90 缓存；GPT 全模型不降智（用户提供）",
      caveat: "付费站。007 倍、90 缓存与 GPT 全模型不降智均为用户提供，以站内实际显示为准。公开接口返回 403 未能核实。",
      benefits: ["付费站", "007 倍", "90 缓存", "GPT 全模型不降智"],
      url: "https://tntapi.com/register?aff=YEHKYD842LNC",
      pricing: "paid",
      tone: "active",
    },
    {
      publishedAt: "2026-11-01 00:00",
      addedAt: "2026-11-01",
      updatedAt: "2026-11-01",
      updateNote: "新收录：付费站，008 倍 80 缓存，GPT 全模型不降智（用户提供）。",
      kind: "付费站 / 008 / 80 缓存 / GPT 全模型不降智",
      name: "梦幻API",
      summary:
        "付费站，008 倍、80 缓存，GPT 全模型不降智（用户提供）。",
      details:
        "站内名称梦幻API（mhapi.net）。008 倍、80 缓存，GPT 全模型不降智（均为用户提供）。公开 status 接口返回 404、价格接口未开放，模型清单与分组以登录后站内为准。",
      registration: "通过邀请链接注册。",
      signupBonus: "未提供",
      dailyCheckin: "未提供",
      models: "GPT 全模型，不降智（用户提供）",
      experience: "008 倍、80 缓存；GPT 全模型不降智（用户提供）",
      caveat: "付费站。008 倍、80 缓存与 GPT 全模型不降智均为用户提供，以站内实际显示为准。公开接口未返回数据。",
      benefits: ["付费站", "008 倍", "80 缓存", "GPT 全模型不降智"],
      url: "https://mhapi.net/register?aff=MPFATHYUYACF",
      pricing: "paid",
      tone: "active",
    },
    {
      publishedAt: "2026-11-01 00:00",
      addedAt: "2026-11-01",
      updatedAt: "2026-11-01",
      updateNote: "新收录：付费站，GPT 007 不降智（用户提供）。",
      kind: "付费站 / GPT 007 / 不降智",
      name: "beiluoxi",
      summary:
        "付费站，GPT 007 不降智（用户提供）。",
      details:
        "站内域名 beiluoxi.ccwu.cc，走邀请链接注册。GPT 007 不降智（用户提供）。公开接口连接被重置，站名与更多细节以站内实际显示为准。",
      registration: "通过邀请链接注册。",
      signupBonus: "未提供",
      dailyCheckin: "未提供",
      models: "GPT 007，不降智（用户提供）",
      experience: "GPT 007 不降智（用户提供）",
      caveat: "付费站。GPT 007 与不降智均为用户提供，以站内实际显示为准。公开接口连接被重置，未能核实。",
      benefits: ["付费站", "GPT 007", "不降智"],
      url: "https://beiluoxi.ccwu.cc/register?aff=EKZSES6FNVPX",
      pricing: "paid",
      tone: "active",
    },
    {
      publishedAt: "2026-10-31 00:00",
      addedAt: "2026-10-31",
      updatedAt: "2026-10-31",
      updateNote: "补充登录后模型广场信息：339 个模型、156 个分组可见，按量 172 个、按次 167 个；有多个 0.001 倍限时免费分组。",
      kind: "公益站 / 注册送 3 / 多限时免费活动",
      name: "玖观API",
      summary:
        "公益站，注册送 3（用户提供）。**339 个模型**，按量 172 个、按次 167 个；**有多个 0.001 倍限时免费分组**（DeepSeek/GLM/Kimi 免费使用、Gemini 2.5 flash 免费使用、小克 Claude 限时活动）。QQ 群 498648355。",
      details:
        "站内名称玖观API（jiuguan.cloud），New API 程序，额度按自定义货币 ✨ 显示。注册为邮箱注册，需邮箱验证并开 Turnstile 人机验证，无 GitHub / Linux DO / Telegram 登录；注册送 3（用户提供）。登录后模型广场显示 **339 个模型、156 个分组**，其中按量计费 172 个、按次计费 167 个；模型覆盖 Claude 163 个（opus 4-5~5-5、sonnet 4-4.6、haiku 4-5~5-5，分 Kiro、量、Anti、次等前缀）、Gemini 84 个、Grok 15 个、Kimi 6 个、MiniMax 6 个、GLM 6 个、GPT 3 个、DeepSeek 2 个。分组倍率公开：default ×1、default +1 / +2 等倍率组，以及多个 0.001 倍限时免费分组——「DeepSeek(GLM)Kimi免费使用」、「Gemini 2.5 flash免费使用」、「小克Claude限时活动分组」。站方公告：活动一为 DeepSeek、4-argon、gemini 3.8、Claude 四个模型轮流限时免费；活动二为不定时发放额度兑换码；活动三为 OpenRouter 渠道 4-Argon 与 3.8 限时一天对所有用户开放；活动四为 SVIP 分组神秘礼物。SVIP 分组已可免费使用 Gemini 2.5（站方称后续逐步放开给全用户）。站方称已上线 Anti、Vertex、Kiro、OpenCode、OpenRouter 多个渠道，几乎所有模型自营管理，并上线了「空回补偿」功能；KIMI-3.1 PRO 已上线，SVIP 分组只有 OR 渠道的 Claude 与 Gemini 全模型（站方称抗截断但价格贵）。邀请活动：分享链接好友注册得 1 额度，单笔充值或兑换满 10 再得 5 额度。官方 QQ 群 498648355。",
      registration: "邮箱注册，需邮箱验证并完成 Turnstile 人机验证（走邀请链接）。",
      signupBonus: "3（用户提供）",
      dailyCheckin: "以站内实际显示为准",
      models: "339 个模型：Claude 163（opus 4-5~5-5、sonnet 4~4.6、haiku 4-5~5-5）/ Gemini 84 / Grok 15 / Kimi 6 / MiniMax 6 / GLM 6 / GPT 3 / DeepSeek 2；多个 0.001 倍限时免费分组",
      experience: "注册送 3（用户提供）；模型量很大，限时免费分组多",
      caveat: "注册赠送为用户提供，以站内实际显示为准。限时免费活动、SVIP 权益与渠道情况均来自站方公告，活动随时可能调整或结束，以群内和站内最新公告为准；0.001 倍限时免费分组的可用模型和结束时间以站内分组说明为准。",
      benefits: ["公益站", "邮箱注册", "注册送 3", "339 个模型", "0.001 倍限时免费分组", "模型轮流限时免费", "SVIP 免费用 Gemini 2.5", "空回补偿", "QQ 群 498648355"],
      url: "https://jiuguan.cloud/sign-up?aff=PvxS",
      tone: "active",
    },
    {
      publishedAt: "2026-10-31 00:00",
      addedAt: "2026-10-31",
      updatedAt: "2026-10-31",
      updateNote: "新收录：公益站，注册送 110、签到 80 左右（用户提供）；34 个模型，单一默认分组。",
      kind: "公益站 / 注册送 110 / 签到 80 左右",
      name: "Velunqi",
      summary:
        "公益站，注册送 110，签到 80 左右（用户提供）。34 个模型，单一默认分组，额度按人民币显示。",
      details:
        "站内名称 Velunqi（velunqi.asia），New API 程序，额度按人民币显示。注册为邮箱注册，需邮箱验证，无 GitHub / Linux DO / Telegram 登录，无 Turnstile 人机验证；注册送 110，每日签到 80 左右（均为用户提供）。模型广场公开 34 个模型，只有 default 一个分组：DeepSeek（v4-flash 0.5、v4.1-flash 1、v4-pro 5）、GLM（5.3-flash 0.05、5.2 0.5、5.3 2.5）、Kimi（k2.8 0.5、k3 2.5、k3.1-pro 37.5）、MiniMax（m3 与 m3.1-flash 0.05）、mimo-v2.6-pro 0.05、hy3 与 hy4 0.05、space-bunny 0.05、step-5-preview 0.005、sensenova-6.8-flash-lite 0.005，另有 Qwen3.8-27B、Qwen3.8-Flash-Next、Qwen3-Embedding-8B、MiniCPM-V-4.7-35B-A3B、stepaudio-2.5 系列等。",
      registration: "邮箱注册，需邮箱验证（走邀请链接）。",
      signupBonus: "110（用户提供）",
      dailyCheckin: "80 左右（用户提供）",
      models: "34 个模型：DeepSeek（v4-flash、v4.1-flash、v4-pro）/ GLM（5.2、5.3、5.3-flash）/ Kimi（k2.8、k3、k3.1-pro）/ MiniMax（m3、m3.1-flash）/ hy3、hy4、step-5-preview、sensenova、Qwen3.8 等",
      experience: "注册送 110、签到 80 左右（用户提供）；倍率跨度大，便宜的模型能到 0.005",
      caveat: "注册赠送与签到金额为用户提供，以站内实际显示为准。模型倍率跨度极大（step-5-preview 与 MiniCPM 0.005，kimi-k3.1-pro 37.5），实际消耗以站内模型广场和调用记录为准。",
      benefits: ["公益站", "邮箱注册", "注册送 110", "签到 80 左右", "34 个模型", "额度按人民币显示"],
      url: "https://velunqi.asia/sign-up?aff=EHhE",
      tone: "active",
    },
    {
      publishedAt: "2026-10-30 00:00",
      addedAt: "2026-10-30",
      updatedAt: "2026-10-30",
      updateNote: "新收录：公益站，注册送 30、每日签到送 50（用户提供）；13 个模型，default / vip 两组均 1 倍率。",
      kind: "公益站 / 注册送 30 / 签到送 50",
      name: "ThousandYuan Ai",
      summary:
        "公益站，注册送 30，每日签到送 50（用户提供）。13 个模型，default 与 vip 两组都是 1 倍率，含 Claude、GPT、Gemini、DeepSeek、Grok、Kimi 等。",
      details:
        "站内名称 ThousandYuan Ai（api.thousandyuan.dpdns.org），New API 程序，额度按美元显示。注册为邮箱注册，需邮箱验证，无 GitHub / Linux DO / Telegram 登录，无 Turnstile 人机验证；注册送 30，每日签到送 50（均为用户提供）。模型广场公开 13 个模型，分 default 与 vip 两组、倍率均为 1：claude-opus-5-5、claude-sonnet-5-0、gpt-6-1-sol、gemini-4、deepseek-v4.1-flash、grok-4.7、glm-5.3、glm-5.3-flash、qwen3.8、kimi-k2.6、minimax-m3、minimax-m3.1-flash、spark-x2.6。",
      registration: "邮箱注册，需邮箱验证（走邀请链接）。",
      signupBonus: "30（用户提供）",
      dailyCheckin: "50（用户提供）",
      models: "claude-opus-5-5、claude-sonnet-5-0、gpt-6-1-sol、gemini-4、deepseek-v4.1-flash、grok-4.7、glm-5.3 / 5.3-flash、qwen3.8、kimi-k2.6、minimax-m3 / m3.1-flash、spark-x2.6（default / vip 两组均 1 倍）",
      experience: "注册送 30、每日签到送 50（用户提供）；主流模型齐全，倍率 1 倍",
      caveat: "注册赠送与签到金额为用户提供，以站内实际显示为准。模型与倍率以站内模型广场为准，可能随时调整。",
      benefits: ["公益站", "邮箱注册", "注册送 30", "签到送 50", "13 个模型", "default / vip 均 1 倍"],
      url: "https://api.thousandyuan.dpdns.org/sign-up?aff=vDuG",
      tone: "active",
    },
    {
      publishedAt: "2026-10-28 00:00",
      addedAt: "2026-10-28",
      updatedAt: "2026-10-31",
      updateNote: "改为公益站并加站长推荐（用户要求）；重新核对模型广场：现为 8 个模型，价格均显示 $0，Eggs 分组 0 倍。",
      kind: "公益站 / 8 个模型免费 / 站长推荐",
      name: "猫のAPI",
      recommended: true,
      summary:
        "公益站，模型免费。登录后模型广场现为 8 个模型，输入/输出/缓存读取价格均显示 $0；有 Eggs 分组（0 倍）。注册送 0.1（用户提供）。",
      details:
        "站内名称猫のAPI（www.catpawrouter.com），New API 程序，额度按美元显示。注册为邮箱注册，需邮箱验证并开 Turnstile 人机验证，无 GitHub / Linux DO / Telegram 登录；注册送 0.1（用户提供）。重新核对登录后的模型广场：当前启用 8 个模型，输入/输出/缓存读取价格均显示 $0/1M，即免费——claude-opus-5-5、gpt-6.1-sol、gpt-6.1-terra、gpt-5.2、kimi-k3、kimi-k3.1-pro、deepseek-flash（即 DeepSeek V4.1 Flash 1017 快照）、glm-5.2、sensenova-6.8-flash-lite。分组筛选项现为 Eggs（0 倍）与 default（×1）；站方在 Eggs 分组说明里自述「赛博鸡蛋分组，本分组不售后，不保证可用性与延迟」，这是站内自带的分组名，不是本站给它贴的标签。此前公开价格接口显示的分组（ChatGPT-Official 0.35、Claude-Max 1.1、ChinaModelsPool①②③ 等）与 33 个模型的清单已不在当前模型广场中，价格随时可能调整，以登录后站内实际显示为准。",
      registration: "邮箱注册，需邮箱验证并完成 Turnstile 人机验证（走邀请链接）。",
      signupBonus: "0.1（用户提供）",
      dailyCheckin: "以站内实际显示为准",
      models: "8 个模型，价格均显示 $0：claude-opus-5-5、gpt-6.1-sol、gpt-6.1-terra、gpt-5.2、kimi-k3、kimi-k3.1-pro、deepseek-flash（V4.1 Flash 1017）、glm-5.2、sensenova-6.8-flash-lite",
      experience: "模型免费；注册送 0.1（用户提供）",
      caveat: "模型广场现显示 8 个模型且价格均为 $0，但价格随时可能调整，以登录后站内实际显示为准。站内的 Eggs 分组（0 倍）由站方标注不售后、不保证可用性与延迟，这是站方自带的分组名。注册赠送为用户提供。",
      benefits: ["公益站", "邮箱注册", "模型免费", "8 个模型", "claude-opus-5-5", "gpt-6.1 系列", "kimi-k3", "deepseek-flash 1017", "站长推荐"],
      url: "https://www.catpawrouter.com/sign-up?aff=YugA",
      tone: "active",
    },

    {
      publishedAt: "2026-10-26 00:00",
      addedAt: "2026-10-26",
      updatedAt: "2026-10-26",
      updateNote: "新收录：付费酒馆站，注册送 2.5、没有签到（用户提供）；重点：argon 0.02/次。",
      kind: "付费站 / 酒馆站 / 注册送 2.5 / argon 0.02/次",
      name: "秋刀鱼",
      summary:
        "付费酒馆站，注册送 2.5，没有签到（用户提供）。重点：argon 0.02/次（用户提供）。",
      details:
        "站内名称秋刀鱼（qiudaoy.com），New API 程序，额度按自定义货币 🐟️ 显示。注册为邮箱注册，需邮箱验证，无 GitHub / Linux DO / Telegram 登录。注册送 2.5，没有签到（均为用户提供）。重点：argon 0.02/次（用户提供），适合酒馆场景；其余模型与分组倍率以登录后站内显示为准。",
      registration: "邮箱注册，需邮箱验证（走邀请链接）。",
      signupBonus: "2.5（用户提供）",
      dailyCheckin: "无（用户提供）",
      models: "重点：argon 0.02/次（用户提供）；其余模型以登录后站内显示为准",
      experience: "注册送 2.5（用户提供）；argon 0.02/次，适合酒馆",
      caveat: "付费酒馆站。注册赠送、argon 0.02/次与没有签到均为用户提供，以站内实际显示为准；其余模型与倍率以登录后站内模型广场为准。",
      benefits: ["付费站", "酒馆站", "注册送 2.5", "没有签到", "argon 0.02/次"],
      url: "https://qiudaoy.com/sign-up?aff=V9zw",
      pricing: "paid",
      tone: "active",
    },
    {
      publishedAt: "2026-10-26 00:00",
      addedAt: "2026-10-26",
      updatedAt: "2026-11-24",
      updateNote: "注册链接改为 api.krisphyn.cc（原 free 域名超时不通）；站点仍开放注册，模型现为 86 个、21 个分组，CN 模型砍掉部分并涨价（站方公告）。",
      kind: "公益站 / 注册送 1 / 签到 0.6",
      name: "Krisphyn API",
      summary:
        "公益站，注册送 1、签到 0.6（用户提供）。106 个模型，22 个分组，免费组 0.01 倍含 18 个模型（step-5-preview、kimi-k3、gemini-3.8-flash 等）；公告称不对中国大陆用户开放，注册后需做非中国大陆认证。",
      details:
        "站内名称 Krisphyn API（api.krisphyn.cc），New API 程序，额度按自定义货币 🍀 显示。注册支持邮箱（需验证）、GitHub 与 Telegram OAuth，无 Linux DO 登录，无 Turnstile 人机验证；注册送 1、每日签到 0.6（均为用户提供）。模型广场公开 106 个模型，22 个分组：免费组 0.01 倍（18 个，含 step-5-preview、Qwen3.8-27B、longcat-2.5、mimo-v2.6-flash、gemini-3.8-flash、sensenova-6.8-flash-lite、agnes-2.5-flash、kimi-k3 等）；付费分组 agnes 0.01、audio 0.02、autoclaw 0.01、claude 0.03（claude-opus-5、opus-4.8、haiku-4.5、fable-5.1 等）、deepseek 0.011、gemini gcp(不惠) 0.205、glm 0.01（glm-4.5-air、5.2、4.7-flash、5.3）、gpt 0.028（站方标注「不稳」）、gpt plus(特惠) 0.053（站方标注稳定性一般）、grok 0.02（grok-4.6、composer-2.5-fast、4.3 等）、kimi 0.015、qwen 0.02、sensenova 0.1、video generations 0.1 等。站方公告：本站不对中国大陆用户开放，新账号注册后需前往页面进行非中国大陆用户认证；付款金额不含平台手续费，需足额支付；模型广场显示「看不到」状态不代表使用不了，可自行尝试。官方 QQ 1126949271、Telegram t.me/+oNk9wfnLeVkxNDJh。",
      registration: "邮箱（需验证）、GitHub 或 Telegram OAuth 注册（走邀请链接）；公告称不对中国大陆用户开放，注册后需做非中国大陆用户认证。",
      signupBonus: "1（用户提供）",
      dailyCheckin: "0.6（用户提供）",
      models: "106 个模型：免费组 18 个（step-5-preview、kimi-k3、gemini-3.8-flash、Qwen3.8-27B、longcat-2.5、mimo-v2.6-flash、sensenova-6.8-flash-lite、agnes-2.5-flash 等）/ Claude（opus-5、4.8、haiku-4.5、fable-5.1）/ Gemini（3.5/3.6/3-pro）/ DeepSeek（v4.1-flash-1017）/ GLM（4.5-air、5.2、5.3）/ Grok（4.6、4.3、composer-2.5-fast）/ Kimi / Qwen 等",
      experience: "注册送 1、签到 0.6（用户提供）；106 个模型，免费组 0.01 倍",
      caveat: "**公告称本站不对中国大陆用户开放，注册后需做非中国大陆用户认证**。注册赠送与签到金额为用户提供，以站内实际显示为准。模型广场的「看不到」状态不一定代表不可用，可自行尝试；gpt 分组站方标注「不稳」、gpt plus 标注稳定性一般。额度为自定义货币 🍀，付款金额不含平台手续费需足额支付。分组倍率与模型可能随时调整。",
      benefits: ["公益站", "邮箱 / GitHub / Telegram 登录", "注册送 1", "签到 0.6", "免费组 0.01 倍（18 个模型）", "106 个模型", "22 个分组"],
      url: "https://api.krisphyn.cc/sign-up?aff=RHNm",
      tone: "active",
    },
    {
      publishedAt: "2026-10-24 00:00",
      addedAt: "2026-10-24",
      updatedAt: "2026-10-24",
      updateNote: "新收录：公益站，注册无赠送、签到 15 左右（用户提供）；支持邮箱、GitHub 与 Linux DO 登录，额度按美元显示。",
      kind: "公益站 / 签到 15 左右",
      name: "HyxAPI",
      summary:
        "公益站，注册无赠送，签到 15 左右（用户提供）。支持邮箱、GitHub 与 Linux DO 登录，额度按美元显示。模型有 DeepSeek V4 系列、GLM 5.x、GPT 5.6 等。",
      details:
        "站内名称 HyxAPI（hyxware.com），New API 程序，额度按美元显示。支持邮箱注册（需邮箱验证）、GitHub 与 Linux DO 登录，无 Turnstile 人机验证。注册无赠送，每日签到 15 左右（均为用户提供）。模型页公开价格：deepseek-v4-flash-0731 输入 $0.44 / 输出 $1.32 每 1M，deepseek-v4-pro $0.66/$1.98，deepseek-v4-pro-0813 $0.6918/$2.0754，deepseek-v4.1-flash $0.165/$0.66，glm-5 $0.59758/$2.68911，glm-5.1 $0.89637/$3.58548，另有 glm-5.2、glm-5.3、gpt-5.6-luna 等；DeepSeek 分组首 Token 约 2.7 秒。模型卡片带实时成功率、延迟与吞吐。",
      registration: "邮箱注册（需邮箱验证），或 GitHub / Linux DO 登录（走邀请链接）。",
      signupBonus: "无",
      dailyCheckin: "15 左右（用户提供）",
      models: "DeepSeek V4 系列（v4-flash-0731、v4-pro、v4-pro-0813、v4.1-flash）/ GLM 5、5.1、5.2、5.3 / GPT 5.6-luna 等",
      experience: "注册无赠送、签到 15 左右（用户提供）；模型页公开价格与实时状态",
      caveat: "注册无赠送、签到金额为用户提供，以站内实际显示为准。模型与价格以站内模型页为准，可能随时调整。",
      benefits: ["公益站", "邮箱 / GitHub / Linux DO 登录", "注册无赠送", "签到 15 左右", "DeepSeek V4 系列", "GLM 5.x", "实时状态面板"],
      url: "https://hyxware.com/auth?mode=register&aff=iSln",
      tone: "active",
    },
    {
      publishedAt: "2026-10-23 00:00",
      addedAt: "2026-10-23",
      updatedAt: "2026-12-09",
      updateNote:
        "换域名至 changchunxu.si（用户提供）；顺手核对新域名公开价目：122 个模型、13 个分组（原 44 个模型、5 组），新增生图分组、kimi-k3 等。",
      kind: "公益站 / 注册送 4.16（明天起 1）/ 签到 0.2 左右",
      name: "长春叙",
      summary:
        "公益站，注册送 4.16，明天起改为送 1，签到 0.2 左右（用户提供）。已换域名至 changchunxu.si（用户提供）。公开价目 122 个模型、13 个分组，含 Gemini / Claude / DeepSeek 与新增的生图、kimi-k3 等。",
      details:
        "站内名称长春叙（changchunxu.si，原 changchunxu.xyz，2026-12-09 换域名，用户提供），New API 程序，额度按人民币（￥）显示，汇率 7.3。邮箱注册，需邮箱验证，无 GitHub / Linux DO 登录；注册送 4.16，明天起改为送 1，每日签到 0.2 左右（均为用户提供）。公开价目（2026-12-09 新域名核对）共 122 个模型、13 个分组：哈基米按次 41、小克按次 37、小克按量 18、哈基米按量 6、ds按次 5、生图 6、minimax语音 4，另有小红书、豆包生图、gpt破甲、kimi k3、小米按量各 1；原有 ds按次、哈基米按次/按量、小克按次/按量五组仍在，新增生图（gpt-image-2 / 2.6 及 flare 变体）、kimi-k3、doubao-seedream-5-0-pro 生图等。同名模型常带价位前缀（如 gemini-3.8-flash 有 0.02 / 0.025 / 0.04 多个价位、gemini-4-argon 有 0.1 / 0.15 价位），具体单价以站内为准。站内提示：创建 API 密钥时要选分组，否则拉取不到模型。",
      registration: "邮箱注册，需邮箱验证（走邀请链接）。",
      signupBonus: "4.16（明天起改为 1，用户提供）",
      dailyCheckin: "0.2 左右（用户提供）",
      models: "公开价目 122 个模型、13 个分组（哈基米按次 41、小克按次 37、小克按量 18、哈基米按量 6、ds按次 5、生图 6、minimax语音 4 等）；Gemini / Claude / DeepSeek 按次与按量并存，同名模型多个价位变体",
      experience: "注册送 4.16（明天起 1）、签到 0.2 左右；公开价目 122 个模型，新增生图分组与 kimi-k3",
      caveat: "注册赠送金额、改为 1 的时间与签到金额为用户提供，以站内实际显示为准。域名已由 changchunxu.xyz 换至 changchunxu.si（用户提供）；换域名后公开价目大幅扩充（此前接口快照为 44 个模型、5 组），同名模型价位变体多，实际扣费以站内记录为准。创建 API 密钥时必须选分组，否则拉取不到模型。",
      benefits: ["公益站", "注册送 4.16（明天起 1）", "签到 0.2 左右", "122 个模型 13 组", "生图分组", "Claude 分渠道计费"],
      url: "https://changchunxu.si/sign-up?aff=YRjX",
      tone: "active",
    },
    {
      publishedAt: "2026-10-21 00:00",
      addedAt: "2026-10-21",
      updatedAt: "2026-10-21",
      updateNote: "新收录：公益站，仅 QQ 邮箱注册，注册送 1、签到 1 毛（用户提供）；模型广场 25 个模型，default / 国模 / 生图三组均 1 倍。",
      kind: "公益站 / 注册送 1 / 签到 1 毛",
      name: "狸猫 AI",
      summary:
        "公益站，仅 QQ 邮箱注册，注册送 1、签到 1 毛（用户提供）。模型广场 25 个模型，覆盖 Claude、GPT、Gemini、DeepSeek、Grok、Kimi 与生图，default / 国模 / 生图三组均 1 倍率。",
      details:
        "站内名称狸猫 AI（limao-api.com），New API 程序，额度按自定义货币 ฅ 显示。仅允许 QQ 邮箱注册，需邮箱验证，无 GitHub / Linux DO / Telegram 登录；注册送 1、每日签到 1 毛（均为用户提供）。模型广场公开 25 个模型，按供应商分：Anthropic 8、Google 6、DeepSeek 4、xAI 3、Moonshot AI 2、OpenAI 2；分组 default ×1、国模 ×1、生图 ×1、测试（另有部分活动模型只在测试组）。覆盖 Claude（含 [按量]claude-opus-4-6 0.75/3.75 每 1M、[活动]claude-opus-4-6 0.05/次）、GPT（gpt-image-2 0.03/张、gpt-image-2.5 0.025/张）、Gemini（[活动]gemini-4-argon 0.08/次，测试组，端点 gemini / openai）、DeepSeek（0.2/1 每 1M）、Grok（grok-imagine-image 系列 0.025/张）、Kimi（kimi-k3 4/20 每 1M、kimi-k3-c 0.07/次）。官方 QQ 群 1128305622，群内获取卡密、反馈问题、模型更新通知；虚拟商品兑换后不退不换。开业限时活动（至 10 月 21 日）：在小红书发布体验帖并带 #airp #AI工具 标签，发布满 12 小时且不删帖得 3 额度或 2 元红包，30 赞 + 5 评论再得 3 额度或 2 元红包，之后每多 30 赞再得 3 额度或 2 元红包。",
      registration: "仅允许 QQ 邮箱注册，需邮箱验证（走邀请链接）；收不到验证码先查垃圾邮件。",
      signupBonus: "1（用户提供）",
      dailyCheckin: "1 毛（用户提供）",
      models: "25 个模型：Claude（opus 4-6 等）/ GPT（gpt-image-2 系列）/ Gemini（4-argon 等）/ DeepSeek / Grok（grok-imagine 系列）/ Kimi（k3、k3-c）",
      experience: "注册送 1、签到 1 毛（用户提供）；模型广场带实时状态、延迟与吞吐",
      caveat: "注册赠送与签到金额为用户提供，以站内实际显示为准。仅支持 QQ 邮箱注册，收不到验证码记得查垃圾邮件；虚拟商品兑换后不退不换，密钥不要外传。开业活动规则与截止时间以站内公告为准。",
      benefits: ["公益站", "仅 QQ 邮箱注册", "注册送 1", "签到 1 毛", "25 个模型", "default / 国模 / 生图均 1 倍", "QQ 群 1128305622"],
      url: "https://limao-api.com/sign-up?aff=QKlJ",
      tone: "active",
    },
    {
      publishedAt: "2026-10-21 00:00",
      addedAt: "2026-10-21",
      updatedAt: "2026-11-06",
      quietUpdate: true,
      kind: "公益站 / 注册送 15 / 签到 10",
      name: "汐のAPI",
      summary:
        "公益站，QQ 邮箱注册，注册送 15 额度、签到 10（用户提供）。101 个模型，默认组 1 倍率、VIP 0.8、SVIP 0.6，另有 Claude / GPT / Gemini 独立分组与国内 wb 组。**封号很严，请注意自己的 IP；国内可以直连**（用户提供）。",
      details:
        "站内名称汐のAPI（api.203236.xyz），New API 程序，额度按站内自定义货币 🕯 显示。QQ 邮箱注册，需邮箱验证，无 GitHub / Linux DO / Telegram 登录；注册送 15 额度、每日签到 10（均为用户提供）。模型广场公开 101 个模型：默认组 1 倍（45 个）、VIP 0.8 倍、SVIP 0.6 倍；另按厂商拆出 Claude_default 8 / Claude_vip 6 / Claude_svip 4、GPT_default 8 / GPT_vip 6 / GPT_svip 4、Gemini_default 3 / Gemini_vip 2.5 / Gemini_svip 2，以及国内 wb 组 1 倍（22 个 cn: 前缀模型）。模型覆盖 Claude（fable-5 / fable-5-1 / opus 4.5 / 4.6 / sonnet 4-5 / sonnet 5 / 5-5）、GPT（6-astra / 6-sol / 5.6-sol / gpt-image-2 系列）、Gemini（3.6 / 3.8-flash、4-argon-low）、DeepSeek（V4-Flash / V4-Flash-Vision-Exp / v3.2）、GLM 5.3 / 5.3-flash、Grok 4.6、Kimi、Qwen3.8-27B、step-5-preview、gpt-oss-20b 与 agnes 系列等。站内公告：同一住宅 IP 上有 2 个及以上账号只保留最早的一个，机房或代理 IP 上的账号全部封禁，每 15 分钟执行一次。",
      registration: "QQ 邮箱注册，需邮箱验证；国内可以直连（用户提供）。",
      signupBonus: "15 额度（用户提供）",
      dailyCheckin: "10（用户提供）",
      models: "101 个模型：Claude（fable-5 / opus 4.5-4.6 / sonnet 4-5~5-5）/ GPT（6-astra、6-sol、5.6-sol、gpt-image-2 系列）/ Gemini（3.6、3.8-flash、4-argon-low）/ DeepSeek V4 / GLM 5.3 / Grok 4.6 / Kimi / Qwen 等",
      experience: "注册送 15、签到 10（用户提供）；分组倍率公开，svip 0.6 最低；国内可直连",
      caveat: "**封号很严，请注意自己的 IP；国内可以直连**（用户提供）。同 IP 多账号会被封（住宅 IP 只留最早的一个，机房/代理 IP 全封，每 15 分钟执行）；被邀请人触发风控还会清零邀请人的 5 白蜡。注册赠送与签到金额为用户提供，以站内实际显示为准。额度以自定义货币 🕯 显示。",
      benefits: ["公益站", "QQ 邮箱注册", "注册送 15", "签到 10", "101 个模型", "SVIP 0.6 倍", "国内 wb 组", "国内可直连"],
      url: "https://api.203236.xyz/sign-up",
      tone: "active",
    },
    {
      publishedAt: "2026-10-20 00:00",
      addedAt: "2026-10-20",
      updatedAt: "2026-11-04",
      updateNote: "晚上关闭注册，并清理僵尸用户，记得及时调用（用户提供）。",
      kind: "公益站 / 注册送 1 / 拉 5 人后每天签到 1r / 夜间关闭注册",
      name: "晚晚舟",
      summary:
        "公益站，注册送 1，拉 5 人后可每天签到领 1r（用户提供）。哈基米 flash 系列 0.01、克 o 系列 0.05。晚上关闭注册并清理僵尸用户，记得及时调用（用户提供）。",
      details:
        "站内名称晚晚舟（wanwanzhou.top），站内自述「酒馆专线 · 长篇陪伴」，Sub2API 程序。注册只收 QQ 邮箱（需邮箱验证，无人机验证），没有 GitHub / Linux DO 登录。注册送 1，拉 5 人后可每天签到领 1r（均为用户提供）。晚上关闭注册，并清理僵尸用户，记得及时调用（用户提供）。模型倍率：哈基米 flash 系列 0.01、克 o 系列 0.05（用户提供）；站内模型广场未对外开放，完整清单以登录后站内显示为准。站点开通了邀请返利，支付入口关闭。",
      registration: "QQ 邮箱注册，需邮箱验证（走邀请链接）；晚上关闭注册。",
      signupBonus: "1（用户提供）",
      dailyCheckin: "拉 5 人后可每天签到领 1r（用户提供）",
      models: "哈基米 flash 系列 0.01、克 o 系列 0.05（用户提供）；完整清单以登录后站内为准",
      experience: "注册送 1；拉 5 人后每天签到 1r（用户提供）；晚上关闭注册，记得及时调用",
      caveat: "注册赠送、签到条件与倍率均为用户提供，以站内实际显示为准。晚上关闭注册，并清理僵尸用户，记得及时调用（用户提供）。签到需先拉够 5 人才能解锁；站内模型广场未对外开放，模型清单以登录后站内显示为准。",
      benefits: ["公益站", "QQ 邮箱注册", "注册送 1", "拉 5 人后每天签到 1r", "哈基米 flash 0.01", "克 o 系列 0.05", "晚上关闭注册"],
      url: "https://wanwanzhou.top/register?aff=E44252EBQGS2",
      tone: "active",
    },
    {
      publishedAt: "2026-10-19 00:00",
      addedAt: "2026-10-19",
      updatedAt: "2026-10-19",
      updateNote: "新增加群验证：必须加 2 群 1124978261，并在群里 @机器人发「/验证 绑定码」激活，否则调用提示无可用渠道、账号会被清理。",
      kind: "公益站 / 注册送 1 / 签到 2 左右 / 必须加群验证",
      name: "星云智联API",
      summary:
        "公益站，注册送 1、签到 2 左右（用户提供）。**必须加 2 群 1124978261 并在群里 @机器人发验证指令激活**，否则调用提示无可用渠道、账号会被清理。有 0 倍率的免费组，站方公告称部分模型公益运行、明确「不要充值」。36 个模型，含 DeepSeek、GLM、Kimi、Qwen、Gemini 与 gpt-5.3。",
      details:
        "站内名称星云智联API（api.xincloud.top），New API 程序，额度按人民币（¤）显示。邮箱注册，需邮箱验证，无 GitHub / Linux DO 登录；注册送 1、每日签到 2 左右（均为用户提供）。站方公告：部分模型目前公益运行，请点站内广告按钮助力，并明确「不要充值」。分组倍率公开：免费组 0 倍（每分钟 10 次请求 / 5 次成功）、标准1倍、快速1.5倍、高速2倍、极速2.5倍、高阶生产力 6 倍（站方标注非必要不要调用）。36 个模型，免费组含公益-200k上下文、公益-星云智联、free-deepseek-v4.1-flash、free-glm-5.3、free-glm-5.3-flash、free-kimi-k3、free-kimi-k2.6、free-gpt-oss-20b、公益-mimo-v2.6-flash、公益-muse-spark-1.3、公益-fast 与若干 free-test；付费分组含 deepseek-v4.1-flash、deepseek-v4-pro、DeepSeek-V4-Pro(2)、DeepSeek-V4-Flash、glm-5.2、glm-5.3、glm-5.3-flash、kimi-k3、qwen3.8-max、qwen3.8-flash、gpt-5.3、gemini-2.5-flash、gemini-3.5-flash-lite、gemini-3.6-flash、gemini-3.8-flash、gemini-3-flash。另有邀请奖励活动：邀请人每位 ¥10、新人 ¥1，截止 2026-10-31。加群验证（站方通知）：全站普通账号已推入激活门禁，未激活时调用 API 会提示无可用渠道；必须加 2 群 1124978261，登录后打开进群验证中心 api.xincloud.top/verify/ 获取绑定码，在群里发送「@用户验证 /验证 你的绑定码」并输入验证码完成激活，每个 QQ 只能绑定并激活一个账号；验证通过后额度、倍率和历史配置不变，长期不在群或未激活的账号会被系统清理。",
      registration: "邮箱注册，需邮箱验证（走邀请链接）；注册后必须加 2 群 1124978261 并在群里 @机器人完成验证激活，否则无法调用且账号会被清理。",
      signupBonus: "1（用户提供）",
      dailyCheckin: "2 左右（用户提供）",
      models: "36 个模型，含免费组（0 倍率）与 DeepSeek / GLM / Kimi / Qwen / Gemini / gpt-5.3 等付费分组",
      experience: "注册送 1、签到 2 左右（用户提供）；有 0 倍率免费组；必须加群验证后才能调用",
      caveat: "**必须加 2 群 1124978261 并在群里 @机器人发「/验证 绑定码」激活**，否则调用提示无可用渠道，长期未激活会被清理；每个 QQ 只能绑定一个账号。注册赠送与签到金额为用户提供，以站内实际显示为准。站方公告称部分模型公益运行、明确「不要充值」，并请用户点站内广告助力；免费组有每分钟 10 次请求 / 5 次成功限制。分组倍率与模型以站内模型广场为准，可能随时调整。",
      benefits: ["公益站", "注册送 1", "签到 2 左右", "必须加群验证", "QQ 群 1124978261", "免费组 0 倍率", "36 个模型", "DeepSeek / GLM / Kimi / Qwen / Gemini", "站方公告不要充值"],
      url: "https://api.xincloud.top/sign-up?aff=YOv3",
      tone: "active",
    },
    {
      publishedAt: "2026-10-19 00:00",
      addedAt: "2026-10-19",
      updatedAt: "2026-10-19",
      updateNote: "新收录：公益站，每天 10M gpt-6-astra（用户提供）；需绑定 Discord 和 GitHub，GitHub 注册不能短于 7 天。",
      kind: "公益站 / 每天 10M gpt-6-astra",
      name: "OmniRush",
      summary:
        "公益站，每天 10M gpt-6-astra（用户提供）。需绑定 Discord 和 GitHub，GitHub 账号注册时间不能短于 7 天。",
      details:
        "站内名称 OmniRush（omnirush.ai），面向 AI 编程的客户端（桌面应用 + CLI），免费额度每天刷新、无付费档。每天 10M gpt-6-astra（用户提供）。注册需绑定 Discord 和 GitHub，且 GitHub 账号注册时间不能短于 7 天（用户提供；官网 FAQ 同样写明需要至少 7 天号龄）。官网还列出 GPT 6 Astra、GPT 6.1 Sol、GPT 6 Sol 三个模型，Discord 为 discord.gg/hACMSrEm4h。",
      registration: "需绑定 Discord 与 GitHub，GitHub 账号注册时间不能短于 7 天（用户提供）。",
      signupBonus: "未提供",
      dailyCheckin: "未提供；每天 10M gpt-6-astra（用户提供）",
      models: "gpt-6-astra（每天 10M，用户提供）；官网另列 GPT 6.1 Sol、GPT 6 Sol",
      experience: "每天 10M gpt-6-astra（用户提供）；免费额度每天刷新",
      caveat: "每天额度与模型为用户提供，以站内实际显示为准。注册门槛为 GitHub 账号至少 7 天且需绑定 Discord（用户提供，官网 FAQ 一致）；部分注册会转人工审核。",
      benefits: ["公益站", "每天 10M gpt-6-astra", "需绑定 Discord", "需绑定 GitHub", "GitHub 号龄 ≥ 7 天", "免费额度每日刷新"],
      url: "https://omnirush.ai/console?ref=SUS3JHD9",
      tone: "active",
    },
    {
      publishedAt: "2026-10-18 00:00",
      addedAt: "2026-10-18",
      updatedAt: "2026-10-18",
      updateNote: "注册方式更正：只能 GitHub 注册，不走邮箱（用户提供）。",
      kind: "公益站 / 注册送 2 / 签到 0.3",
      name: "风绘 API",
      summary:
        "公益站，只能 GitHub 注册，注册送 2、签到 0.3（用户提供）。目前只有 DeepSeek，deepseek-flash 已是最新的 1017 版本。",
      details:
        "站内名称风绘 API（api.huidev.com），New API 程序，额度按人民币（¤）显示。只能 GitHub 注册（用户提供），注册送 2、每日签到 0.3（均为用户提供）。模型目前只有 DeepSeek 两个：deepseek-flash 已更新为 DeepSeek V4.1 Flash 的 1017 版本（站方描述：相比上一版在各项基准测试中提升明显），以及 deepseek-v4-pro；公开价格接口显示 deepseek-flash 当前为限时免费，deepseek-v4-pro 工作日 9-12 点、14-18 点为高峰时段，其余为空闲时段，具体扣费以站内记录为准。",
      registration: "只能 GitHub 注册（用户提供），走邀请链接。",
      signupBonus: "2（用户提供）",
      dailyCheckin: "0.3（用户提供）",
      models: "deepseek-flash（V4.1 Flash 1017 版，当前限时免费）/ deepseek-v4-pro",
      experience: "注册送 2、签到 0.3（用户提供）；目前只有 DeepSeek 两个模型",
      caveat: "注册方式、注册赠送与签到金额为用户提供，以站内实际显示为准。deepseek-flash 的限时免费与 deepseek-v4-pro 的高峰/空闲计价来自公开价格接口，站方可能随时调整，实际扣费以站内记录为准。",
      benefits: ["公益站", "只能 GitHub 注册", "注册送 2", "签到 0.3", "deepseek-flash 1017 版", "deepseek-v4-pro"],
      url: "https://api.huidev.com/sign-up?aff=SPqL",
      tone: "active",
    },
    {
      publishedAt: "2026-10-17 00:00",
      addedAt: "2026-10-17",
      updatedAt: "2026-11-08",
      updateNote: "更正：有签到，随机得 0.4~1 额度（用户提供）。",
      kind: "公益站 / 有免费分组 / 注册送 1",
      name: "慧慧云",
      summary:
        "公益站，注册送 1，有免费分组（用户提供）。免费分组实测可调 4 个模型：auto（随机路由高级模型）、grok-4.7、grok-composer-2.5-fast、sensenova-6.8-flash-lite。有签到，随机得 0.4~1 额度（用户提供）。注册开放到 11 月 11 日（用户提供）。",
      details:
        "站内名称慧慧云（api.huihuiyun.top），AI API Gateway 中转。注册送 1（用户提供）。有签到，随机得 0.4~1 额度（用户提供）。有免费分组（用户提供），免费分组 key 实测 /v1/models 返回 4 个模型：auto（随机路由高级模型）、grok-4.7、grok-composer-2.5-fast、sensenova-6.8-flash-lite。模型广场另有法王gemini 0.15 倍、高级claude (kiro) 0.15 倍、gemini按次 1 倍、法王d老师 (0.01/次) 四个付费分组：法王gemini 组含 gemini-3.1-pro-preview / 3.1-pro / 3.6-flash / 3.8-flash / 3.7-flash；高级claude 组含 claude-fable-5 / opus 5 / opus 4-8 / 4-7 / 4-6 / 4-5 / sonnet 4-6 / sonnet-5 / haiku-4-5；gemini按次组含 gemini-3.1-pro-preview 与 3.1-pro（0.04/次）、3.6 / 3.7 / 3.8-flash（0.02/次）；法王d老师组含 deepseek-v4.1-flash / v4-pro / v4-flash 与「(0.01/次) 法王d老师」，均 0.01/次。",
      registration: "通过邀请链接注册，注册开放到 11 月 11 日（用户提供），注册送 1。",
      signupBonus: "1（用户提供）",
      dailyCheckin: "随机 0.4~1 额度（用户提供）",
      models: "免费分组 4 个：auto（随机路由高级模型）、grok-4.7、grok-composer-2.5-fast、sensenova-6.8-flash-lite；付费分组另有 Gemini、Claude 与 DeepSeek 系列",
      experience: "有免费分组（用户提供）；免费分组 key 实测可正常列出 4 个模型；有签到，随机 0.4~1（用户提供）",
      caveat: "注册赠送与签到（随机 0.4~1 额度）为用户提供。注册开放到 11 月 11 日（用户提供），过期以站内实际注册状态为准。免费分组的可用模型为实测结果，站方可能随时调整；付费分组倍率与模型以站内模型广场为准。",
      benefits: ["公益站", "注册送 1", "有免费分组", "auto 随机路由", "grok-4.7", "grok-composer-2.5-fast", "sensenova-6.8-flash-lite", "签到随机 0.4~1"],
      url: "https://api.huihuiyun.top/register?aff=AHAL3TAU466P",
      tone: "active",
    },
    {
      publishedAt: "2026-10-15 00:00",
      addedAt: "2026-10-15",
      updatedAt: "2026-10-15",
      updateNote: "注册已关闭（用户提供）；此前 GPT 也不能用了，注册送 92、每日签到 10 左右为关闭前的口径。",
      kind: "暂停注册",
      name: "1412's API",
      summary: "目前已关闭注册（用户提供），已移到列表后部；恢复开放后再更新。关闭前注册送 92、每日签到 10 左右，GPT 不能用了。",
      details:
        "站内名称 1412's API（napi.kid1412.qzz.io），New API 程序。注册已关闭（用户提供），恢复时间未知。关闭前注册送 92，每日签到 10 左右（用户提供）；GPT 不能用了（用户提供），其余模型以站内显示为准。",
      registration: "目前暂停注册，等待重新开放。",
      signupBonus: "关闭前为 92（用户提供）",
      dailyCheckin: "关闭前为 10 左右（用户提供）",
      models: "GPT 不能用了（用户提供）；其余模型以站内显示为准",
      experience: "目前已关闭注册",
      caveat: "注册已关闭（用户提供），恢复时间未知。关闭前的注册赠送、签到与模型情况以恢复后的站内实际显示为准。",
      benefits: ["暂停注册", "关闭前注册送 92", "关闭前每日签到约 10"],
      url: "https://napi.kid1412.qzz.io/sign-up?aff=hHM0",
      tone: "closed",
    },
    {
      publishedAt: "2026-10-15 00:00",
      addedAt: "2026-10-15",
      updatedAt: "2026-10-16",
      updateNote: "邀请链接换成新邀请码；注册送 0.1，新增 AWS Bedrock 0.4 倍与 0.08 倍不降智 astra（缓存命中 80% 左右），均为用户提供。",
      kind: "付费站 / 不降智 GPT / 经常发红包",
      name: "DZH Smart AI",
      egg: true,
      summary:
        "付费站，注册送 0.1，有不降智 GPT，QQ 群 613833653 经常发红包（用户提供）。0.08 倍的不降智 astra，缓存命中 80% 左右；另有 AWS Bedrock 0.4 倍（用户提供）。无签到；每日抽奖 $0-1，需当日产生消费后才能参与，充值只增加次数。",
      details:
        "站内页面标题为 cccccc（dzhsmartai.com），Sub2API 程序，预充值模式，注册走邮箱，注册送 0.1（用户提供）。QQ 群 613833653 经常发红包（用户提供）。无签到，改为每日抽奖：奖池 $0-1，每天 1 次，需当日产生消费后才能参与，充值只增加次数。模型广场 88 个模型，不降智 GPT 在 ChatGPT-PRO企业 组（0.18 倍，站方标注 gpt-6-astra、gpt-6.1-sol 不降智比例 100%、不炸缓存）；ChatGPT-PRO稳定 组 0.05 倍，站方标注 gpt-6-astra 不降智比例 90%+、缓存可能会炸。0.08 倍的不降智 astra，缓存命中 80% 左右；另有 AWS Bedrock 0.4 倍（均为用户提供）。其余分组：零元go 0.001 倍、ChatGPT-Plus稳定 0.08 倍、ChatGPT-ProMax 企业 0.1 倍、Claude-kiro 稳定 0.1 倍、Claude-kiro-企业 0.25 倍、Claude 0.25 倍、Claude-Max 满血 1.2 倍、gemini-反重力 0.25 倍、gemin4 0.35 倍、DeepSeek 0.12 倍、grok 0.12 倍、Kimi 0.35 倍，另有一分钱生图与 gpt2.5画图超分（按张计费）。",
      registration: "邮箱注册（走邀请链接），注册送 0.1。",
      signupBonus: "注册送 0.1；QQ 群 613833653 经常发红包（用户提供）",
      dailyCheckin: "无；每日抽奖 $0-1（需当日消费后才能参与，充值只增加次数）",
      models: "不降智 GPT：0.08 倍不降智 astra（缓存命中 80% 左右，用户提供）；ChatGPT-PRO企业 0.18 倍（站方标注 100% 不降智）；ChatGPT-PRO稳定 0.05 倍（站方标注 90%+）；AWS Bedrock 0.4 倍（用户提供）；另有 Claude / Gemini / DeepSeek / grok / Kimi 等 88 个模型",
      experience: "0.08 倍不降智 astra 缓存命中 80% 左右（用户提供）；QQ 群 613833653 经常发红包；无签到，每日抽奖需当日消费",
      caveat: "付费站，预充值。注册送 0.1、AWS Bedrock 0.4 倍、0.08 倍不降智 astra 及其 80% 左右缓存命中均为用户提供，以站内实际显示和调用为准。红包在 QQ 群 613833653 里发（用户提供），规则与金额以群内实际发放为准。不降智比例为站方在模型广场的标注，以实际调用为准；每日抽奖需当日产生消费后才能参与，充值只增加次数。",
      benefits: ["付费站", "注册送 0.1", "不降智 GPT", "0.08 倍不降智 astra", "缓存命中 80% 左右", "AWS Bedrock 0.4 倍", "QQ 群 613833653 经常发红包", "ChatGPT-PRO企业 0.18 倍", "每日抽奖 $0-1", "无签到"],
      url: "https://dzhsmartai.com/register?aff=Y9UH5YBU33UB",
      pricing: "paid",
      tone: "active",
    },
    {
      publishedAt: "2026-10-14 00:00",
      addedAt: "2026-10-14",
      updatedAt: "2026-10-15",
      updateNote: "邀请链接换成新的邀请码（用户提供）。",
      kind: "付费站 / 多分组低倍率 / 拉新送 $10",
      name: "Prime Relay",
      egg: true,
      summary:
        "付费站，一个密钥接 Claude、GPT、Gemini 等主流模型，倍率公开：GPT 福利组 0.015、Claude 福利组 0.02、DeepSeek 0.015、Kimi 0.025、Grok / Gemini 0.015。QQ 邮箱注册；**拉新福利：邀请好友注册并进 QQ 群，双方各得 $10 额度（每账号最多邀请 10 人）**；充值 1:10；签到 $1-3/天。",
      details:
        "站内名称 Prime Relay（primerelay.online），Sub2API 程序，主打「一个密钥，畅用多个 AI 模型」，注册只支持 QQ 邮箱（无人机验证）。模型广场公开可查，12 个分组 36 个模型：Qwen 组 0.01x、DeepSeek 组 0.015x、GLM 组 0.015x、GPT-福利组 0.015x（只支持 5.6 系列）、Gemini / Gemma / Grok 组 0.015x、Claude-福利组 0.02x、Seed 组 0.02x、Kimi 组 0.025x、DALL-E 生图（1K/2K 0.6 元/张、4K 0.8 元/张）、CC-MAX 满血组 0.9x；另有部分分组有高峰倍率。Claude 覆盖 fable-5 / fable-5-1 / opus 4-6 至 5-5 / sonnet 5，GPT 覆盖 5.5 / 5.5-pro / 5.6-luna / 5.6-sol / 5.6-terra，另有 DeepSeek V4 系列、Grok 4.5 / 4.6、Kimi K2.6 / K3、GLM 5.2 / 5.3、Qwen 3.7 / 3.8、Gemini 3.1-3.7、Seed 2.1、gpt-image 生图系列。充值比例 1:10（1 元 = 10 刀额度）；每日签到 $1-3，需先累计充值满 5 元且当天成功调用一次 API。官方 QQ 群 239561070（机器人应答，进群后发送「/绑定 你的注册邮箱」完成验证）。邀请返利：被邀请人充值后邀请人获得返利额度，可转入余额。",
      registration: "QQ 邮箱注册（走邀请链接），无人机验证。",
      signupBonus: "拉新福利：邀请好友注册并进 QQ 群，双方各得 $10 额度（每账号最多邀请 10 人）",
      dailyCheckin: "每日签到 $1-3（需先累计充值满 5 元，且当日成功调用一次 API）",
      models:
        "12 个分组 36 个模型：Claude（fable-5 / fable-5-1 / opus 4-6~5-5 / sonnet 5，福利组 0.02x）/ GPT（5.5、5.5-pro、5.6-luna / sol / terra，福利组 0.015x）/ DeepSeek V4 系列（0.015x）/ Grok 4.5 / 4.6（0.015x）/ Gemini 3.1-3.7（0.015x）/ Kimi K2.6 / K3（0.025x）/ GLM 5.2 / 5.3（0.015x）/ Qwen 3.7 / 3.8（0.01x）/ Seed 2.1（0.02x）/ gpt-image 生图（1K/2K 0.6 元、4K 0.8 元每张）",
      experience: "倍率公开、模型广场标注各分组综合倍率；多上游冗余、自动切换；QQ 群内机器人应答",
      caveat:
        "付费站，倍率与分组以站内模型广场为准（部分分组有高峰倍率）。签到有门槛：需先累计充值满 5 元，且当日成功调用一次 API 后才能签到。注册只支持 QQ 邮箱。拉新 $10 额度需双方完成注册并进群绑定邮箱，每账号最多邀请 10 人。连续签到满 30 天可申请退还全部 50 元（需人工审核）。",
      benefits: ["付费站", "QQ 邮箱注册", "拉新双方各得 $10 额度", "GPT 福利组 0.015", "Claude 福利组 0.02", "DeepSeek 0.015", "Kimi 0.025", "充值 1:10", "签到 $1-3/天", "36 个模型"],
      url: "https://www.primerelay.online/register?aff=W24WQGYYH84S",
      pricing: "paid",
      tone: "active",
    },
    {
      publishedAt: "2026-10-13 00:00",
      addedAt: "2026-10-13",
      updatedAt: "2026-10-13",
      updateNote: "新收录：公益新站（自研对话站），仅 QQ 邮箱注册（用户提供）；聊天界面 + OpenAI 兼容 /v1 接口，85 个模型经接口实测、可调通；注册即用基础套餐、当前无用量限制，每日签到连续 5 天领重置卡；开服冲福利进行中。",
      kind: "公益站 / 自研对话站 + OpenAI 兼容接口 / 新站开服",
      name: "大肥鱼公益站",
      summary:
        "公益新站，自研对话站（非 New API），仅 QQ 邮箱注册。聊天界面 + OpenAI 兼容 /v1 接口，85 个模型（Claude / GPT / Gemini / DeepSeek / GLM / Grok / Kimi 等），接口实测可调通。注册即用基础套餐、当前无用量限制；每日签到，连续 5 天领重置卡；开服冲福利按人数解锁全站奖励。",
      details:
        "站内名称「大肥鱼公益站」（arc.103-121-95-72.sslip.io），跑的是自研开源程序 Obsidian Arc（github.com/OnyxAxiOwO/ObsidianArc，MIT），是个自托管 AI 对话站：聊天界面之外也提供 OpenAI 兼容 /v1 接口，/v1/models 实测 85 个模型、聊天接口实测可调通。注册仅支持 QQ 邮箱，需邮箱验证与人机验证。新注册用户默认「基础套餐」：含全部实测可用模型、永久有效，当前站内显示无用量限制；每日签到，连续签到 5 天领 1 张重置卡（30 天有效），重置卡用于重置用量窗口。开服冲福利为阶段活动：满 50 人已给全体用户各发 1 张重置卡（全窗口、30 天有效）；100 人时所有套餐额度翻倍（基础套餐每天 100 → 200 次，Go 套餐每 5 小时 1000 → 2000 次）；150 人再发重置卡 ×2；200 人在前一档基础上再翻倍——自动结算、无需申请，以站内公告为准。模型覆盖 Claude（fable-5、haiku-4-5、opus 4-6 / 4-8 / 5 / 5-5、sonnet 4-6 / 5 / 5-5）、GPT（5.5、5.6-luna / sol / terra、6-astra / luna / sol、6.1-sol）、Gemini 2.5-3.8 系列、DeepSeek（V4.1-Flash / V4-Pro / V4-Flash）、GLM 5.1-5.3、Grok 4.6 / 4.7 / 4.20、Kimi K2.7-Code / K3、Qwen 3.6-3.8、MiniMax M2-M3.1 与 gpt-image 生图等；上游渠道含 apigoto / vyceai / sensenova 等。",
      registration: "仅 QQ 邮箱注册，需邮箱验证与人机验证（走邀请链接）。",
      signupBonus: "注册即用基础套餐：含全部实测可用模型、永久有效（当前无用量限制）",
      dailyCheckin: "有签到；连续签到 5 天领 1 张重置卡（30 天有效）",
      models:
        "85 个（接口实测）：Claude fable-5 / haiku-4-5 / opus 4-6·4-8·5·5-5 / sonnet 4-6·5·5-5；GPT 5.5 / 5.6-luna·sol·terra / 6-astra·luna·sol / 6.1-sol；Gemini 2.5-3.8；DeepSeek V4.1-Flash / V4-Pro / V4-Flash；GLM 5.1-5.3；Grok 4.6 / 4.7 / 4.20；Kimi K2.7-Code / K3；Qwen 3.6-3.8；MiniMax M2-M3.1；gpt-image 生图",
      experience: "新站开服，冲福利进行中；聊天界面与 API 都可用，接口实测可调通",
      caveat:
        "新站（站内公告发布于收录前一天），站方称可用性功能里渠道显示健康但不一定可用、实际调用可能报错，正在修复。开服冲福利是阶段活动，档位与发放规则以站内公告为准。注册需 QQ 邮箱并完成邮箱验证与人机验证；模型多带上游后缀（apigoto / vyceai / sensenova 等），具体可用性以站内为准。",
      benefits: ["公益站", "QQ 邮箱注册", "注册即用基础套餐", "当前无用量限制", "每日签到", "连续签到 5 天领重置卡", "开服冲福利进行中", "85 个模型", "OpenAI 兼容 /v1 接口", "接口实测可调通"],
      url: "https://arc.103-121-95-72.sslip.io/register?invite=XXPSNBJP",
      tone: "active",
    },
    {
      publishedAt: "2026-10-10 00:00",
      addedAt: "2026-10-10",
      updatedAt: "2026-10-10",
      updateNote: "新收录：付费酒馆站（源头站），QQ 邮箱注册送 30 🍪（用户提供）；115 个模型，按次计费 Claude Opus 5-5 1.6🍪/次、Gemini 3.8 Flash 0.22🍪/次，无签到。三万人福利：限时免费领 500🍪 订阅（两天）。",
      kind: "付费站 / 源头站 / 酒馆向 / 注册送 30 🍪",
      name: "STA1N API",
      summary:
        "付费酒馆站、源头站（用户提供）。QQ 邮箱注册送 30 🍪；按次与按量两种计费：Claude Opus 5-5 1.6🍪/次、Sonnet 5 1.1🍪/次、Gemini 3.8 Flash 0.22🍪/次。含 Claude（Kiro 渠道）/ Gemini 3.1-3.8 / DeepSeek / Kimi-K3 / GLM / 豆包 / NAI 生图等 115 个模型。**三万人福利：限时免费领 500🍪 订阅（两天，含全部 Gemini 与特价 DeepSeek）**。",
      details:
        "站内名称 STA1N API（cdn.sta1n.cn），New API 程序，额度以 🍪（饼干）显示，1 🍪 ≈ ¥0.1（卡网 100 🍪 售价 10 元）。站方公告自述「本站为源头站和 AIRP 最大上游站」，称全站模型假一赔百、发现掺水或非上游 100 倍退款、不记录不保留数据；10 月公告称已运营约 7 个月、用户 3 万。三万人福利（限时活动）：为全站用户准备 500🍪 订阅，含全部 Gemini 模型与特价 DeepSeek（= 官方 200 元额度），48 小时有效，10 月 11 日 2:00 前在钱包用余额兑换领取。模型广场公开可查，共 115 个模型：Claude 走 Kiro 渠道（Opus 5-5 / 5 / 4-8 / 4-7 / 4-6，Sonnet 5-5 / 5 / 4-6），Gemini 3.1-3.8 系列，DeepSeek V4.1 Flash（特价）与 V4 Pro，Kimi-K3、GLM-5.2 / 5.3、豆包、MiniMax、小米 MiMo，另有 NAI 生图（nai-diffusion-4-5 / 5）。模型分 default / Lite / Max / Plus / Pro / Pro+ 等订阅分组与「公益/免费」组（3 个 Gemini lite 免费模型）。国内直连 cdn.sta1n.cn，沿海 / 海外直连 api.sta1n.site；站内另售 NAI 生图密钥（1100 次 ¥9.9 起）。",
      registration: "QQ 邮箱注册（用户提供），需邮箱验证；走邀请链接会弹窗确认邀请人是熟人后才能继续。",
      signupBonus: "注册送 30 🍪（用户提供）；另有三万人限时福利 500🍪 订阅（48 小时有效）",
      dailyCheckin: "无",
      models:
        "Claude（Kiro）Opus 5-5 / 5 / 4-8 / 4-7 / 4-6、Sonnet 5-5 / 5 / 4-6；Gemini 3.1-3.8；DeepSeek V4.1 Flash（特价）/ V4 Pro；Kimi-K3；GLM-5.2 / 5.3；豆包、MiniMax、MiMo；NAI 生图",
      experience: "酒馆向，站内另售 NAI 生图密钥；源头站（用户提供）",
      caveat:
        "付费站，价格以站内模型广场为准（1 🍪 ≈ ¥0.1，卡网 100 🍪 售 10 元）。三万人 500🍪 订阅为限时活动：48 小时有效、需在 10 月 11 日 2:00 前于钱包兑换，规则与截止时间以群内公告和站内显示为准。站方严禁用邀请链接拉陌生人：注册弹窗要求确认邀请人是熟人，若核实链接是陌生人在评论区 / Q 群传播，账号会被永久封禁；恶意批量注册同样封禁。微信支付需去卡网购买兑换码。「源头站」「假一赔百」为站方自述，未独立核实。",
      benefits: ["付费站", "源头站", "酒馆向", "注册送 30 🍪", "三万人福利 500🍪 订阅（限时）", "Claude Opus 5-5", "Kiro 渠道", "115 个模型", "NAI 生图密钥", "QQ 邮箱注册"],
      url: "https://cdn.sta1n.cn/sign-up?aff=7zlp",
      pricing: "paid",
      tone: "active",
    },
    {
      publishedAt: "2026-10-09 00:00",
      addedAt: "2026-10-09",
      updatedAt: "2026-10-09",
      updateNote: "注册赠送按站内现状更正为 1 刀（用户提供）；优先级下调，移到付费区末尾。0.25 倍率不降智 GPT、无每日签到不变。",
      kind: "付费站 / 注册送 1 刀 / 0.25 倍不降智 GPT",
      name: "Joja Token",
      egg: true,
      summary:
        "付费新站，走邀请链接注册送 1 刀，GPT 0.25 倍率且不降智（用户提供）。额度按美元显示，注册支持邮箱验证或 GitHub 登录。",
      details:
        "站内名称 Joja Token（jojatoken.com），New API 程序，额度按美元（$）显示。GPT 0.25 倍率、不降智（用户提供）。模型广场公开可查，当前为 8 个 GPT 系模型：gpt-5.5、gpt-5.6-terra、gpt-5.6-sol、gpt-5.6-luna、gpt-6-sol、gpt-6-luna、gpt-6-astra、gpt-6.1-sol，另有 gpt-image 生图系列，分 ChatGPT Pro 与 ChatGPT Image 两个分组；站方公告已上线 GPT-6.1 Sol 与 GPT-6 Sol / Luna。注册支持邮箱验证或 GitHub 登录，有人机验证；站内无每日签到。官方群：QQ 群 376060423、TG 群 t.me/JojaToken。",
      registration: "走邀请链接注册，支持邮箱验证或 GitHub 登录，有人机验证。",
      signupBonus: "注册送 1 刀（用户提供）",
      dailyCheckin: "无",
      models:
        "0.25 倍不降智 GPT（用户提供）；8 个 GPT 系模型（5.5、5.6-terra/sol/luna、6-sol/luna/astra、6.1-sol）与 gpt-image 生图系列",
      experience: "注册送 1 刀、0.25 倍不降智 GPT（均为用户提供）；无签到",
      caveat:
        "付费站，注册赠送金额、0.25 倍率与不降智情况均为用户口径，实际以站内模型广场和消费记录为准；站内无每日签到，注册有人机验证与邮箱验证，具体门槛以注册页为准。",
      benefits: ["付费站", "注册送 1 刀", "0.25 倍不降智 GPT", "8 个 GPT 系模型", "gpt-image 生图", "GitHub 登录"],
      url: "https://jojatoken.com/sign-up?aff=kdie",
      pricing: "paid",
      tone: "active",
    },
    {
      publishedAt: "2026-10-07 00:00",
      addedAt: "2026-10-07",
      updatedAt: "2026-10-15",
      updateNote: "签到取消：原「开业第一天签到送 6」已停止，站内现无签到（用户提供）。",
      kind: "付费站 / 0.1 倍不降智 GPT / 开业活动",
      name: "Aotera",
      summary:
        "付费站，Plus 分组 0.1 倍率、GPT 不降智；Pro 0.17 倍、Pro 500 0.24 倍。注册有 Turnstile 人机验证与邮箱验证。无签到。开业活动：进群人数每到一个阶段领红包。",
      details:
        "站内名称 Aotera（aotera.cc），New API 程序，额度按人民币（¥）显示。Plus 分组 0.1 倍率，不降智（已确认）；Pro 0.17 倍、Pro 500 0.24 倍。模型广场公开可查，当前 7 个全是 GPT 系：gpt-6-astra、gpt-6-sol、gpt-6-luna、gpt-6.1-sol、gpt-5.6-luna、gpt-5.6-sol、gpt-5.6-terra，三个分组都能用。注册需邮箱验证并开 Turnstile 人机验证，无 GitHub / Linux DO 登录；站内无签到（原开业第一天签到送 6 已取消）。开业活动：进群人数每到一个阶段领红包，具体规则与结束时间以群内公告和站内显示为准。",
      registration: "邮箱验证注册并完成 Turnstile 人机验证（走邀请链接）。",
      signupBonus: "开业活动：进群人数每阶段领红包（以群内公告为准）",
      dailyCheckin: "无",
      models: "Plus ×0.1（不降智）/ Pro ×0.17 / Pro 500 ×0.24；7 个 GPT 系模型（6-astra、6-sol、6-luna、6.1-sol、5.6-luna/sol/terra）",
      experience: "付费站；Plus 组 0.1 倍不降智 GPT；无签到；进群按人数阶段发红包",
      caveat: "付费站。原开业第一天签到送 6 已取消，站内现无签到（用户提供）。开业活动的进群红包以群内公告和站内显示为准，阶段规则、金额和结束时间可能随时调整。注册有人机验证；模型目前以 GPT 系为主，倍率与可用模型以站内模型广场为准。",
      benefits: [
        "付费站",
        "0.1 倍率不降智 GPT",
        "Pro 0.17 倍",
        "Pro 500 0.24 倍",
        "7 个 GPT 系模型",
        "新站开业",
        "进群按人数阶段领红包",
      ],
      url: "https://aotera.cc/sign-up?aff=NYYY",
      pricing: "paid",
      tone: "active",
    },
    {
      publishedAt: "2026-10-07 00:00",
      addedAt: "2026-10-07",
      updatedAt: "2026-10-07",
      updateNote: "注册赠送口径更正：走 aff 注册送 0.1，进群由管理发给 1；不降智 GPT 为 0.07 倍率。注册为邮箱验证。",
      kind: "付费站 / 走 aff 送 0.1、进群领 1 / 0.07 倍不降智 GPT",
      name: "Edge API",
      summary:
        "付费站，走 aff 注册送 0.1、进群由管理发给 1；有 0.07 倍率的不降智 GPT（用户提供）。额度按人民币显示。",
      details:
        "站内名称 Edge API（另有 ai.mxmt.cn 与 ai.femkj.cn 备用入口），New API 程序，额度按人民币显示。注册为邮箱验证：走 aff 注册送 0.1，进群后由管理发给 1。0.07 倍率不降智 GPT 为用户提供。",
      registration: "邮箱验证注册（走邀请链接）；走 aff 注册送 0.1，进群后由管理发给 1。",
      signupBonus: "0.1（走 aff 注册）；进群由管理发给 1",
      dailyCheckin: "以站内实际显示为准",
      models:
        "0.07 倍不降智 GPT（用户提供）；站方公告分组倍率 deepseek / GLM 0.10，Claude-MAX 满血 0.80",
      experience:
        "付费站，走 aff 注册送 0.1、进群由管理发给 1，0.07 倍率不降智 GPT",
      caveat:
        "付费站，充值前先小额验证。注册赠送（走 aff 0.1、进群由管理发给 1）与 0.07 倍率均为用户提供，站方注明倍率不是官方折扣、以模型价格页和消费记录为准。主用 ai.mxmt.cn，备用 ai.femkj.cn 与 ai.lffm.cn。",
      benefits: [
        "付费站",
        "走 aff 注册送 0.1、进群领 1",
        "0.07 倍率不降智 GPT",
        "Claude-MAX 满血 0.80 倍",
        "便宜生图",
        "QQ 群 1094759296",
      ],
      url: "https://ai.lffm.cn/sign-up?aff=Xw7r",
      pricing: "paid",
      tone: "active",
    },
    {
      publishedAt: "2026-09-25 00:00",
      addedAt: "2026-09-25",
      updatedAt: "2026-10-07",
      updateNote:
        "补充群公告的权益体系：Go 是 free 的 10 倍，GitHub 点赞可领 Go、开源贡献可领 Pro For OSS；公告称永久有效。其余不变。",
      kind: "公益 API 中转站 / OpenAI 兼容 / 8 个模型",
      recommended: true,
      name: "Axis AI 公益站",
      summary:
        "免费的公益 API 中转站，OpenAI 兼容接口（/v1），当前可用 claude-opus-5.5、claude-sonnet-5.5、gpt-6-astra、gpt-6.1-sol、gpt-6-sol、gpt-6-luna、gpt-5.6-sol、gpt-5.6-luna 共 8 个模型。注册走 OneAuth（QQ 登录）OAuth，需邮箱和 QQ 号，提交后需站方审核。权益分 Go 与 Pro：**Go 是 free 的 10 倍**，去 GitHub 给 ObsidianArc 点 Star 并关注作者（满 5 个）即可申请；有开源贡献的开发者可直接申请 Pro For OSS。国庆期间福利较多，连续签到 5 天得一张重置卡（用户提供）。",
      details:
        "站内名称 Axis AI（ai.onyxaxis.org），站内自述「完全免费的公益 AI 平台」，实际是 API 中转站——提供 OpenAI 兼容接口 /v1，本站早期误记为「非 API 中转的对话平台」，现已更正。用 /v1/models 实测当前有 8 个模型：claude-opus-5.5、claude-sonnet-5.5、gpt-6-astra、gpt-6.1-sol、gpt-6-sol、gpt-6-luna、gpt-5.6-sol、gpt-5.6-luna（同一渠道组 obsidian-arc）。注册方面：只开 OneAuth（QQ 登录）OAuth，注册时必须填用户名，邮箱为必填但暂不强制验证，QQ 号必填，邀请模式为开放；注册、创建 API Key 等环节有 Turnstile 人机验证，提交后需站方审核。站内有重置卡机制，卡片可重置 5 小时 / 周 / 月 / 全部窗口；国庆期间福利较多，连续签到 5 天可得一张重置卡（用户提供）。群公告还列出权益体系，公告称「永久有效，公告还在就是有效」：Go 的额度是 free 的 10 倍——去 github.com/OnyxAxisOwO/ObsidianArc 点 Star 并关注作者，满 5 个 Star 加关注即赠 Go，在站内点升级按钮申请；开源支持 Pro For OSS 面向对 Obsidian Arc 或 Axis AI 有过贡献、或拥有自己独立开源项目的开发者，站内直接申请，管理员按仓库情况提出要求并审批。官方 QQ 群 309623044。",
      registration: "OneAuth（QQ 登录）OAuth 注册，需填用户名、邮箱（必填）和 QQ 号，邀请开放；注册与创建 Key 有 Turnstile 验证，提交后需站方审核。",
      signupBonus: "Go 为 free 的 10 倍（GitHub 点 Star 并关注作者，满 5 个赠送）；开发者可申请 Pro For OSS；另有国庆福利与 5 天签到重置卡",
      dailyCheckin: "有签到；连续签到 5 天得一张重置卡（用户提供）",
      models:
        "OpenAI 兼容 /v1，8 个模型：claude-opus-5.5 / claude-sonnet-5.5 / gpt-6-astra / gpt-6.1-sol / gpt-6-sol / gpt-6-luna / gpt-5.6-sol / gpt-5.6-luna；GPT 不降智（用户提供）",
      experience:
        "免费公益中转站；8 个模型覆盖 Claude opus/sonnet 与 GPT 6 系，GPT 不降智；权益体系 Go（free 的 10 倍）靠 GitHub Star 领取、Pro For OSS 面向开源开发者；接口实测可调通",
      caveat:
        "接口严禁接入 SillyTavern（酒馆）、RisuAI、Agnai 等角色扮演前端，也不得转售或分发 Key 给他人接入——这是站方公告明令禁止的。同时禁止破甲 / 破限 / 越狱提示词、色情及擦边内容、恶意代码与网络攻击等，系统自动检测，一经发现直接永久封号且不予申诉。QQ 号必填，介意的话别注册；注册后需站方审核，不保证即时通过。模型清单随站内调整，以实际可调用为准。",
      benefits: [
        "公益站",
        "完全免费",
        "API 中转站",
        "OpenAI 兼容接口",
        "claude-opus-5.5",
        "claude-sonnet-5.5",
        "gpt-6-astra",
        "gpt-6-sol",
        "gpt-6-luna",
        "GPT 不降智",
        "接口实测可调通",
        "国庆福利",
        "5 天签到得重置卡",
        "重置卡可重置用量窗口",
        "Go 是 free 的 10 倍",
        "GitHub Star 领 Go",
        "Pro For OSS 开源贡献",
        "QQ 群 309623044",
      ],
      url: "https://ai.onyxaxis.org/register?invite=AMMRWZ5P",
      tone: "active",
    },
    {
      publishedAt: "2026-10-06 00:00",
      addedAt: "2026-10-06",
      updatedAt: "2026-10-06",
      updateNote: "新收录：付费站，注册送 1，有签到；33 个模型 13 个分组，grok 分组是 grok-heavy 号池不降智、plus_0720 倍率 0.04。注册只支持 QQ 邮箱。",
      kind: "付费站 / 33 个模型 13 分组 / cc-max 满血",
      name: "SheApi",
      egg: true,
      summary:
        "付费站，注册送 1、签到 0.2 左右。33 个模型分成 13 个分组，低倍率分组有 plus_0720 的 0.04 和 deepseek / glm / kimi 的 0.07；grok 分组 0.09 是 **grok-heavy 号池、不降智**（注意是 Grok 而不是 GPT）；cc-max 是满血且有防封微注入。注册只支持 QQ 邮箱。",
      details:
        "站内名称 SheApi（www.sheapi.top），页脚 © 2026 SheApi，New API 程序，额度按美元显示（汇率约 7.3）。注册只支持 QQ 邮箱，注册环节无人机验证，需邮箱验证；注册送 1，每日签到 0.2 左右（用户提供）。官方提示：注册建议别开梯子，收不到验证码先检查垃圾箱，确定没有的加 QQ 3355691290 手工注册，TG 通知群 t.me/chengcheng2026_bot。模型广场公开可查，33 个模型、13 个分组：cc-max（倍率 1.2，站方称「满血 ccmax，有防封微注入」）、gpt-max（0.6，「满血官 key，无惧官方路由，不降智商」）、pro（0.2，「稳定，快速，Pro 号池，不降智」）、grok（0.09，「grok-heavy 号池，不降智」）、luna（0.3，gpt-5.6-luna 与 gpt-6-luna 专用分组）、plus_0720（0.04，「性价比，gpt 系列，更稳定」）、deepseek / glm / kimi（均 0.07，「自研特供渠道」）、gpt-image-2（1，0.04 每张，1k/2k/4k 生图）、gpt-image-2-原生（1.5，0.06 每张，高画质 4k 接近原生），另有「特殊测试组」（99，站方标注「勿选，仅供管理员测试使用」）。cc-max 分组公告已下架。模型覆盖 Claude opus 5-5 / 5 / 4-8 / 4-7 / 4-6、sonnet 5 / 4-6、fable 5 / 5-1，GPT 6-astra / 6-sol / 6.1-sol / 6-luna / 5.6-luna / 5.6-sol / 5.6-terra / 5.5，Grok 4.5 / 4.6 / 4.7，DeepSeek v4-pro / v4-flash / v4.1-flash，GLM 5.2 / 5.3，Kimi k3，以及 gpt-image-2 系列生图（按张计费）。充值与售卡走 pay.ldxp.cn/shop/QYHYA5BR，客服 QQ 3355691290，退款按余额 90%。",
      registration: "注册只支持 QQ 邮箱，需邮箱验证，无人机验证；注册送 1，每日签到 0.2 左右。",
      signupBonus: "1",
      dailyCheckin: "0.2 左右（用户提供）",
      models:
        "33 个模型 13 分组：cc-max ×1.2（满血、有防封微注入）/ gpt-max ×0.6（满血官 key）/ pro ×0.2（Pro 号池）/ grok ×0.09 / luna ×0.3 / plus_0720 ×0.04 / deepseek、glm、kimi ×0.07；gpt-image-2 按张 0.04、原生版 0.06",
      experience:
        "付费站，注册送 1、有签到；33 个模型 13 个分组，cc-max 满血且带防封微注入，plus_0720 倍率 0.04 最便宜",
      caveat:
        "付费站，充值需另购兑换码（pay.ldxp.cn/shop/QYHYA5BR）或联系客服，退款按余额 90%。注册只支持 QQ 邮箱，官方明确禁止跑蒸馏，发现马上清退且不退款；收不到验证码要加 QQ 3355691290 手工注册。首 Token 延迟高或频繁请求失败时，站方公告建议改用 us.lax.sheapi.top/v1 或 www.sheapi.cc/v1。「特殊测试组」倍率 99，站方标注勿选。各分组倍率与可用性以站内模型广场为准。",
      benefits: [
        "付费站",
        "注册送 1",
        "签到 0.2 左右",
        "33 个模型 13 分组",
        "cc-max 满血",
        "防封微注入",
        "plus_0720 倍率 0.04",
        "grok-heavy 号池不降智",
        "gpt-image-2 生图",
        "只支持 QQ 邮箱",
      ],
      url: "https://www.sheapi.top/sign-up?aff=moEE",
      pricing: "paid",
      tone: "active",
    },
    {
      publishedAt: "2026-10-04 00:00",
      addedAt: "2026-10-04",
      updatedAt: "2026-10-04",
      updateNote:
        "注册方式收紧：新注册需要注册满一年的 GitHub 账号，原本可以注册的邮箱注册将不再开放；邮箱注册的老用户请尽快绑定 GitHub，否则账号会被删。其余不变（已换域名为 ai.1tim.com，模型 23 个 8 分组，群友贡献高可用分组与 Kimi 渠道，astra 满血可过糖果题）。补充：该站站长以前开过叫「新云」的付费站，风评不好、闹得不愉快，最后没了。",
      kind: "公益站 / 需一年 GitHub 注册 / 23 个模型 8 分组",
      name: "xxzl 公益站",
      summary:
        "公益站，新注册需要注册满一年的 GitHub 账号，邮箱注册将不再开放；邮箱注册的老用户请尽快绑定 GitHub，否则账号会被删。邀请链接注册送 200、每日签到 5。模型增至 23 个、分 8 个分组，新增「群友贡献高可用」分组与 Kimi 渠道；用户反馈 astra 满血可过糖果题。",
      details:
        "站内名称 xxzl（页脚 xxzlAPI），现域名为 ai.1tim.com（原域名 ai.wv4.cn 已停止解析，两者指向同一台服务器），New API 程序。邀请链接注册送 200、每日签到 5（用户提供）。目前仅支持 GitHub 账号注册，且不限制注册时间（用户提供）；接口侧 GitHub OAuth 与邮箱注册开关都显示为开启，实际以注册页为准。模型广场公开可查，现为 23 个模型、分 8 个分组：Claude 组 6 个（opus 5-5、sonnet 5、opus 5、opus 4-8、opus 4-7、sonnet 4-6），站方自述「不保证高级模型可用，不可用去群友贡献，但是低级一点可以的，不保证长时间高智商」；GPT 组 8 个（gpt-6-astra、gpt-6-sol、gpt-6.1-sol、gpt-6-luna、gpt-5.5、gpt-5.6-luna/sol/terra），站方自述「GPT 懂得都懂可用性不高，如果这个用不了去用群友贡献，随机空降 6-astra 或者 6 系列 sol，保证 luna 模型可用，astra 不降智」；DeepSeek 组 2 个（deepseek-v4.1-flash 与备用 -2），站方自述「超高速 deepseek-v4.1-flash 官方 key，不降智高稳定性，每天共享池 1000 刀用完即没」；GLM 组 1 个（glm-5.3-flash），站方自述「随时拉闸，仅保证 5.3-flash 可用高稳定」；Kimi 组 1 个（kimi-k3-1），站方自述「神秘渠道 kimi3.1 高智商高稳定性可过糖果，感谢某企业贡献，每天共享池 1000 刀」。Claude / GPT / DeepSeek 三个分组各有一个「群友贡献高可用」版本，站方自述在群里发一句「真寻酱捏」即可获得高可用性高智商，可用一些高级分组，但 GPT 群友贡献组提示无账号要等 5 小时，Claude 群友贡献组限制并发。额度按美元显示；站内有签到，支持生图功能与任务功能。",
      registration: "新注册需要注册满一年的 GitHub 账号；邮箱注册将不再开放，已用邮箱注册的老用户请尽快绑定 GitHub，否则账号会被删（用户提供）。",
      signupBonus: "200",
      dailyCheckin: "5",
      models:
        "23 个模型 8 分组：Claude（opus 5-5、sonnet 5、opus 5、opus 4-8、opus 4-7、sonnet 4-6）/ GPT（6-astra、6-sol、6.1-sol、6-luna、5.5、5.6-luna/sol/terra）/ DeepSeek（v4.1-flash 官方 key，每天 1000 刀共享池）/ GLM（5.3-flash）/ Kimi（k3-1 神秘渠道，每天 1000 刀共享池）；另有 Claude / GPT / DeepSeek 各一个群友贡献高可用分组",
      experience:
        "新注册需注册满一年的 GitHub 账号，邮箱注册将不再开放、老用户需绑 GitHub；23 个模型 8 分组，Claude / GPT / DeepSeek 各有群友贡献高可用版本；用户反馈 astra 满血可过糖果题",
      caveat:
        "公益站。额度按美元显示，注册赠送与签到金额由用户提供，具体以站内实际显示为准。注册方式收紧：新注册需要注册满一年的 GitHub 账号，邮箱注册将不再开放，邮箱注册的老用户请尽快绑定 GitHub，否则账号会被删（用户提供）。各分组限制是站方自己写的：普通 Claude / GPT 组可用性不高、模型随机空降，GLM 组随时拉闸，DeepSeek 组与 Kimi 组都是每天 1000 刀的共享池、用完即没；群友贡献高可用分组要在群里发「真寻酱捏」领取，GPT 版无账号需等 5 小时、Claude 版限并发。站长历史：该站站长以前开过一个叫「新云」的付费站，风评不好、闹得不愉快，最后没了（用户提供）。模型清单与分组以站内模型广场为准。",
      benefits: [
        "公益站",
        "邀请注册送 200",
        "签到 5",
        "需一年 GitHub 注册",
        "邮箱注册将不再开放",
        "老用户需绑 GitHub",
        "23 个模型 8 分组",
        "astra 满血可过糖果题",
        "群友贡献高可用分组",
        "Kimi 渠道",
        "DeepSeek 官方 key",
        "支持生图",
      ],
      url: "https://ai.1tim.com/sign-up?aff=TyKU",
      tone: "active",
    },
    {
      publishedAt: "2026-09-26 00:00",
      addedAt: "2026-09-26",
      updatedAt: "2026-09-26",
      updateNote:
        "新增收录：公益站，GitHub 注册（需账号满一年）送 100 刀即到账；有 claude-opus-5、claude-opus-5-5、DeepSeek-V4-Flash、kimi-k3 与生图模型，OpenAI 兼容接口。",
      kind: "公益站 / GitHub 注册满一年 / 注册送 100 刀",
      name: "Artbloom 公益站",
      summary:
        "公益站，通过邀请链接用 GitHub 注册（账号需满一年）送 100 刀，即到账。有 claude-opus-5、claude-opus-5-5、DeepSeek-V4-Flash、kimi-k3 与生图模型，OpenAI 兼容接口，模型页透明计价。",
      details:
        "站内名称 Artbloom（api.artbloom.tech），自研网关程序（非 New API），页脚自述「OpenAI-compatible · Self-hosted」。首页明确所有新账号都送 100 刀（无需绑卡），走邀请链接注册会在注册时激活被邀请奖励；除注册赠送与邀请外，公开页面未发现签到、兑换码等其他获取额度的入口。GitHub 账号需注册满一年。模型与价格在公开模型页透明列出：语言模型按每百万 token 计费——claude-opus-5 与 claude-opus-5-5 均为输入 $2 / 输出 $10，DeepSeek-V4-Flash 与 kimi-k3 均为输入 $1 / 输出 $3；生图 gpt-image-2.5 系列（含 flare、sunburst 变体）按张计费，低/中/高画质分别为 $0.02 / $0.1 / $0.5。接口 OpenAI 兼容：/v1/chat/completions、/v1/images/generations、/v1/images/edits。",
      registration: "通过邀请链接以 GitHub 注册（GitHub 账号需注册满一年）。",
      signupBonus: "100 刀（注册即到账）",
      dailyCheckin: "未提供",
      models:
        "claude-opus-5 / claude-opus-5-5（均 $2 输入、$10 输出每百万 token）/ DeepSeek-V4-Flash / kimi-k3（均 $1 输入、$3 输出）；生图 gpt-image-2.5 系列 $0.02-0.5/张",
      experience: "自研网关，OpenAI 兼容接口，模型页公开透明计价",
      caveat:
        "语言模型按官方价每百万 token 计费，100 刀的 token 量要按这个价折算，不是折扣倍率；GitHub 账号需注册满一年；公开范围内额度来源只有注册赠送和邀请，登录区内是否有其他活动需注册后确认；模型与价格以站内模型页为准。",
      benefits: [
        "公益站",
        "注册送 100 刀",
        "GitHub 注册满一年",
        "claude-opus-5-5",
        "claude-opus-5",
        "DeepSeek-V4-Flash",
        "kimi-k3",
        "生图模型",
        "OpenAI 兼容接口",
      ],
      url: "https://api.artbloom.tech/signup?ref=564I5GN2SY",
      tone: "active",
    },
    {
      publishedAt: "2026-09-26 00:00",
      addedAt: "2026-09-26",
      updatedAt: "2026-09-26",
      updateNote:
        "新增收录：公益站，邀请码注册送 200 次、每拉一人送 100 次、每日签到 20 次；只有 Gemini，全模型 0.02 元/次，不支持充值。",
      kind: "公益站 / 只有 Gemini / 按次计费",
      name: "星桥 公益站",
      summary:
        "公益站，邀请码注册送 200 次，每拉一人再送 100 次，每日签到 20 次；只有 Gemini 系模型，全模型 0.02 元/次按次计费，不支持充值。",
      details:
        "站内名称「星桥」（xingqiao.chat）。额度按次计算：走邀请码注册送 200 次，邀请一人注册再送 100 次，每日签到 20 次。只有 Gemini 系模型，全模型定价 0.02 元/次。不支持充值，额度全靠注册赠送、邀请和签到。注册为邮箱验证，没有 GitHub / Linux DO 登录，注册环节无人机验证；签到已开启（接口确认）。",
      registration: "邮箱验证注册（走邀请链接），无人机验证。",
      signupBonus: "200 次（邀请码注册）；每拉一人再送 100 次",
      dailyCheckin: "20 次",
      models: "只有 Gemini 系（全模型 0.02 元/次）",
      experience: "按次计费，额度以次数计",
      caveat: "只有 Gemini 系模型，想用 Claude / GPT 的别选这个站；次数与价格规则可能调整，以站内实际显示为准。",
      benefits: [
        "公益站",
        "注册送 200 次",
        "邀请一人送 100 次",
        "每日签到 20 次",
        "只有 Gemini",
        "0.02 元/次",
        "不支持充值",
      ],
      url: "https://xingqiao.chat/sign-up?aff=11NC",
      tone: "active",
    },
    {
      publishedAt: "2026-09-26 00:00",
      addedAt: "2026-09-26",
      updatedAt: "2026-09-26",
      updateNote:
        "新增收录：半公益站，注册送 3 元、签到 1 毛左右；模型极多（164 个）以 Claude 系为主，按次计费，k-特惠 opus 0.1078 元/次、sonnet 0.0539 元/次。",
      kind: "半公益站 / 注册送 3 / 模型极多按次计费",
      name: "玖时API 半公益站",
      summary:
        "半公益站，注册送 3 元、有签到；模型极多（164 个）以 Claude 系为主，按次计费——k-特惠 opus 0.1078 元/次、sonnet 0.0539 元/次，另有 gemini、GPT、Grok 与网逆系列。",
      details:
        "站内名称「玖时API」（api.jiushi.xin），额度按元显示。注册送 3 元，每日签到 1 毛左右；注册仅支持邮箱验证，没有 GitHub / Linux DO 登录，注册环节无人机验证。模型广场公开可查，共 164 个模型，以 Claude 系为主：opus 4.5/4.6/4.7/4.8/5、sonnet、fable 各有多个渠道分组，另有 gemini 系列、GPT 与 Grok。按次计费，价格随渠道分组不同：9 月 26 日公告 k-特惠降价后 opus VIP 0.1078 元/次、sonnet VIP 0.0539 元/次；网页逆向系列 0.085 元/次（站方自述非官方直连、介意逆向请勿使用）；官混系列因封控严重 9 月调价至 0.98 元/次。站内有在线充值系统，QQ 售后群 822106149、通知群 1126699954。",
      registration: "邮箱验证注册，无人机验证。",
      signupBonus: "3 元",
      dailyCheckin: "1 毛左右",
      models:
        "164 个，Claude 系为主（opus 4.5-5 / sonnet / fable 多渠道分组）；另有 gemini 系列、GPT、Grok；k-特惠 opus 0.1078 元/次、sonnet 0.0539 元/次",
      experience: "按次计费，价格随渠道分组不同；9 月内多次调价",
      caveat:
        "网页逆向系列为站方自述的非官方直连渠道，介意逆向请勿使用；官混系列封控严重曾调价至 0.98 元/次，价格随上游风控波动频繁，以站内实际显示为准；签到金额可能调整，以站内实际显示为准。",
      benefits: [
        "半公益站",
        "注册送 3 元",
        "签到 1 毛左右",
        "模型极多（164 个）",
        "Claude 系为主",
        "按次计费",
        "k-特惠 opus 0.1078 元/次",
        "在线充值",
        "QQ 售后群",
      ],
      url: "https://api.jiushi.xin/register?aff=KQiA",
      tone: "active",
    },
    {
      publishedAt: "2026-09-25 00:00",
      addedAt: "2026-09-25",
      updatedAt: "2026-09-25",
      updateNote:
        "新增收录：注册送 5000 积分、每日签到 200 左右；公益组 11 个模型倍率 0 为主，另有按次分组（gemini 约 0.015/次、grok 与 GPT 0.01/次），邮箱验证或 GitHub 注册。",
      kind: "公益站 / 注册送 5000 积分 / 签到 200 左右",
      name: "Camila 公益站",
      summary:
        "公益站，注册送 5000 积分、每日签到 200 左右；模型广场公开共 51 个，公益组 11 个模型倍率 0 为主，另有按次专用分组（gemini 约 0.015/次、grok 与 GPT 0.01/次）。邮箱验证注册或 GitHub 注册。",
      details:
        "站内名称就叫「公益站」，这里按域名记作 Camila（free.camila.qzz.io，New API 程序）。额度单位是积分（✨）。注册送 5000 积分，每日签到 200 左右（用户提供，接口确认签到已开启）；支持邮箱验证注册或 GitHub 注册，注册环节无人机验证。模型广场无需登录即可查看，共 51 个模型：公益组 11 个（glm-5.2、glm-5.3-flash、step-3.7-flash、mimo-v2.5、deepseek-v4.1-flash 等，多数倍率 0）；按次专用分组——gemini 专用约 0.015/次（27 个 gemini 模型）、ds 分组 0.019/次、grok 专用 0.01/次、gpt 专用 0.01/次、glm 分组 0.029/次；另有 vip/ssvip/svip/recharge 付费分组和 5 个生图模型。8 月 22 日公告称 gemini 只有一个号、5 小时限额很快、7 天后会添加号池；当前置顶公告为中秋三天「中秋狂欢」分组免费使用全模型，属限时活动。",
      registration: "邮箱验证注册或 GitHub 注册。",
      signupBonus: "5000 积分",
      dailyCheckin: "200 左右",
      models:
        "公益组 11 个（glm-5.2 / glm-5.3-flash / step-3.7-flash / mimo-v2.5 / deepseek-v4.1-flash 等，倍率 0 为主）；按次分组 gemini 约 0.015/次、grok 与 GPT 0.01/次、ds 0.019/次、glm 0.029/次；全站 51 个",
      experience: "模型广场公开可查；公益组多数模型倍率 0",
      caveat:
        "8 月公告称 gemini 只有一个号、5 小时限额很快（称 7 天后加号池，现状以站内为准）；公益组多数模型倍率 0，按次分组价格以站内为准；vip/ssvip/svip/recharge 为付费分组；「中秋狂欢」免费分组是限时活动，过后恢复原规则。",
      benefits: [
        "公益站",
        "注册送 5000 积分",
        "每日签到 200 左右",
        "公益组 11 个模型",
        "倍率 0 为主",
        "gemini 约 0.015/次",
        "grok 与 GPT 0.01/次",
        "GitHub 注册",
        "邮箱验证注册",
        "含生图模型",
      ],
      url: "https://free.camila.qzz.io/sign-up?aff=qF18",
      tone: "active",
    },
    {
      publishedAt: "2026-09-25 00:00",
      addedAt: "2026-09-25",
      updatedAt: "2026-10-14",
      updateNote:
        "签到规则调整：原「每日签到固定领取 1 额度」改为「昨日消费返利」——普通用户返前一日实际消费的 5%，VIP 用户返 10%。注册送 5 元、模型与价格不变。",
      kind: "半公益站 / 酒馆站 / 签到改为昨日消费返利",
      name: "Ovo 半公益站",
      summary:
        "半公益酒馆站，注册送 5 元；**每日签到已改为「昨日消费返利」：普通用户返前一日 API 实际消费的 5%，VIP 返 10%**。有 Claude 和 Gemini，gemini 0.04 元一次、claude-opus-4-6 0.3 元一次。",
      details:
        "站内名称 ovo（ovoapi.cn），面向酒馆（SillyTavern）用户的半公益站，额度按元显示。注册送 5 元。签到规则已调整：不再固定领取 1 额度，改为按「昨日消费返利」发放——普通用户领取前一日 API 实际消费金额的 5%，VIP 用户 10%；也就是说要先有消费才有返利，不消费则签不到额度。站内有 Claude 和 Gemini 可用：gemini 0.04 元一次，claude-opus-4-6 0.3 元一次，均按次计费。",
      registration: "通过邀请链接注册。",
      signupBonus: "5 元",
      dailyCheckin: "昨日消费返利：普通用户返前一日消费的 5%，VIP 返 10%",
      models: "Claude / Gemini（gemini 0.04 元一次、claude-opus-4-6 0.3 元一次）",
      experience: "酒馆站，按次计费；签到改为消费返利，需有消费才有额度回血",
      caveat:
        "签到已由固定额度改为「昨日消费返利」（普通 5%、VIP 10%），不再是无条件领取，规则与比例以站内实际显示为准；模型价格可能调整，可用模型清单以站内为准。",
      benefits: [
        "半公益站",
        "酒馆站",
        "注册送 5 元",
        "签到改为昨日消费返利（普通 5%）",
        "VIP 返 10%",
        "Claude",
        "Gemini",
        "gemini 0.04 元一次",
        "claude-opus-4-6 0.3 元一次",
      ],
      url: "https://ovoapi.cn/sign-up?aff=st79",
      tone: "active",
    },
    {
      publishedAt: "2026-09-24 00:00",
      addedAt: "2026-09-24",
      updatedAt: "2026-10-06",
      updateNote:
        "已上线 gpt-6-luna；补充备用邀请码，卡片旁新增备用注册入口。其余不变（GitHub 或 Linux DO 注册，注册送 20，有签到，速度可能稍微较慢）。",
      kind: "公益站 / GitHub 或 Linux DO 注册 / luna 与 gpt-6-luna",
      name: "hiyo",
      summary:
        "公益站，GitHub 或 Linux DO 注册，注册送 20，有签到；已上线 gpt-6-luna，速度可能稍微较慢。",
      details:
        "走 GitHub 或 Linux DO 注册，注册送 20，站内有签到。已上线 gpt-6-luna（此前称后续上 6-luna）。速度可能稍微较慢，急用的话别抱太高期望。赠送和签到的金额单位以站内实际显示为准。卡片另有备用邀请码注册入口。",
      registration: "GitHub 或 Linux DO 注册。",
      signupBonus: "20",
      dailyCheckin: "有签到（金额以站内显示为准）",
      models: "luna / gpt-6-luna",
      experience: "已上线 gpt-6-luna；速度可能稍微较慢",
      caveat: "目前有 luna 与 gpt-6-luna 可选，选择仍然偏少；速度可能稍微较慢；赠送与签到金额以站内实际显示为准。",
      benefits: ["公益站", "GitHub 注册", "Linux DO 注册", "注册送 20", "有签到", "已上线 gpt-6-luna", "有备用邀请码入口", "速度可能稍慢"],
      url: "https://free.hiyo.top/register?aff=ASBDCX98PNNG",
      altUrl: "https://free.hiyo.top/register?aff=GTV52T7GU2EF",
      altLabel: "备用邀请码注册入口",
      tone: "active",
    },
    {
      publishedAt: "2026-09-21 00:00",
      addedAt: "2026-09-21",
      updatedAt: "2026-10-04",
      updateNote: "国庆活动期间充值 1:1.1。",
      kind: "付费站 / GPT 与 Grok / 倍率约 0.15 / 国庆充值 1:1.1",
      recommended: true,
      name: "zquant",
      summary:
        "付费站，本人充值 20 多；倍率约 0.15，有 GPT 全模型和 Grok，**GPT 不降智**。站内带降智检测和降智雷达——最近 GPT 风控比较严，降智很影响体验，使用前先看降智雷达；进 QQ 群 738420477 可领 1 块钱试用，站内还有签到，每次 0.1-1 刀，但现在需要充值满 20 才能签到。国庆活动期间充值按 1:1.1 算。",
      details:
        "本人充值 20 多的一家付费站。倍率 0.15 左右，模型以 GPT 全模型和 Grok 为主。这家带降智检测：最近 GPT 的风控比较严，降智很影响体验，用之前建议先在站内看降智雷达，确认当前没有降智再上车。想先试试的话可以进官方 QQ 群 738420477 领 1 块钱试用；站内开了签到，每次 0.1-1 刀，但现在需要充值满 20 才能签到。国庆活动期间充值按 1:1.1 算。",
      registration: "通过邀请链接注册；进官方 QQ 群 738420477 可领 1 元试用。",
      signupBonus: "进 QQ 群 738420477 领 1 元试用",
      dailyCheckin: "0.1-1 刀（需充值满 20 才能签到）",
      models: "GPT 全模型 / Grok；GPT 不降智",
      experience: "本人充值 20 多；GPT 不降智，但最近整体风控较严、仍建议看降智雷达",
      caveat:
        "降智是这家目前最需要留意的问题：GPT 风控严的时候体验落差很大，付费前先用 1 元试用加降智雷达确认；倍率约 0.15，降智情况会随上游风控变化，以站内实际显示为准。",
      benefits: ["付费站", "本人充值 20 多", "倍率约 0.15", "GPT 全模型", "Grok", "有降智检测", "降智雷达", "GPT 不降智", "每日签到 0.1-1 刀", "充值满 20 才能签到", "国庆充值 1:1.1", "进 QQ 群领 1 元试用"],
      url: "https://sub2api.zquant.site/register?aff=Y2YY4BZ5MSD4",
      pricing: "paid",
      tone: "active",
    },
    {
      publishedAt: "2026-09-21 00:00",
      addedAt: "2026-09-21",
      updatedAt: "2026-09-21",
      updateNote:
        "新增收录：老牌公益站，GitHub 或 Linux DO 注册，每日签到约 1000；含 gpt-5.6-sol、gpt-5.6-terra、z-ai/glm-5.3、z-ai/glm-5.3-flash、moonshotai/kimi-k3 与 deepseek-ai/deepseek-v4-flash-0731。",
      kind: "公益站 / GitHub 或 Linux DO 注册 / 每日签到约 1000",
      name: "星见雅",
      summary:
        "老牌公益站，GitHub 或 Linux DO 注册，可签到；含 gpt-5.6-sol、gpt-5.6-terra、z-ai/glm-5.3、z-ai/glm-5.3-flash、moonshotai/kimi-k3 与 deepseek-ai/deepseek-v4-flash-0731。",
      details:
        "站内名称「星见雅 API」。注册方式为 GitHub 或 Linux DO，支持每日签到。可用模型包括 gpt-5.6-sol、gpt-5.6-terra、z-ai/glm-5.3、z-ai/glm-5.3-flash、moonshotai/kimi-k3 和 deepseek-ai/deepseek-v4-flash-0731。",
      registration: "GitHub 或 Linux DO 注册。",
      signupBonus: "未提供",
      dailyCheckin: "约 1000",
      models: "gpt-5.6-sol / gpt-5.6-terra / z-ai/glm-5.3 / z-ai/glm-5.3-flash / moonshotai/kimi-k3 / deepseek-ai/deepseek-v4-flash-0731",
      experience: "gpt-5.6-sol 用起来怪怪的（用户反馈）",
      caveat: "gpt-5.6-sol 实际使用表现不太对劲，用户反馈「用起来怪怪的」，对该模型有依赖的话先小量试用；签到金额、模型可用性与倍率以站内实际显示为准。",
      benefits: [
        "公益站",
        "老牌公益站",
        "GitHub 注册",
        "Linux DO 注册",
        "每日签到约 1000",
        "gpt-5.6-sol",
        "gpt-5.6-terra",
        "z-ai/glm-5.3",
        "z-ai/glm-5.3-flash",
        "moonshotai/kimi-k3",
        "deepseek-ai/deepseek-v4-flash-0731",
      ],
      url: "https://new.xinjianya.top/register?aff=NTKW",
      tone: "active",
    },
    {
      publishedAt: "2026-09-21 00:00",
      addedAt: "2026-09-21",
      updatedAt: "2026-10-06",
      updateNote:
        "需要绑定 OIDC，否则会删除账号（用户提供）。其余不变（限邮箱注册，每日签到 1-10，进群可再签一次，免费可用 DeepSeek V4.1 Flash）。",
      kind: "公益站 / 邮箱注册 / 需绑定 OIDC / 每日签到 1-10",
      name: "墨白公益站",
      summary:
        "公益站，需要绑定 OIDC，否则会删除账号（用户提供）。限 gmail / 163 / qq / foxmail / icloud 邮箱注册，需邮箱验证和人机验证；每日签到 1-10，注册后加入官方 QQ 群 444158239（进群答案 zakozako）可再签到一次，相当于每天签到两次。免费可用 DeepSeek V4.1 Flash。",
      details:
        "站内名称「墨白 API」，New API 站点，页脚署名 2026 HAGP Team。额度单位是「猫粮」，按美元显示（汇率约 7）。模型广场虽公开列出 936 个模型，但免费实际可用的不多，目前主要是 DeepSeek V4.1 Flash，以站内显示为准。签到方面：站内每日签到 1-10，注册后加入官方 QQ 群 444158239（进群答案 zakozako，用户提供）还能再签到一次，相当于每天签到两次。站方公告：高级模型分组曾因有人拿模型做破甲、逆向、黄文等违规内容，被上游取消合作而下线，9 月 18 日恢复但仅对「正式用户」开放——需在官方 QQ 群内用 /绑定 [网站ID] 完成绑定升级，且公告称部分模型尚未恢复；为保证上游资源，后续还会限制部分免费模型需入群解锁；在群里发言不友好会被直接封号并连坐邀请用户。登录方式除邮箱密码外还支持 Passkey 和 OIDC（HINS Auth）；据用户反馈，现在需要绑定 OIDC，否则账号会被删除。",
      registration: "邮箱注册，限 gmail.com / 163.com / qq.com / foxmail.com / icloud.com，需邮箱验证与人机验证；也支持 Passkey 与 OIDC（HINS Auth）登录。需要绑定 OIDC，否则会删除账号（用户提供）。",
      signupBonus: "未提供固定注册赠送",
      dailyCheckin: "站内每日 1-10；进官方 QQ 群 444158239（进群答案 zakozako）可再签到一次，相当于每天两次",
      models: "DeepSeek V4.1 Flash（模型广场虽列出 936 个，免费可用不多，以站内显示为准）",
      experience: "需要绑定 OIDC，否则会删除账号；公益开放，官方明示可用性不保证，免费模型为共享资源，人多时可能 429",
      caveat:
        "需要绑定 OIDC，否则会删除账号（用户提供）。站方公告：有人用模型做破甲、逆向、黄文等违规内容导致上游取消合作，高级模型分组被下线后虽恢复但仅对入群绑定的正式用户开放，且部分模型未恢复；后续部分免费模型也需入群解锁，群内发言不友好会封号并连坐邀请用户；Grok 系列 9 月 17 日起因服务器脱网暂不可用；签到金额、免费模型范围与限流规则以站内实际显示为准。",
      benefits: [
        "公益站",
        "邮箱注册",
        "每日签到 1-10",
        "进群可再签到一次",
        "相当于每天签到两次",
        "DeepSeek V4.1 Flash",
        "需绑定 OIDC，否则删号",
        "支持 Passkey / OIDC 登录",
      ],
      url: "https://new.ai.hinswu.top/sign-up?aff=L6as",
      tone: "active",
    },
    {
      publishedAt: "2026-09-20 00:00",
      addedAt: "2026-09-20",
      updatedAt: "2026-09-20",
      updateNote:
        "新增收录：已重新开放注册，注册送 20 额度、每日随机签到 1-10 刀；含 Gemini、DeepSeek、GLM-5.3-Flash，按量与按次两种计费，按次每次 0.2。",
      kind: "公益站 / 邀请链接注册 / 注册送 20 签到 1-10 刀",
      name: "Piu酱",
      summary:
        "公益站，已重新开放注册（先到先得）；注册送 20 额度，每日随机签到 1-10 刀。含 gemini-3.8-flash-medium、gemini-3-pro、DeepSeek V4.1 Flash、GLM-5.3-Flash 等 14 个模型，按量与按次两种计费，按次每次 0.2。",
      details:
        "New API 站点，站内名称「Piu 酱」，2026 年 8 月 31 日开站测试，9 月 3 日设置签到额度，属较新的站点。通过邀请链接注册，需要邮箱验证，没有人机验证码；9 月 20 日已重新开放注册。模型广场无需登录即可查看，共 14 个模型：gemini-3.8-flash-medium、gemini-3.7-flash-medium、gemini-3-pro、gemini-3.1-pro、deepseek/deepseek-v4.1-flash、deepseek-ai/DeepSeek-V4-Flash-0731、zai-org/GLM-5.3-Flash、z-ai/glm-5.3-flash、mimo-v2.5-pro 等。计费分两种：4 个带「次」后缀的 gemini 模型（gemini-3-pro次、gemini-3.1-pro次、gemini-3.8-flash-medium次、gemini-3.7-flash-medium次）为按次计费，每次固定 0.2，不看 token；其余模型按倍率，其中 GLM-5.3-Flash、DeepSeek 与 MiMo 等模型倍率为 0。注册送 20 额度，每日签到随机得 1-10 刀。站内公告另有一个约 2 元的回血链接，可获取 100 刀额度卡密。",
      registration: "通过邀请链接注册，需邮箱验证（2026-09-20 已重新开放注册）。",
      signupBonus: "20 额度",
      dailyCheckin: "随机 1-10 刀",
      models: "gemini-3.8-flash-medium / gemini-3-pro / gemini-3.1-pro / deepseek-v4.1-flash / GLM-5.3-Flash / mimo-v2.5-pro 等 14 个（公开模型广场核实）",
      experience: "按次每次 0.2；GLM、DeepSeek、MiMo 等模型倍率为 0",
      caveat: "8 月底才开站，属新站，稳定性有待观察；用户反馈注册先到先得，可能再次关闭；注册赠送额度、签到金额与模型可用情况以站内实际显示为准。",
      benefits: [
        "公益站",
        "已重新开放注册",
        "邀请链接注册",
        "注册送 20 额度",
        "每日随机签到 1-10 刀",
        "gemini-3.8-flash-medium",
        "gemini-3-pro",
        "DeepSeek V4.1 Flash",
        "GLM-5.3-Flash",
        "按次每次 0.2",
        "部分模型倍率 0",
      ],
      url: "https://piu.du4s.com/sign-up?aff=SjXZ",
      tone: "active",
    },
    {
      publishedAt: "2026-09-19 00:00",
      addedAt: "2026-09-19",
      updatedAt: "2026-09-19",
      updateNote:
        "新增收录：GitHub 注册送 20 元、每日签到 10 元；含 gemini-3.8-flash-high、gpt-6-astra、gpt-5.6-sol 等 15 个模型，排在公益区首位。",
      updatedAt: "2026-09-24",
      updateNote: "站点服务器此前忘记续约，需要重新注册；注册链接已更新。",
      kind: "公益站 / GitHub 注册 / 注册送 20 签到 10",
      name: "StarBridge 公益站",
      summary:
        "公益站，GitHub 注册送 20 元、每日签到 10 元；含 gemini-3.8-flash-high、gpt-6-astra、gpt-5.6-sol 等 15 个模型，额度按元显示。站点服务器此前忘记续约，需要重新注册。",
      details:
        "站内名称 StarBridge（api.careke.cn）。通过 GitHub 注册送 20 元，每日签到 10 元；模型广场无需登录即可查看，共 15 个模型，除 gemini-3.8-flash-high、gpt-6-astra、gpt-5.6-sol 外，还有 claude-sonnet-4-6、gpt-5.6-terra、gpt-5.6-luna、gpt-5.5 与多款 Gemini Flash 系列。注意：站点服务器此前忘记续约，原账号需要重新注册；站点 9 月 18 日还发布过公告，称对部分接口实施限时开放、部分模型限量供应并暂停新用户注册，注册改走 GitHub，同时提示 Google 系模型限速、部分账号额度耗尽或请求失败。注册与模型可用情况请以站内实际为准。",
      registration: "GitHub 注册；站点服务器此前忘记续约，原账号需要重新注册。",
      signupBonus: "20 元",
      dailyCheckin: "10 元",
      models: "gemini-3.8-flash-high / gpt-6-astra / gpt-5.6-sol / claude-sonnet-4-6 / gpt-5.6-terra / gpt-5.6-luna / gpt-5.5 等 15 个（公开模型广场核实）",
      experience: "暂无实测速度反馈；站方公告提示部分模型限量供应",
      caveat:
        "站点服务器此前忘记续约，原账号需重新注册；站内 9 月 18 日公告曾称暂停新用户注册、部分接口限时开放、部分模型限量供应，注册改走 GitHub；Gemini 系模型占比高，受 Google 限速调整影响的可能性较大；额度、签到与模型以站内实际显示为准。",
      benefits: [
        "公益站",
        "GitHub 注册",
        "注册送 20 元",
        "每日签到 10 元",
        "gemini-3.8-flash-high",
        "gpt-6-astra",
        "gpt-5.6-sol",
        "含 Claude 与多款 Gemini/GPT",
        "模型广场公开可查",
        "需重新注册",
      ],
      url: "https://api.careke.cn/sign-up?aff=MYwA",
      tone: "active",
    },
    {
      publishedAt: "2026-09-15 00:00",
      addedAt: "2026-09-15",
      updatedAt: "2026-09-15",
      updateNote: "新增收录：半公益站，邮箱或手机注册送 100 算力，每日随机签到 100-200 算力，常见国产模型和 GPT、Claude 都有，调用速度快。",
      kind: "半公益站 / 邮箱或手机注册 / 每日签到 100-200 算力",
      name: "Orevx Engine 半公益站",
      summary:
        "半公益站，邮箱或手机注册送 100 算力，每日随机签到 100-200 算力；常见国产模型和 GPT、Claude 都有，调用速度快，模型使用界面在 /llm-dashboard。",
      details:
        "一站式 AI 创作与智能工作平台，除 LLM API 外还自带对话、绘图、视频、音乐与工作流等功能。额度单位叫「算力」：新用户注册送 100 算力，每日签到随机得 100-200 算力（签到为随机模式，上下限已由站方公开配置确认）；站点同时开放支付宝与微信支付的订阅和充值，所以归半公益而非纯公益。注册支持邮箱或手机号，邮箱仅限 qq.com / 163.com / gmail.com / outlook.com / hotmail.com，且要求同时绑定邮箱和手机号。模型调用界面在 https://orevx.ai/llm-dashboard/ 。",
      registration: "邮箱或手机号注册（邮箱仅限 qq.com / 163.com / gmail.com / outlook.com / hotmail.com），注册后需同时绑定邮箱和手机号。",
      signupBonus: "100 算力",
      dailyCheckin: "随机 100-200 算力",
      models: "常见国产模型 / GPT / Claude（可用模型很多，不逐项列举，以站内 llm-dashboard 显示为准）",
      experience: "用户反馈调用速度快",
      caveat: "可用模型很多，不逐项列举，具体以站内 llm-dashboard 显示为准；签到为随机额度，每次金额不固定；站点同时经营付费订阅，免费额度规则可能随时调整。",
      benefits: ["半公益站", "邮箱或手机注册", "注册送 100 算力", "每日随机签到 100-200 算力", "常见国产模型与 GPT/Claude", "速度快", "llm-dashboard 调用界面", "支持支付宝/微信订阅"],
      url: "https://orevx.ai/login?mode=register&inviteCode=FAGCRGAT",
      tutorialUrl: "https://orevx.ai/llm-dashboard/",
      tutorialLabel: "模型使用界面（llm-dashboard）",
      tone: "active",
    },
    {
      publishedAt: "2026-09-13 00:00",
      addedAt: "2026-09-13",
      updatedAt: "2026-09-13",
      updateNote: "新增收录：邀请注册送 0.2 刀，每日签到 5 刀，有 Claude 和 DeepSeek，酒馆站；可写代码，不可破限。",
      kind: "公益站 / 邀请注册送 0.2 刀 / 酒馆站",
      name: "Ksir的小饭锅",
      summary: "公益酒馆站，邀请注册送 0.2 刀、每日签到 5 刀；站内有 Claude 和 DeepSeek 可用，可以写代码，但不可破限。",
      details:
        "面向酒馆（SillyTavern）用户的公益站。走邀请链接注册送 0.2 刀，每日签到得 5 刀，额度主要靠签到维持；站内有 Claude 和 DeepSeek 可用，写代码没问题，但不允许破限（越狱、绕过内容审核）。倍率和模型清单以站内实际显示为准。",
      registration: "通过邀请链接注册。",
      signupBonus: "0.2 刀",
      dailyCheckin: "5 刀",
      models: "Claude / DeepSeek",
      experience: "酒馆站，可写代码，禁止破限",
      caveat: "破限（越狱、绕过内容审核）不被允许，想拿它跑这类内容的话别用这个站；倍率、模型清单和规则可能调整，请以站内实际显示为准。",
      benefits: ["公益站", "酒馆站", "邀请注册送 0.2 刀", "每日签到 5 刀", "可写代码", "不可破限", "Claude", "DeepSeek"],
      url: "https://api.biliksir.ggff.net/sign-up?aff=q3ep",
      tone: "active",
    },
    {
      publishedAt: "2026-09-09 00:00",
      addedAt: "2026-09-09",
      updatedAt: "2026-09-09",
      updateNote: "新增收录：GitHub 注册，0 付费，签到约 0.1。",
      kind: "公益站 / GitHub 注册 / 0 付费",
      name: "Txcxgzs 公益站",
      summary: "GitHub 注册，0 付费；主要提供 free2-glm-5.3-flash、free2-qwen3.8-flash、free2-mimo-v2.5，另有 nvd-minimaxai/minimax-m3，签到约 0.1。",
      details:
        "主要模型是 free2-glm-5.3-flash、free2-qwen3.8-flash 和 free2-mimo-v2.5，另有 nvd-minimaxai/minimax-m3。站点支持 GitHub 注册，当前不需要付费，签到约 0.1。",
      registration: "GitHub 注册。",
      signupBonus: "0 付费",
      dailyCheckin: "约 0.1",
      models: "free2-glm-5.3-flash / free2-qwen3.8-flash / free2-mimo-v2.5 / nvd-minimaxai/minimax-m3",
      experience: "前面三个 free2 模型为主，当前 0 付费",
      caveat: "额度、签到和模型可用性可能调整，请以站内实际显示为准。",
      benefits: ["GitHub 注册", "0 付费", "签到约 0.1", "free2-glm-5.3-flash", "free2-qwen3.8-flash", "free2-mimo-v2.5", "nvd-minimaxai/minimax-m3"],
      url: "https://ai.txcxgzs.com/sign-up?aff=VegH",
      tone: "active",
    },
    {
      publishedAt: "2026-09-09 00:00",
      addedAt: "2026-09-09",
      updatedAt: "2026-09-09",
      updateNote: "新增收录：微信注册，签到约 1 元临时额度，每月月底清空。",
      kind: "半公益站 / 微信注册 / 月底清空临时额度",
      name: "咕嘎咕嘎",
      summary: "微信注册，签到可获得约 1 元临时额度，每月月底清空；含 Gemini-3.7-Flash、GLM-5.3-Flash、GPT-5.6-sol、GPT-Image-2、Grok-4.6 与 Qwen3.8-Flash。",
      details:
        "支持微信注册，签到可获得约 1 元临时额度，但每个月月底会清空。已知模型有 Gemini-3.7-Flash、GLM-5.3-Flash、GPT-5.6-sol、GPT-Image-2、Grok-4.6 和 Qwen3.8-Flash；价格为 1/1/0.1（输入/输出/缓存）。",
      registration: "微信注册。",
      signupBonus: "签到临时额度",
      dailyCheckin: "约 1 元（临时额度）",
      models: "Gemini-3.7-Flash / GLM-5.3-Flash / GPT-5.6-sol / GPT-Image-2 / Grok-4.6 / Qwen3.8-Flash",
      experience: "签到额度每月底清空；模型价格为 1/1/0.1",
      caveat: "签到所得为临时额度，每月月底清空；模型列表、价格和额度规则请以站内实际显示为准。",
      benefits: ["微信注册", "签到约 1 元临时额度", "每月底清空", "Gemini-3.7-Flash", "GLM-5.3-Flash", "GPT-5.6-sol", "GPT-Image-2", "Grok-4.6", "Qwen3.8-Flash", "价格 1/1/0.1"],
      url: "https://ai.xmiaom.com/sign-up?aff=04Qy",
      tone: "active",
    },
    {
      publishedAt: "2026-09-09 00:00",
      addedAt: "2026-09-09",
      updatedAt: "2026-09-09",
      updateNote: "新增收录：GitHub 注册，注册送 5，签到 15-25。",
      kind: "公益站 / GitHub 注册 / 套餐日卡",
      name: "Hyper 公益站",
      summary: "GitHub 注册，注册送 5，签到 15-25；可用 gpt-5.6-sol、gpt-5.6-terra、gpt-5.6-luna、gpt-5.3-codex-spark、gpt-5.5 及多个免费模型。",
      details:
        "支持 GitHub 注册，注册送 5，签到 15-25。已知模型包括 gpt-5.6-sol、gpt-5.6-terra、gpt-5.6-luna、gpt-5.3-codex-spark、gpt-5.5、free2-glm-5.3-flash、free2-qwen3.8-flash、grok-4.5 和 deepseek-ai/DeepSeek-V4-Flash-0731。可以挂全局代理，但有地区限制；使用时需要去钱包购买套餐日卡，5 的余额可用 20。",
      registration: "GitHub 注册。",
      signupBonus: "5",
      dailyCheckin: "15-25",
      models: "gpt-5.6-sol / gpt-5.6-terra / gpt-5.6-luna / gpt-5.3-codex-spark / gpt-5.5 / free2-glm-5.3-flash / free2-qwen3.8-flash / grok-4.5 / deepseek-ai/DeepSeek-V4-Flash-0731",
      experience: "可挂全局代理，但有地区限制",
      caveat: "使用时需要在钱包里购买套餐日卡；5 的余额可用 20。地区限制、代理要求和套餐规则可能调整，请以站内实际显示为准。",
      benefits: ["GitHub 注册", "注册送 5", "签到 15-25", "可挂全局代理", "地区限制", "套餐日卡 5 可用 20", "gpt-5.6-sol", "gpt-5.6-terra", "gpt-5.6-luna", "gpt-5.3-codex-spark", "gpt-5.5"],
      url: "https://ai.hyper.nyc.mn/sign-up?aff=IY2B",
      tone: "active",
    },
    {
      publishedAt: "2026-08-31 00:00",
      addedAt: "2026-08-31",
      updatedAt: "2026-10-07",
      updateNote: "换域名为 gcmod.bond（原 zc.gcmod.cn 已停用），注册链接改用新域名；新增 Kimi-K3 并已移到公益区前列。",
      kind: "半公益站 / 一分钱一次",
      name: "GcmodAi",
      summary: "全部模型按次计费，每次请求一分钱（0.01 元），不看 token 用量。注册送 1 块，现已开签到，每天约 1 毛、够跑十次请求；订阅两档也划算——5 元每周重置 30 元额度，20 元每天重置 300 元额度。含 Kimi-K3、GPT-5.6-luna 与 DeepSeek V4 Pro。",
      details:
        "计费方式是固定单价而不是倍率：全部模型统一每次请求一分钱，跟这次请求用了多少 token 无关，长上下文的任务会比较划算。注册送 1 块，按这个价算够跑一百次请求。站点现在开了签到，每天约 1 毛，折算下来是十次请求——不多，但额度能自己回来了，轻量用途可以靠它续着。想跑量就走订阅，有两档：基础套餐 5 元，有效期一个月、每周重置额度、总额度 30 元；高级套餐 20 元，有效期一个月、每天重置额度、总额度 300 元，两档都升级到 VIP 分组。按一分钱一次折算，高级套餐每天重置的 300 元约等于三万次请求。另外也支持普通充值，比例 1:1。已知可用模型包括 Kimi-K3、GPT-5.6-luna 和 DeepSeek V4 Pro。",
      registration: "通过邀请链接注册即可，注册后送 1 块。",
      signupBonus: "1 块（约 100 次请求）",
      dailyCheckin: "约 1 毛（约 10 次请求）",
      models: "Kimi-K3 / GPT-5.6-luna / DeepSeek V4 Pro",
      experience: "全模型每次请求一分钱；签到够轻量用，跑量走订阅",
      caveat: "签到每天约 1 毛，只够十次请求，跑量还是得订阅或充值（1:1）。订阅套餐价格和额度都是人民币（5 元 / 30 元额度每周重置，20 元 / 300 元额度每天重置），有效期都是一个月。签到金额、并发和具体模型清单以站内实际显示为准，套餐价格与额度也可能调整。",
      benefits: ["每次请求一分钱", "不按 token 计费", "注册送 1 块", "每日签到约 1 毛", "20 元档每天重置 300 元额度", "5 元档每周重置 30 元额度", "订阅升 VIP 分组", "充值 1:1", "Kimi-K3", "GPT-5.6-luna", "DeepSeek V4 Pro"],
      url: "https://gcmod.bond/register?aff=4wem",
      tone: "active",
    },
    {
      publishedAt: "2026-08-18 17:13",
      updatedAt: "2026-10-06",
      updateNote: "现在需要注册码才能注册。",
      kind: "需注册码 / 半公益站",
      name: "Sulmate 半公益站",
      summary: "现在需要注册码才能注册。原有公益组全站共享 1x，VIP 组支持付费调用。",
      details:
        "现在需要注册码才能注册。此前分为公益组和 VIP 组：公益组使用全站共享额度，VIP 组支持付费调用。已有账号的分组、签到和调用规则请以站内当前说明为准。",
      registration: "现在需要注册码才能注册。",
      signupBonus: "需注册码；原为公益池共享额度",
      dailyCheckin: "已有账号以站内规则为准",
      experience: "需注册码注册；公益组 1x，VIP 组 0.15x",
      caveat: "现在需要注册码才能注册。已有账号的公益池、签到奖励、VIP 价格和分组规则也可能调整，请以站内实际说明为准。",
      benefits: ["需注册码", "原公益组全站共享", "VIP 付费调用", "VIP 倍率 0.15x", "公益倍率 1x"],
      url: "https://free.sulmate.cn/sign-up?aff=E4io",
      tone: "closed",
    },
    {
      publishedAt: "2026-08-18 16:00",
      kind: "公益生图 / 限时福利",
      name: "PAI 生图公益站",
      summary: "近乎免费的公益生图站；登录赠送 2,000 积分，2026 年 8 月 18 日注册送 888 限时积分，今日签到实测获得 620 积分。",
      details:
        "提供 GPT Image 系列生图模型，按图片规格扣除积分：gpt-image-2-1k 为 100 积分、gpt-image-2-2k 为 150 积分、gpt-image-2-4k 为 200 积分。签到奖励较多，适合需要批量体验 AI 生图的用户。",
      registration: "通过邀请链接注册并登录；2026 年 8 月 18 日注册另送 888 限时积分。",
      signupBonus: "登录送 2,000；今日注册另送 888",
      dailyCheckin: "620（2026-08-18 实测）",
      models: "gpt-image-2-1k / gpt-image-2-2k / gpt-image-2-4k",
      experience: "积分给得多，单次生图成本较低",
      caveat: "注册送 888 为当日限时积分；签到数额、模型定价和活动规则可能随时调整，请以站内实际显示为准。",
      benefits: ["登录送 2,000", "今日注册另送 888", "签到实测 620", "1K 图 100 积分", "2K 图 150 积分", "4K 图 200 积分"],
      url: "https://pai.zaiduyu.top/#/auth?ref=EA5364BCCDE4",
      tone: "active",
    },
    {
      publishedAt: "2026-08-21 16:15",
      kind: "免费生图 / 轻量对话",
      name: "Jasperio",
      summary: "免费生图站，目前可无限量使用 image2 生成图片，也可无限量使用 GPT-5.5-mini 聊天。",
      details:
        "生成的图片会不定时删除，需要保留的内容请尽快下载。免费资源请按需使用，避免滥用影响站点的持续开放。",
      registration: "直接打开站点体验；未提供额外注册门槛信息。",
      signupBonus: "免费无限量使用",
      dailyCheckin: "无需签到",
      models: "image2 / GPT-5.5-mini",
      experience: "免费生图与轻量聊天，图片需及时保存",
      caveat: "生成图片会不定时删除，请尽快下载；当前免费能力可能调整，请勿滥用。",
      benefits: ["image2 无限量生图", "GPT-5.5-mini 无限量聊天", "无需签到", "图片请尽快下载", "请勿滥用"],
      url: "https://jasperio.xyz:8848/",
      tone: "active",
    },
    {
      publishedAt: "2026-08-28 00:00",
      kind: "公益生图 / API",
      name: "Rinko NAI 生图公益站",
      summary: "专注 AI 生图的公益站，提供 NAI Diffusion API；每日签到可领 25 代币，设有作品广场。",
      details:
        "与 PAI、Jasperio 的网页文生图方式不同，该站以 API 调用为主，使用 NAI Diffusion 模型。站内提供作品广场，可浏览其他用户公开的生图作品与参考提示词。",
      registration: "通过邀请链接注册。",
      dailyCheckin: "25 代币",
      models: "NAI Diffusion",
      experience: "面向 API 生图，带作品广场供参考",
      caveat: "代币规则、模型能力、API 限制和作品广场内容可能调整，请以站内公告与实际页面为准。",
      benefits: ["公益生图", "API 调用", "NAI Diffusion", "每日签到 25 代币", "作品广场"],
      url: "https://nai.rinko.ai/sign-up?aff=OQhG",
      tone: "active",
    },
    {
      publishedAt: "2026-08-26 00:00",
      updatedAt: "2026-11-26",
      updateNote: "模型更新：现只有 gpt-6.2-astra 与 gpt-6.2-sol 两个模型，仍为 Azure 渠道不降智（用户提供）。",
      kind: "公益站 / 只有 gpt-6.2-astra 与 gpt-6.2-sol / Azure 不降智",
      recommended: true,
      name: "AgentRouter",
      summary: "现在只有 gpt-6.2-astra 与 gpt-6.2-sol 两个模型，走 Azure 渠道、不降智（用户提供）。注册送 75 刀、每日签到 25 刀。国内打不开原站可直接走卡片上的国内注册入口。",
      details:
        "现在只有 gpt-6.2-astra 与 gpt-6.2-sol 两个模型，仍走 Azure 渠道、不降智（用户提供）。此前口径中的 Claude 定时放出与 DeepSeek v4.1-flash 已过时。注册送 75 刀、每日签到 25 刀，速度快且稳定。GitHub 需要是 2025 年 12 月之前注册的老号，没有的话可以使用 Linux Do 账号。国内无法访问原站时，用卡片下方的「国内注册入口」按钮直接注册即可，注册要求与原地址一致，也无需代理。站长表示正常使用可能获得消耗额度补充或 Core 分组（标注 0.8 折）奖励，具体获取和发放规则尚未确认。",
      registration: "GitHub 老号（2025 年 12 月之前注册）或 Linux Do 账号；国内走「国内注册入口」，要求一致。",
      signupBonus: "75 刀",
      dailyCheckin: "25 刀",
      models: "只有 gpt-6.2-astra 与 gpt-6.2-sol，Azure 渠道不降智（用户提供）",
      experience: "现在只有 gpt-6.2-astra 与 gpt-6.2-sol，Azure 不降智；速度快且稳定",
      caveat: "现在只有 gpt-6.2-astra 与 gpt-6.2-sol 两个模型，仍为 Azure 渠道不降智（用户提供），以站内实际显示为准。签到需退出账号后重新登录才会生效；具体倍率与可用模型以站内显示为准。正常使用奖励机制仍待确认。",
      benefits: ["只有 gpt-6.2-astra 与 gpt-6.2-sol", "Azure 渠道不降智", "注册送 75 刀", "每日签到 25 刀", "老号门槛", "有国内入口", "站长推荐"],
      url: "https://agentrouter.org/register?aff=i3Xz",
      altUrl: "https://ps.air-outer.com/register?aff=i3Xz",
      altLabel: "国内注册入口（无需代理）",
      tutorialUrl: "https://linux.sb/topic/13130",
      tutorialLabel: "国内无需代理注册 AgentRouter 教程",
      tone: "active",
    },
    {
      publishedAt: "2026-08-26 00:00",
      updatedAt: "2026-09-07",
      updateNote: "排序略微下调。",
      quietUpdate: true,
      kind: "1M 上下文",
      name: "AnyRouter",
      summary: "邀请注册送 100，每天签到 25；GPT-5.6-sol 支持 1M 上下文。",
      details:
        "GPT-5.6-sol 支持 1M 上下文，适合长文本和大上下文任务。",
      registration: "Linux Do 二级账号，或 .edu.cn 教育邮箱注册。",
      signupBonus: "100 刀",
      dailyCheckin: "25 刀",
      models: "GPT-5.6-sol（1M 上下文）",
      experience: "GPT-5.6-sol 支持长上下文",
      caveat: "模型范围、上下文规则和服务状态可能调整，请以站内实际说明为准。",
      benefits: ["注册送 100 刀", "每日签到 25 刀", "GPT-5.6-sol", "1M 上下文"],
      url: "https://anyrouter.top/register?aff=LJPP",
      tone: "active",
    },
    {
      publishedAt: "2026-08-17 15:56",
      kind: "半公益 / 酒馆推荐",
      name: "GemAI（哈基米公益站）",
      summary: "邀请注册送 200，每日签到奖励数额可观，2026 年 8 月 17 日实测签到为 13；采用按次计费，不充值也有不错的体验。",
      details:
        "提供 Gemini 新模型和 Claude 全模型，按次计费的方式比较适合酒馆用户。属于半公益站，可先使用注册赠送与签到额度体验。",
      registration: "通过邀请链接注册，邀请注册即送 200。",
      signupBonus: "200 额度",
      dailyCheckin: "13（2026-08-17 实测）",
      models: "Gemini 新模型 / Claude 全模型",
      experience: "按次计费，不充值体验也不错；推荐酒馆用户",
      caveat: "半公益站；签到金额可能浮动，模型范围和计费规则也可能调整，请以站内公告为准。",
      benefits: ["邀请注册送 200", "签到实测 13", "按次计费", "Gemini 新模型", "Claude 全模型", "推荐酒馆用户"],
      url: "https://api.gemai.cc/sign-up?aff=8Ouk3uT6",
      tone: "active",
    },
    {
      publishedAt: "2026-08-24 00:00",
      addedAt: "2026-08-24",
      updatedAt: "2026-09-25",
      updateNote: "域名 beizhi.dedyn.io 现已支持 https 访问。",
      kind: "半公益站",
      name: "北执半公益站",
      summary: "半公益站，提供免费的国产模型；签到额度较多，并支持 Gemini 新模型和 Claude。",
      details:
        "提供统一 OpenAI 格式接口，无需为不同模型编写多套代码，可一键切换模型。",
      registration: "仅支持主流邮箱注册，例如 QQ 邮箱。",
      signupBonus: "免费国产模型",
      dailyCheckin: "额度较多",
      models: "免费国产模型 / Gemini 新模型 / Claude",
      experience: "统一 OpenAI 格式接口，一键切换模型",
      caveat: "每分钟最多 15 次请求，不适合 Agent 或自动化高频任务；站点由个人维护，不提供商业 SLA，请勿用于生产环境。域名已更换为 beizhi.dedyn.io，现已支持 https 访问。",
      benefits: ["免费国产模型", "签到额度较多", "Gemini 新模型", "Claude", "统一 OpenAI 格式接口", "一键切换模型"],
      url: "https://beizhi.dedyn.io/sign-up?aff=hk5Q",
      tone: "active",
    },
    {
      publishedAt: "2026-08-24 00:00",
      updatedAt: "2026-08-29",
      updateNote: "签到改为必须先进 QQ 群，在群精华里取当期签到码。",
      kind: "付费站 / 有签到",
      pricing: "paid",
      name: "Xingya",
      summary: "付费代币站，注册可领取试吃 50 芽点，邀请好友注册并加入 QQ 群再送 80 芽点；每日签到可领取 20-50 芽点，但现在必须用签到码。",
      details:
        "采用代币模式，充值比例 1:100，按次计费，约 4 代币/请求，适合酒馆用户。提供小克和 Gemini 新模型。签到方式已改：需要先加入 QQ 群，在群精华里找到当期签到码，再用签到码完成签到。优先级已下调，但因保留签到福利，仍放在暂停注册站点之前。",
      registration: "通过邀请链接注册；邀请好友注册并加入 QQ 群后，可再领取 80 芽点。想签到也必须先进 QQ 群。",
      signupBonus: "试吃 50 芽点",
      dailyCheckin: "20-50 芽点（需群精华里的签到码）",
      models: "小克 / Gemini 新模型",
      experience: "付费代币模式，约 4 代币/请求，适合酒馆用户",
      caveat: "签到现在依赖 QQ 群精华里的签到码，不进群就签不了，签到码也可能随时更换。这是付费站；充值比例、代币消耗和新用户福利可能调整，请以站内实际规则为准。",
      benefits: ["付费站", "试吃 50 芽点", "邀请注册并入 QQ 群再送 80", "每日签到 20-50", "签到需群精华签到码", "充值比例 1:100", "约 4 代币/请求", "小克", "Gemini 新模型"],
      url: "https://xingya.site/sign-up?aff=SV10",
      tone: "active",
    },
    {
      publishedAt: "2026-08-14 00:00",
      kind: "长期自用 / 老牌中转",
      pricing: "paid",
      name: "Hubway",
      summary: "老牌中转，本人充值 50 长期自用；注册并进群送 10，充值比例 1:10，标示倍率约 0.6 但实际约 0.06。",
      details:
        "我自己充了 50 长期用着的一家，作为备用线路比较稳。注册并进群可得 10。充值比例 1:10；站内标示倍率约 0.6，实际计费下来约 0.06。",
      registration: "通过注册链接注册，并加入官方群可领 10。",
      signupBonus: "进群送 10",
      dailyCheckin: "未提供",
      models: "未逐项核实",
      experience: "本人充值 50 长期自用，作为备用线路较稳",
      caveat: "付费站，注册赠送只有进群那 10。标示倍率与实际倍率不一致（约 0.6 对约 0.06），以站内实际计费为准。",
      benefits: ["长期自用", "本人充值 50", "进群送 10", "充值比例 1:10", "标示倍率约 0.6", "实际倍率约 0.06"],
      url: "https://hubway.cc/register?aff=H8ET6TLL4AEP",
      tone: "active",
    },
    {
      publishedAt: "2026-08-14 00:00",
      updatedAt: "2026-09-24",
      updateNote: "补充：进群可以看到各个渠道的智力状态，挑渠道前可以先看一眼。",
      kind: "长期自用 / 多上游聚合",
      pricing: "paid",
      name: "AIHub",
      summary:
        "本人实测，聚合多家上游可自选渠道，渠道异常时支持自动切换，适合持续工作；进群送 10 刀，L 站好评再送 10 刀，最低倍率 0.06。进群还能看到各个渠道的智力状态。",
      details:
        "聚合了多家上游，可以自行选择渠道；渠道出问题时支持自动切换，适合需要长时间连续跑的场景。进群送 10 刀，在 L 站好评可再送 10 刀。最低倍率 0.06。进官方群后还能看到各个渠道的智力状态，挑渠道之前可以先看一眼，避开正在降智或掺水的渠道。自动切换的具体策略我没确认；我没有 L 站账号，所以那 10 刀好评赠送没领过。据站长说明，站方会主动检测渠道，发现掺水或投毒会退款。",
      registration: "注册后加入官方群可领 10 刀；有 L 站账号的话，好评可再领 10 刀。",
      signupBonus: "进群送 10 刀（L 站好评再送 10 刀）",
      dailyCheckin: "未提供",
      models: "多家上游聚合，可自选渠道",
      experience: "本人实测；渠道异常可自动切换，适合持续工作；进群可看各渠道智力状态",
      caveat: "付费站。自动切换的具体策略待确认；L 站好评赠送我没领过，条件以站内说明为准。各渠道的智力状态以群内展示为准，可能滞后。站长称会主动检测渠道并对掺水或投毒退款，这是站方自述，我没有独立验证。",
      benefits: ["长期自用", "本人实测", "多上游聚合", "渠道自动切换", "进群可看各渠道智力状态", "进群送 10 刀", "L 站好评再送 10 刀", "最低倍率 0.06"],
      url: "https://aihub.top/",
      tone: "active",
    },
    {
      publishedAt: "2026-08-20 00:00",
      updatedAt: "2026-10-07",
      updateNote: "需要进 QQ 群领注册金；注册链接同时更换为新 aff 码 Q8KA3A9E6CBR（原 9yXf 已停用），路径由 sign-up 改为 register。其余不变（签到 0.1-0.5 元，Grok Heavy 0.08）。",
      kind: "付费站 / Grok Heavy 0.08",
      pricing: "paid",
      name: "AbinAPI",
      summary: "需要进官方 QQ 群 547911817 领注册金。Grok Heavy 倍率 0.08，其他模型也有，但这个倍率更低且好用；签到 0.1-0.5 元。",
      details:
        "需要进官方 QQ 群 547911817 领注册金。Grok Heavy 的倍率是 0.08，站里其他模型也有，但这个倍率更低，而且好用。签到 0.1-0.5 元。站点程序是 sub2api，域名一直是 www.abinapi.com。注册金具体数额以群内公告和站内显示为准。",
      registration: "通过邀请链接注册，需进官方 QQ 群 547911817 领注册金。",
      signupBonus: "进 QQ 群 547911817 领注册金",
      dailyCheckin: "0.1-0.5 元",
      models: "Grok Heavy（0.08）/ 其他模型",
      experience: "Grok Heavy 0.08，倍率低且好用",
      caveat: "付费站。注册金需要进官方 QQ 群 547911817 领取，具体数额以群内公告和站内显示为准。Grok Heavy 目前是 0.08，其他模型也有，但这个更低且好用；实际倍率和可用模型以站内显示为准。",
      benefits: ["付费站", "进 QQ 群领注册金", "Grok Heavy 0.08", "其他模型也有", "倍率低且好用", "签到 0.1-0.5 元"],
      url: "https://www.abinapi.com/register?aff=Q8KA3A9E6CBR",
      tone: "active",
    },
    {
      publishedAt: "2026-08-28 00:00",
      updatedAt: "2026-10-04",
      updateNote: "换域名为 api2.kscsnkli.site（原 ai.kscsnkli.site 现已指向其他站点）；注册页新增论坛登录入口。",
      kind: "需重新注册 / 每天有免费额度 / 论坛做任务赚额度",
      name: "ze（芙芙中转站）",
      summary: "受此前有人批量注册影响，站点现在需要通过新的邀请链接重新注册；每天有免费额度，每日额度有限制，具体上限以站内显示为准。日常额度主要靠去论坛 bbs.kscsnkli.site 做任务赚，也有签到。模型有 GLM-5.3-Flash、GPT-5.6-sol、DeepSeek V4 Pro、GLM-5.2 与 Kimi-K3。",
      details:
        "站点现域名为 api2.kscsnkli.site（原域名 ai.kscsnkli.site 现已指向其他站点），此前在本合集里记作 Kscsnkli AI，后按站点自称显示为 ze，现在站内名称是「异常芙芙公益」。据用户反馈，此前有人批量注册，当前需要通过新的邀请链接再次注册；每天有免费额度，但每日额度有限制，具体上限和重置规则以站内显示为准。此前注册需要邮箱验证，当前门槛也以注册页为准。日常额度的主要来源不是签到而是论坛任务：去 bbs.kscsnkli.site（站内叫「异常芙芙」）做任务赚额度，签到也有。站点使用 NewAPI，模型状态和模型列表能直接在站内查看，定价页也可用。已知模型：GLM-5.3-Flash、GPT-5.6-sol、DeepSeek V4 Pro（0813）、GLM-5.2、Kimi-K3。",
      registration: "受此前批量注册影响，需要使用下面更新后的邀请链接重新注册；此前注册需要邮箱验证，当前门槛以注册页为准。",
      signupBonus: "以站内显示为准",
      dailyCheckin: "有签到；每天有免费额度（每日额度有限制），额度主要靠论坛做任务赚",
      models: "GLM-5.3-Flash / GPT-5.6-sol / DeepSeek V4 Pro（0813）/ GLM-5.2 / Kimi-K3",
      experience: "需要重新注册；每天有免费额度但有限制，额度主要靠论坛任务",
      caveat: "受此前批量注册影响，现在需要重新注册，旧账号不要按仍可直接使用处理；请勿批量注册。每天有免费额度，但每日额度已有上限，具体数额、重置规则、注册赠送与邮箱验证要求以站内当前显示为准。想持续拿额度还得去论坛 bbs.kscsnkli.site 做任务，光靠签到不够。站点几次改名换型：Kscsnkli AI → ze → 站内现称「异常芙芙公益」，域名此前为 ai.kscsnkli.site，现已换成 api2.kscsnkli.site。使用前建议先看定价页确认模型可用性。",
      benefits: ["需重新注册", "每天有免费额度", "每日额度有限制", "论坛做任务赚额度", "有签到", "GLM-5.3-Flash", "GPT-5.6-sol", "DeepSeek V4 Pro", "GLM-5.2", "Kimi-K3"],
      url: "https://api2.kscsnkli.site/sign-up?aff=IE8H",
      tutorialUrl: "https://bbs.kscsnkli.site/",
      tutorialLabel: "去异常芙芙论坛做任务赚额度",
      statusUrl: "https://api2.kscsnkli.site/pricing",
      statusLabel: "打开站内定价页查看模型与倍率",
      tone: "active",
    },
    {
      publishedAt: "2026-09-10 00:00",
      addedAt: "2026-09-10",
      updatedAt: "2026-09-24",
      updateNote: "已更换域名为 sunapi.5201201314.top，站内正式名称确认为 sunapi，此前按域名记作的 Chinahk 公益站一并更正。",
      kind: "公益站 / QQ 邮箱注册 / 低倍率约等于免费",
      name: "sunapi 公益站",
      summary:
        "仅允许 QQ 邮箱注册，需走邀请链接；加 QQ 群 744474016 再送 10 余额，可每天签到，每天有免费额度。模型倍率很低，绝大部分 0.0001 一次，分组倍率 0.05，约等于免费。目前有 GPT-5.6-sol、Qwen3.8-Flash、GLM-5.3-Flash、Muse-1.3，还有官 key 的 DeepSeek-V4.1；全站约 60 个模型，含生图、生视频与嵌入模型但质量一般，具体看站内模型广场。",
      details:
        "站内正式名称为 sunapi，此前按域名暂记为 Chinahk 公益站，现已更正；域名已更换为 sunapi.5201201314.top（原 newapi.chinahk.qzz.io），仍是 NewAPI 程序。注册仅允许 QQ 邮箱，且要走邀请链接；注册后加入 QQ 群 744474016 再送 10 余额，站内可每天签到，每天有免费额度。计费方面模型倍率很低：绝大部分模型 0.0001 一次，分组倍率 0.05，算下来约等于免费。模型方面目前有 gpt-5.6-sol、qwen3.8-flash、glm-5.3-flash、muse-1.3 等，另外上了 DeepSeek 的 deepseek-v4.1（官 key）；全站大概 60 个模型，还有不少免费模型，其中包含生图、生视频和嵌入模型，不过质量都一般般，具体以站内模型广场为准。",
      registration: "仅允许 QQ 邮箱注册，并通过邀请链接注册；其他邮箱会注册失败。",
      signupBonus: "加 QQ 群 744474016 再送 10 余额；注册本身赠送以站内显示为准",
      dailyCheckin: "可每天签到；每天有免费额度",
      models: "GPT-5.6-sol / Qwen3.8-Flash / GLM-5.3-Flash / Muse-1.3 / DeepSeek-V4.1（官 key）等约 60 个，含生图、生视频与嵌入模型",
      experience: "绝大部分模型 0.0001 一次、分组倍率 0.05，约等于免费",
      caveat:
        "仅允许 QQ 邮箱注册，用其他邮箱大概率注册不了；加群送的 10 余额要进 QQ 群 744474016 才能拿。倍率、分组倍率和每天免费额度的具体数额以站内模型广场和实际显示为准，政策随时可能调整。生图、生视频与嵌入模型质量一般，不要抱太高期待。域名已更换为 sunapi.5201201314.top，之前的 newapi.chinahk.qzz.io 不再使用。",
      benefits: ["仅限 QQ 邮箱注册", "需走邀请链接", "加 QQ 群送 10 余额", "可每天签到", "每天有免费额度", "绝大部分 0.0001 一次", "分组倍率 0.05", "约等于免费", "约 60 个模型", "GPT-5.6-sol", "Qwen3.8-Flash", "GLM-5.3-Flash", "Muse-1.3", "DeepSeek-V4.1 官 key", "含生图/生视频/嵌入模型"],
      url: "https://sunapi.5201201314.top/sign-up?aff=rF1K",
      statusUrl: "https://sunapi.5201201314.top/pricing",
      statusLabel: "打开站内模型广场查看模型与倍率",
      tone: "active",
    },
    {
      publishedAt: "2026-09-10 00:00",
      addedAt: "2026-09-10",
      updatedAt: "2026-09-10",
      updateNote: "新收录：QQ 邮箱注册，进签到群绑定 QQ 后按次签到领额度。",
      kind: "公益站 / 按次计费 / 酒馆专用",
      name: "奶酪公益站",
      summary: "公益站，注册使用 QQ 邮箱；加入签到群并绑定 QQ 后，可通过群签到领取约 1 毛额度。全部模型约一分钱一次，站内暂未发现充值入口；人数达到阶段目标时还会发放几百额度。酒馆站，不支持编程。",
      details:
        "使用 QQ 邮箱注册，之后加入签到群并绑定 QQ，通过群签到领取额度，每次约 1 毛。站点按次计费，全部模型约一分钱一次；目前没有找到充值入口，人数达到阶段目标时站方还会发放几百额度。已知模型有 GLM-5.3-Flash、DeepSeek V4 Pro、GPT-5.6-luna 与 Qwen3.8-Flash。该站定位为酒馆站，不支持写代码或其他编程用途。公开状态接口显示站点注册已开启，但网页签到开关关闭；这里记录的是 QQ 群内签到机制。",
      registration: "使用 QQ 邮箱注册；加入签到群并绑定 QQ 后，才能在群内签到领取额度。",
      signupBonus: "人数达到阶段目标时会发放几百额度；常规注册赠送以站内为准",
      dailyCheckin: "QQ群签到约 1 毛（需进群绑定 QQ；网页签到未开启）",
      models: "GLM-5.3-Flash / DeepSeek V4 Pro / GPT-5.6-luna / Qwen3.8-Flash",
      experience: "约一分钱一次；适合酒馆，不支持编程",
      caveat: "该站明确面向酒馆使用，不支持写代码或其他编程用途。签到必须进入 QQ 群并绑定 QQ；公开状态接口中的网页签到目前为关闭状态，不要把两种签到混为一谈。站内暂未找到充值入口，但是否长期纯公益仍以站内为准；按次价格、签到额度、阶段发放和模型列表都可能变化。",
      benefits: ["QQ 邮箱注册", "QQ群绑定 QQ 签到", "签到约 1 毛", "约一分钱一次", "暂未发现充值入口", "阶段目标发几百额度", "GLM-5.3-Flash", "DeepSeek V4 Pro", "GPT-5.6-luna", "Qwen3.8-Flash", "酒馆专用", "不支持编程"],
      url: "https://nailao.biz/sign-up?aff=8KMU",
      statusUrl: "https://nailao.biz/api/status",
      statusLabel: "查看公开状态接口",
      tone: "active",
    },
    {
      publishedAt: "2026-09-10 00:00",
      addedAt: "2026-09-10",
      updatedAt: "2026-09-10",
      updateNote: "新收录：QQ 注册，GPT-5.6-sol 每日限额 50，并有三小时额度与单并发限制。",
      kind: "公益站 / QQ 注册 / 严格限额",
      name: "SharedChat 公益站",
      summary: "QQ 注册，提供 GPT-5.6-sol。每日限额 50；个人每三小时限额 15，同时全站也有三小时总限额。只允许单并发，并限制 IP，使用时需要关闭代理。",
      details:
        "通过 QQ 注册。当前模型为 GPT-5.6-sol，每日最多 50；个人每三小时最多 15，同时全站还有共享的三小时总限额，因此即使个人额度未用完，也可能受全站额度影响。站点只允许单并发，并按 IP 限制；使用前需要关闭代理，避免代理 IP 触发限制。",
      registration: "通过 QQ 注册；使用时需要关闭代理，以本机 IP 访问。",
      signupBonus: "未提供",
      dailyCheckin: "未提供；每日使用限额 50",
      models: "GPT-5.6-sol",
      experience: "每日 50；个人每三小时 15；全站另有三小时总限额；单并发",
      caveat: "站点限制 IP，使用时要关闭代理。个人每三小时限额 15，但全站还有独立的三小时共享限额，高峰期可能提前用尽；只允许单并发，不适合并行任务或高频自动化。限额与模型可能随时调整。",
      benefits: ["QQ 注册", "GPT-5.6-sol", "每日限额 50", "个人每三小时 15", "全站三小时总限额", "单并发", "限制 IP", "需关闭代理"],
      url: "https://new.sharedchat.cc/list/#/register?i=m11Qn",
      tone: "active",
    },
    {
      publishedAt: "2026-09-10 00:00",
      addedAt: "2026-09-10",
      updatedAt: "2026-09-10",
      updateNote: "新收录：Claude 0.16，QQ群签到可领鸡蛋，并新增多款国产模型。",
      kind: "公益站 / Claude 0.16 / QQ群签到",
      name: "XXS 公益站",
      summary: "公益站，Claude 倍率 0.16，但模型不定期开放；QQ群可以签到领取鸡蛋。另有 Image-2，以及 DeepSeek V4.1 Flash、Qwen3.8 Flash、GLM-5.3 Flash、DeepSeek V4 Flash、GLM-5-3 与 Kimi-K3；站长规划增加 GPT 0.16 和 Grok 4.6 0.5。",
      details:
        "Claude 倍率为 0.16，但不是持续开放，需要留意站点或群内通知。QQ群可以签到并领取站内的「鸡蛋」额度。当前还提供 Image-2，并新增 DeepSeek V4.1 Flash（原标注 expires-on-0910）、Qwen3.8 Flash、GLM-5.3 Flash、DeepSeek V4 Flash、GLM-5-3 与 Kimi-K3。站长规划后续增加 0.16 倍率的 GPT 和 0.5 倍率的 Grok 4.6，这两项尚未上线，不要按现有模型处理。",
      registration: "通过邀请链接注册；加入 QQ 群可签到领取鸡蛋。",
      signupBonus: "未提供",
      dailyCheckin: "QQ群签到领取鸡蛋",
      models: "Claude（0.16，不定期开放）/ Image-2 / DeepSeek V4.1 Flash / Qwen3.8 Flash / GLM-5.3 Flash / DeepSeek V4 Flash / GLM-5-3 / Kimi-K3",
      experience: "公益站；Claude 低倍率但不定期开放，QQ群可签到领鸡蛋",
      caveat: "Claude 不定期开放，不能当作随时可用的固定线路。GPT 0.16 与 Grok 4.6 0.5 只是站长规划，尚未上线；DeepSeek V4.1 Flash 的模型名带有 expires-on-0910，可能在 2026-09-10 到期或下线，使用前请看站内实际列表。模型、倍率和鸡蛋签到规则都可能变化。",
      benefits: ["公益站", "Claude 0.16", "Claude 不定期开放", "QQ群签到领鸡蛋", "Image-2", "DeepSeek V4.1 Flash", "Qwen3.8 Flash", "GLM-5.3 Flash", "DeepSeek V4 Flash", "GLM-5-3", "Kimi-K3", "规划 GPT 0.16", "规划 Grok 4.6 0.5"],
      url: "https://xxs.l.cd/sign-up?aff=q6G2",
      tone: "active",
    },
    {
      publishedAt: "2026-08-13 22:12",
      updatedAt: "2026-09-10",
      updateNote: "新增支持 Telegram 账号注册。",
      kind: "谨慎使用",
      name: "SeekAI",
      summary: "额度给得大方，注册送 200、每天签到 20，支持 GitHub 与 Telegram 注册；目前仅支持 DeepSeek，疑似网页反代，工具调用有些问题。",
      details:
        "目前仅能使用 DeepSeek，实际体验不太稳定，也存在降智。疑似采用网页反代，工具调用可能无法正常工作，更适合普通对话或备用。",
      registration: "GitHub 账号注册（新号即可），也支持 Telegram 账号注册。",
      signupBonus: "200 刀",
      dailyCheckin: "20 刀",
      models: "DeepSeek",
      experience: "目前仅支持 DeepSeek；疑似网页反代，工具调用有问题",
      caveat: "目前仅支持 DeepSeek；工具调用可能异常，稳定性和输出质量也有波动，建议仅作备用。",
      benefits: ["注册送 200 刀", "每日签到 20 刀", "支持 Telegram 注册", "仅支持 DeepSeek", "疑似网页反代", "工具调用异常"],
      url: "https://seekai.cc/sign-up?aff=NzMk",
      tone: "caution",
    },
    {
      publishedAt: "2026-08-26 00:00",
      updatedAt: "2026-09-07",
      updateNote: "每日签到 20 刀，当前仍是主要的 Claude Opus 5 线路。",
      kind: "已恢复 / 需重新注册",
      name: "TokenForge（tokengate）",
      summary: "站点已恢复正常，每日签到 20 刀，当前仍是主要的 Claude Opus 5 线路。账号被站方清空过，所以要重新注册一遍。此前实测的注入问题（模型被锁成只用英文回答）这次没有复测，第一次调用时自己验一下。",
      details:
        "2026 年 9 月 2 日站方把所有用户账号删了，现在站点已经恢复正常，每日签到 20 刀。被删掉的账号不会回来，得走注册链接重新注册一遍；注册赠送多少我没核实，以站内实际显示为准。另外，被清空之前实测过一个注入问题：模型只肯用英文回答，用中文提问也回英文——说明请求在到达模型前被塞了额外的指令。这次恢复后是否还在，我没有复测，第一次调用时用中文问一句就能看出来；跑要求结果可信的任务前，建议先自己验这一下。",
      registration: "需要重新注册：旧账号已被站方清空，走注册链接重新注册一遍。原门槛为 GitHub 注册、主账号邮箱需为 Google 或 Microsoft 邮箱、账号注册时间超过 14 天，并需通过 Discord 认证，具体以注册页提示为准。",
      signupBonus: "未核实（重新注册后以站内显示为准）",
      dailyCheckin: "20 刀",
      models: "Claude Opus 5 可调",
      experience: "已恢复正常、签到 20 刀；注入问题未复测",
      caveat: "账号是被站方清空后重建的，旧账号和旧额度不会回来，必须重新注册。此前实测的注入问题（模型被限制成只能用英文回答，中文提问也回英文，说明请求在到达模型前被加了指令）这次没有复测，是否修复未知，跑要求结果可信的任务前先自己验一次。签到与注册赠送以站内实际显示为准。站点已改名换域名，旧的 manus.space 地址不要再用。",
      benefits: ["已恢复正常", "每日签到 20 刀", "需重新注册", "Claude Opus 5", "注入问题未复测", "需 Discord 认证"],
      url: "https://tokenforge.ai.studio/sign-up?aff=iheu",
      tutorialUrl: "https://discord.gg/fhQKyxnsC",
      tutorialLabel: "加入 TokenForge Discord 社区并完成认证",
      statusUrl: "https://tokenforge.ai.studio/dashboard/models",
      statusLabel: "打开 TokenForge 模型状态页检查可用性",
      tone: "active",
    },
    {
      publishedAt: "2026-08-28 00:00",
      updatedAt: "2026-09-02",
      updateNote: "站内没找到充值入口，改归公益区并排到最前面。",
      kind: "公益区 / 未见充值入口",
      name: "Nofx",
      summary: "注册链接可得 20 刀，加入 Discord 另送 5 刀，日签到 5 刀（上限 50），GPT-5.6-sol 0.6x；站内没找到充值入口，已归到公益区。",
      details:
        "此前按付费站收录，但站内没找到充值入口，所以改归公益区。注册链接可领 20 刀，加入 Discord 后另送 5 刀，日签到 5 刀（当日上限 50），GPT-5.6-sol 显示倍率 0.6x。除专业开发者外，日常用量通常够用。",
      registration: "使用邀请注册链接注册；注册后加入 Discord 可再领 5 刀。",
      signupBonus: "20 刀（+ Discord 5 刀）",
      dailyCheckin: "5 刀（上限 50）",
      models: "GPT-5.6-sol",
      experience: "当前可用；对非专业开发者来说日常量够用",
      caveat: "站内没找到充值入口，是否真的不支持充值以站内实际显示为准。签到上限与倍率可能调整，请以站内公告和实际调用为准。",
      benefits: ["未见充值入口", "注册链接 ref=PWF8Z79Q", "注册送 20 刀", "进 Discord 另送 5 刀", "每日签到 5（签到上限 50）", "GPT-5.6-sol 0.6x"],
      url: "https://nofx.one/zh-CN/sign-in?ref=PWF8Z79Q",
      tone: "active",
    },
    {
      publishedAt: "2026-08-19 23:14",
      updatedAt: "2026-08-30",
      updateNote: "签到需要签到码，请加入 QQ 群获取当期签到码。",
      kind: "暂停注册",
      name: "ArityFlow",
      summary: "目前已关闭注册，已移到列表后部；恢复开放后再更新。签到需要签到码，请加入 QQ 群获取。",
      details:
        "站点主要面向酒馆用户，采用按次计费，每日签到最高 50，并提供小克和免费模型。签到时需要填写签到码，请先加入 QQ 群获取当期签到码。除 coding 分组外，站方会严格检查编程行为，违规可能导致封号。",
      registration: "目前暂停注册，等待重新开放；签到码需加入 QQ 群获取。",
      signupBonus: "有赠送，数额待确认",
      dailyCheckin: "最高 50（需 QQ 群签到码）",
      models: "小克 / 免费模型",
      experience: "目前已关闭注册；按次计费，主要面向酒馆用户",
      caveat: "注册已关闭，恢复时间未知；签到依赖 QQ 群内发放的签到码。严查除 coding 分组以外的编程行为，违规可能封号。",
      benefits: ["暂停注册", "原支持 QQ 注册", "邀请码赠送额度", "每日签到最高 50", "签到码需加 QQ 群获取", "按次计费", "小克", "免费模型"],
      url: "https://www.arityflow.top/sign-up?aff=PTiI",
      tone: "closed",
    },
  ],
};

const pageCopy = {
  "zh-CN": {
    brand: siteConfig.brand,
    eyebrow: siteConfig.eyebrow,
    title: siteConfig.title,
    intro: siteConfig.intro,
    nav: "精选站点 · 点击直达",
    updateStatus: "持续更新中",
    directoryLabel: "站点汇总",
    siteCountLabel: "当前收录",
    sectionEyebrow: "HANDPICKED",
    feedTitle: "站点推荐",
    sectionNote: "整张卡片均可点击",
    disclaimer: siteConfig.disclaimer,
    usageNotice:
      "使用提醒：不建议拿中转站的模型做逆向、蒸馏、涩情等操作，除非站点明确公告不禁止。这类用法会把站方买来的上游账号搞封，最后是整站的人一起没得用。",
    documentTitle: "公益 AI API 导航｜免费额度、签到福利与中转站合集",
    metaDescription: "公益 AI API 导航，整理 Claude、GPT、Gemini 等中转站的免费额度、每日签到、注册条件、模型信息与风险提示，区分公益、半公益和付费服务。",
    topicsLabel: "按需求浏览",
    topicClaude: "Claude 公益 API",
    topicCheckin: "每日签到与免费额度",
    topicRegistration: "邮箱注册与账号绑定条件",
    lastUpdated: "更新于",
    signupBonus: "注册赠送",
    dailyCheckin: "每日签到",
    registration: "注册方式",
    models: "可用模型",
    experience: "速度与稳定性",
    caution: "注意",
    benefits: "福利",
    noBenefits: "暂无福利说明",
    publishedAt: "发布时间",
    openLink: "打开 {name} 的邀请链接",
    githubLabel: "打开 GitHub 主页",
    githubTitle: "GitHub 主页",
    backToTop: "返回页面顶部",
    languageLabel: "语言选择",
    localeSwitched: "已切换为中文，共 {count} 个站点。",
    changesEyebrow: "RECENT CHANGES",
    changesTitle: "最近变更",
    changesNote: "近 {days} 天",
    pricingLabel: "站点类型",
    pricingPublic: "公益",
    pricingPaid: "付费",
    pricingPublicNote: "免费额度为主，部分半公益站也支持充值；带鸡蛋标记的站本质是付费站，只薅免费额度即可，充值请谨慎",
    pricingPaidNote: "以下都需要充值，注册赠送只够试用。最近 GPT 风控比较严，降智很影响体验，建议优先选有降智检测或有说明的站点；实在不行，充值前先让模型画一个鹈鹕骑自行车的 SVG 自测一下，别钱白花了还没推进进度。",
    pricingSwitched: "已切换到{tab}，共 {count} 个站点",
    changesAddedLabel: "新收录",
    changesArchivedLabel: "下架",
    changesExpand: "展开全部 {count} 条",
    changesCollapse: "收起",
    changesArchivedNote: "已从页面下架归档",
    archiveTitle: "失效站点",
    archiveCount: "{count} 个留档",
    archiveNote: "仅作状态留档，不再推荐访问；恢复后会重新核实并移回在线列表。",
    archiveDateLabel: "下架日期",
    archiveReasonFallback: "已从在线推荐下架并移入失效区。",
    announcementTitle: "公告提醒",
    updatedToday: "今天更新",
    updatedYesterday: "昨天更新",
    updatedDaysAgo: "{days} 天前更新",
    addedToday: "今天收录",
    addedYesterday: "昨天收录",
    addedDaysAgo: "{days} 天前收录",
    archivedToday: "今天下架",
    archivedYesterday: "昨天下架",
    archivedDaysAgo: "{days} 天前下架",
    updateNoteLabel: "本次更新",
    searchPlaceholder: "搜索站名、模型（如 Claude、GPT）、规则或福利...",
    filterLabel: "快捷筛选:",
    filterAll: "全部",
    filterClaude: "Claude 线路",
    filterOpenAI: "OpenAI/Codex",
    filterCheckin: "每日签到",
    filterDraw: "生图/画画",
    filterEasyReg: "免绑易注",
    filterNoDumbGpt: "不降智 GPT",
    filterRecommended: "站长推荐",
    filterSelfUse: "站长自用",
    filterEgg: "🥚 鸡蛋",
    eggBadge: "🥚 鸡蛋",
    eggBadgeTitle: "赛博鸡蛋：站长只薅过免费额度，没充过钱，付费体验没验证过，充值请谨慎",
    expandDetails: "展开详情与避坑",
    collapseDetails: "收起详情",
    emptyTitle: "未检索到匹配站点",
    emptyDesc: "没有找到符合条件的站点，请尝试更换关键词或清除筛选标签。",
    emptyReset: "清空筛选条件",
    themeToggleLabel: "切换夜间/日间模式",
    themeDark: "夜间炭墨",
    themeLight: "日间暖纸",
    copied: "已复制",
  },
  en: {
    brand: "Public AI API Directory",
    eyebrow: "PUBLIC BENEFIT DIRECTORY",
    title: "Public AI API Directory",
    intro:
      "Find Claude, GPT, and Gemini API relay services, free credit, registration requirements, daily check-ins, and risk notes. Free, freemium, and paid services are listed separately.",
    nav: "Curated services · Direct links",
    updateStatus: "Actively maintained",
    directoryLabel: "Service directory",
    siteCountLabel: "Services listed",
    sectionEyebrow: "HANDPICKED",
    feedTitle: "Recommended services",
    sectionNote: "Click anywhere on a card",
    disclaimer:
      "Bonuses, check-in rewards, and model availability are for reference only. Rules may change at any time; verify details on each service before use.",
    usageNotice:
      "Usage note: do not use a relay service's models for reverse engineering, distillation, or pornographic content unless the service explicitly says it allows them. That kind of use gets the upstream accounts the operator paid for banned, and everyone on the service loses access.",
    documentTitle: "Free AI API Directory | Credits, Daily Check-ins and Relay Services",
    metaDescription:
      "Browse Claude, GPT, and Gemini API relay services with free credit, daily check-ins, registration requirements, model information, and risk notes. Includes free, freemium, and paid services.",
    topicsLabel: "Browse by need",
    topicClaude: "Claude API services with free credit",
    topicCheckin: "Daily check-ins and free credit",
    topicRegistration: "Email registration and account requirements",
    lastUpdated: "Updated",
    signupBonus: "Sign-up bonus",
    dailyCheckin: "Daily check-in",
    registration: "Registration",
    models: "Models",
    experience: "Experience",
    caution: "Caution",
    benefits: "Benefits",
    noBenefits: "No benefit details",
    publishedAt: "Published",
    openLink: "Open the {name} referral link",
    githubLabel: "Open GitHub profile",
    githubTitle: "GitHub profile",
    backToTop: "Back to top",
    languageLabel: "Language",
    localeSwitched: "Switched to English. {count} services listed.",
    changesEyebrow: "RECENT CHANGES",
    changesTitle: "Recent changes",
    changesNote: "Last {days} days",
    pricingLabel: "Service type",
    pricingPublic: "Free",
    pricingPaid: "Paid",
    pricingPublicNote: "Mostly free credit; some freemium services also accept top-ups. Sites marked with an egg are paid services in nature — claim only the free credit and top up with caution",
    pricingPaidNote: "All of these need a top-up, and sign-up credit only covers a trial. GPT risk control has been strict lately and dumbing-down heavily affects the experience, so prefer services with dumbing-down detection or a stated policy; failing that, before paying, have the model draw an SVG of a pelican riding a bicycle as a self-test — don't waste money without making progress.",
    pricingSwitched: "Switched to {tab}, {count} services",
    changesAddedLabel: "New",
    changesArchivedLabel: "Delisted",
    changesExpand: "Show all {count}",
    changesCollapse: "Collapse",
    changesArchivedNote: "Removed from the directory and archived",
    archiveTitle: "Unavailable services",
    archiveCount: "{count} archived",
    archiveNote: "Kept for status history only and no longer recommended. Recovered services are re-verified before returning to the live directory.",
    archiveDateLabel: "Delisted",
    archiveReasonFallback: "Removed from the live recommendations and moved to the unavailable archive.",
    announcementTitle: "Announcements",
    updatedToday: "Updated today",
    updatedYesterday: "Updated yesterday",
    updatedDaysAgo: "Updated {days} days ago",
    addedToday: "Added today",
    addedYesterday: "Added yesterday",
    addedDaysAgo: "Added {days} days ago",
    archivedToday: "Delisted today",
    archivedYesterday: "Delisted yesterday",
    archivedDaysAgo: "Delisted {days} days ago",
    updateNoteLabel: "This update",
    searchPlaceholder: "Search services, models (Claude, GPT), terms, or benefits...",
    filterLabel: "Quick filters:",
    filterAll: "All",
    filterClaude: "Claude Lines",
    filterOpenAI: "OpenAI/Codex",
    filterCheckin: "Daily Check-in",
    filterDraw: "Image Generation",
    filterEasyReg: "Easy Sign-up",
    filterNoDumbGpt: "Undumbed GPT",
    filterRecommended: "Recommended by the webmaster",
    filterSelfUse: "Used by the webmaster",
    filterEgg: "🥚 Egg",
    eggBadge: "🥚 Egg",
    eggBadgeTitle: "Cyber egg: the webmaster has only claimed the free credit and never paid, so the paid experience is unverified — top up with caution",
    expandDetails: "Show details & caveats",
    collapseDetails: "Hide details",
    emptyTitle: "No matching services found",
    emptyDesc: "No services matched your current query or filter tags. Try different keywords or reset filters.",
    emptyReset: "Reset filters",
    themeToggleLabel: "Toggle Night/Day theme",
    themeDark: "Night Ink",
    themeLight: "Day Paper",
    copied: "Copied!",
  },
};

// 英文翻译在 entry-translations.js，按需加载：中文用户不下载这 ~170KB，
// 切到英文时由 loadEntryTranslations() 拉取并合并进来。
const entryTranslations = {};

// tone 只表达「我的判断」，不再承担时效信息——时效由 updatedAt 算出来，生命周期写在 kind 里。
const toneLabels = {
  "zh-CN": {
    active: "推荐",
    caution: "谨慎",
    closed: "已关闭注册",
  },
  en: {
    active: "Recommended",
    caution: "Caution",
    closed: "Registration closed",
  },
};

// 「最近变更」和卡片上的更新标记都只看这个窗口内的改动。
const RECENT_WINDOW_DAYS = 7;

// 变更多的时候整块会把首屏占满，把站点列表挤到一屏半以下，所以默认只露前几条。
const CHANGES_PREVIEW_COUNT = 5;
let changesExpanded = false;

const defaultLocale = "zh-CN";
const supportedLocales = new Set([defaultLocale, "en"]);
let currentLocale = defaultLocale;

// 公益区是主场，所以每次打开都从公益开始，不记住上次选的付费区。
const defaultPricing = "public";
const supportedPricing = new Set([defaultPricing, "paid"]);
let currentPricing = defaultPricing;

// 搜索与快捷标签过滤状态
let currentSearchQuery = "";
let currentFilterTag = "all";

// 主题状态：light（日间暖纸） / dark（夜间炭墨）
let currentTheme = "light";

const initTheme = () => {
  try {
    const stored = window.localStorage.getItem("directory-theme");
    if (stored === "dark" || stored === "light") {
      currentTheme = stored;
    } else if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
      currentTheme = "dark";
    }
  } catch {
    currentTheme = "light";
  }
  applyTheme(currentTheme);
};

const applyTheme = (theme) => {
  currentTheme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  try {
    window.localStorage.setItem("directory-theme", theme);
  } catch {}
  const darkIcon = document.querySelector(".theme-icon-dark");
  const lightIcon = document.querySelector(".theme-icon-light");
  const toggleBtn = document.querySelector("[data-theme-toggle]");
  if (darkIcon && lightIcon) {
    if (theme === "dark") {
      darkIcon.style.display = "none";
      lightIcon.style.display = "block";
    } else {
      darkIcon.style.display = "block";
      lightIcon.style.display = "none";
    }
  }
  if (toggleBtn) {
    const copy = pageCopy[currentLocale];
    const tip = theme === "dark" ? copy.themeLight : copy.themeDark;
    toggleBtn.setAttribute("title", tip);
    toggleBtn.setAttribute("aria-label", tip);
  }
};

const toggleTheme = () => {
  const nextTheme = currentTheme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
};

// 卡片渐进式折叠状态追踪（集合内为已展开的站点名）
const expandedEntries = new Set();

const toggleEntryExpanded = (name) => {
  const isNowExpanded = !expandedEntries.has(name);
  if (isNowExpanded) {
    expandedEntries.add(name);
  } else {
    expandedEntries.delete(name);
  }

  const article = document.querySelector(`[data-entry-name="${CSS.escape(name)}"]`);
  if (!article) {
    renderPage();
    return;
  }

  article.classList.toggle("is-expanded", isNowExpanded);
  const btn = article.querySelector("[data-expand-btn]");
  const expandable = article.querySelector(".entry-expandable");
  const copy = pageCopy[currentLocale];
  if (btn) {
    btn.setAttribute("aria-expanded", String(isNowExpanded));
    const span = btn.querySelector("span");
    if (span) span.textContent = isNowExpanded ? copy.collapseDetails : copy.expandDetails;
  }
  if (expandable) {
    expandable.setAttribute("data-expanded", String(isNowExpanded));
  }
};

// 场景快捷筛选匹配规则
const matchesFilterTag = (entry, tag) => {
  if (!tag || tag === "all") return true;

  const translation = entryTranslations[entry.name] || {};
  const textPool = [
    entry.name,
    translation.name,
    entry.models,
    translation.models,
    entry.summary,
    translation.summary,
    entry.details,
    translation.details,
    entry.caveat,
    translation.caveat,
    entry.registration,
    translation.registration,
    ...(Array.isArray(entry.benefits) ? entry.benefits : []),
    ...(Array.isArray(translation.benefits) ? translation.benefits : []),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  switch (tag) {
    case "claude":
      return /claude|opus/i.test(textPool);

    case "openai":
      return /gpt|openai|codex/i.test(textPool);

    case "checkin": {
      const checkinZh = String(entry.dailyCheckin || "").trim();
      const checkinEn = String(translation.dailyCheckin || "").trim();
      if (!checkinZh && !checkinEn) return false;
      // 「未提供」「未核实」这类没给出签到额度的，按没有签到处理。
      const noCheckin = /未提供|未核实|无需签到|不支持|没有|无签到|not (provided|offered|required|available)|unavailable|unverified|no check-?in|none/i;
      return !noCheckin.test(checkinZh) && !noCheckin.test(checkinEn);
    }

    case "draw":
      return /生图|画画|nai|pai|draw|midjourney|flux|image|dall-e|sd/i.test(textPool);

    case "nodumbgpt": {
      // 站方或用户明确写了「不降智」的 GPT 才命中，避免把只是列了 GPT 的站也算进来。
      // 必须逐字段判断：跨字段拼接会把「grok 分组不降智」和下一个标签「gpt-image-2」
      // 连成「不降智 gpt-image-2」造成误命中（SheApi 就中过）。
      const fields = [entry.models, translation.models, entry.summary, translation.summary, entry.details, translation.details, entry.caveat, translation.caveat, ...(Array.isArray(entry.benefits) ? entry.benefits : []), ...(Array.isArray(translation.benefits) ? translation.benefits : [])];
      return fields.some((field) => /不降智.{0,6}gpt|gpt.{0,6}不降智|undumbed.{0,12}gpt|gpt.{0,12}undumbed|not dumbed.{0,12}gpt|gpt.{0,12}not dumbed|no dumbing.{0,12}gpt/i.test(String(field || "")));
    }

    case "recommended":
      // 站长推荐是策展标记，靠条目上的 recommended 字段，不用文本匹配——
      // 否则任何文案里出现「推荐」二字的站都会被误算进来。
      return Boolean(entry.recommended);

    case "egg":
      // 鸡蛋是策展标记：站长只薅过免费额度、没充过钱，付费体验未验证，只在用户点名的站上打 egg 字段，
      // 不从 caveat 文案推断，否则写了「未验证」的站会被自动算进来。
      return Boolean(entry.egg);

    case "easyreg":
      return /免绑|邮箱|无需.*github|免github|无需绑|账号密码|即开即用|免验证|自由注册|简单/i.test(
        `${entry.registration || ""} ${translation.registration || ""} ${textPool}`
      );

    default:
      return true;
  }
};

// 实时搜索关键词匹配规则（支持空格分词多关键词匹配）
const matchesSearchQuery = (entry, query) => {
  if (!query || !query.trim()) return true;
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return true;

  const translation = entryTranslations[entry.name] || {};
  const searchPool = [
    entry.name,
    translation.name,
    entry.kind,
    translation.kind,
    entry.summary,
    translation.summary,
    entry.details,
    translation.details,
    entry.models,
    translation.models,
    entry.registration,
    translation.registration,
    entry.signupBonus,
    translation.signupBonus,
    entry.dailyCheckin,
    translation.dailyCheckin,
    entry.experience,
    translation.experience,
    entry.caveat,
    translation.caveat,
    ...(Array.isArray(entry.benefits) ? entry.benefits : []),
    ...(Array.isArray(translation.benefits) ? translation.benefits : []),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  return terms.every((term) => searchPool.includes(term));
};

// 点击复制轻量反馈
const showCopyFeedback = (element, text) => {
  if (element.querySelector(".copy-feedback-tip")) return;
  element.classList.add("is-copied");
  const tip = document.createElement("span");
  tip.className = "copy-feedback-tip";
  tip.textContent = text;
  element.append(tip);
  setTimeout(() => {
    tip.remove();
    element.classList.remove("is-copied");
  }, 1200);
};

// 不写 pricing 就算公益，这样只有纯付费站需要标注。
// 鸡蛋站本质是付费站（pricing: "paid"），但只在公益区展示，所以这里强制归公益。
const entryPricing = (entry) => (entry.egg ? "public" : entry.pricing === "paid" ? "paid" : "public");

const getStoredLocale = () => {
  try {
    const storedLocale = window.localStorage.getItem("directory-language");
    return supportedLocales.has(storedLocale) ? storedLocale : null;
  } catch {
    return null;
  }
};

const storeLocale = (locale) => {
  try {
    window.localStorage.setItem("directory-language", locale);
  } catch {
    // Language switching still works when browser storage is unavailable.
  }
};

const resolveLocale = () => {
  const requestedLocale = new URLSearchParams(window.location.search).get("lang");
  if (requestedLocale === "en") return "en";
  if (requestedLocale === "zh" || requestedLocale === defaultLocale) return defaultLocale;
  if (window.location.pathname === "/en/" || window.location.pathname === "/en/index.html") return "en";
  return getStoredLocale() || defaultLocale;
};

const updateLocaleInUrl = (locale) => {
  const url = new URL(window.location.href);
  url.pathname = locale === defaultLocale ? "/" : "/en/";
  url.searchParams.delete("lang");
  window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
};

const localizeEntry = (entry) =>
  currentLocale === "en" && entryTranslations[entry.name]
    ? { ...entry, ...entryTranslations[entry.name] }
    : entry;

// 公告提醒：只显示未过期的条目，过期自动隐藏，不用等改代码。
const renderAnnouncements = (copy) => {
  const board = document.querySelector("[data-announcement-board]");
  const list = document.querySelector("[data-announcement-list]");
  if (!board || !list) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const items = (siteConfig.announcements ?? []).filter((item) => {
    if (!item.text) return false;
    if (item.zhOnly && currentLocale !== defaultLocale) return false;
    if (!item.expiresOn) return true;
    const expiry = new Date(`${item.expiresOn}T00:00:00`);
    return Number.isNaN(expiry.getTime()) || expiry >= today;
  });

  if (!items.length) {
    list.innerHTML = "";
    board.hidden = true;
    return;
  }

  list.innerHTML = items
    .map((item) => {
      const site =
        currentLocale === "en" && siteConfig.announcementsEn?.[item.site]
          ? siteConfig.announcementsEn[item.site]
          : item.site;
      const text = currentLocale === "en" && item.textEn ? item.textEn : item.text;
      return `<li class="announcement-item">
        ${site ? `<span class="announcement-site">${escapeHtml(site)}</span>` : ""}
        <span>${escapeHtml(text)}</span>
      </li>`;
    })
    .join("");

  board.hidden = false;
  applyText("[data-announcement-title]", copy.announcementTitle);
};

// 英文翻译单独放在 entry-translations.js，按需加载：中文用户不下载这 ~170KB，
// 切到英文时拉一次（之后命中缓存）。加载失败不阻塞渲染，退化成显示中文。
let entryTranslationsPromise = null;
const loadEntryTranslations = () => {
  if (entryTranslationsPromise) return entryTranslationsPromise;
  entryTranslationsPromise = new Promise((resolve) => {
    const holder = document.querySelector("script[data-translations-src]");
    const source = holder?.dataset.translationsSrc;
    if (!source) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = source;
    script.onload = () => {
      Object.assign(entryTranslations, window.entryTranslationsData || {});
      resolve();
    };
    // 拉不到也不卡住页面，保持中文展示。
    script.onerror = () => resolve();
    document.head.append(script);
  });
  return entryTranslationsPromise;
};

const escapeHtml = (value) =>
  String(value).replace(/[&<>'"]/g, (character) => {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" };
    return entities[character];
  });

// 链接非法时返回 null，由调用方决定不渲染链接，避免把用户送到无关站点。
const safeHttpUrl = (value) => {
  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") return url.href;
  } catch {
    // 落到下面的告警分支。
  }
  console.warn("[directory] 跳过非法链接：", value);
  return null;
};

const parsePublishedAt = (publishedAt) => new Date(String(publishedAt).replace(" ", "T"));

const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

// 返回该日期距今天的整天数；解析不出来就返回 null，由调用方跳过。
const daysSince = (dateText) => {
  if (!dateText) return null;
  const parsed = new Date(`${String(dateText).slice(0, 10)}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return null;
  return Math.round((startOfDay(new Date()) - startOfDay(parsed)) / 86400000);
};

// 只有落在窗口内、且不是未来日期的改动才算「最近」。
const isRecent = (days) => days !== null && days >= 0 && days <= RECENT_WINDOW_DAYS;

// kind 决定用哪套说法：新收录说「收录」、下架说「下架」、其余说「更新」，
// 否则会出现「今天更新 [新收录]」这种自相矛盾的行。
const formatDaysAgo = (days, copy, variant = "updated") => {
  const keys = {
    updated: ["updatedToday", "updatedYesterday", "updatedDaysAgo"],
    added: ["addedToday", "addedYesterday", "addedDaysAgo"],
    archived: ["archivedToday", "archivedYesterday", "archivedDaysAgo"],
  }[variant];
  if (days === 0) return copy[keys[0]];
  if (days === 1) return copy[keys[1]];
  return copy[keys[2]].replace("{days}", String(days));
};

const formatUpdatedAgo = (days, copy) => formatDaysAgo(days, copy, "updated");

const formatPublishedAt = (publishedAt) => {
  const parsed = parsePublishedAt(publishedAt);
  if (Number.isNaN(parsed.getTime())) return { date: publishedAt, time: "" };
  const dateLocale = currentLocale === "en" ? "en-US" : "zh-CN";
  return {
    date: new Intl.DateTimeFormat(dateLocale, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(parsed),
    time: new Intl.DateTimeFormat(dateLocale, {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(parsed),
  };
};

// YYYY-MM-DD 按本地日历构造，避免把 UTC 午夜换算成当地前一天。
const formatCalendarDate = (dateText) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateText));
  if (!match) return String(dateText ?? "");
  const parsed = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  if (
    parsed.getFullYear() !== Number(match[1])
    || parsed.getMonth() !== Number(match[2]) - 1
    || parsed.getDate() !== Number(match[3])
  ) return String(dateText);
  return new Intl.DateTimeFormat(currentLocale === "en" ? "en-US" : "zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(parsed);
};

const applyText = (selector, value) => {
  document.querySelectorAll(selector).forEach((element) => {
    element.textContent = value;
  });
};

const getBenefits = (entry) =>
  Array.isArray(entry.benefits) ? entry.benefits.filter(Boolean).map(String) : [];

// 字段缺失时整行不渲染，方便按站点情况增减信息。
const infoRow = (icon, label, value) =>
  value
    ? `<div class="entry-info-row">
              <span class="entry-info-label"><i data-lucide="${icon}" aria-hidden="true"></i>${escapeHtml(label)}</span>
              <p class="registration-text">${escapeHtml(value)}</p>
            </div>`
    : "";

const quotaCell = (label, value) =>
  value
    ? `<div class="quota-cell">
              <span class="quota-label">${escapeHtml(label)}</span>
              <strong class="quota-value">${escapeHtml(value)}</strong>
            </div>`
    : "";

const renderEntry = (sourceEntry) => {
  const copy = pageCopy[currentLocale];
  const entry = localizeEntry(sourceEntry);
  const localizedTones = toneLabels[currentLocale];
  const tone = localizedTones[entry.tone] ? entry.tone : "active";
  const href = safeHttpUrl(entry.url);
  const safeName = escapeHtml(entry.name);
  const safeAnalyticsName = escapeHtml(sourceEntry.name);
  const datetime = escapeHtml(String(entry.publishedAt).replace(" ", "T"));
  const publishedAt = formatPublishedAt(entry.publishedAt);
  const benefits = getBenefits(entry);
  const benefitTags = benefits.length
    ? benefits.map((benefit) => `<li>${escapeHtml(benefit)}</li>`).join("")
    : `<li>${escapeHtml(copy.noBenefits)}</li>`;
  const openLinkLabel = escapeHtml(copy.openLink.replace("{name}", entry.name));

  // 时效标记完全由 updatedAt 算出来，手工的 tone 只管「推荐 / 谨慎 / 已关闭注册」。
  const updatedDays = daysSince(sourceEntry.updatedAt);
  const showUpdate = isRecent(updatedDays);
  const updateBadge = showUpdate
    ? `<span class="entry-updated">${escapeHtml(formatUpdatedAgo(updatedDays, copy))}</span>`
    : "";
  // 鸡蛋是策展标记，跟时效印章分开摆：站长只薅过免费额度、付费体验未验证。
  const eggBadge = sourceEntry.egg
    ? `<span class="entry-egg" title="${escapeHtml(copy.eggBadgeTitle)}">${escapeHtml(copy.eggBadge)}</span>`
    : "";
  // 英文说明缺失时整行不渲染，避免中文漏到英文页上。
  const updateNote = showUpdate && entry.updateNote
    ? `<p class="entry-update-note"><i data-lucide="history" aria-hidden="true"></i><span><strong>${escapeHtml(copy.updateNoteLabel)}</strong>${escapeHtml(entry.updateNote)}</span></p>`
    : "";
  const resourceLinks = [
    { url: entry.altUrl, label: entry.altLabel, icon: "globe", event: "国内入口" },
    { url: entry.tutorialUrl, label: entry.tutorialLabel, icon: "book-open", event: "教程" },
    { url: entry.statusUrl, label: entry.statusLabel, icon: "activity", event: "模型状态" },
  ]
    .filter((resource) => resource.url && resource.label)
    .map((resource) => ({ ...resource, href: safeHttpUrl(resource.url) }))
    .filter((resource) => resource.href)
    .map(
      (resource) => `<a class="entry-resource-link" href="${escapeHtml(resource.href)}" target="_blank" rel="noreferrer" aria-label="${escapeHtml(resource.label)}" data-umami-event="打开 ${safeAnalyticsName} ${escapeHtml(resource.event)}">
          <span><i data-lucide="${resource.icon}" aria-hidden="true"></i>${escapeHtml(resource.label)}</span>
          <i data-lucide="arrow-up-right" aria-hidden="true"></i>
        </a>`,
    )
    .join("");

  // 链接非法时降级成不可点击的卡片，信息照常展示。
  const cardOpenTag = href
    ? `<a class="feed-card" href="${escapeHtml(href)}" target="_blank" rel="noreferrer" aria-label="${openLinkLabel}" data-umami-event="打开 ${safeAnalyticsName}">`
    : `<div class="feed-card" data-link-missing="true">`;
  const cardCloseTag = href ? "</a>" : "</div>";
  const cardArrow = href
    ? `<span class="entry-arrow" aria-hidden="true"><i data-lucide="arrow-up-right"></i></span>`
    : "";

  const isExpanded = expandedEntries.has(sourceEntry.name);
  const expandBtnText = isExpanded ? copy.collapseDetails : copy.expandDetails;

  return `
    <article class="feed-item${isExpanded ? " is-expanded" : ""}" data-tone="${tone}"${showUpdate ? ' data-updated="true"' : ""} data-entry-name="${safeAnalyticsName}">
      <div class="feed-meta">
        <time datetime="${datetime}" aria-label="${escapeHtml(copy.publishedAt)} ${escapeHtml(entry.publishedAt)}">
          <span>${escapeHtml(publishedAt.date)}</span>
          <span>${escapeHtml(publishedAt.time)}</span>
        </time>
      </div>
      ${cardOpenTag}
        <div class="entry-content">
          <p class="entry-kind">${escapeHtml(entry.kind)} / ${escapeHtml(localizedTones[tone])}${updateBadge}</p>
          <h3>${safeName}${eggBadge}</h3>
          ${updateNote}
          <p class="entry-description">${escapeHtml(entry.summary)}</p>
          <div class="entry-quota">
            ${quotaCell(copy.signupBonus, entry.signupBonus)}
            ${quotaCell(copy.dailyCheckin, entry.dailyCheckin)}
          </div>
          <div class="entry-info-row">
            <span class="entry-info-label"><i data-lucide="sparkles" aria-hidden="true"></i>${escapeHtml(copy.models)}</span>
            <p class="registration-text">${escapeHtml(entry.models)}</p>
          </div>
          <div class="entry-info-row">
            <span class="entry-info-label"><i data-lucide="gift" aria-hidden="true"></i>${escapeHtml(copy.benefits)}</span>
            <ul class="benefit-tags">${benefitTags}</ul>
          </div>
          <button type="button" class="entry-toggle-btn" data-expand-btn="${safeAnalyticsName}" aria-expanded="${isExpanded}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m6 9 6 6 6-6"></path>
            </svg>
            <span>${escapeHtml(expandBtnText)}</span>
          </button>
          <div class="entry-expandable" data-expanded="${isExpanded}">
            <div class="entry-expandable-content">
              <div class="entry-expandable-inner">
                <p class="entry-details">${escapeHtml(entry.details)}</p>
                <div class="entry-info">
                  ${infoRow("user-round-plus", copy.registration, entry.registration)}
                  ${infoRow("gauge", copy.experience, entry.experience)}
                  ${infoRow("triangle-alert", copy.caution, entry.caveat)}
                </div>
              </div>
            </div>
          </div>
        </div>
        ${cardArrow}
      ${cardCloseTag}
      ${resourceLinks}
    </article>
  `;
};

const SITE_ORIGIN = "https://ytzzjx.github.io";

const renderArchivedEntries = (copy) => {
  const section = document.querySelector("[data-archive-section]");
  const list = document.querySelector("[data-archive-list]");
  if (!section || !list) return;

  const entries = (siteConfig.archivedEntries ?? [])
    .map((entry, index) => ({ entry, index }))
    .sort((left, right) =>
      String(right.entry.archivedAt).localeCompare(String(left.entry.archivedAt)) || left.index - right.index,
    )
    .map(({ entry }) => entry);

  if (!entries.length) {
    list.innerHTML = "";
    section.hidden = true;
    return;
  }

  list.innerHTML = entries
    .map((sourceEntry) => {
      const entry = localizeEntry(sourceEntry);
      const reason = entry.archivedReason || copy.archiveReasonFallback;
      const date = formatCalendarDate(sourceEntry.archivedAt);
      return `<li class="archive-item">
        <strong class="archive-name">${escapeHtml(entry.name)}</strong>
        <time class="archive-date" datetime="${escapeHtml(sourceEntry.archivedAt)}">${escapeHtml(copy.archiveDateLabel)} ${escapeHtml(date)}</time>
        <span class="archive-reason">${escapeHtml(reason)}</span>
      </li>`;
    })
    .join("");

  section.hidden = false;
  applyText("[data-archive-title]", copy.archiveTitle);
  applyText("[data-archive-count]", copy.archiveCount.replace("{count}", String(entries.length)));
  applyText("[data-archive-note]", copy.archiveNote);
};

// 英文有可直接抓取的 /en/ 页面；旧 ?lang=en 链接仍可切换，canonical 指向新地址。
const applyMetaForLocale = (copy) => {
  const canonicalUrl = currentLocale === defaultLocale ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}/en/`;
  const setMeta = (selector, attribute, value) =>
    document.querySelector(selector)?.setAttribute(attribute, value);

  setMeta("[data-canonical]", "href", canonicalUrl);
  setMeta("[data-og-url]", "content", canonicalUrl);
  setMeta("[data-og-site-name]", "content", copy.brand);
  setMeta("[data-og-title]", "content", copy.documentTitle);
  setMeta("[data-og-description]", "content", copy.metaDescription);
  setMeta("[data-og-image-alt]", "content", `${copy.brand} · ${copy.feedTitle}`);
  setMeta("[data-twitter-title]", "content", copy.documentTitle);
  setMeta("[data-twitter-description]", "content", copy.metaDescription);
  setMeta("[data-og-locale]", "content", currentLocale === "en" ? "en_US" : "zh_CN");
  setMeta("[data-og-locale-alt]", "content", currentLocale === "en" ? "zh_CN" : "en_US");
};

// 目录型页面输出 ItemList 结构化数据，让搜索引擎能读懂这是一份站点清单。
const applyStructuredData = (copy, orderedEntries) => {
  const itemListElement = orderedEntries
    .map((sourceEntry, index) => {
      const entry = localizeEntry(sourceEntry);
      const url = safeHttpUrl(entry.url);
      if (!url) return null;
      return {
        "@type": "ListItem",
        position: index + 1,
        name: entry.name,
        description: entry.summary,
        url,
      };
    })
    .filter(Boolean);

  let script = document.querySelector("#structured-data");
  if (!script) {
    script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "structured-data";
    document.head.append(script);
  }
  script.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: copy.documentTitle,
    description: copy.metaDescription,
    inLanguage: currentLocale,
    numberOfItems: itemListElement.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement,
  });
};

// 「最近变更」不额外维护数据：新收录看 addedAt，改动看 updatedAt，下架看 archivedAt。
// 注意不能拿 publishedAt 当收录时间——它历史上被当作「这条信息最后一次成稿的时间」用过
// （AnyRouter 8-11 就收录了，publishedAt 却被改成过 8-13 和 8-26），拿它判断会把改过
// 文案的老站全认成新站。所以新增站点时单独填一个 addedAt，老条目一律不补。
// 不值得占位置的小改动（比如单纯的额度数字变化）可以加 quietUpdate: true，
// 卡片上的时效标记照旧显示，只是不进这个列表。
const renderRecentChanges = (copy) => {
  const section = document.querySelector("[data-recent-changes]");
  const list = document.querySelector("[data-changes-list]");
  if (!section || !list) return;

  const items = [];
  for (const sourceEntry of siteConfig.entries) {
    const addedDays = daysSince(sourceEntry.addedAt);
    const updatedDays = daysSince(sourceEntry.updatedAt);
    // 新站首次收录时通常会同时填写 addedAt / updatedAt；两者同日时应按「新收录」展示，
    // 避免被普通更新和同日下架记录挤进折叠区。后续 updatedAt 晚于 addedAt 时再按更新算。
    if (isRecent(addedDays) && sourceEntry.addedAt === sourceEntry.updatedAt) {
      const entry = localizeEntry(sourceEntry);
      items.push({ days: addedDays, name: entry.name, note: entry.kind ?? "", tag: copy.changesAddedLabel, variant: "added" });
      continue;
    }
    // 改过的按改动算，没改过的按收录算——同一个站不会既算新收录又算更新。
    if (isRecent(updatedDays)) {
      if (sourceEntry.quietUpdate) continue;
      const entry = localizeEntry(sourceEntry);
      items.push({ days: updatedDays, name: entry.name, note: entry.updateNote ?? "", tag: "", variant: "updated" });
      continue;
    }
    if (!isRecent(addedDays)) continue;
    const entry = localizeEntry(sourceEntry);
    // 新收录本身就是变更，说明用 kind（中英文都有），不必另写一句。
    items.push({ days: addedDays, name: entry.name, note: entry.kind ?? "", tag: copy.changesAddedLabel, variant: "added" });
  }
  for (const sourceEntry of siteConfig.archivedEntries ?? []) {
    const days = daysSince(sourceEntry.archivedAt);
    if (!isRecent(days)) continue;
    const entry = localizeEntry(sourceEntry);
    const note = entry.archivedReason || copy.changesArchivedNote;
    items.push({ days, name: entry.name, note, tag: copy.changesArchivedLabel, variant: "archived" });
  }

  if (!items.length) {
    section.hidden = true;
    list.innerHTML = "";
    return;
  }

  const variantPriority = { added: 0, updated: 1, archived: 2 };
  items.sort(
    (left, right) =>
      left.days - right.days ||
      variantPriority[left.variant] - variantPriority[right.variant] ||
      left.name.localeCompare(right.name),
  );
  section.hidden = false;
  list.innerHTML = items
    .map(
      (item, index) => `<li class="changes-item"${index >= CHANGES_PREVIEW_COUNT && !changesExpanded ? " hidden" : ""}>
        <span class="changes-when">${escapeHtml(formatDaysAgo(item.days, copy, item.variant))}</span>
        <span class="changes-body">
          <strong>${escapeHtml(item.name)}</strong>${item.tag ? `<span class="changes-tag">${escapeHtml(item.tag)}</span>` : ""}
          ${item.note ? `<span class="changes-note">${escapeHtml(item.note)}</span>` : ""}
        </span>
      </li>`,
    )
    .join("");

  // 条数没超过预览上限时整个按钮都不出现，避免点了没反应。
  const toggle = document.querySelector("[data-changes-toggle]");
  const collapsed = !changesExpanded && items.length > CHANGES_PREVIEW_COUNT;
  list.toggleAttribute("data-changes-collapsed", collapsed);
  if (toggle) {
    const needsToggle = items.length > CHANGES_PREVIEW_COUNT;
    toggle.hidden = !needsToggle;
    if (needsToggle) {
      toggle.textContent = changesExpanded
        ? copy.changesCollapse
        : copy.changesExpand.replace("{count}", String(items.length));
      toggle.setAttribute("aria-expanded", String(changesExpanded));
    }
  }

  applyText("[data-changes-eyebrow]", copy.changesEyebrow);
  applyText("[data-changes-title]", copy.changesTitle);
  applyText("[data-changes-note]", copy.changesNote.replace("{days}", String(RECENT_WINDOW_DAYS)));
};

const renderPage = () => {
  const copy = pageCopy[currentLocale];
  const githubLink = document.querySelector("[data-github-link]");
  const brandLink = document.querySelector("[data-brand-link]");
  const languageSwitcher = document.querySelector("[data-language-switcher]");
  const directorySummary = document.querySelector("[data-directory-summary]");
  const metaDescription = document.querySelector('meta[name="description"]');

  document.documentElement.lang = currentLocale;
  document.title = copy.documentTitle;
  metaDescription?.setAttribute("content", copy.metaDescription);
  applyText("[data-brand]", copy.brand);
  applyText("[data-eyebrow]", copy.eyebrow);
  applyText("[data-title]", copy.title);
  applyText("[data-intro]", copy.intro);
  applyText("[data-topics-label]", copy.topicsLabel);
  applyText("[data-topic-claude]", copy.topicClaude);
  applyText("[data-topic-checkin]", copy.topicCheckin);
  applyText("[data-topic-registration]", copy.topicRegistration);
  document.querySelectorAll("[data-topic-path]").forEach((link) => {
    link.setAttribute("href", `${currentLocale === "en" ? "/en" : ""}/topics/${link.dataset.topicPath}/`);
  });
  applyText("[data-nav-copy]", copy.nav);
  applyText("[data-update-status]", copy.updateStatus);
  applyText("[data-site-count-label]", copy.siteCountLabel);
  applyText("[data-section-eyebrow]", copy.sectionEyebrow);
  applyText("[data-feed-title]", copy.feedTitle);
  applyText("[data-footer]", copy.brand);
  applyText("[data-last-updated]", `${copy.lastUpdated} ${siteConfig.lastUpdated.replaceAll("-", ".")}`);
  applyText("[data-disclaimer]", copy.disclaimer);
  applyText("[data-usage-notice]", copy.usageNotice);

  brandLink?.setAttribute("aria-label", copy.backToTop);
  languageSwitcher?.setAttribute("aria-label", copy.languageLabel);
  directorySummary?.setAttribute("aria-label", copy.directoryLabel);
  document.querySelector(".site-nav")?.setAttribute("aria-label", copy.nav);

  if (githubLink) {
    const githubHref = safeHttpUrl(siteConfig.githubUrl);
    if (githubHref) {
      githubLink.href = githubHref;
      githubLink.hidden = false;
    } else {
      githubLink.removeAttribute("href");
      githubLink.hidden = true;
    }
    githubLink.setAttribute("aria-label", copy.githubLabel);
    githubLink.setAttribute("title", copy.githubTitle);
  }

  document.querySelectorAll("[data-lang-option]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.langOption === currentLocale));
  });

  const order = new Map(siteConfig.displayOrder.map((name, index) => [name, index]));
  const orderedEntries = siteConfig.entries
    .map((entry, index) => ({ entry, index }))
    .sort((left, right) => {
      const leftOrder = order.has(left.entry.name) ? order.get(left.entry.name) : siteConfig.displayOrder.length + left.index;
      const rightOrder = order.has(right.entry.name) ? order.get(right.entry.name) : siteConfig.displayOrder.length + right.index;
      return leftOrder - rightOrder;
    })
    .map(({ entry }) => entry);

  // 过滤当前显示的列表：分区 + 搜索词 + 快捷场景标签
  const visibleEntries = orderedEntries.filter((entry) => {
    if (entryPricing(entry) !== currentPricing) return false;
    if (!matchesFilterTag(entry, currentFilterTag)) return false;
    if (!matchesSearchQuery(entry, currentSearchQuery)) return false;
    return true;
  });

  const feedItemsEl = document.querySelector("#feed-items");

  if (visibleEntries.length === 0) {
    if (feedItemsEl) {
      feedItemsEl.innerHTML = `
        <div class="feed-empty" role="status">
          <h3 data-empty-title>${escapeHtml(copy.emptyTitle)}</h3>
          <p data-empty-desc>${escapeHtml(copy.emptyDesc)}</p>
          <button type="button" class="feed-empty-reset" data-empty-reset>${escapeHtml(copy.emptyReset)}</button>
        </div>
      `;
    }
  } else {
    if (feedItemsEl) feedItemsEl.innerHTML = visibleEntries.map(renderEntry).join("");
  }

  // 脚本接管后用分区按钮浏览付费站；未运行脚本时保留原生可展开的付费列表。
  document.querySelector("[data-static-paid]")?.remove();
  document.documentElement.classList.add("directory-ready");

  // 国际化与文案更新
  applyText("[data-filter-label]", copy.filterLabel);
  applyText("[data-filter-tag='all']", copy.filterAll);
  applyText("[data-filter-tag='claude']", copy.filterClaude);
  applyText("[data-filter-tag='openai']", copy.filterOpenAI);
  applyText("[data-filter-tag='checkin']", copy.filterCheckin);
  applyText("[data-filter-tag='draw']", copy.filterDraw);
  applyText("[data-filter-tag='easyreg']", copy.filterEasyReg);
  applyText("[data-filter-tag='nodumbgpt']", copy.filterNoDumbGpt);
  // 同一个标记在两个分区叫法不同：公益区是「站长推荐」，付费区是「站长自用」。
  applyText("[data-filter-tag='recommended']", currentPricing === "paid" ? copy.filterSelfUse : copy.filterRecommended);
  applyText("[data-filter-tag='egg']", copy.filterEgg);
  document.querySelector("[data-filter-tag='egg']")?.setAttribute("title", copy.eggBadgeTitle);

  const searchInputEl = document.querySelector("[data-feed-search]");
  if (searchInputEl) {
    searchInputEl.setAttribute("placeholder", copy.searchPlaceholder);
    searchInputEl.setAttribute("aria-label", copy.searchPlaceholder);
  }

  // 快捷标签选中状态
  document.querySelectorAll("[data-filter-tag]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.filterTag === currentFilterTag));
  });

  applyText("[data-section-note]", currentPricing === "paid" ? copy.pricingPaidNote : copy.pricingPublicNote);
  applyText("[data-site-count]", String(visibleEntries.length).padStart(2, "0"));
  document.querySelector("[data-pricing-switcher]")?.setAttribute("aria-label", copy.pricingLabel);
  document.querySelectorAll("[data-pricing-option]").forEach((button) => {
    const value = button.dataset.pricingOption;
    const count = orderedEntries.filter((entry) => entryPricing(entry) === value).length;
    button.textContent = `${value === "paid" ? copy.pricingPaid : copy.pricingPublic} ${count}`;
    button.setAttribute("aria-pressed", String(value === currentPricing));
  });

  renderRecentChanges(copy);
  renderAnnouncements(copy);
  renderArchivedEntries(copy);
  applyMetaForLocale(copy);
  applyStructuredData(copy, orderedEntries);

  window.lucide?.createIcons();
};

const announceLocaleSwitch = () => {
  // 列表本身不是 live region，否则每次渲染都会把全部条目朗读一遍；
  // 只在用户主动切换语言时播报一句摘要。
  const status = document.querySelector("[data-locale-status]");
  if (!status) return;
  status.textContent = pageCopy[currentLocale].localeSwitched.replace(
    "{count}",
    String(siteConfig.entries.length),
  );
};

const setLocale = (locale, { updateUrl = true, announce = true } = {}) => {
  if (!supportedLocales.has(locale)) return;
  currentLocale = locale;
  storeLocale(locale);
  if (updateUrl) updateLocaleInUrl(locale);
  // 切英文前确保翻译已就位，避免先闪中文再跳变；加载失败则退化中文，照旧渲染。
  if (locale === "en") {
    loadEntryTranslations().then(() => {
      renderPage();
      if (announce) announceLocaleSwitch();
    });
    return;
  }
  renderPage();
  if (announce) announceLocaleSwitch();
};

const setPricing = (pricing, { announce = true } = {}) => {
  if (!supportedPricing.has(pricing) || pricing === currentPricing) return;
  currentPricing = pricing;
  renderPage();

  // 和切换语言同理：列表本身不是 live region，只在用户主动切分区时播报一句。
  if (announce) {
    const status = document.querySelector("[data-locale-status]");
    if (status) {
      const copy = pageCopy[currentLocale];
      const count = siteConfig.entries.filter((entry) => entryPricing(entry) === pricing).length;
      status.textContent = copy.pricingSwitched
        .replace("{tab}", pricing === "paid" ? copy.pricingPaid : copy.pricingPublic)
        .replace("{count}", String(count));
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  currentLocale = resolveLocale();
  initTheme();

  document.querySelectorAll("[data-lang-option]").forEach((button) => {
    button.addEventListener("click", () => setLocale(button.dataset.langOption));
  });

  document.querySelectorAll("[data-pricing-option]").forEach((button) => {
    button.addEventListener("click", () => setPricing(button.dataset.pricingOption));
  });

  document.querySelector("[data-changes-toggle]")?.addEventListener("click", () => {
    changesExpanded = !changesExpanded;
    renderRecentChanges(pageCopy[currentLocale]);
  });

  // 主题切换按钮
  document.querySelector("[data-theme-toggle]")?.addEventListener("click", toggleTheme);

  // 搜索输入框交互（防抖处理提升手感）
  const searchInput = document.querySelector("[data-feed-search]");
  const searchClear = document.querySelector("[data-search-clear]");

  let searchDebounceTimer = null;
  searchInput?.addEventListener("input", (e) => {
    const val = e.target.value;
    if (searchClear) searchClear.hidden = !val;
    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(() => {
      currentSearchQuery = val;
      renderPage();
    }, 120);
  });

  searchClear?.addEventListener("click", () => {
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    searchClear.hidden = true;
    currentSearchQuery = "";
    renderPage();
  });

  // 全局快捷键：Ctrl/Cmd + K 快速聚焦搜索框，Esc 清空/退出
  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      searchInput?.focus();
      searchInput?.select();
    } else if (e.key === "Escape" && document.activeElement === searchInput) {
      if (searchInput.value) {
        searchInput.value = "";
        if (searchClear) searchClear.hidden = true;
        currentSearchQuery = "";
        renderPage();
      } else {
        searchInput.blur();
      }
    }
  });

  // 快捷场景标签切换
  document.querySelectorAll("[data-filter-tag]").forEach((button) => {
    button.addEventListener("click", () => {
      const tag = button.dataset.filterTag;
      // 再点一次当前已选中的标签即取消筛选，回到「全部」。
      currentFilterTag = currentFilterTag === tag ? "all" : tag;
      renderPage();
    });
  });

  // 卡片容器事件代理：展开折叠、重置空状态、防误触与轻量文本复制
  const feedItemsContainer = document.querySelector("#feed-items");
  feedItemsContainer?.addEventListener(
    "click",
    (e) => {
      // 1. 空状态一键重置
      const resetBtn = e.target.closest("[data-empty-reset]");
      if (resetBtn) {
        e.preventDefault();
        currentSearchQuery = "";
        currentFilterTag = "all";
        if (searchInput) searchInput.value = "";
        if (searchClear) searchClear.hidden = true;
        renderPage();
        return;
      }

      // 2. 卡片展开/收起详情
      const expandBtn = e.target.closest("[data-expand-btn]");
      if (expandBtn) {
        e.preventDefault();
        e.stopPropagation();
        const entryName = expandBtn.dataset.expandBtn;
        if (entryName) toggleEntryExpanded(entryName);
        return;
      }

      // 3. 点击福利标签一键复制内容
      const tagItem = e.target.closest(".benefit-tags li");
      if (tagItem) {
        e.preventDefault();
        e.stopPropagation();
        const text = tagItem.textContent.trim();
        if (text) {
          const copy = pageCopy[currentLocale];
          const doFeedback = () => showCopyFeedback(tagItem, copy.copied);
          if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(text).then(doFeedback).catch(() => {
              try {
                const ta = document.createElement("textarea");
                ta.value = text;
                ta.style.position = "fixed";
                ta.style.opacity = "0";
                document.body.append(ta);
                ta.select();
                document.execCommand("copy");
                ta.remove();
              } catch {}
              doFeedback();
            });
          } else {
            doFeedback();
          }
        }
        return;
      }

      // 4. 折叠面板内的文本划选与点击交互，阻止触发整卡跳转
      const expandable = e.target.closest(".entry-expandable");
      if (expandable && !e.target.closest("a")) {
        e.stopPropagation();
        if (window.getSelection()?.toString().length > 0) {
          e.preventDefault();
        }
      }
    },
    { capture: true },
  );

  // 英文用户先等翻译文件就位再首渲染，避免看到中文再跳变；中文用户直接渲染。
  if (currentLocale === "en") {
    loadEntryTranslations().then(renderPage);
  } else {
    renderPage();
  }
});
