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
    logo: "/images/NIHPLOD-logo.svg",
    diagram: true,
    diagramAlt: "Architecture overview of Moidas' Greater China digital systems: SSO connecting the brand website and digital platform, AI skin analysis, AI skincare consultant, two WeChat mini-programs and the BA authorization verification platform",
    summary:
      "A 7-system cluster built from scratch for the brand's Greater China business: the digital platform as foundation, the official website and two mini-programs as user touchpoints, AI skin analysis and AI skincare consultant as intelligent engines, and the BA platform for channel governance; unified accounts and profile data connect the full loop of skin analysis → regimen → AI / human advisor → repurchase. Main-site and skin-analysis codebases combined: 458 API routes / 124 data models / 4,000+ automated test cases.",
    details: [
      {
        title: "Cluster Architecture & Relationships:",
        body: "The digital platform provides unified identity, membership, points mall and operations console; the brand website and two mini-programs act as user touchpoints sharing the same accounts and membership; the skin-analysis sub-site delivers 10-dimension + 6-zone reports and product recommendations, while the AI skincare consultant connects the main site's conversation platform with the sub-site's AI capabilities via HMAC-signed APIs; the BA platform independently handles dealer authorization and public verification.",
      },
      {
        title: "Brand Website (nihplod.cn):",
        body: "Brand portal and product content platform: product showcase, ingredients and benefits, third-party e-commerce referral and Journal content, supporting the online retail launch and repeat purchases.",
      },
      {
        title: "Digital Platform (SSO / Membership / Points Mall / Operations):",
        body: "Unified identity, four-tier membership and points mall, 11-state redemption and after-sales, spent adjustments and operations console, security governance and audit, supporting 5 systems. Main-site codebase: 353 API routes / 97 data models / 3,300+ tests.",
      },
      {
        title: "AI Skin Analysis (smart.nihplod.cn):",
        body: "Questionnaire + multi-angle facial scan for 10-dimension + 6-zone analysis, matching 8 skin personas and product regimens and outputting ReportV3 reports, product recommendations, skincare diary and trend archive. Skin-analysis codebase: 105 API routes / 27 data models / 700+ tests.",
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
    slug: "myskin-website",
    id: "project-myskin",
    name: "That's Skin (Myskin.Today) B2B Website & Vision Engine",
    date: "Jan 2026 – Feb 2026; Dec 2026 – Present",
    owner: "Independently led product, design, full-stack development, AIGC visuals, deployment, and operations",
    link: { href: "https://myskin.today", label: "myskin.today" },
    summary:
      "That's Skin B2B website & Vision Engine: Next.js 16 + Tailwind v4 product showcase, API docs and internal analysis demo, with Upstash Redis idempotency / rate limiting and WeCom bot notifications on the contact form; the FastAPI + MediaPipe 468-landmark Vision Engine provides face quality checks, four-region feature estimation, heatmaps and an optional acne model, processing images in memory only.",
  },
];
