const en = `flowchart LR
  subgraph C["Clients"]
    WEB["Brand Website"]
    MP1["Member Center Mini Program"]
    MP2["AI Skin Analysis Mini Program"]
  end

  subgraph P["Core Platform"]
    SSO["SSO / OIDC"]
    MAIN["nihplod.cn<br/>Website & Digital Platform"]
    SKIN["smart.nihplod.cn<br/>AI Skin Analysis"]
    CHAT["AI Skincare Consultant<br/>AI / Human"]
  end

  subgraph I["Independent"]
    BA["ba.nihplod.cn<br/>Authorization Verification"]
  end

  WEB -->|"SSO"| SSO
  MP1 -->|"login"| SSO
  MP2 -->|"login"| SSO
  SSO -->|"tokens"| MAIN
  SSO -->|"tokens"| SKIN
  SSO -->|"tokens"| BA
  MP1 -->|"membership / points / mall"| MAIN
  MP2 -->|"skin analysis / archive / advisor"| SKIN
  MAIN <-->|"products / points / reports / conversations"| SKIN
  MAIN <-->|"conversations / CS console"| CHAT
  SKIN <-->|"AI generation / profile context"| CHAT
  MAIN -.->|"admin proxy / notifications"| BA
`;

const cn = `flowchart LR
  subgraph C["客户端"]
    WEB["品牌官网"]
    MP1["会员中心小程序"]
    MP2["AI 测肤小程序"]
  end

  subgraph P["核心平台"]
    SSO["SSO / OIDC"]
    MAIN["nihplod.cn<br/>官网与数字中台"]
    SKIN["smart.nihplod.cn<br/>AI 测肤"]
    CHAT["AI 护肤顾问<br/>AI / 人工"]
  end

  subgraph I["独立系统"]
    BA["ba.nihplod.cn<br/>授权验真"]
  end

  WEB -->|"SSO"| SSO
  MP1 -->|"登录"| SSO
  MP2 -->|"登录"| SSO
  SSO -->|"令牌"| MAIN
  SSO -->|"令牌"| SKIN
  SSO -->|"令牌"| BA
  MP1 -->|"会员 / 积分 / 商城"| MAIN
  MP2 -->|"测肤 / 档案 / 顾问"| SKIN
  MAIN <-->|"商品 / 积分 / 报告 / 会话"| SKIN
  MAIN <-->|"会话 / 客服工作台"| CHAT
  SKIN <-->|"AI 生成 / 档案上下文"| CHAT
  MAIN -.->|"管理代理 / 通知"| BA
`;

const tw = `flowchart LR
  subgraph C["客戶端"]
    WEB["品牌官網"]
    MP1["會員中心小程式"]
    MP2["AI 測膚小程式"]
  end

  subgraph P["核心平台"]
    SSO["SSO / OIDC"]
    MAIN["nihplod.cn<br/>官網與數位中台"]
    SKIN["smart.nihplod.cn<br/>AI 測膚"]
    CHAT["AI 護膚顧問<br/>AI / 人工"]
  end

  subgraph I["獨立系統"]
    BA["ba.nihplod.cn<br/>授權驗真"]
  end

  WEB -->|"SSO"| SSO
  MP1 -->|"登入"| SSO
  MP2 -->|"登入"| SSO
  SSO -->|"權杖"| MAIN
  SSO -->|"權杖"| SKIN
  SSO -->|"權杖"| BA
  MP1 -->|"會員 / 積分 / 商城"| MAIN
  MP2 -->|"測膚 / 檔案 / 顧問"| SKIN
  MAIN <-->|"商品 / 積分 / 報告 / 會話"| SKIN
  MAIN <-->|"會話 / 客服工作台"| CHAT
  SKIN <-->|"AI 生成 / 檔案上下文"| CHAT
  MAIN -.->|"管理代理 / 通知"| BA
`;

const hk = `flowchart LR
  subgraph C["客戶端"]
    WEB["品牌官網"]
    MP1["會員中心小程式"]
    MP2["AI 測膚小程式"]
  end

  subgraph P["核心平台"]
    SSO["SSO / OIDC"]
    MAIN["nihplod.cn<br/>官網與數碼中台"]
    SKIN["smart.nihplod.cn<br/>AI 測膚"]
    CHAT["AI 護膚顧問<br/>AI / 人工"]
  end

  subgraph I["獨立系統"]
    BA["ba.nihplod.cn<br/>授權驗真"]
  end

  WEB -->|"SSO"| SSO
  MP1 -->|"登入"| SSO
  MP2 -->|"登入"| SSO
  SSO -->|"權杖"| MAIN
  SSO -->|"權杖"| SKIN
  SSO -->|"權杖"| BA
  MP1 -->|"會員 / 積分 / 商城"| MAIN
  MP2 -->|"測膚 / 檔案 / 顧問"| SKIN
  MAIN <-->|"商品 / 積分 / 報告 / 會話"| SKIN
  MAIN <-->|"會話 / 客服工作台"| CHAT
  SKIN <-->|"AI 生成 / 檔案上下文"| CHAT
  MAIN -.->|"管理代理 / 通知"| BA
`;

const de = `flowchart LR
  subgraph C["Clients"]
    WEB["Markenwebsite"]
    MP1["Mitgliedercenter-Mini-Programm"]
    MP2["KI-Hautanalyse-Mini-Programm"]
  end

  subgraph P["Kernplattform"]
    SSO["SSO / OIDC"]
    MAIN["nihplod.cn<br/>Website & digitale Plattform"]
    SKIN["smart.nihplod.cn<br/>KI-Hautanalyse"]
    CHAT["KI-Hautpflegeberater<br/>KI / Mensch"]
  end

  subgraph I["Eigenständig"]
    BA["ba.nihplod.cn<br/>Autorisierungsprüfung"]
  end

  WEB -->|"SSO"| SSO
  MP1 -->|"Login"| SSO
  MP2 -->|"Login"| SSO
  SSO -->|"Tokens"| MAIN
  SSO -->|"Tokens"| SKIN
  SSO -->|"Tokens"| BA
  MP1 -->|"Mitgliedschaft / Punkte / Shop"| MAIN
  MP2 -->|"Hautanalyse / Archiv / Berater"| SKIN
  MAIN <-->|"Produkte / Punkte / Berichte / Gespräche"| SKIN
  MAIN <-->|"Gespräche / Kundenservice-Konsole"| CHAT
  SKIN <-->|"KI-Generierung / Profilkontext"| CHAT
  MAIN -.->|"Admin-Proxy / Benachrichtigungen"| BA
`;

const kr = `flowchart LR
  subgraph C["클라이언트"]
    WEB["브랜드 공식 사이트"]
    MP1["멤버십 센터 미니프로그램"]
    MP2["AI 피부 측정 미니프로그램"]
  end

  subgraph P["핵심 플랫폼"]
    SSO["SSO / OIDC"]
    MAIN["nihplod.cn<br/>웹사이트 & 디지털 플랫폼"]
    SKIN["smart.nihplod.cn<br/>AI 피부 측정"]
    CHAT["AI 스킨케어 어드바이저<br/>AI / 사람"]
  end

  subgraph I["독립 시스템"]
    BA["ba.nihplod.cn<br/>인증 검증"]
  end

  WEB -->|"SSO"| SSO
  MP1 -->|"로그인"| SSO
  MP2 -->|"로그인"| SSO
  SSO -->|"토큰"| MAIN
  SSO -->|"토큰"| SKIN
  SSO -->|"토큰"| BA
  MP1 -->|"멤버십 / 포인트 / 샵"| MAIN
  MP2 -->|"피부 측정 / 아카이브 / 어드바이저"| SKIN
  MAIN <-->|"상품 / 포인트 / 리포트 / 대화"| SKIN
  MAIN <-->|"대화 / 고객서비스 콘솔"| CHAT
  SKIN <-->|"AI 생성 / 프로필 컨텍스트"| CHAT
  MAIN -.->|"관리 프록시 / 알림"| BA
`;

const ja = `flowchart LR
  subgraph C["クライアント"]
    WEB["ブランド公式サイト"]
    MP1["会員センターミニプログラム"]
    MP2["AI肌診断ミニプログラム"]
  end

  subgraph P["コアプラットフォーム"]
    SSO["SSO / OIDC"]
    MAIN["nihplod.cn<br/>公式サイト & デジタルプラットフォーム"]
    SKIN["smart.nihplod.cn<br/>AI肌診断"]
    CHAT["AIスキンケアアドバイザー<br/>AI / 有人"]
  end

  subgraph I["独立システム"]
    BA["ba.nihplod.cn<br/>認証確認"]
  end

  WEB -->|"SSO"| SSO
  MP1 -->|"ログイン"| SSO
  MP2 -->|"ログイン"| SSO
  SSO -->|"トークン"| MAIN
  SSO -->|"トークン"| SKIN
  SSO -->|"トークン"| BA
  MP1 -->|"会員 / ポイント / モール"| MAIN
  MP2 -->|"肌診断 / アーカイブ / アドバイザー"| SKIN
  MAIN <-->|"商品 / ポイント / レポート / 会話"| SKIN
  MAIN <-->|"会話 / カスタマーサービスコンソール"| CHAT
  SKIN <-->|"AI生成 / プロフィールコンテキスト"| CHAT
  MAIN -.->|"管理プロキシ / 通知"| BA
`;

export const moidasArchitecture = { cn, tw, hk, en, de, kr, ja };
