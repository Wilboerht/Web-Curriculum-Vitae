import type { Project, ProjectUi } from "./types";

export const ui: ProjectUi = {
  sectionTitle: "Projects",
  githubLabel: "GitHub profile",
  githubAria: "View GitHub profile",
  detailsLabel: "View details",
  detailsAriaPrefix: "View details: ",
  moreLabel: "Show more projects",
  lessLabel: "Show less",
  backLabel: "Back to CV",
  personName: "Hongkun Wang",
  reportLabel: "Project Report",
  languageLabel: "Language",
  headingsLabel: "Headings",
  tocLabel: "Contents",
  abstractLabel: "Abstract",
  diagramCaption: "System Architecture",
  overviewLabel: "Overview",
  detailsSectionLabel: "Project Details",
  infoLabel: "Project Info",
  roleLabel: "Role",
  timelineLabel: "Timeline",
  websiteLabel: "Website",
  stackLabel: "Stack",
  printWarning: "This resume contains personal information and is intended solely for recruitment evaluation. Unauthorized storage, distribution, or other use is prohibited.",
};

export const projects: Project[] = [
  {
    slug: "nihplod-cluster",
    id: "project-nihplod-cluster",
    name: "NIHPLOD Project Cluster",
    displayName: "NIHPLOD Project Cluster",
    date: "Nov 2025 – Present",
    owner: "Independently led product, UX interaction, full-stack development, deployment, and operations (UI visuals in collaboration)",
    intro:
      "Related sites include www.nihplod.cn, smart.nihplod.cn, and ba.nihplod.cn; the stack includes Next.js 16, TypeScript, Prisma, PostgreSQL, Redis, OAuth 2.0 / OIDC, DeepSeek-Flash / Qwen, and WeChat VisionKit.",
    links: [
      { href: "https://www.nihplod.cn", label: "www.nihplod.cn" },
      { href: "https://smart.nihplod.cn", label: "smart.nihplod.cn" },
      { href: "https://ba.nihplod.cn", label: "ba.nihplod.cn" },
    ],
    logo: "/images/NIHPLOD-logo.svg",
    diagram: true,
    diagramAlt: "Architecture overview of Moidas · NIHPLOD digital systems: the brand website, member center mini-program and Jizhipai AI Skin Analysis mini-program connect to the digital platform and Jizhipai AI Skin Analysis; the digital platform hosts unified auth, membership, points mall and operations; the AI skincare consultant connects website conversations with skin-analysis AI capabilities; the BA authorization verification platform independently connects to admin SSO and notifications",
    summary:
      "A 7-system cluster built from scratch for the brand's Greater China business: the digital platform as foundation, the official website and two mini-programs as user touchpoints, Jizhipai AI Skin Analysis and AI skincare consultant as intelligent engines, and the BA platform for channel governance; unified accounts and profile data connect the full loop of skin analysis → regimen → AI / human advisor → repurchase. Main-site and skin-analysis codebases combined: 458 API routes / 124 data models / 4,000+ automated test cases.",
    details: [
      {
        title: "Cluster Architecture & Relationships:",
        body: "The digital platform provides unified identity, membership, points mall and operations console; the brand website and two mini-programs act as user touchpoints sharing the same accounts and membership; the skin-analysis sub-site delivers 10-dimension + 6-zone reports and product recommendations, while the AI skincare consultant persists conversations / messages / attachments on the main site, with AI generation and profile context provided by the sub-site via HMAC-signed APIs; BA is an independent business system whose admins reuse main-site SSO + TOTP + step-up and independently handles dealer authorization and public verification.",
      },
      {
        title: "Brand Website (www.nihplod.cn):",
        body: "Brand portal and product content platform: product showcase, ingredients and benefits, third-party e-commerce referral (Tmall Global / Douyin / Xiaohongshu / WeChat Shop) and Journal articles / topics / RSS / legacy-slug redirects; provides user center entry points (skincare archive, membership, points mall, security center), with products, prices and purchase links centrally maintained in the digital platform; includes responsive layouts, loading / error boundaries and Framer Motion interactions, supporting the online retail launch and repeat purchases.",
      },
      {
        title: "Digital Platform (SSO / Membership / Points Mall / Operations):",
        body: "Unified identity, four-tier membership and points mall, 11-state redemption and after-sales, spent adjustments, operations console and security audit, supporting 5 systems. SSO is built on OAuth 2.0 / OIDC with RS256, PKCE, DPoP, refresh-token rotation and reuse detection, and scope / client allowlists; RBAC includes 6 roles / 90+ permissions with four-eyes separation, TOTP 2FA, step-up for sensitive actions, audit hash chain with daily anchors, CSP / CSRF / rate limiting; the operations console supports versioned Tiptap content, 60+ scheduled jobs and Outbox / dead-letter retries. Main-site codebase: 353 API routes / 97 data models / 3,300+ tests.",
      },
      {
        title: "Jizhipai AI Skin Analysis (smart.nihplod.cn):",
        body: "Questionnaire + multi-angle facial scan (front / left / right / chin-up) uses DeepSeek-Flash as the primary vision and text model (Qwen fallback) for 10-dimension + 6-zone analysis, matching 8 skin personas and product regimens and outputting ReportV3 reports, product recommendations, skincare diary and trend archive; supports UTM / pid attribution and 29 conversion events. Tiered member quotas: Standard 10 sessions; Silver 10 + 20 per ¥1,000 spent; Gold / Diamond unlimited; paid tiers capped at 10/day. Includes an AI request queue, circuit breakers, daily / monthly token and cost budget caps, multi-key fallback, 10-minute identical-image cache and quota reservation / release; reports / profiles sync via HMAC APIs, reports are retained for 365 days with hot / cold tiering. Skin-analysis codebase: 105 API routes / 27 data models / 700+ tests.",
      },
      {
        title: "AI Skincare Consultant (AI + Human):",
        body: "Silver+ members get the AI consultant, Diamond members get a dedicated human advisor with FIFO queueing; supports text / image messages, a daily 5-image AI quota, product cards, 90-day report / profile context, profilePatch updates and versioned AI consent. The main site persists conversations / messages / attachments while the skin-analysis sub-site handles AI generation; images are compressed to WebP server-side, stored privately and served through short-lived signed URLs; the customer-service workbench supports claim / transfer / quick replies / CSAT / SLA.",
      },
      {
        title: "Jizhipai AI Skin Analysis Mini-Program:",
        body: "17 pages across 4 tabs, with WeChat VisionKit 106 keypoints for four-step pose guidance (front / right / left / chin-up) and auto-capture; the questionnaire supports dependsOn conditional questions and quota interception. Compressed facial images are submitted as base64; async analysis polls every 3s for up to 60 rounds, with retries reusing sessionId and server-side reservation to avoid duplicate quota deduction. Canvas 2D renders the 10-dimension radar chart, 6-zone insights and skin trend curve; supports dynamic-score certificate posters, history, trend check-ins, product feedback, AI / human advisor chat and report-completion / retest subscription messages. Integrates the official website OAuth public client and skin-analysis dual backends via a unified request layer handling token injection, single-flight refresh, 401 replay and cache cleanup on account deletion.",
      },
      {
        title: "Member Center Mini-Program:",
        body: "19 pages across 3 tabs (Membership / Points / Me): WeChat one-click login and phone binding, member tiers and upgrade progress, past-year points transactions with serial numbers, gift redemption (requestId idempotency + expectedPoints validation), redemption records, address book, SF Express tracking, offline purchase record entry, security center (devices / authorizations / login history) and account deletion. Connects directly to official OAuth 2.0 and business APIs; a custom TypeScript request layer handles dual tokens, single-flight refresh, 401 replay, refresh-failure classification and forced logout. Shares UnionID / points benefits with the skin-analysis mini-program and supports bidirectional jumps; the home screen aggregates points, membership card, skin-analysis count and expiring-points reminders, and subscribes to shipping / spent-adjustment review messages.",
      },
      {
        title: "Authorization & Verification Platform (ba.nihplod.cn):",
        body: "Built on Next.js 16 + native PostgreSQL driver: two-level certificate review and state machine, server-side Canvas + PDF certificate synthesis (e-seal / dynamic QR / SHA-256 verification); public verification supports three-tier matching by certificate number / shop name and camera QR scanning; anonymous infringement complaints with private evidence storage, admin SSO + TOTP + step-up, JWT blacklist, append-only audit and notification retry / dead-letter queues.",
      },
    ],
  },
  {
    slug: "thats-skin-website",
    id: "project-thats-skin",
    name: "That's Skin Website",
    date: "Jan 2026 – Feb 2026; Dec 2026 – Present",
    owner: "Independently led product, design, full-stack development, AIGC visuals, deployment, and operations",
    link: { href: "https://www.thats.skin/", label: "www.thats.skin" },
    summary:
      "That's Skin website: Next.js 16 + Tailwind v4 product showcase, API docs and internal analysis demo, with an integrated FastAPI + MediaPipe Vision Engine (face quality checks, four-region feature estimation, heatmaps and an optional acne model, processing images in memory only); contact form uses Upstash Redis idempotency / rate limiting and WeCom bot notifications.",
  },
  {
    slug: "codata",
    id: "project-codata",
    name: "Co-data Creator Partnership Platform",
    date: "Nov 2026 – Present",
    owner: "Independently led product, design, full-stack development, deployment, and operations",
    summary:
      "A creator partnership management platform for the group's business: integrates multiple data acquisition channels to connect creator search, lead intake and account verification, manual review, partnership follow-up and email communication workflows; includes job scheduling, failover and cost tracking, templates and sending policies, one-click unsubscribe and suppression lists, role-based permissions and audit logs. React 19 + TypeScript + Tailwind CSS v4 frontend; FastAPI + SQLite (WAL + FTS5) backend.",
  },
  {
    slug: "lingangjh-website",
    id: "project-lingangjh",
    name: "Lingang Jinghong Corporate Website",
    date: "Jul 2025 – Sep 2025",
    owner: "Independently led product, design, UI assets, and full-stack development",
    link: { href: "https://www.lingangjh.com", label: "www.lingangjh.com" },
    summary:
      "Corporate website and content management system for the security industry: built with Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS, covering the homepage, product center, solutions, service & support, about us and careers, with a CMS backend for content, recruitment, media assets, admin permissions and SEO settings; uses SQLite + Prisma + NextAuth.js, supports responsive layouts, SEO and WCAG accessibility, and includes Docker + Nginx deployment configuration with first-screen load under 1.5s.",
  },
];
