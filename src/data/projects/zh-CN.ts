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
  tocLabel: "目录",
  abstractLabel: "摘要",
  diagramCaption: "系统架构",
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
    slug: "nihplod-cluster",
    id: "project-nihplod-cluster",
    name: "NIHPLOD 项目集群",
    displayName: "NIHPLOD 项目集群",
    date: "2025.11 – 至今",
    owner: "产品、UX 交互、全栈开发与部署运维独立负责（UI 视觉协作）",
    intro:
      "相关站点包括 www.nihplod.cn、smart.nihplod.cn 与 ba.nihplod.cn；技术栈包括 Next.js 16、TypeScript、Prisma、PostgreSQL、Redis、OAuth 2.0 / OIDC、DeepSeek-Flash / Qwen 与 WeChat VisionKit。",
    links: [
      { href: "https://www.nihplod.cn", label: "www.nihplod.cn" },
      { href: "https://smart.nihplod.cn", label: "smart.nihplod.cn" },
      { href: "https://ba.nihplod.cn", label: "ba.nihplod.cn" },
    ],
    logo: "/images/NIHPLOD-logo.svg",
    diagram: true,
    diagramAlt: "Moidas 穆埃达思（旎柏事业部）数字化系统架构图：品牌官网、会员中心小程序与 肌智派 AI 测肤小程序连接数字中台和 肌智派 AI 测肤；数字中台承载统一认证、会员、积分商城与运营后台；AI 护肤顾问连接官网会话与测肤 AI 能力；BA 授权验真平台独立接入管理员 SSO 与通知",
    summary:
      "围绕品牌大中华区业务从零构建的 7 系统集群：以数字中台为底座、官网与双小程序为触点、肌智派 AI 测肤与 AI 护肤顾问为智能引擎、BA 平台独立承载渠道治理；统一账号与档案数据贯穿「测肤 → 方案 → AI / 人工顾问 → 复购」全链路。主站与测肤代码仓库合计 458 API 路由 / 124 数据模型 / 4,000+ 自动化测试用例。",
    details: [
      {
        title: "集群架构与逻辑关系：",
        body: "数字中台提供统一认证、会员、积分商城与运营后台；品牌官网与两个小程序作为用户触点，共用同一账号与会员体系；测肤子站输出十维 + 六区报告与产品推荐，AI 护肤顾问由主站持久化会话 / 消息 / 附件，测肤子站通过 HMAC 签名接口提供 AI 生成与档案上下文；BA 为独立业务系统，管理员复用主站 SSO + TOTP + Step-up，独立处理经销商授权与公开验真。",
      },
      {
        title: "品牌官网（www.nihplod.cn）：",
        body: "品牌门户与产品内容平台：产品展示、成分与功效、第三方电商导购（天猫国际 / 抖音 / 小红书 / 微信小店）与 Journal 文章 / 专题 / RSS / 旧链接重定向；提供用户中心入口（护肤档案、会员、积分商城、安全中心），产品、价格与购买链接由数字中台统一维护；配套响应式布局、加载 / 错误边界与 Framer Motion 动效，支撑品牌线上零售上线与复购。",
      },
      {
        title: "数字中台（SSO / 会员 / 积分商城 / 运营后台）：",
        body: "统一认证、四档会员与积分商城、11 态兑礼售后、消费补录、运营后台与安全审计体系，支撑 5 个系统。SSO 基于 OAuth 2.0 / OIDC，支持 RS256、PKCE、DPoP、Refresh Token 轮换与复用检测、Scope / Client 白名单；RBAC 含 6 角色 / 90+ 权限与四眼隔离，配套 TOTP 双因素、敏感操作 Step-up、审计哈希链与每日锚点、CSP / CSRF / 限流；运营后台支持 Tiptap 内容版本化、60+ 定时任务与 Outbox / 死信重试。主站代码仓库 353 API 路由 / 97 数据模型 / 3,300+ 测试。",
      },
      {
        title: "肌智派 AI 测肤（smart.nihplod.cn）：",
        body: "问卷 + 多角度面部扫描（正面 / 左侧 / 右侧 / 仰拍）以 DeepSeek-Flash 为首选视觉与文本模型（Qwen 降级），实现十维 + 六区分析，匹配 8 大肌肤派系与产品方案，输出 ReportV3 报告、产品推荐、护肤日记与趋势档案；支持 UTM / pid 归因与 29 类转化事件。会员配额分层：标准卡 10 次；银卡 10 + 每消费 ¥1,000 加 20 次；金 / 钻不限，付费会员每日上限 10 次。内置 AI 请求队列、熔断、日 / 月 token 与成本预算上限、多 Key 降级、同图 10 分钟缓存与配额预占 / 释放；通过 HMAC 接口同步报告 / 档案，报告保留 365 天并采用冷热分层。测肤代码仓库 105 API 路由 / 27 数据模型 / 700+ 测试。",
      },
      {
        title: "AI 护肤顾问（AI + 人工）：",
        body: "银卡及以上会员可用 AI 顾问，钻石卡提供人工专属顾问与 FIFO 排队；支持图文消息、每日 5 张 AI 看图配额、产品卡片、90 天报告 / 档案上下文、profilePatch 更新与版本化 AI 同意。主站持久化会话 / 消息 / 附件，测肤子站负责 AI 生成；图片服务端压缩为 WebP、私有存储并通过短时签名 URL 访问；客服工作台支持 claim / transfer / quick replies / CSAT / SLA。",
      },
      {
        title: "肌智派 AI 测肤小程序：",
        body: "17 个页面（4 Tab），微信 VisionKit 106 个关键点实现正面 / 右侧 / 左侧 / 仰拍四步姿态引导与自动抓拍；问卷支持 dependsOn 条件题与配额拦截。压缩面部图以 base64 提交，异步分析每 3 秒轮询、最多 60 轮；重试复用 sessionId 并由服务端预占防止重复扣额。Canvas 2D 渲染十维雷达图、六区洞察与肌肤趋势曲线，支持动态分数证书海报、历史记录、趋势打卡、产品反馈、AI / 人工顾问聊天及报告完成 / 复测订阅消息。集成官网 OAuth 公共客户端与测肤子站双后端请求层，统一处理 Token 注入、单飞刷新、401 重放与账号注销缓存清理。",
      },
      {
        title: "会员中心小程序：",
        body: "19 个页面（3 Tab，会员 / 积分 / 我的），覆盖微信一键登录与手机号绑定、会员等级与升级进度、近一年积分流水（含流水号）、积分兑礼（requestId 幂等 + expectedPoints 校验）、兑换记录、地址簿、顺丰物流、线下消费补录、安全中心（设备 / 授权 / 登录历史）与账号注销。直连官网 OAuth 2.0 与业务 API，自研 TypeScript 请求层支持双 Token、单飞刷新、401 重放、刷新失败分类与强制登出；与测肤小程序共享 UnionID / 积分权益并支持双向跳转，首页聚合积分、会员卡、测肤次数与即将过期积分提醒，订阅物流 / 消费补录审核消息。",
      },
      {
        title: "授权验真平台（ba.nihplod.cn）：",
        body: "基于 Next.js 16 + 原生 PostgreSQL 驱动构建授权验真平台：证书两级审核与状态机、服务端 Canvas + PDF 证书合成（电子签章 / 动态二维码 / SHA-256 校验）；公开验真支持证书编号 / 门店名三级匹配与摄像头扫码；匿名侵权投诉与私有证据存储、管理员 SSO + TOTP + Step-up、JWT 黑名单、append-only 审计及通知重试 / 死信队列。",
      },
    ],
  },
  {
    slug: "thats-skin-website",
    id: "project-thats-skin",
    name: "That's Skin 官网",
    date: "2026.01 – 2026.02；2026.12 – 至今",
    owner: "产品、设计、全栈开发、AIGC 视觉与部署运维独立负责",
    link: { href: "https://www.thats.skin/", label: "www.thats.skin" },
    summary:
      "That's Skin 官网：Next.js 16 + Tailwind v4 构建产品展示、API 文档与内部分析 Demo，并集成基于 FastAPI + MediaPipe 的 Vision Engine（人脸质量检测、四区域特征估计、热力图与可选痤疮模型，原图仅内存处理）；咨询表单接入 Upstash Redis 幂等 / 限流与企微机器人通知。",
  },
  {
    slug: "codata",
    id: "project-codata",
    name: "Co-data 达人合作管理平台",
    date: "2026.11 – 至今",
    owner: "产品、设计、全栈开发与部署运维独立负责",
    summary:
      "面向集团业务的达人合作管理平台：接入多种数据获取渠道，串联达人检索、线索入库与账号校验、人工审核、合作跟进及邮件沟通流程；内置任务调度、失败切换与成本追踪、模板与发送策略、一键退订与抑制名单、角色权限与审计。React 19 + TypeScript + Tailwind CSS v4 前端，FastAPI + SQLite（WAL + FTS5）后端。",
  },
  {
    slug: "lingangjh-website",
    id: "project-lingangjh",
    name: "临港景鸿企业官网",
    date: "2025.07 – 2025.09",
    owner: "产品、设计、UI 素材与全栈开发独立负责",
    link: { href: "https://www.lingangjh.com", label: "www.lingangjh.com" },
    summary:
      "面向安防行业的企业官网与内容管理系统：基于 Next.js 15（App Router）+ React 19 + TypeScript + Tailwind CSS 构建官网首页、产品中心、解决方案、服务支持、关于我们与人才招聘，配套 CMS 后台管理内容、招聘、媒体资源、管理员权限与 SEO 设置；采用 SQLite + Prisma + NextAuth.js，支持响应式布局、SEO 与 WCAG 无障碍访问，并提供 Docker + Nginx 部署配置，首屏加载低于 1.5 秒。",
  },
];
