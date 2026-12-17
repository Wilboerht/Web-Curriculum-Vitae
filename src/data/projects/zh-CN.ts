import type { Project, ProjectUi } from "./types";

export const ui: ProjectUi = {
  sectionTitle: "项目经历",
  githubLabel: "GitHub 主页",
  githubAria: "前往 GitHub 主页",
  detailsLabel: "查看详情",
  detailsAriaPrefix: "查看详情：",
  moreLabel: "展开更多项目",
  lessLabel: "收起项目",
  backLabel: "返回简历",
  personName: "王泓坤",
  reportLabel: "项目报告",
  languageLabel: "语言",
  headingsLabel: "标题",
  overviewLabel: "项目概述",
  detailsSectionLabel: "项目详情",
  infoLabel: "项目信息",
  roleLabel: "角色",
  timelineLabel: "时间",
  websiteLabel: "网站",
  stackLabel: "技术栈",
  printWarning: "本简历含个人隐私信息，仅限招聘评估使用，未经授权禁止存储、转发或用于其他用途。",
};

export const projects: Project[] = [
  {
    slug: "nihplod-website",
    id: "project-website",
    name: "NIHPLOD 品牌官网（nihplod.cn）",
    displayName: "品牌官网",
    date: "2025.11 – 至今",
    owner: "产品、UI/UX、全栈开发与部署运维独立负责",
    logo: "/images/NIHPLOD-logo.svg",
    link: { href: "https://nihplod.cn", label: "nihplod.cn" },
    summary:
      "品牌在中国市场的官方门户与产品内容平台：整合产品展示、成分与功效、第三方电商导购（天猫 / 抖音 / 小红书 / 微信小店外链 + GA 事件追踪）、Journal 内容 CMS、用户中心入口与 SEO / GEO / AEO；支撑品牌线上零售从零上线与复购。",
    details: [
      {
        title: "品牌官网与导购体验：",
        body: "基于 Next.js 16 + Prisma + PostgreSQL 构建品牌门户与产品内容体系：产品目录与详情（分类可见性、成分 / 功效 / 使用方法、多图与关联文章）、第三方电商导购（天猫国际 / 抖音 / 小红书 / 微信小店外链与小程序短链）、用户中心入口（个人资料 / 护肤档案 / 会员中心 / 积分商城 / 安全中心）以及全端响应式与加载 / 错误边界；商品、价格与购买链接由中台统一维护。",
      },
      {
        title: "内容与产品体验设计：",
        body: "独立负责产品设计并输出 PRD；信息架构、交互与 UI/UX 设计独立完成，并以代码直接落地。基于 Framer Motion + View Transitions 实现多步骤护肤流程指南与沉浸式品牌叙事，集成产品抽屉（drawer）与详情页联动；内容侧接入 Journal 文章 / 专题 / RSS / 旧 slug 重定向与 JSON-LD（BlogPosting / CollectionPage / Blog），支持品牌内容长期运营。",
      },
      {
        title: "搜索与 AI 可发现性（SEO / GEO / AEO）：",
        body: "实现 SEO / GEO / AEO（生成式与答案引擎优化；动态 sitemap、AI 爬虫白名单与 Content-Signal、Organization / Product / FAQ / HowTo JSON-LD、llms.txt / llms-full.txt、产品级 GEO FAQ（最多 20 组，后台可编辑 + 规则兜底）、百度推送与 IndexNow）。",
      },
    ],
  },
  {
    slug: "nihplod-sso",
    id: "project-sso",
    name: "NIHPLOD 数字中台（SSO / 会员 / 积分商城 / 运营后台）",
    displayName: "数字中台（SSO / 会员 / 积分商城 / 运营后台）",
    date: "2025.11 – 至今",
    owner: "产品、全栈开发与部署运维独立负责",
    logo: "/images/NIHPLOD-logo.svg",
    summary:
      "品牌大中华区的统一数字中台：统一认证（OAuth 2.0 / OIDC SSO + 管理员 SSO + 内部服务 HMAC 签名通道）、四档会员与积分商城（积分账本、兑礼 11 态状态机与售后、消费补录 / Excel 导入 / 对账）、运营后台（产品 / 内容 / 招聘 / 法务 / 邮件 / OAuth 客户端 / 子站管理）及安全治理（TOTP / Step-up / Owner 审批 / 审计哈希链）；覆盖 2 个微信小程序、官网、测肤子站与 BA 平台 5 个系统，主站仓库合计 353 API 路由 / 97 数据模型 / 3,300+ 自动化测试用例。",
    details: [
      {
        title: "统一认证与开放平台（SSO / OIDC）：",
        body: "自建 OAuth 2.0 / OIDC 单点登录（主站同域 Authorization Server），实现 authorize / token / userinfo / introspect / revoke / end-session 与 .well-known 发现端点，支持 RS256、PKCE、DPoP、Refresh Token 轮换与重用检测；提供按 scope + 客户端白名单双重准入的 OAuth 资源端点（会员、积分、地址、消费补录、安全中心等），封装并发布 @nihplod/sso-sdk / @nihplod/sso-verify 供 5 个系统分钟级接入；管理员 SSO 采用一次性 code + RS256 断言 + TOTP 强制 + Step-up，内部服务通过 HMAC-SHA256（method / path / query / timestamp / nonce / bodyHash 绑定，nonce 防重放，previousSecrets 轮换）通信。",
      },
      {
        title: "会员、积分与商城体系：",
        body: "设计并落地四档会员体系（REGULAR / SILVER / GOLD / DIAMOND，按累计消费实时重算）与积分账本（消费 1 元 = 1 积分、6 个月过期、FIFO 消耗、幂等入账与对账不变量）；实现积分商城与兑礼（库存 / 限购、11 态状态机、售后 / 退货 / 质检 / 退分、顺丰物流轨迹、四眼隔离）、线下消费补录（私有凭证、待审上限、Excel 批量导入 / 撤销 / 冲突占用）及收货地址管理，并通过内部 API 承接子站打卡积分与商城同步。",
      },
      {
        title: "运营后台与内容体系：",
        body: "搭建覆盖产品 / 分类 / Journal 文章与专题 / 招聘 / 媒体 / 法务文档版本化 / 邮件收发 / OAuth 客户端 / 子站管理的运营后台（Tiptap 3 富文本、草稿 / 修订 / 回收站 / 定时发布、IMAP + SMTP 异步发信与附件扫描等），配套数据库持久化限流、60+ 定时任务（租约锁与运行记录）以及通知 Outbox / Webhook / backchannel 失败补偿与死信管理。",
      },
      {
        title: "安全治理与合规：",
        body: "构建平台级安全与合规体系：TOTP 双因素与两阶段换绑 / 恢复码、敏感操作 Step-up、6 角色 + 90+ 权限点 RBAC 与 Owner 审批（金额阈值 / 四眼隔离）、审计哈希链 + 每日锚点 + 归档 / 法律保留 / 保留期清理、CSP / CSRF / PoW / 登录限流与 Token 黑名单；实现法务版本化与同意证据链、账号注销 7 天冷静期及跨子站数据清除编排。",
      },
      {
        title: "可靠性与多系统集成：",
        body: "基于 Next.js 16 + Prisma 7 + PostgreSQL 构建可多实例运行的架构（Redis cacheHandler、数据库限流与黑名单、HMAC 内部 API、Webhook / Outbox 重试、健康检查与告警路由），支撑 2 个微信小程序、官网、测肤子站与 BA 平台的账号、会员、积分与数据同步。",
      },
    ],
  },
  {
    slug: "ai-skincare-advisor",
    id: "project-ai-advisor",
    name: "NIHPLOD AI 测肤（smart.nihplod.cn）",
    displayName: "AI 测肤（smart.nihplod.cn）",
    date: "2026.01 – 至今",
    owner: "产品、交互、全栈开发与部署运维独立负责，UI 视觉设计协作完成",
    logo: "/images/NIHPLOD-logo.svg",
    link: { href: "https://smart.nihplod.cn", label: "smart.nihplod.cn" },
    summary:
      "面向消费者的 AI 测肤与报告系统：以「问卷 + 单张正脸面部扫描」完成十维 + 六区皮肤分析，匹配 8 大肌肤派系画像与个性化产品方案，输出 ReportV3 报告、产品推荐、护肤日记与趋势档案；105 API 路由 / 27 数据模型 / 700+ 自动化测试用例（测肤子站仓库合计，含顾问 AI 生成接口）。",
    details: [
      {
        title: "AI 测肤与个性化推荐：",
        body: "接入 Qwen3-VL-Plus 视觉模型与 Qwen / DeepSeek 文本大模型实现「问卷 + 正脸扫描」测肤（四步姿态仅做端侧引导，仅正脸单图进入 AI，侧脸 / 下巴不上传 AI，分析成功后清除本地缓存）；自研规则引擎输出十维 + 六区评估与 8 大肌肤派系画像，结合肤质 / 季节 / 地域 / 孕期与成分禁忌评分并匹配产品，支持后台可视化配置推荐规则、产品禁忌与 AI FAQ。",
      },
      {
        title: "转化与归因：",
        body: "主导模型集成与核心接口开发；电商外链（天猫 / 抖音 / 小红书 / 微信小店）支持 UTM / pid 追踪与点击事件埋点，结合站内顾问上下文与渠道 ref 归因形成可归因的咨询转化链路；全链路 29 类埋点覆盖问卷、扫描、报告、产品点击、顾问与复测等行为。",
      },
      {
        title: "增长与会员运营：",
        body: "整合四档会员测肤配额（普通会员终身 10 次；银卡基础 10 次 + 每消费满 ¥1,000 赠 20 次；金卡 / 钻石不限总量；所有付费会员每日最多 10 次），并将报告与档案绑定登录账号；配套护肤日记打卡与连签积分、28 天产品使用反馈、分享海报（8 派系 × 男女底图）、渠道 ref 归因与注册转化弹窗，并输出脱敏群体统计 CSV，为品牌白皮书与市场洞察提供数据支持。",
      },
      {
        title: "AI 成本与可靠性工程：",
        body: "设计 AI 请求队列与并发控制、熔断器、日 / 月 Token 与费用预算上限、调用计费持久化记录（AIUsageLog）、模型白名单与 Qwen / DeepSeek 多 Key 互备降级；通过幂等重试与额度预占 / 释放机制避免重复扣费；上传人脸图片即用即删、同图结果缓存 10 分钟；肌肤档案采用 90 天滚动有效期，到期提示复测；完整报告保留 365 天，并按冷热分层存储（热层保留最近 10 条完整报告，冷层脱敏摘要最长保留 3 年）。",
      },
      {
        title: "数据资产与内部接口：",
        body: "设计 HMAC 签名 + 时间窗 + nonce 防重放的服务端到服务端（S2S）接口，主站、测肤子站与小程序之间同步报告、护肤档案、测肤用量与打卡数据；为 AI 护肤顾问提供最近 90 天报告摘要、护肤档案与产品上下文基础，并支持账号合并 / 注销数据清除。",
      },
      {
        title: "搜索与 AI 可发现性（SEO / GEO / AEO）：",
        body: "为独立测肤站配置 Organization / WebApplication / FAQPage / Breadcrumb JSON-LD、AI 爬虫白名单、sitemap、llms.txt / llms-full.txt 与 10 组 FAQ 答案内容，并完成 Google / 百度站点验证。",
      },
    ],
  },
  {
    slug: "ai-skincare-consultant",
    id: "project-ai-consultant",
    name: "NIHPLOD AI 护肤顾问（AI + 人工）",
    date: "2026.08 – 至今",
    owner: "产品、全栈开发与部署运维独立负责",
    summary:
      "基于主站会话中台与测肤子站 AI 能力的 AI / 人工双模式护肤顾问：银卡及以上会员可用 AI 顾问，钻石卡提供人工专属顾问与严格 FIFO 排队；支持文本 / 图片消息、每日 5 张 AI 看图配额、产品卡片、90 天报告 / 护肤档案上下文、档案更新（profilePatch）、AI 同意版本化与客服工作台（认领 / 转接 / 快捷回复 / CSAT / SLA）；由原企微 AI 客服（FastAPI + Redis + DeepSeek，44KB 知识库、49 条金标回归用例、370+ 测试）整合而来。",
  },
  {
    slug: "skin-analysis-miniprogram",
    id: "project-skin-miniprogram",
    name: "NIHPLOD AI 测肤小程序（肌智派）",
    date: "2026.10 – 至今",
    owner: "产品、设计、小程序开发与部署运维独立负责",
    summary:
      "测肤 H5 的微信小程序版：17 个页面（首页 / 档案 / 顾问 / 我的 4 个 Tab），基于微信 VisionKit 106 个关键点实现正脸 / 右侧 / 左侧 / 抬下巴四步姿态引导与自动抓拍（仅正脸入 AI，侧脸 / 下巴即拍即删）；支持异步分析轮询、Canvas 2D 十维雷达图与六区解读、8 大肌肤派系、肌肤趋势曲线与打卡、动态评分海报、产品反馈、AI / 人工顾问聊天与复测订阅消息。",
  },
  {
    slug: "member-center-miniprogram",
    id: "project-member-miniprogram",
    name: "NIHPLOD 会员中心小程序",
    date: "2026.10 – 至今",
    owner: "产品、小程序开发与部署运维独立负责",
    summary:
      "原生 TypeScript 会员中心小程序：19 个页面（会员 / 积分 / 我的 3 个 Tab），覆盖微信一键登录、会员等级与升级进度、积分余额与流水、积分兑礼（requestId 幂等 + expectedPoints 价格校验）、地址簿、顺丰物流、线下消费补录、安全中心与账号注销；直连官网 OAuth 2.0 与业务 API，无自建后端。",
  },
  {
    slug: "authorization-verification",
    id: "project-authorization",
    name: "NIHPLOD 授权验真平台（BA）",
    date: "2026.04 – 至今",
    owner: "产品、设计、全栈开发与部署运维独立负责",
    link: { href: "https://ba.nihplod.cn", label: "ba.nihplod.cn" },
    summary:
      "经销商授权管理与防伪验真平台：基于 Next.js 16 + PostgreSQL 原生驱动，实现两级审核工作流与证书状态机，服务端 Canvas + PDF 合成带电子签章与动态二维码的授权证书（SHA-256 产物校验）；公开验真支持证书编号 / 店铺名三级匹配与拍照扫码，配套匿名侵权举报与证据私有化存储、管理员主站 SSO + TOTP + Step-up、JWT 黑名单、append-only 审计及通知重试 / 死信队列。",
  },
  {
    slug: "myskin-website",
    id: "project-myskin",
    name: "That's Skin（Myskin.Today）B2B 官网与 Vision Engine",
    date: "2026.01 – 2026.02；2026.12 起",
    owner: "产品、设计、全栈开发、AIGC 视觉与部署运维独立负责",
    link: { href: "https://myskin.today", label: "myskin.today" },
    summary:
      "AI 测肤平台 That's Skin 的 B2B 官网与 Vision Engine：基于 Next.js 16 + Tailwind CSS v4 覆盖产品能力展示、API 接入 / 白标定制 / 战略合作三类落地页、API 文档与可上传人脸的内部分析 Demo；合作咨询表单基于 Upstash Redis 实现幂等提交、分布式限流与企微机器人通知；新增 Python FastAPI Vision Engine，基于 MediaPipe 468 关键点完成人脸质量门禁、四区域掩膜与泛红 / 油脂 / 纹理 / 毛孔特征估计、热力图与可选痤疮模型，原图仅内存处理不落盘。",
  },
];
