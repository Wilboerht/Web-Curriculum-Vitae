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
    slug: "nihplod-website",
    id: "project-website",
    name: "NIHPLOD Brand Website (nihplod.cn)",
    displayName: "Brand Website",
    date: "Nov 2025 – Present",
    owner: "Independently led product, UI/UX, full-stack development, deployment, and operations",
    logo: "/images/NIHPLOD-logo.svg",
    link: { href: "https://nihplod.cn", label: "nihplod.cn" },
    summary:
      "Official portal and product content platform for the China market: integrates product showcase, ingredients and benefits, third-party e-commerce referral (Tmall / Douyin / Xiaohongshu / WeChat Shop links + GA event tracking), Journal CMS, user center entry and SEO / GEO / AEO; supports the brand's online retail launch and repeat purchases.",
    details: [
      {
        title: "Brand Website & Shopping Experience:",
        body: "Built the brand portal and product content system with Next.js 16 + Prisma + PostgreSQL: product catalog and detail pages (category visibility, ingredients / benefits / usage, image galleries and related articles), third-party e-commerce referral (Tmall Global / Douyin / Xiaohongshu / WeChat Shop links and mini-program short links), user center entry (profile / skincare archive / membership / points mall / security center), and responsive layouts with loading / error boundaries; products, prices and purchase links are maintained centrally in the digital platform.",
      },
      {
        title: "Content & Product Experience Design:",
        body: "Owned product design and authored the PRD independently; completed the information architecture, interaction and UI/UX design and implemented directly in code. Built multi-step skincare ritual guides and immersive brand storytelling with Framer Motion + View Transitions, integrated the product drawer with detail pages, and delivered Journal articles / topics / RSS / legacy-slug redirects with JSON-LD (BlogPosting / CollectionPage / Blog) for long-term content operations.",
      },
      {
        title: "Search & AI Discoverability (SEO / GEO / AEO):",
        body: "Implemented SEO / GEO / AEO (generative & answer engine optimization; dynamic sitemap, AI crawler allowlist & Content-Signal, Organization / Product / FAQ / HowTo JSON-LD, llms.txt / llms-full.txt, product-level GEO FAQs (up to 20, admin-editable with rule-based fallback), Baidu push & IndexNow).",
      },
    ],
  },
  {
    slug: "nihplod-sso",
    id: "project-sso",
    name: "NIHPLOD Digital Platform (SSO / Membership / Points Mall / Operations)",
    displayName: "Digital Platform (SSO / Membership / Points Mall / Operations)",
    date: "Nov 2025 – Present",
    owner: "Independently led product, full-stack development, deployment, and operations",
    logo: "/images/NIHPLOD-logo.svg",
    summary:
      "Unified digital platform for Greater China: identity (OAuth 2.0 / OIDC SSO + admin SSO + internal HMAC-signed channel), four-tier membership and points mall (points ledger, 11-state redemption state machine with after-sales, spent adjustment / Excel import / reconciliation), operations console (products / content / careers / legal / email / OAuth clients / subsite management) and security governance (TOTP / step-up / owner approvals / audit hash chain); covers 5 systems — two WeChat mini-programs, the official website, the skin-analysis sub-site and the BA platform; main-site codebase total: 353 API routes / 97 data models / 3,300+ automated test cases.",
    details: [
      {
        title: "Unified Identity & Open Platform (SSO / OIDC):",
        body: "Built a self-hosted OAuth 2.0 / OIDC single sign-on (co-deployed on the main site as Authorization Server), implementing authorize / token / userinfo / introspect / revoke / end-session and .well-known discovery endpoints with RS256, PKCE, DPoP, refresh-token rotation and reuse detection; provides OAuth resource endpoints (membership, points, addresses, spent adjustments, security center) gated by both scope and client allowlist; packaged and published @nihplod/sso-sdk / @nihplod/sso-verify for minute-level integration across 5 systems; admin SSO uses one-time code + RS256 assertion + mandatory TOTP + step-up, while internal services communicate via HMAC-SHA256 (method / path / query / timestamp / nonce / bodyHash binding, nonce anti-replay, previousSecrets rotation).",
      },
      {
        title: "Membership, Points & Mall System:",
        body: "Designed and shipped the four-tier membership system (REGULAR / SILVER / GOLD / DIAMOND, recalculated in real time from cumulative spend) and the points ledger (1 point per ¥1 spent, 6-month expiry, FIFO consumption, idempotent credit and reconciliation invariants); implemented the points mall and redemption (stock / purchase limits, 11-state state machine, after-sales / returns / inspection / point refunds, SF Express tracking, four-eyes separation), offline spent adjustments (private proof uploads, pending limits, Excel batch import / undo / conflict claims) and shipping addresses, with internal APIs for sub-site check-in points and mall sync.",
      },
      {
        title: "Operations Console & Content System:",
        body: "Built an operations console covering products / categories / Journal articles and topics / careers / media / versioned legal documents / email inbox & outbox / OAuth clients / subsite management (Tiptap 3 rich text, drafts / revisions / trash / scheduled publishing, IMAP + SMTP async sending and attachment scanning), backed by database-persisted rate limiting, 60+ scheduled jobs (lease locks and run logs), and notification Outbox / webhook / backchannel retry and dead-letter management.",
      },
      {
        title: "Security Governance & Compliance:",
        body: "Built platform-level security and compliance: TOTP 2FA with two-phase rebinding / recovery codes, step-up verification for sensitive actions, RBAC with 6 roles + 90+ permissions and owner approvals (amount thresholds / four-eyes), audit hash chain + daily anchors + archive / legal hold / retention cleanup, CSP / CSRF / proof-of-work / login rate limiting and token blacklist; implemented versioned legal documents with consent evidence chains, 7-day cooling-off account deletion and cross-subsite data purge orchestration.",
      },
      {
        title: "Reliability & Multi-System Integration:",
        body: "Built a multi-instance-ready architecture with Next.js 16 + Prisma 7 + PostgreSQL (Redis cacheHandler, database rate limiting and blacklist, HMAC internal APIs, webhook / Outbox retries, health checks and alert routing), supporting account, membership, points and data sync across two WeChat mini-programs, the official website, the skin-analysis sub-site and the BA platform.",
      },
    ],
  },
  {
    slug: "ai-skincare-advisor",
    id: "project-ai-advisor",
    name: "NIHPLOD AI Skin Analysis (smart.nihplod.cn)",
    displayName: "AI Skin Analysis (smart.nihplod.cn)",
    date: "Jan 2026 – Present",
    owner: "Independently led product, interaction, and full-stack development, deployment, and operations, with UI visual design in collaboration",
    logo: "/images/NIHPLOD-logo.svg",
    link: { href: "https://smart.nihplod.cn", label: "smart.nihplod.cn" },
    summary:
      "Consumer AI skin analysis and reporting system: a questionnaire plus a single frontal-face scan produces 10-dimension + 6-zone skin analysis, matches 8 skin-persona profiles and personalized product regimens, and outputs ReportV3 reports, product recommendations, a skincare diary and trend archive; 105 API routes / 27 data models / 700+ automated test cases (skin-analysis codebase total, including advisor AI generation APIs).",
    details: [
      {
        title: "AI Skin Analysis & Personalized Recommendations:",
        body: "Integrated Qwen3-VL-Plus vision and Qwen / DeepSeek text models for questionnaire + frontal-scan skin analysis (the four-step pose flow is on-device guidance only; only the frontal image enters AI, side / chin images are not uploaded and the local cache is cleared after success); a custom rule engine outputs 10-dimension + 6-zone assessments and 8 skin-persona profiles, scoring and matching products with skin type / season / region / pregnancy and ingredient contraindications, with admin-configurable recommendation rules, contraindications and AI FAQs.",
      },
      {
        title: "Conversion & Attribution:",
        body: "Led model integration and core API development; e-commerce outbound links (Tmall / Douyin / Xiaohongshu / WeChat Shop) support UTM / pid tracking and click-event instrumentation, forming an attributable consultation-to-conversion path together with in-site advisor context and channel ref attribution; 29 event types cover questionnaire, scan, report, product clicks, advisor and retest journeys.",
      },
      {
        title: "Growth & Membership Operations:",
        body: "Integrated four-tier member skin-analysis quotas (Standard: 10 lifetime sessions; Silver: base 10 + 20 per ¥1,000 spent; Gold / Diamond: unlimited total; all paid tiers: max 10/day), with reports and profiles tied to the logged-in account; added skincare diary check-ins with streak points, 28-day product feedback, share posters (8 personas × male/female), channel ref attribution and registration-conversion popups, and exported desensitized aggregate CSV statistics to inform the brand whitepaper and market insights.",
      },
      {
        title: "AI Cost & Reliability Engineering:",
        body: "Designed an AI request queue with concurrency control, circuit breakers, daily / monthly token and cost budget caps, persisted per-call billing (AIUsageLog), and a model whitelist with Qwen / DeepSeek multi-key active-standby fallback; used idempotent retries and quota reservation / release to prevent duplicate charges; uploaded face images are deleted immediately after use and identical-image results are cached for 10 minutes; skin profiles have a rolling 90-day validity with retest prompts, full reports are retained for 365 days, and hot / cold tiered storage keeps the latest 10 full reports plus desensitized cold-tier summaries for up to 3 years.",
      },
      {
        title: "Data Assets & Internal APIs:",
        body: "Designed a server-to-server API with HMAC signatures, timestamp windows and nonce anti-replay to sync reports, skincare profiles, usage and check-in data across the main site, skin-analysis sub-site and mini-programs; provides 90-day report summaries, profiles and product context for the AI skincare consultant, and supports account merge / deletion purge.",
      },
      {
        title: "Search & AI Discoverability (SEO / GEO / AEO):",
        body: "Configured Organization / WebApplication / FAQPage / Breadcrumb JSON-LD, AI crawler allowlist, sitemap, llms.txt / llms-full.txt, and 10 FAQ answers for the standalone skin-analysis site, with Google / Baidu site verification.",
      },
    ],
  },
  {
    slug: "ai-skincare-consultant",
    id: "project-ai-consultant",
    name: "NIHPLOD AI Skincare Consultant (AI + Human)",
    date: "Aug 2026 – Present",
    owner: "Independently led product, full-stack development, deployment, and operations",
    summary:
      "AI / human skincare consultant built on the main site's conversation platform and the skin-analysis sub-site's AI capabilities: Silver+ members get the AI consultant and Diamond members get a dedicated human advisor with strict FIFO queueing; supports text / image messages, a daily 5-image AI quota, product cards, 90-day report / profile context, profilePatch updates, versioned AI consent and a customer-service workbench (claim / transfer / quick replies / CSAT / SLA); evolved from the former WeCom AI customer service (FastAPI + Redis + DeepSeek, 44KB knowledge base, 49 golden regression cases, 370+ tests).",
  },
  {
    slug: "skin-analysis-miniprogram",
    id: "project-skin-miniprogram",
    name: "NIHPLOD AI Skin Analysis Mini-Program (Jizhipai)",
    date: "Oct 2026 – Present",
    owner: "Independently led product, design, mini-program development, deployment, and operations",
    summary:
      "WeChat mini-program version of the skin-analysis flow: 17 pages across 4 tabs (Home / Archive / Advisor / Me), with WeChat VisionKit and 106 keypoints for four-step pose guidance (front / right / left / chin-up) and auto-capture (only the frontal image enters AI; side / chin photos are deleted right after capture); async analysis polling, Canvas 2D 10-dimension radar chart and 6-zone insights, 8 skin personas, skin trend curve and check-ins, dynamic score poster, product feedback, AI / human advisor chat and retest subscription messages.",
  },
  {
    slug: "member-center-miniprogram",
    id: "project-member-miniprogram",
    name: "NIHPLOD Member Center Mini-Program",
    date: "Oct 2026 – Present",
    owner: "Independently led product, mini-program development, deployment, and operations",
    summary:
      "19-page member center mini-program in native TypeScript across 3 tabs (Membership / Points / Me): WeChat one-click login, member tiers and upgrade progress, points balance and transactions, gift redemption (requestId idempotency + expectedPoints price validation), address book, SF Express tracking, manual purchase record entry, security center and account deletion; connects directly to the official website's OAuth 2.0 and business APIs with no custom backend.",
  },
  {
    slug: "authorization-verification",
    id: "project-authorization",
    name: "NIHPLOD Authorization & Verification Platform (BA)",
    date: "Apr 2026 – Present",
    owner: "Independently led product, design, full-stack development, deployment, and operations",
    link: { href: "https://ba.nihplod.cn", label: "ba.nihplod.cn" },
    summary:
      "Dealer authorization management and anti-counterfeit verification platform built with Next.js 16 + native PostgreSQL driver: two-level review workflow and certificate state machine, server-side Canvas + PDF synthesis of authorization certificates with e-seal and dynamic QR codes (SHA-256 artifact verification); public verification with certificate-number / shop-name three-tier matching and camera QR scanning, plus anonymous infringement complaints with private evidence storage, admin main-site SSO + TOTP + step-up, JWT blacklisting, append-only audit and notification retry / dead-letter queues.",
  },
  {
    slug: "myskin-website",
    id: "project-myskin",
    name: "That's Skin (Myskin.Today) B2B Website & Vision Engine",
    date: "Jan 2026 – Feb 2026; Dec 2026 – Present",
    owner: "Independently led product, design, full-stack development, AIGC visuals, deployment, and operations",
    link: { href: "https://myskin.today", label: "myskin.today" },
    summary:
      "That's Skin B2B website and Vision Engine for the AI skin-analysis platform: built with Next.js 16 + Tailwind CSS v4, covering product capability showcases, three business-model landing pages (API integration / white-label / strategic partnership), API docs and an internal face-upload analysis demo; partnership inquiries use Upstash Redis for idempotent submission, distributed rate limiting and WeCom bot notifications; added a Python FastAPI Vision Engine using MediaPipe 468 landmarks for face quality gating, four-region masks and redness / oiliness / texture / pore feature estimation, heatmap overlays and an optional acne model, with images processed in memory only and never persisted.",
  },
];
