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
    date: "Oct 2025 – Present",
    owner: "Independently led product, design, full-stack development, deployment, and operations",
    links: [
      { href: "https://www.nihplod.cn", label: "www.nihplod.cn" },
      { href: "https://smart.nihplod.cn", label: "smart.nihplod.cn" },
      { href: "https://ba.nihplod.cn", label: "ba.nihplod.cn" },
    ],
    logo: "/images/NIHPLOD-logo.svg",
    diagram: true,
    diagramAlt: "Architecture overview of Moidas · NIHPLOD digital systems: the brand website, member center mini-program and AI skin analysis mini-program connect to the digital platform and AI skin analysis; the digital platform hosts unified auth, membership, points mall and operations; the AI skincare consultant connects website conversations with skin-analysis AI capabilities; the BA authorization verification platform independently connects to admin SSO and notifications",
    summary:
      "A 7-system cluster built from scratch for the brand's Greater China business: the digital platform as foundation, the official website and two mini-programs as user touchpoints, AI skin analysis and AI skincare consultant as intelligent engines, and the BA platform for channel governance; unified accounts and profile data connect the full loop of skin analysis → regimen → AI / human advisor → repurchase. Main-site and skin-analysis codebases combined: 458 API routes / 124 data models / 4,000+ automated test cases.",
    details: [
      {
        title: "Cluster Architecture & Relationships:",
        body: "The digital platform provides unified identity, membership, points mall and operations console; the brand website and two mini-programs act as user touchpoints sharing the same accounts and membership; the skin-analysis sub-site delivers 10-dimension + 6-zone reports and product recommendations, while the AI skincare consultant connects the main site's conversation platform with the sub-site's AI capabilities via HMAC-signed APIs; the BA platform independently handles dealer authorization and public verification.",
      },
      {
        title: "Brand Website (www.nihplod.cn):",
        body: "Brand portal and product content platform: product showcase, ingredients and benefits, third-party e-commerce referral and Journal content, supporting the online retail launch and repeat purchases.",
      },
      {
        title: "Digital Platform (SSO / Membership / Points Mall / Operations):",
        body: "Unified identity, four-tier membership and points mall, 11-state redemption and after-sales, spent adjustments and operations console, security governance and audit, supporting 5 systems. Main-site codebase: 353 API routes / 97 data models / 3,300+ tests.",
      },
      {
        title: "AI Skin Analysis (smart.nihplod.cn):",
        body: "Questionnaire + multi-angle facial scan for 10-dimension + 6-zone analysis, matching 8 skin personas and product regimens and outputting ReportV3 reports, product recommendations, skincare diary and trend archive. Includes an AI request queue, circuit breakers, daily / monthly token and cost budget caps, and multi-key fallback. Skin-analysis codebase: 105 API routes / 27 data models / 700+ tests.",
      },
      {
        title: "AI Skincare Consultant (AI + Human):",
        body: "Silver+ members get the AI consultant, Diamond members get a dedicated human advisor with FIFO queueing; supports text / image messages, a daily 5-image AI quota, product cards, 90-day report / profile context and a customer-service workbench.",
      },
      {
        title: "AI Skin Analysis Mini-Program (Jizhipai):",
        body: "17 pages across 4 tabs, with WeChat VisionKit 106 keypoints for multi-angle four-step pose guidance and auto-capture; supports async analysis, 10-dimension radar chart, trend check-ins, certificate posters, product feedback and advisor chat.",
      },
      {
        title: "Member Center Mini-Program:",
        body: "19 pages across 3 tabs, covering WeChat one-click login, member tiers, points ledger, gift redemption (requestId idempotency + expectedPoints validation), address book, SF Express tracking, spent adjustments, security center and account deletion; connects directly to official OAuth 2.0 and business APIs.",
      },
      {
        title: "Authorization & Verification Platform (BA):",
        body: "Two-level certificate review and state machine, server-side Canvas + PDF certificate synthesis (seal / QR code / SHA-256 verification), public verification and QR scanning, anonymous complaints with private evidence, admin SSO + TOTP + step-up, append-only audit and notification retry / dead-letter queues.",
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
