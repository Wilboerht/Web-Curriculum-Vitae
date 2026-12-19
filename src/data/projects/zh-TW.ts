import type { Project, ProjectUi } from "./types";

export const ui: ProjectUi = {
  sectionTitle: "項目經歷",
  githubLabel: "GitHub 首頁",
  githubAria: "前往 GitHub 首頁",
  detailsLabel: "查看詳情",
  detailsAriaPrefix: "查看詳情：",
  moreLabel: "展開更多項目",
  lessLabel: "收起項目",
  backLabel: "返回履歷",
  personName: "王泓坤",
  reportLabel: "專案報告",
  languageLabel: "語言",
  headingsLabel: "標題",
  tocLabel: "目錄",
  abstractLabel: "摘要",
  diagramCaption: "系統架構",
  overviewLabel: "專案概述",
  detailsSectionLabel: "專案詳情",
  infoLabel: "專案資訊",
  roleLabel: "角色",
  timelineLabel: "時間",
  websiteLabel: "網站",
  stackLabel: "技術棧",
  printWarning: "本履歷含個人隱私資訊，僅限招聘評估使用，未經授權禁止儲存、轉發或用於其他用途。",
};

export const projects: Project[] = [
  {
    slug: "nihplod-cluster",
    id: "project-nihplod-cluster",
    name: "NIHPLOD 專案集群",
    displayName: "NIHPLOD 專案集群",
    date: "2025.11 – 至今",
    owner: "產品、UX 互動、全棧開發與部署維運獨立負責（UI 視覺協作）",
    intro:
      "相關站點包括 www.nihplod.cn、smart.nihplod.cn 與 ba.nihplod.cn；技術棧包括 Next.js 16、TypeScript、Prisma、PostgreSQL、Redis、OAuth 2.0 / OIDC、DeepSeek-Flash / Qwen 與 WeChat VisionKit。",
    links: [
      { href: "https://www.nihplod.cn", label: "www.nihplod.cn" },
      { href: "https://smart.nihplod.cn", label: "smart.nihplod.cn" },
      { href: "https://ba.nihplod.cn", label: "ba.nihplod.cn" },
    ],
    logo: "/images/NIHPLOD-logo.svg",
    diagram: true,
    diagramAlt: "Moidas 穆埃達思（旎柏事業部）數位化系統架構圖：品牌官網、會員中心小程式與 肌智派 AI 測膚小程式連接數位中台和 肌智派 AI 測膚；數位中台承載統一認證、會員、積分商城與營運後台；AI 護膚顧問連接官網會話與測膚 AI 能力；BA 授權驗真平台獨立接入管理員 SSO 與通知",
    summary:
      "圍繞品牌大中華區業務從零打造的 7 系統集群：以數位中台為底座、官網與雙小程式為觸點、肌智派 AI 測膚與 AI 護膚顧問為智慧引擎、BA 平台獨立承載渠道治理；統一帳號與檔案資料貫穿「測膚 → 方案 → AI / 人工顧問 → 回購」全鏈路。主站與測膚程式碼庫合計 458 API 路由 / 124 資料模型 / 4,000+ 自動化測試用例。",
    details: [
      {
        title: "集群架構與邏輯關係：",
        body: "數位中台提供統一認證、會員、積分商城與營運後台；品牌官網與兩個小程式作為使用者觸點，共用同一帳號與會員體系；測膚子站輸出十維 + 六區報告與產品推薦，AI 護膚顧問由主站持久化會話 / 訊息 / 附件，測膚子站透過 HMAC 簽名介面提供 AI 生成與檔案上下文；BA 為獨立業務系統，管理員複用主站 SSO + TOTP + Step-up，獨立處理經銷商授權與公開驗真。",
      },
      {
        title: "品牌官網（www.nihplod.cn）：",
        body: "品牌入口與產品內容平台：產品展示、成分與功效、第三方電商導購（天貓國際 / 抖音 / 小紅書 / 微信小店）與 Journal 文章 / 專題 / RSS / 舊連結重定向；提供使用者中心入口（護膚檔案、會員、積分商城、安全中心），產品、價格與購買連結由數位中台統一維護；配套響應式版面、載入 / 錯誤邊界與 Framer Motion 動效，支撐品牌線上零售上線與回購。",
      },
      {
        title: "數位中台（SSO / 會員 / 積分商城 / 營運後台）：",
        body: "統一認證、四檔會員與積分商城、11 態兌禮售後、消費補錄、營運後台與安全稽核體系，支撐 5 個系統。SSO 基於 OAuth 2.0 / OIDC，支援 RS256、PKCE、DPoP、Refresh Token 輪換與複用檢測、Scope / Client 白名單；RBAC 含 6 角色 / 90+ 權限與四眼隔離，配套 TOTP 雙因素、敏感操作 Step-up、稽核雜湊鏈與每日錨點、CSP / CSRF / 限流；營運後台支援 Tiptap 內容版本化、60+ 定時任務與 Outbox / 死信重試。主站程式碼庫 353 API 路由 / 97 資料模型 / 3,300+ 測試。",
      },
      {
        title: "肌智派 AI 測膚（smart.nihplod.cn）：",
        body: "問卷 + 多角度面部掃描（正面 / 左側 / 右側 / 仰拍）以 DeepSeek-Flash 為首選視覺與文字模型（Qwen 降級），實現十維 + 六區分析，匹配 8 大肌膚派系與產品方案，輸出 ReportV3 報告、產品推薦、護膚日記與趨勢檔案；支援 UTM / pid 歸因與 29 類轉化事件。會員配額分層：標準卡 10 次；銀卡 10 + 每消費 ¥1,000 加 20 次；金 / 鑽不限，付費會員每日上限 10 次。內建 AI 請求佇列、熔斷、日 / 月 token 與成本預算上限、多 Key 降級、同圖 10 分鐘快取與配額預占 / 釋放；透過 HMAC 介面同步報告 / 檔案，報告保留 365 天並採冷熱分層。測膚程式碼庫 105 API 路由 / 27 資料模型 / 700+ 測試。",
      },
      {
        title: "AI 護膚顧問（AI + 人工）：",
        body: "銀卡及以上會員可用 AI 顧問，鑽石卡提供人工專屬顧問與 FIFO 排隊；支援圖文訊息、每日 5 張 AI 看圖配額、產品卡片、90 天報告 / 檔案上下文、profilePatch 更新與版本化 AI 同意。主站持久化會話 / 訊息 / 附件，測膚子站負責 AI 生成；圖片伺服器端壓縮為 WebP、私有儲存並透過短時簽名 URL 存取；客服工作台支援 claim / transfer / quick replies / CSAT / SLA。",
      },
      {
        title: "肌智派 AI 測膚小程式：",
        body: "17 個頁面（4 Tab），微信 VisionKit 106 個關鍵點實現正面 / 右側 / 左側 / 仰拍四步姿態引導與自動抓拍；問卷支援 dependsOn 條件題與配額攔截。壓縮面部圖以 base64 提交，非同步分析每 3 秒輪詢、最多 60 輪；重試複用 sessionId 並由伺服器端預占防止重複扣額。Canvas 2D 渲染十維雷達圖、六區洞察與肌膚趨勢曲線，支援動態分數證書海報、歷史記錄、趨勢打卡、產品回饋、AI / 人工顧問聊天及報告完成 / 複測訂閱訊息。整合官網 OAuth 公開客戶端與測膚子站雙後端請求層，統一處理 Token 注入、單飛刷新、401 重放與帳號註銷快取清理。",
      },
      {
        title: "會員中心小程式：",
        body: "19 個頁面（3 Tab，會員 / 積分 / 我的），涵蓋微信一鍵登入與手機號綁定、會員等級與升級進度、近一年積分流水（含流水號）、積分兌禮（requestId 冪等 + expectedPoints 校驗）、兌換記錄、地址簿、順豐物流、線下消費補錄、安全中心（裝置 / 授權 / 登入歷史）與帳號註銷。直連官網 OAuth 2.0 與業務 API，自研 TypeScript 請求層支援雙 Token、單飛刷新、401 重放、刷新失敗分類與強制登出；與測膚小程式共享 UnionID / 積分權益並支援雙向跳轉，首頁聚合積分、會員卡、測膚次數與即將過期積分提醒，訂閱物流 / 消費補錄審核訊息。",
      },
      {
        title: "授權驗真平台（ba.nihplod.cn）：",
        body: "基於 Next.js 16 + 原生 PostgreSQL 驅動構建授權驗真平台：證書兩級審核與狀態機、伺服器端 Canvas + PDF 證書合成（電子簽章 / 動態二維碼 / SHA-256 校驗）；公開驗真支援證書編號 / 門店名三級匹配與攝影機掃碼；匿名侵權投訴與私有證據儲存、管理員 SSO + TOTP + Step-up、JWT 黑名單、append-only 稽核及通知重試 / 死信佇列。",
      },
    ],
  },
  {
    slug: "thats-skin-website",
    id: "project-thats-skin",
    name: "That's Skin 官網",
    date: "2026.01 – 2026.02；2026.12 – 至今",
    owner: "產品、設計、全棧開發、AIGC 視覺與部署維運獨立負責",
    link: { href: "https://www.thats.skin/", label: "www.thats.skin" },
    summary:
      "That's Skin 官網：Next.js 16 + Tailwind v4 建構產品展示、API 文件與內部分析 Demo，並整合基於 FastAPI + MediaPipe 的 Vision Engine（人臉品質檢測、四區域特徵估計、熱力圖與可選痤瘡模型，原圖僅記憶體處理）；諮詢表單接入 Upstash Redis 冪等 / 限流與企微機器人通知。",
  },
  {
    slug: "codata",
    id: "project-codata",
    name: "Co-data 達人合作管理平台",
    date: "2026.11 – 至今",
    owner: "產品、設計、全端開發與部署維運獨立負責",
    summary:
      "面向集團業務的達人合作管理平台：接入多種資料獲取渠道，串聯達人檢索、線索入庫與帳號校驗、人工審核、合作跟進及郵件溝通流程；內建任務調度、失敗切換與成本追蹤、範本與發送策略、一鍵退訂與抑制名單、角色權限與審計。React 19 + TypeScript + Tailwind CSS v4 前端，FastAPI + SQLite（WAL + FTS5）後端。",
  },
  {
    slug: "lingangjh-website",
    id: "project-lingangjh",
    name: "臨港景鴻企業官網",
    date: "2025.07 – 2025.09",
    owner: "產品、設計、UI 素材與全端開發獨立負責",
    link: { href: "https://www.lingangjh.com", label: "www.lingangjh.com" },
    summary:
      "面向安防產業的企業官網與內容管理系統：基於 Next.js 15（App Router）+ React 19 + TypeScript + Tailwind CSS 建構官網首頁、產品中心、解決方案、服務支援、關於我們與人才招募，配套 CMS 後台管理內容、招募、媒體資源、管理員權限與 SEO 設定；採用 SQLite + Prisma + NextAuth.js，支援響應式版面、SEO 與 WCAG 無障礙存取，並提供 Docker + Nginx 部署設定，首屏載入低於 1.5 秒。",
  },
];
