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
    slug: "nihplod-website",
    id: "project-website",
    name: "NIHPLOD 品牌官網（nihplod.cn）",
    displayName: "品牌官網",
    date: "2025.11 – 至今",
    owner: "產品、UI/UX、全棧開發與部署維運獨立負責",
    logo: "/images/NIHPLOD-logo.svg",
    link: { href: "https://nihplod.cn", label: "nihplod.cn" },
    summary:
      "品牌在中國市場的官方入口與產品內容平台：整合產品展示、成分與功效、第三方電商導購（天貓 / 抖音 / 小紅書 / 微信小店外鏈 + GA 事件追蹤）、Journal 內容 CMS、使用者中心入口與 SEO / GEO / AEO；支撐品牌線上零售從零上線與回購。",
    details: [
      {
        title: "品牌官網與導購體驗：",
        body: "基於 Next.js 16 + Prisma + PostgreSQL 建構品牌入口與產品內容體系：產品目錄與詳情（分類可見性、成分 / 功效 / 使用方法、多圖與關聯文章）、第三方電商導購（天貓國際 / 抖音 / 小紅書 / 微信小店外鏈與小程式短鏈）、使用者中心入口（個人資料 / 護膚檔案 / 會員中心 / 積分商城 / 安全中心）以及全端響應式與載入 / 錯誤邊界；商品、價格與購買連結由中台統一維護。",
      },
      {
        title: "內容與產品體驗設計：",
        body: "獨立負責產品設計並輸出 PRD；資訊架構、互動與 UI/UX 設計獨立完成，並以程式碼直接落地。基於 Framer Motion + View Transitions 實現多步驟護膚流程指南與沉浸式品牌敘事，整合產品抽屜（drawer）與詳情頁連動；內容側接入 Journal 文章 / 專題 / RSS / 舊 slug 重定向與 JSON-LD（BlogPosting / CollectionPage / Blog），支援品牌內容長期營運。",
      },
      {
        title: "搜尋與 AI 可發現性（SEO / GEO / AEO）：",
        body: "實現 SEO / GEO / AEO（生成式與答案引擎優化；動態 sitemap、AI 爬蟲白名單與 Content-Signal、Organization / Product / FAQ / HowTo JSON-LD、llms.txt / llms-full.txt、產品級 GEO FAQ（最多 20 組，後台可編輯 + 規則兜底）、百度推送與 IndexNow）。",
      },
    ],
  },
  {
    slug: "nihplod-sso",
    id: "project-sso",
    name: "NIHPLOD 數位中台（SSO / 會員 / 積分商城 / 營運後台）",
    displayName: "數位中台（SSO / 會員 / 積分商城 / 營運後台）",
    date: "2025.11 – 至今",
    owner: "產品、全棧開發與部署維運獨立負責",
    logo: "/images/NIHPLOD-logo.svg",
    summary:
      "品牌大中華區的統一數位中台：統一認證（OAuth 2.0 / OIDC SSO + 管理員 SSO + 內部服務 HMAC 簽名通道）、四檔會員與積分商城（積分帳本、兌禮 11 態狀態機與售後、消費補錄 / Excel 匯入 / 對帳）、營運後台（產品 / 內容 / 招聘 / 法務 / 郵件 / OAuth 用戶端 / 子站管理）及安全治理（TOTP / Step-up / Owner 審批 / 稽核雜湊鏈）；覆蓋 2 個微信小程式、官網、測膚子站與 BA 平台 5 個系統，主站倉庫合計 353 API 路由 / 97 資料模型 / 3,300+ 自動化測試用例。",
    details: [
      {
        title: "統一認證與開放平台（SSO / OIDC）：",
        body: "自建 OAuth 2.0 / OIDC 單一登入（主站同域 Authorization Server），實現 authorize / token / userinfo / introspect / revoke / end-session 與 .well-known 發現端點，支援 RS256、PKCE、DPoP、Refresh Token 輪換與重用檢測；提供按 scope + 用戶端白名單雙重准入的 OAuth 資源端點（會員、積分、地址、消費補錄、安全中心等），封裝並發布 @nihplod/sso-sdk / @nihplod/sso-verify 供 5 個系統分鐘級接入；管理員 SSO 採用一次性 code + RS256 斷言 + TOTP 強制 + Step-up，內部服務透過 HMAC-SHA256（method / path / query / timestamp / nonce / bodyHash 綁定，nonce 防重放，previousSecrets 輪換）通訊。",
      },
      {
        title: "會員、積分與商城體系：",
        body: "設計並落地四檔會員體系（REGULAR / SILVER / GOLD / DIAMOND，按累計消費即時重算）與積分帳本（消費 1 元 = 1 積分、6 個月過期、FIFO 消耗、冪等入帳與對帳不變量）；實現積分商城與兌禮（庫存 / 限購、11 態狀態機、售後 / 退貨 / 質檢 / 退分、順豐物流軌跡、四眼隔離）、線下消費補錄（私有憑證、待審上限、Excel 批次匯入 / 撤銷 / 衝突佔用）及收貨地址管理，並透過內部 API 承接子站打卡積分與商城同步。",
      },
      {
        title: "營運後台與內容體系：",
        body: "搭建覆蓋產品 / 分類 / Journal 文章與專題 / 招聘 / 媒體 / 法務文件版本化 / 郵件收發 / OAuth 用戶端 / 子站管理的營運後台（Tiptap 3 富文字、草稿 / 修訂 / 回收站 / 定時發布、IMAP + SMTP 非同步寄信與附件掃描等），配套資料庫持久化限流、60+ 定時任務（租約鎖與執行記錄）以及通知 Outbox / Webhook / backchannel 失敗補償與死信管理。",
      },
      {
        title: "安全治理與合規：",
        body: "建構平台級安全與合規體系：TOTP 雙因素與兩階段換綁 / 恢復碼、敏感操作 Step-up、6 角色 + 90+ 權限點 RBAC 與 Owner 審批（金額門檻 / 四眼隔離）、稽核雜湊鏈 + 每日錨點 + 歸檔 / 法律保留 / 保留期清理、CSP / CSRF / PoW / 登入限流與 Token 黑名單；實現法務版本化與同意證據鏈、帳號註銷 7 天冷靜期及跨子站資料清除編排。",
      },
      {
        title: "可靠性與多系統整合：",
        body: "基於 Next.js 16 + Prisma 7 + PostgreSQL 建構可多實例執行的架構（Redis cacheHandler、資料庫限流與黑名單、HMAC 內部 API、Webhook / Outbox 重試、健康檢查與告警路由），支撐 2 個微信小程式、官網、測膚子站與 BA 平台的帳號、會員、積分與資料同步。",
      },
    ],
  },
  {
    slug: "ai-skincare-advisor",
    id: "project-ai-advisor",
    name: "NIHPLOD AI 測膚（smart.nihplod.cn）",
    displayName: "AI 測膚（smart.nihplod.cn）",
    date: "2026.01 – 至今",
    owner: "產品、互動、全棧開發與部署維運獨立負責，UI 視覺設計協作完成",
    logo: "/images/NIHPLOD-logo.svg",
    link: { href: "https://smart.nihplod.cn", label: "smart.nihplod.cn" },
    summary:
      "面向消費者的 AI 測膚與報告系統：以「問卷 + 單張正臉面部掃描」完成十維 + 六區皮膚分析，匹配 8 大肌膚派系畫像與個人化產品方案，輸出 ReportV3 報告、產品推薦、護膚日記與趨勢檔案；105 API 路由 / 27 資料模型 / 700+ 自動化測試用例（測膚子站倉庫合計，含顧問 AI 生成介面）。",
    details: [
      {
        title: "AI 測膚與個人化推薦：",
        body: "接入 Qwen3-VL-Plus 視覺模型與 Qwen / DeepSeek 文字大模型實現「問卷 + 正臉掃描」測膚（四步姿態僅做端側引導，僅正臉單圖進入 AI，側臉 / 下巴不上傳 AI，分析成功後清除本地快取）；自研規則引擎輸出十維 + 六區評估與 8 大肌膚派系畫像，結合膚質 / 季節 / 地域 / 孕期與成分禁忌評分並匹配產品，支援後台視覺化配置推薦規則、產品禁忌與 AI FAQ。",
      },
      {
        title: "轉化與歸因：",
        body: "主導模型整合與核心介面開發；電商外鏈（天貓 / 抖音 / 小紅書 / 微信小店）支援 UTM / pid 追蹤與點擊事件埋點，結合站內顧問上下文與渠道 ref 歸因形成可歸因的諮詢轉化鏈路；全鏈路 29 類埋點覆蓋問卷、掃描、報告、產品點擊、顧問與複測等行為。",
      },
      {
        title: "增長與會員營運：",
        body: "整合四檔會員測膚配額（一般會員終身 10 次；銀卡基礎 10 次 + 每消費滿 ¥1,000 贈 20 次；金卡 / 鑽石不限總量；所有付費會員每日最多 10 次），並將報告與檔案綁定登入帳號；配套護膚日記打卡與連簽積分、28 天產品使用回饋、分享海報（8 派系 × 男女底圖）、渠道 ref 歸因與註冊轉化彈窗，並輸出去識別化群體統計 CSV，為品牌白皮書與市場洞察提供數據支持。",
      },
      {
        title: "AI 成本與可靠性工程：",
        body: "設計 AI 請求佇列與併發控制、熔斷器、日 / 月 Token 與費用預算上限、呼叫計費持久化記錄（AIUsageLog）、模型白名單與 Qwen / DeepSeek 多 Key 互備降級；透過冪等重試與額度預佔 / 釋放機制避免重複扣費；上傳人臉圖片即用即刪、同圖結果快取 10 分鐘；肌膚檔案採用 90 天滾動有效期，到期提示複測；完整報告保留 365 天，並按冷熱分層儲存（熱層保留最近 10 條完整報告，冷層去識別化摘要最長保留 3 年）。",
      },
      {
        title: "資料資產與內部介面：",
        body: "設計 HMAC 簽名 + 時間窗 + nonce 防重放的伺服器端到伺服器端（S2S）介面，主站、測膚子站與小程式之間同步報告、護膚檔案、測膚用量與打卡資料；為 AI 護膚顧問提供最近 90 天報告摘要、護膚檔案與產品上下文基礎，並支援帳號合併 / 註銷資料清除。",
      },
      {
        title: "搜尋與 AI 可發現性（SEO / GEO / AEO）：",
        body: "為獨立測膚站配置 Organization / WebApplication / FAQPage / Breadcrumb JSON-LD、AI 爬蟲白名單、sitemap、llms.txt / llms-full.txt 與 10 組 FAQ 答案內容，並完成 Google / 百度站點驗證。",
      },
    ],
  },
  {
    slug: "ai-skincare-consultant",
    id: "project-ai-consultant",
    name: "NIHPLOD AI 護膚顧問（AI + 人工）",
    date: "2026.08 – 至今",
    owner: "產品、全棧開發與部署維運獨立負責",
    summary:
      "基於主站會話中台與測膚子站 AI 能力的 AI / 人工雙模式護膚顧問：銀卡及以上會員可用 AI 顧問，鑽石卡提供人工專屬顧問與嚴格 FIFO 排隊；支援文字 / 圖片訊息、每日 5 張 AI 看圖配額、產品卡片、90 天報告 / 護膚檔案上下文、檔案更新（profilePatch）、AI 同意版本化與客服工作台（認領 / 轉接 / 快捷回覆 / CSAT / SLA）；由原企微 AI 客服（FastAPI + Redis + DeepSeek，44KB 知識庫、49 條金標回歸用例、370+ 測試）整合而來。",
  },
  {
    slug: "skin-analysis-miniprogram",
    id: "project-skin-miniprogram",
    name: "NIHPLOD AI 測膚小程式（肌智派）",
    date: "2026.10 – 至今",
    owner: "產品、設計、小程式開發與部署維運獨立負責",
    summary:
      "測膚 H5 的微信小程式版：17 個頁面（首頁 / 檔案 / 顧問 / 我的 4 個 Tab），基於微信 VisionKit 106 個關鍵點實現正臉 / 右側 / 左側 / 抬下巴四步姿態引導與自動抓拍（僅正臉入 AI，側臉 / 下巴即拍即刪）；支援非同步分析輪詢、Canvas 2D 十維雷達圖與六區解讀、8 大肌膚派系、肌膚趨勢曲線與打卡、動態評分海報、產品回饋、AI / 人工顧問聊天與複測訂閱訊息。",
  },
  {
    slug: "member-center-miniprogram",
    id: "project-member-miniprogram",
    name: "NIHPLOD 會員中心小程式",
    date: "2026.10 – 至今",
    owner: "產品、小程式開發與部署維運獨立負責",
    summary:
      "原生 TypeScript 會員中心小程式：19 個頁面（會員 / 積分 / 我的 3 個 Tab），涵蓋微信一鍵登入、會員等級與升級進度、積分餘額與流水、積分兌禮（requestId 冪等 + expectedPoints 價格校驗）、地址簿、順豐物流、線下消費補錄、安全中心與帳號註銷；直連官網 OAuth 2.0 與業務 API，無自建後端。",
  },
  {
    slug: "authorization-verification",
    id: "project-authorization",
    name: "NIHPLOD 授權驗真平台（BA）",
    date: "2026.04 – 至今",
    owner: "產品、設計、全棧開發與部署維運獨立負責",
    link: { href: "https://ba.nihplod.cn", label: "ba.nihplod.cn" },
    summary:
      "經銷商授權管理與防偽驗真平台：基於 Next.js 16 + PostgreSQL 原生驅動，實現兩級審核工作流與證書狀態機，伺服器端 Canvas + PDF 合成帶電子印章與動態 QR Code 的授權證書（SHA-256 產物校驗）；公開驗真支援證書編號 / 店鋪名三級匹配與拍照掃碼，配套匿名侵權檢舉與證據私有化儲存、管理員主站 SSO + TOTP + Step-up、JWT 黑名單、append-only 稽核及通知重試 / 死信佇列。",
  },
  {
    slug: "myskin-website",
    id: "project-myskin",
    name: "That's Skin（Myskin.Today）B2B 官網與 Vision Engine",
    date: "2026.01 – 2026.02；2026.12 起",
    owner: "產品、設計、全棧開發、AIGC 視覺與部署維運獨立負責",
    link: { href: "https://myskin.today", label: "myskin.today" },
    summary:
      "AI 測膚平台 That's Skin 的 B2B 官網與 Vision Engine：基於 Next.js 16 + Tailwind CSS v4 涵蓋產品能力展示、API 接入 / 白標定製 / 策略合作三類落地頁、API 文件與可上傳人臉的內部分析 Demo；合作諮詢表單基於 Upstash Redis 實現冪等提交、分散式限流與企微機器人通知；新增 Python FastAPI Vision Engine，基於 MediaPipe 468 關鍵點完成人臉品質門禁、四區域遮罩與泛紅 / 油脂 / 紋理 / 毛孔特徵估計、熱力圖與可選痤瘡模型，原圖僅記憶體處理不落盤。",
  },
];
