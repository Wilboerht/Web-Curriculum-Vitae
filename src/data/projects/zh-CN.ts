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
    slug: "nihplod-cluster",
    id: "project-nihplod-cluster",
    name: "NIHPLOD 项目集群",
    displayName: "NIHPLOD 项目集群",
    date: "2025.10 – 至今",
    owner: "产品、设计、全栈开发与部署运维独立负责",
    logo: "/images/NIHPLOD-logo.svg",
    diagram: true,
    diagramAlt: "穆埃达思 大中华区数字化系统架构图：SSO 连接官网与数字中台、AI 测肤、AI 护肤顾问、两个小程序与 BA 授权验真平台",
    summary:
      "围绕品牌大中华区业务从零构建的 7 系统集群：以数字中台为底座、官网与双小程序为触点、AI 测肤与 AI 护肤顾问为智能引擎、BA 平台独立承载渠道治理；统一账号与档案数据贯穿「测肤 → 方案 → AI / 人工顾问 → 复购」全链路。主站与测肤代码仓库合计 458 API 路由 / 124 数据模型 / 4,000+ 自动化测试用例。",
    details: [
      {
        title: "集群架构与逻辑关系：",
        body: "数字中台提供统一认证、会员、积分商城与运营后台；品牌官网与两个小程序作为用户触点，共用同一账号与会员体系；测肤子站输出十维 + 六区报告与产品推荐，AI 护肤顾问在主站会话中台与测肤子站 AI 能力之间通过 HMAC 签名接口协作；BA 平台独立处理经销商授权与公开验真。",
      },
      {
        title: "品牌官网（nihplod.cn）：",
        body: "品牌门户与产品内容平台：产品展示、成分与功效、第三方电商导购与 Journal 内容，支撑品牌线上零售上线与复购。",
      },
      {
        title: "数字中台（SSO / 会员 / 积分商城 / 运营后台）：",
        body: "统一认证、四档会员与积分商城、11 态兑礼售后、消费补录与运营后台、安全治理及审计体系，支撑 5 个系统。主站代码仓库 353 API 路由 / 97 数据模型 / 3,300+ 测试。",
      },
      {
        title: "AI 测肤（smart.nihplod.cn）：",
        body: "问卷 + 多角度面部扫描实现十维 + 六区分析，匹配 8 大肌肤派系与产品方案，输出 ReportV3 报告、产品推荐、护肤日记与趋势档案。测肤代码仓库 105 API 路由 / 27 数据模型 / 700+ 测试。",
      },
      {
        title: "AI 护肤顾问（AI + 人工）：",
        body: "银卡及以上会员可用 AI 顾问，钻石卡提供人工专属顾问与 FIFO 排队；支持图文消息、每日 5 张 AI 看图配额、产品卡片、90 天报告 / 档案上下文与客服工作台。",
      },
      {
        title: "AI 测肤小程序（肌智派）：",
        body: "17 个页面（4 Tab），微信 VisionKit 106 个关键点实现多角度四步姿态引导与自动抓拍；支持异步分析、十维雷达图、趋势打卡、证书海报、产品反馈与顾问聊天。",
      },
      {
        title: "会员中心小程序：",
        body: "19 个页面（3 Tab），覆盖微信一键登录、会员等级、积分流水、积分兑礼（requestId 幂等 + expectedPoints 校验）、地址簿、顺丰物流、消费补录、安全中心与账号注销；直连官网 OAuth 2.0 与业务 API。",
      },
      {
        title: "授权验真平台（BA）：",
        body: "证书两级审核与状态机、服务端 Canvas + PDF 证书合成（签章 / 二维码 / SHA-256 校验）、公开验真与扫码、匿名投诉与私有证据、管理员 SSO + TOTP + Step-up、append-only 审计及通知重试 / 死信队列。",
      },
    ],
  },
  {
    slug: "myskin-website",
    id: "project-myskin",
    name: "That's Skin（Myskin.Today）B2B 官网与 Vision Engine",
    date: "2026.01 – 2026.02；2026.12 起",
    owner: "产品、设计、全栈开发、AIGC 视觉与部署运维独立负责",
    link: { href: "https://myskin.today", label: "myskin.today" },
    summary:
      "That's Skin B2B 官网与 Vision Engine：Next.js 16 + Tailwind v4 构建产品展示、API 文档与内部分析 Demo，咨询表单接入 Upstash Redis 幂等 / 限流与企微机器人通知；Vision Engine 基于 FastAPI + MediaPipe 468 关键点，提供人脸质量检测、四区域特征估计、热力图与可选痤疮模型，原图仅内存处理。",
  },
];
