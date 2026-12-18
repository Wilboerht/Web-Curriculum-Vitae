const en = `flowchart TB
  subgraph T["User Touchpoints"]
    WEB["Brand Website<br/>www.nihplod.cn"]
    MP1["Member Center Mini Program"]
    MP2["Jizhipai AI Skin Analysis Mini Program"]
  end

  subgraph P["Core Platform"]
    PLAT["Digital Platform<br/>Unified Auth / Membership / Points Mall / Operations"]
    SKIN["Jizhipai AI Skin Analysis<br/>smart.nihplod.cn"]
    CHAT["AI Skincare Consultant<br/>AI / Human"]
  end

  subgraph I["Independent System"]
    BA["BA Authorization & Verification<br/>ba.nihplod.cn"]
  end

  WEB <-->|"login / products / membership / points"| PLAT
  MP1 <-->|"login / membership / points / mall"| PLAT
  MP2 <-->|"login / skin analysis / archive / advisor"| SKIN
  PLAT <-->|"products / points / reports / profiles"| SKIN
  WEB <-->|"conversations / CS console"| CHAT
  CHAT <-->|"AI generation / profile context"| SKIN
  PLAT -.->|"admin SSO / notifications"| BA
`;

const cn = `flowchart TB
  subgraph T["用户触点"]
    WEB["品牌官网<br/>www.nihplod.cn"]
    MP1["会员中心小程序"]
    MP2["肌智派 AI 测肤小程序"]
  end

  subgraph P["核心平台"]
    PLAT["数字中台<br/>统一认证 / 会员 / 积分商城 / 运营后台"]
    SKIN["肌智派 AI 测肤<br/>smart.nihplod.cn"]
    CHAT["AI 护肤顾问<br/>AI / 人工"]
  end

  subgraph I["独立系统"]
    BA["BA 授权验真<br/>ba.nihplod.cn"]
  end

  WEB <-->|"登录 / 商品 / 会员 / 积分"| PLAT
  MP1 <-->|"登录 / 会员 / 积分 / 商城"| PLAT
  MP2 <-->|"登录 / 测肤 / 档案 / 顾问"| SKIN
  PLAT <-->|"商品 / 积分 / 报告 / 档案"| SKIN
  WEB <-->|"会话 / 客服工作台"| CHAT
  CHAT <-->|"AI 生成 / 档案上下文"| SKIN
  PLAT -.->|"管理员 SSO / 通知"| BA
`;

const tw = `flowchart TB
  subgraph T["用戶觸點"]
    WEB["品牌官網<br/>www.nihplod.cn"]
    MP1["會員中心小程式"]
    MP2["肌智派 AI 測膚小程式"]
  end

  subgraph P["核心平台"]
    PLAT["數位中台<br/>統一認證 / 會員 / 積分商城 / 營運後台"]
    SKIN["肌智派 AI 測膚<br/>smart.nihplod.cn"]
    CHAT["AI 護膚顧問<br/>AI / 人工"]
  end

  subgraph I["獨立系統"]
    BA["BA 授權驗真<br/>ba.nihplod.cn"]
  end

  WEB <-->|"登入 / 商品 / 會員 / 積分"| PLAT
  MP1 <-->|"登入 / 會員 / 積分 / 商城"| PLAT
  MP2 <-->|"登入 / 測膚 / 檔案 / 顧問"| SKIN
  PLAT <-->|"商品 / 積分 / 報告 / 檔案"| SKIN
  WEB <-->|"會話 / 客服工作台"| CHAT
  CHAT <-->|"AI 生成 / 檔案上下文"| SKIN
  PLAT -.->|"管理員 SSO / 通知"| BA
`;

const hk = `flowchart TB
  subgraph T["用戶觸點"]
    WEB["品牌官網<br/>www.nihplod.cn"]
    MP1["會員中心小程式"]
    MP2["肌智派 AI 測膚小程式"]
  end

  subgraph P["核心平台"]
    PLAT["數碼中台<br/>統一認證 / 會員 / 積分商城 / 營運後台"]
    SKIN["肌智派 AI 測膚<br/>smart.nihplod.cn"]
    CHAT["AI 護膚顧問<br/>AI / 人工"]
  end

  subgraph I["獨立系統"]
    BA["BA 授權驗真<br/>ba.nihplod.cn"]
  end

  WEB <-->|"登入 / 商品 / 會員 / 積分"| PLAT
  MP1 <-->|"登入 / 會員 / 積分 / 商城"| PLAT
  MP2 <-->|"登入 / 測膚 / 檔案 / 顧問"| SKIN
  PLAT <-->|"商品 / 積分 / 報告 / 檔案"| SKIN
  WEB <-->|"會話 / 客服工作台"| CHAT
  CHAT <-->|"AI 生成 / 檔案上下文"| SKIN
  PLAT -.->|"管理員 SSO / 通知"| BA
`;

const de = `flowchart TB
  subgraph T["Nutzer-Touchpoints"]
    WEB["Markenwebsite<br/>www.nihplod.cn"]
    MP1["Mitgliedercenter-Mini-Programm"]
    MP2["Jizhipai AI-Hautanalyse-Mini-Programm"]
  end

  subgraph P["Kernplattform"]
    PLAT["Digitale Plattform<br/>Einheitliche Authentifizierung / Mitgliedschaft / Punkte-Shop / Betrieb"]
    SKIN["Jizhipai AI-Hautanalyse<br/>smart.nihplod.cn"]
    CHAT["KI-Hautpflegeberater<br/>KI / Mensch"]
  end

  subgraph I["Eigenständiges System"]
    BA["BA-Autorisierung & Verifizierung<br/>ba.nihplod.cn"]
  end

  WEB <-->|"Login / Produkte / Mitgliedschaft / Punkte"| PLAT
  MP1 <-->|"Login / Mitgliedschaft / Punkte / Shop"| PLAT
  MP2 <-->|"Login / Hautanalyse / Archiv / Berater"| SKIN
  PLAT <-->|"Produkte / Punkte / Berichte / Profile"| SKIN
  WEB <-->|"Gespräche / Kundenservice-Konsole"| CHAT
  CHAT <-->|"KI-Generierung / Profilkontext"| SKIN
  PLAT -.->|"Admin-SSO / Benachrichtigungen"| BA
`;

const kr = `flowchart TB
  subgraph T["사용자 접점"]
    WEB["브랜드 공식 사이트<br/>www.nihplod.cn"]
    MP1["멤버십 센터 미니프로그램"]
    MP2["Jizhipai AI 피부 측정 미니프로그램"]
  end

  subgraph P["핵심 플랫폼"]
    PLAT["디지털 플랫폼<br/>통합 인증 / 멤버십 / 포인트 샵 / 운영 백오피스"]
    SKIN["Jizhipai AI 피부 측정<br/>smart.nihplod.cn"]
    CHAT["AI 스킨케어 어드바이저<br/>AI / 사람"]
  end

  subgraph I["독립 시스템"]
    BA["BA 인증 검증<br/>ba.nihplod.cn"]
  end

  WEB <-->|"로그인 / 상품 / 멤버십 / 포인트"| PLAT
  MP1 <-->|"로그인 / 멤버십 / 포인트 / 샵"| PLAT
  MP2 <-->|"로그인 / 피부 측정 / 아카이브 / 어드바이저"| SKIN
  PLAT <-->|"상품 / 포인트 / 리포트 / 프로필"| SKIN
  WEB <-->|"대화 / 고객서비스 콘솔"| CHAT
  CHAT <-->|"AI 생성 / 프로필 컨텍스트"| SKIN
  PLAT -.->|"관리자 SSO / 알림"| BA
`;

const ja = `flowchart TB
  subgraph T["ユーザー接点"]
    WEB["ブランド公式サイト<br/>www.nihplod.cn"]
    MP1["会員センターミニプログラム"]
    MP2["Jizhipai AI 肌診断ミニプログラム"]
  end

  subgraph P["コアプラットフォーム"]
    PLAT["デジタルプラットフォーム<br/>統合認証 / 会員 / ポイントモール / 運営管理"]
    SKIN["Jizhipai AI 肌診断<br/>smart.nihplod.cn"]
    CHAT["AIスキンケアアドバイザー<br/>AI / 有人"]
  end

  subgraph I["独立システム"]
    BA["BA 認証確認<br/>ba.nihplod.cn"]
  end

  WEB <-->|"ログイン / 商品 / 会員 / ポイント"| PLAT
  MP1 <-->|"ログイン / 会員 / ポイント / モール"| PLAT
  MP2 <-->|"ログイン / 肌診断 / アーカイブ / アドバイザー"| SKIN
  PLAT <-->|"商品 / ポイント / レポート / プロフィール"| SKIN
  WEB <-->|"会話 / カスタマーサービスコンソール"| CHAT
  CHAT <-->|"AI生成 / プロフィールコンテキスト"| SKIN
  PLAT -.->|"管理者SSO / 通知"| BA
`;

export const moidasArchitecture = { cn, tw, hk, en, de, kr, ja };
