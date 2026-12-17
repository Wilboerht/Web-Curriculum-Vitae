import type { Project, ProjectUi } from "./types";

export const ui: ProjectUi = {
  sectionTitle: "プロジェクト経歴",
  githubLabel: "GitHubでさらに見る",
  githubAria: "GitHubでさらに見る",
  detailsLabel: "詳細を見る",
  detailsAriaPrefix: "詳細を見る：",
  moreLabel: "プロジェクトをさらに表示",
  lessLabel: "折りたたむ",
  backLabel: "履歴書に戻る",
  personName: "王泓坤",
  reportLabel: "プロジェクト報告",
  languageLabel: "言語",
  headingsLabel: "見出し",
  overviewLabel: "概要",
  detailsSectionLabel: "プロジェクト詳細",
  infoLabel: "プロジェクト情報",
  roleLabel: "役割",
  timelineLabel: "期間",
  websiteLabel: "サイト",
  stackLabel: "技術スタック",
  printWarning: "本履歴書には個人情報が含まれており、採用選考の評価のみを目的としています。無断での保存、転送、その他の利用を禁じます。",
};

export const projects: Project[] = [
  {
    slug: "nihplod-cluster",
    id: "project-nihplod-cluster",
    name: "NIHPLOD プロジェクトクラスター",
    displayName: "NIHPLOD プロジェクトクラスター",
    date: "2025年10月 – 現在",
    owner: "プロダクト・デザイン・フルスタック開発・デプロイ・運用：独立担当",
    links: [
      { href: "https://www.nihplod.cn", label: "www.nihplod.cn" },
      { href: "https://smart.nihplod.cn", label: "smart.nihplod.cn" },
      { href: "https://ba.nihplod.cn", label: "ba.nihplod.cn" },
    ],
    logo: "/images/NIHPLOD-logo.svg",
    diagram: true,
    diagramAlt: "Moidas · NIHPLOD デジタルシステムの構成図：ブランド公式サイト、会員センターミニプログラム、AI肌診断ミニプログラムがデジタルプラットフォームとAI肌診断に接続。デジタルプラットフォームは統合認証・会員・ポイントモール・運営管理を担当し、AIスキンケアアドバイザーが公式サイトの会話とAI肌診断機能を連携。BA認証検証プラットフォームは管理者SSOと通知に独立して接続",
    summary:
      "ブランドの大中華圏事業のためにゼロから構築した7システムのクラスター：デジタルプラットフォームを基盤に、公式サイトとミニプログラム2種がユーザー接点、AI肌診断とAIスキンケアアドバイザーが知能エンジン、BAプラットフォームがチャネルガバナンスを担う。統一アカウントとプロフィールデータが「肌診断 → スキンケア提案 → AI / 有人アドバイザー → リピート購入」の全工程を接続。メインサイトと肌診断のコードベース合計：458 APIルート / 124データモデル / 4,000件以上の自動テスト。",
    details: [
      {
        title: "クラスター構成と関係性：",
        body: "デジタルプラットフォームが統合認証、会員、ポイントモール、運営バックオフィスを提供。ブランド公式サイトとミニプログラム2種は同じアカウントと会員制度を共有するユーザー接点。肌診断サブサイトが10次元 + 6ゾーンのレポートと商品提案を出力し、AIスキンケアアドバイザーがメインサイトの会話プラットフォームとサブサイトのAI機能をHMAC署名APIで連携。BAプラットフォームは販売店認証と公開検証を独立して担う。",
      },
      {
        title: "ブランド公式サイト（www.nihplod.cn）：",
        body: "ブランドポータル兼プロダクトコンテンツプラットフォーム：商品紹介、成分・効能、外部EC誘導、Journalコンテンツでオンライン販売の立ち上げとリピート購入を支援。",
      },
      {
        title: "デジタルプラットフォーム（SSO / 会員 / ポイントモール / 運営バックオフィス）：",
        body: "統合認証、4段階会員とポイントモール、11状態の交換・アフターサービス、購入履歴の後付け登録、運営バックオフィス、セキュリティガバナンスと監査で5システムを支援。メインサイトのコードベース：353 APIルート / 97データモデル / 3,300件以上のテスト。",
      },
      {
        title: "AI 肌診断（smart.nihplod.cn）：",
        body: "アンケート + 多角度の顔スキャンで10次元 + 6ゾーン分析を行い、8種類の肌ペルソナと商品プランをマッチング。ReportV3レポート、商品提案、スキンケア日記、トレンドアーカイブを提供。AIリクエストキュー、サーキットブレーカー、日次 / 月次トークン・コスト予算上限、マルチキーフォールバックを備える。肌診断のコードベース：105 APIルート / 27データモデル / 700件以上のテスト。",
      },
      {
        title: "AI スキンケアアドバイザー（AI + 有人）：",
        body: "Silver以上の会員はAIアドバイザー、Diamond会員はFIFO待機付きの専任有人アドバイザーを利用可能。テキスト / 画像メッセージ、1日5枚のAI画像解析枠、商品カード、直近90日のレポート / プロフィールコンテキスト、カスタマーサービスワークベンチをサポート。",
      },
      {
        title: "AI 肌診断ミニプログラム（肌智派）：",
        body: "17ページ（4タブ）、WeChat VisionKitと106キーポイントによる多角度4段階の姿勢ガイドと自動撮影。非同期分析、10次元レーダーチャート、トレンドチェックイン、認定証ポスター、商品フィードバック、アドバイザーチャットをサポート。",
      },
      {
        title: "会員センターミニプログラム：",
        body: "19ページ（3タブ）：WeChatワンクリックログイン、会員ランク、ポイント履歴、ポイント交換（requestId冪等 + expectedPoints検証）、アドレス帳、SF Express追跡、購入履歴の後付け登録、セキュリティセンター、アカウント削除。公式OAuth 2.0と業務APIに直接接続。",
      },
      {
        title: "認証検証プラットフォーム（BA）：",
        body: "証明書の2段階審査と状態マシン、サーバー側Canvas + PDFによる証明書合成（印鑑 / QR / SHA-256検証）、公開検証とQRスキャン、匿名通報と非公開証拠、管理者SSO + TOTP + Step-up、append-only監査、通知リトライ / デッドレターキュー。",
      },
    ],
  },
  {
    slug: "thats-skin-website",
    id: "project-thats-skin",
    name: "That's Skin サイト",
    date: "2026年1月 – 2026年2月；2026年12月 – 現在",
    owner: "プロダクト・デザイン・フルスタック開発・AIGCビジュアル・デプロイ・運用：独立担当",
    link: { href: "https://www.thats.skin/", label: "www.thats.skin" },
    summary:
      "That's Skinサイト：Next.js 16 + Tailwind v4で製品紹介、APIドキュメント、内部解析デモを構築し、FastAPI + MediaPipeベースのVision Engine（顔品質チェック、4領域の特徴推定、ヒートマップ、オプションのニキビモデル、元画像はメモリ内のみで処理）を統合。問い合わせフォームはUpstash Redisの冪等 / レート制限とWeComボット通知を連携。",
  },
  {
    slug: "codata",
    id: "project-codata",
    name: "Co-data クリエイター提携管理プラットフォーム",
    date: "2026年11月 – 現在",
    owner: "プロダクト・デザイン・フルスタック開発・デプロイ・運用を一貫して担当",
    summary:
      "グループの事業向けクリエイター提携管理プラットフォーム：複数のデータ取得チャネルを接続し、クリエイター検索、リード登録・アカウント検証、人手レビュー、提携フォロー、メールコミュニケーションのワークフローを統合。ジョブスケジューリング、フェイルオーバー、コスト追跡、テンプレートと送信ポリシー、ワンクリック配信停止と抑制リスト、ロールベース権限と監査ログを備える。フロントエンドは React 19 + TypeScript + Tailwind CSS v4、バックエンドは FastAPI + SQLite（WAL + FTS5）。",
  },
  {
    slug: "lingangjh-website",
    id: "project-lingangjh",
    name: "Lingang Jinghong 企業サイト",
    date: "2025年7月 – 2025年9月",
    owner: "プロダクト・デザイン・UI素材・フルスタック開発を一貫して担当",
    link: { href: "https://www.lingangjh.com", label: "www.lingangjh.com" },
    summary:
      "セキュリティ業界向けの企業公式サイトおよびコンテンツ管理システム：Next.js 15（App Router）+ React 19 + TypeScript + Tailwind CSS でホームページ、製品センター、ソリューション、サービスサポート、会社概要、採用情報を構築し、CMS バックエンドでコンテンツ、採用、メディア、管理者権限、SEO 設定を管理。SQLite + Prisma + NextAuth.js を採用し、レスポンシブ対応、SEO、WCAG アクセシビリティを実現。Docker + Nginx のデプロイ設定を同梱し、ファーストビュー表示 1.5 秒未満。",
  },
];
