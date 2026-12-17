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
    date: "2025.10 – 至今",
    owner: "產品、設計、全棧開發與部署維運獨立負責",
    links: [
      { href: "https://www.nihplod.cn", label: "www.nihplod.cn" },
      { href: "https://smart.nihplod.cn", label: "smart.nihplod.cn" },
      { href: "https://ba.nihplod.cn", label: "ba.nihplod.cn" },
    ],
    logo: "/images/NIHPLOD-logo.svg",
    diagram: true,
    diagramAlt: "Moidas 穆埃達思（旎柏事業部）數位化系統架構圖：品牌官網、會員中心小程式與 AI 測膚小程式連接數位中台和 AI 測膚；數位中台承載統一認證、會員、積分商城與營運後台；AI 護膚顧問連接官網會話與測膚 AI 能力；BA 授權驗真平台獨立接入管理員 SSO 與通知",
    summary:
      "圍繞品牌大中華區業務從零打造的 7 系統集群：以數位中台為底座、官網與雙小程式為觸點、AI 測膚與 AI 護膚顧問為智慧引擎、BA 平台獨立承載渠道治理；統一帳號與檔案資料貫穿「測膚 → 方案 → AI / 人工顧問 → 回購」全鏈路。主站與測膚程式碼庫合計 458 API 路由 / 124 資料模型 / 4,000+ 自動化測試用例。",
    details: [
      {
        title: "集群架構與邏輯關係：",
        body: "數位中台提供統一認證、會員、積分商城與營運後台；品牌官網與兩個小程式作為使用者觸點，共用同一帳號與會員體系；測膚子站輸出十維 + 六區報告與產品推薦，AI 護膚顧問在主站會話中台與測膚子站 AI 能力之間透過 HMAC 簽名介面協作；BA 平台獨立處理經銷商授權與公開驗真。",
      },
      {
        title: "品牌官網（www.nihplod.cn）：",
        body: "品牌入口與產品內容平台：產品展示、成分與功效、第三方電商導購與 Journal 內容，支撐品牌線上零售上線與回購。",
      },
      {
        title: "數位中台（SSO / 會員 / 積分商城 / 營運後台）：",
        body: "統一認證、四檔會員與積分商城、11 態兌禮售後、消費補錄與營運後台、安全治理及稽核體系，支撐 5 個系統。主站程式碼庫 353 API 路由 / 97 資料模型 / 3,300+ 測試。",
      },
      {
        title: "AI 測膚（smart.nihplod.cn）：",
        body: "問卷 + 多角度面部掃描實現十維 + 六區分析，匹配 8 大肌膚派系與產品方案，輸出 ReportV3 報告、產品推薦、護膚日記與趨勢檔案。內建 AI 請求佇列、熔斷、日 / 月 token 與成本預算上限及多 Key 降級。測膚程式碼庫 105 API 路由 / 27 資料模型 / 700+ 測試。",
      },
      {
        title: "AI 護膚顧問（AI + 人工）：",
        body: "銀卡及以上會員可用 AI 顧問，鑽石卡提供人工專屬顧問與 FIFO 排隊；支援圖文訊息、每日 5 張 AI 看圖配額、產品卡片、90 天報告 / 檔案上下文與客服工作台。",
      },
      {
        title: "AI 測膚小程式（肌智派）：",
        body: "17 個頁面（4 Tab），微信 VisionKit 106 個關鍵點實現多角度四步姿態引導與自動抓拍；支援非同步分析、十維雷達圖、趨勢打卡、證書海報、產品回饋與顧問聊天。",
      },
      {
        title: "會員中心小程式：",
        body: "19 個頁面（3 Tab），涵蓋微信一鍵登入、會員等級、積分流水、積分兌禮（requestId 冪等 + expectedPoints 校驗）、地址簿、順豐物流、消費補錄、安全中心與帳號註銷；直連官網 OAuth 2.0 與業務 API。",
      },
      {
        title: "授權驗真平台（BA）：",
        body: "證書兩級審核與狀態機、伺服器端 Canvas + PDF 證書合成（簽章 / 二維碼 / SHA-256 校驗）、公開驗真與掃碼、匿名投訴與私有證據、管理員 SSO + TOTP + Step-up、append-only 稽核及通知重試 / 死信佇列。",
      },
    ],
  },
  {
    slug: "thats-skin-website",
    id: "project-thats-skin",
    name: "That's Skin 官網",
    date: "2026.01 – 2026.02；2026.12 起",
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
