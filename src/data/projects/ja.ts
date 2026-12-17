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
    slug: "nihplod-website",
    id: "project-website",
    name: "NIHPLOD ブランド公式サイト（nihplod.cn）",
    displayName: "ブランド公式サイト",
    date: "2025年11月 – 現在",
    owner: "プロダクト・UI/UX・フルスタック開発・デプロイ・運用：独立担当",
    logo: "/images/NIHPLOD-logo.svg",
    link: { href: "https://nihplod.cn", label: "nihplod.cn" },
    summary:
      "中国市場向けの公式ポータル兼プロダクトコンテンツプラットフォーム。商品紹介、成分・効能、外部EC誘導（Tmall / Douyin / Xiaohongshu / WeChat Shopリンク + GAイベント計測）、Journal CMS、ユーザーセンター導線、SEO / GEO / AEOを統合し、ブランドのオンライン販売立ち上げとリピート購入を支援。",
    details: [
      {
        title: "ブランドサイト・購買体験：",
        body: "Next.js 16 + Prisma + PostgreSQLでブランドポータルとプロダクトコンテンツ基盤を構築。商品一覧・詳細（カテゴリー表示、成分 / 効能 / 使用方法、複数画像と関連記事）、外部EC誘導（Tmall Global / Douyin / Xiaohongshu / WeChat Shopリンクとミニプログラム短縮リンク）、ユーザーセンター導線（プロフィール / 肌アーカイブ / 会員センター / ポイントモール / セキュリティセンター）、全デバイス対応レイアウトとローディング / エラー境界を実装。商品、価格、購入リンクはデジタルプラットフォーム側で一元管理。",
      },
      {
        title: "コンテンツ・プロダクト体験設計：",
        body: "プロダクトデザインを独立して担当し、PRDを作成。情報アーキテクチャ、インタラクション、UI/UXデザインを独立して行い、コードで直接実装。Framer Motion + View Transitionsによる多段階スキンケアガイドと没入型ブランドストーリーを構築し、商品ドロワーと詳細ページを連携。Journalの記事 / トピック / RSS / 旧slugリダイレクトとJSON-LD（BlogPosting / CollectionPage / Blog）を実装し、長期的なコンテンツ運営を支援。",
      },
      {
        title: "検索・AI 可発見性（SEO / GEO / AEO）：",
        body: "SEO / GEO / AEO（生成エンジン・回答エンジン最適化；動的 sitemap、AI クローラー許可リストと Content-Signal、Organization / Product / FAQ / HowTo の JSON-LD、llms.txt / llms-full.txt、製品別 GEO FAQ（最大20件、管理画面で編集可能・ルールベースのフォールバック付き）、Baidu プッシュ / IndexNow）に対応。",
      },
    ],
  },
  {
    slug: "nihplod-sso",
    id: "project-sso",
    name: "NIHPLOD デジタルプラットフォーム（SSO / 会員 / ポイントモール / 運営バックオフィス）",
    displayName: "デジタルプラットフォーム（SSO / 会員 / ポイントモール / 運営バックオフィス）",
    date: "2025年11月 – 現在",
    owner: "プロダクト・フルスタック開発・デプロイ・運用：独立担当",
    logo: "/images/NIHPLOD-logo.svg",
    summary:
      "大中華圏向けの統合デジタルプラットフォーム。統合認証（OAuth 2.0 / OIDC SSO + 管理者SSO + 内部サービスHMAC署名チャネル）、4段階の会員制度とポイントモール（ポイント台帳、11状態の交換ステートマシンとアフターサービス、購入履歴の後付け登録 / Excelインポート / 照合）、運営バックオフィス（商品 / コンテンツ / 採用 / 法務 / メール / OAuthクライアント / サブサイト管理）、セキュリティガバナンス（TOTP / Step-up / Owner承認 / 監査ハッシュチェーン）を備える。WeChatミニプログラム2種、公式サイト、肌診断サブサイト、BAプラットフォームの5システムをカバーし、メインサイトのコードベース合計は353 APIルート / 97データモデル / 3,300件以上の自動テスト。",
    details: [
      {
        title: "統合認証・オープンプラットフォーム（SSO / OIDC）：",
        body: "セルフホスト型OAuth 2.0 / OIDC SSOを構築（公式メインサイトと同一ドメインのAuthorization Server）。authorize / token / userinfo / introspect / revoke / end-sessionおよび.well-knownディスカバリーエンドポイントを実装し、RS256、PKCE、DPoP、リフレッシュトークンのローテーションと再利用検知に対応。scopeとクライアント許可リストの二重チェックでOAuthリソースエンドポイント（会員、ポイント、住所、購入履歴の後付け登録、セキュリティセンターなど）を提供し、@nihplod/sso-sdk / @nihplod/sso-verifyをパッケージ化・公開して5システムが数分で導入可能に。管理者SSOはワンタイムcode + RS256アサーション + TOTP必須 + Step-up、内部サービス間はHMAC-SHA256（method / path / query / timestamp / nonce / bodyHashバインド、nonceリプレイ防止、previousSecretsローテーション）で通信。",
      },
      {
        title: "会員・ポイント・モール体系：",
        body: "4段階の会員制度（REGULAR / SILVER / GOLD / DIAMOND、累計購入額からリアルタイム再計算）とポイント台帳（1元消費 = 1ポイント、6か月有効期限、FIFO消費、冪等付与と照合不変条件）を設計・実装。ポイントモールと交換（在庫 / 購入制限、11状態ステートマシン、アフターサービス / 返品 / 検品 / ポイント返還、SF Express配送追跡、四眼分離）、オフライン購入履歴の後付け登録（非公開証明、申請上限、Excel一括インポート / 取消 / 競合確保）、配送先管理を実装し、内部APIでサブサイトのチェックインポイントとモール同期を連携。",
      },
      {
        title: "運営バックオフィス・コンテンツ体系：",
        body: "商品 / カテゴリー / Journal記事とトピック / 採用 / メディア / 法務文書のバージョン管理 / メール送受信 / OAuthクライアント / サブサイト管理を網羅する運営バックオフィスを構築（Tiptap 3リッチテキスト、下書き / リビジョン / ゴミ箱 / 予約公開、IMAP + SMTP非同期送信と添付スキャンなど）。データベース永続化のレート制限、60以上の定期ジョブ（リースロックと実行ログ）、通知Outbox / Webhook / backchannelの失敗補償とデッドレター管理も整備。",
      },
      {
        title: "セキュリティガバナンス・コンプライアンス：",
        body: "プラットフォームレベルのセキュリティとコンプライアンスを構築：TOTP二要素認証と二段階再バインド / リカバリーコード、重要操作のStep-up、6ロール + 90以上の権限点によるRBACとOwner承認（金額しきい値 / 四眼分離）、監査ハッシュチェーン + 日次アンカー + アーカイブ / 法的保持 / 保持期間クリーンアップ、CSP / CSRF / PoW / ログインレート制限とトークンブラックリスト。法務文書のバージョン管理と同意証跡チェーン、アカウント削除の7日間クーリングオフ、サブサイト横断のデータ削除オーケストレーションを実装。",
      },
      {
        title: "信頼性・マルチシステム連携：",
        body: "Next.js 16 + Prisma 7 + PostgreSQLでマルチインスタンス対応アーキテクチャを構築（Redis cacheHandler、データベースレート制限とブラックリスト、HMAC内部API、Webhook / Outboxリトライ、ヘルスチェックとアラートルーティング）。WeChatミニプログラム2種、公式サイト、肌診断サブサイト、BAプラットフォームのアカウント・会員・ポイント・データ同期を支援。",
      },
    ],
  },
  {
    slug: "ai-skincare-advisor",
    id: "project-ai-advisor",
    name: "NIHPLOD AI 肌診断（smart.nihplod.cn）",
    displayName: "AI 肌診断（smart.nihplod.cn）",
    date: "2026年1月 – 現在",
    owner: "プロダクト・インタラクション・フルスタック開発・デプロイ・運用：独立担当、UIビジュアルデザインは協働",
    logo: "/images/NIHPLOD-logo.svg",
    link: { href: "https://smart.nihplod.cn", label: "smart.nihplod.cn" },
    summary:
      "消費者向けAI肌診断・レポートシステム。アンケートと正面顔の単一撮影による10次元 + 6ゾーンの肌分析、8種類の肌ペルソナプロフィールとパーソナライズ商品プランのマッチング、ReportV3レポート、商品提案、スキンケア日記、トレンドアーカイブを提供。105 APIルート / 27データモデル / 700件以上の自動テスト（肌診断サブサイトのコードベース合計、アドバイザーAI生成APIを含む）。",
    details: [
      {
        title: "AI肌診断・パーソナライズ提案：",
        body: "Qwen3-VL-Plus視覚モデルとQwen / DeepSeekテキストモデルを統合し、アンケート + 正面スキャンによる肌診断を実現（4段階の姿勢ガイドは端末側のみ。正面の単一画像だけをAIに送信し、側面 / あご画像はAIにアップロードせず、分析成功後にローカルキャッシュを削除）。独自ルールエンジンで10次元 + 6ゾーン評価と8種類の肌ペルソナプロフィールを出力し、肌質 / 季節 / 地域 / 妊娠 / 成分禁忌に基づき商品を採点・マッチング。管理画面から推奨ルール、商品禁忌、AI FAQを設定可能。",
      },
      {
        title: "コンバージョン・アトリビューション：",
        body: "モデル連携とコアAPI開発を主導。外部ECリンク（Tmall / Douyin / Xiaohongshu / WeChat Shop）にUTM / pidトラッキングとクリックイベント計測を実装し、サイト内アドバイザーコンテキストとチャネルrefアトリビューションを組み合わせて、測定可能な相談から購入までの経路を構築。29種類のイベントがアンケート、スキャン、レポート、商品クリック、アドバイザー、再診断の導線をカバー。",
      },
      {
        title: "成長・会員運営：",
        body: "4段階の会員肌診断枠を統合（Standard：生涯10回、Silver：基本10回 + 1,000元の購入ごとに20回、Gold / Diamond：回数無制限、すべての有料ランク：1日最大10回）。レポートとプロフィールをログインアカウントに紐付け、スキンケア日記チェックインと連続記録ポイント、28日間の商品フィードバック、シェアポスター（8ペルソナ × 男性/女性）、チャネルrefアトリビューション、登録コンバージョンポップアップを追加。匿名化した集計CSVをブランド白書と市場インサイトに提供。",
      },
      {
        title: "AIコスト・信頼性設計：",
        body: "同時実行制御、サーキットブレーカー、日次・月次のトークン及びコスト予算上限、呼び出しごとの課金記録の永続化（AIUsageLog）、モデルホワイトリストとQwen / DeepSeekのマルチキー相互バックアップフォールバックを備えたAIリクエストキューを設計。冪等リトライと利用枠の事前確保・解放により二重課金を防止。アップロードした顔画像は利用後すぐに削除し、同一画像の結果は10分間キャッシュ。肌プロフィールは90日間のローリング有効期限で再診断を促し、完全レポートは365日間保持。ホット・コールド階層化により最新10件の完全レポートと匿名化したコールド層サマリーを最長3年間保持。",
      },
      {
        title: "データ資産・内部API：",
        body: "HMAC署名 + タイムウィンドウ + nonceリプレイ防止のサーバー間（S2S）APIを設計し、メインサイト、肌診断サブサイト、ミニプログラム間でレポート、スキンケアプロフィール、診断利用量、チェックインデータを同期。AIスキンケアアドバイザーに直近90日のレポート要約、スキンケアプロフィール、商品コンテキストの基礎を提供し、アカウント統合 / 削除時のデータパージを支援。",
      },
      {
        title: "検索・AI 可発見性（SEO / GEO / AEO）：",
        body: "独立した肌診断サイト向けに Organization / WebApplication / FAQPage / Breadcrumb JSON-LD、AI クローラー許可リスト、sitemap、llms.txt / llms-full.txt、10 件の FAQ 回答を整備し、Google / Baidu のサイト認証を完了。",
      },
    ],
  },
  {
    slug: "ai-skincare-consultant",
    id: "project-ai-consultant",
    name: "NIHPLOD AI スキンケアアドバイザー（AI + 有人）",
    date: "2026年8月 – 現在",
    owner: "プロダクト・フルスタック開発・デプロイ・運用：独立担当",
    summary:
      "メインサイトの会話プラットフォームと肌診断サブサイトのAI機能を基盤とするAI / 有人の二重モード・スキンケアアドバイザー。Silver以上の会員はAIアドバイザー、Diamond会員は厳格なFIFO待機付きの専任有人アドバイザーを利用可能。テキスト / 画像メッセージ、1日5枚のAI画像解析枠、商品カード、直近90日のレポート / スキンケアプロフィールのコンテキスト、プロフィール更新（profilePatch）、バージョン管理されたAI同意、カスタマーサービスワークベンチ（引受 / 転送 / クイック返信 / CSAT / SLA）をサポート。旧WeCom AIカスタマーサービス（FastAPI + Redis + DeepSeek、44KBのナレッジベース、49件のゴールデン回帰ケース、370件以上のテスト）を統合して実現。",
  },
  {
    slug: "skin-analysis-miniprogram",
    id: "project-skin-miniprogram",
    name: "NIHPLOD AI 肌診断ミニプログラム（肌智派）",
    date: "2026年10月 – 現在",
    owner: "プロダクト・デザイン・ミニプログラム開発・デプロイ・運用：独立担当",
    summary:
      "肌診断H5のWeChatミニプログラム版：17ページ、4タブ（ホーム / アーカイブ / アドバイザー / マイページ）。WeChat VisionKitと106キーポイントによる正面 / 右 / 左 / あご上げの4段階姿勢ガイドと自動撮影（正面のみAIに送信し、側面 / あご写真は撮影後すぐに削除）。非同期分析ポーリング、Canvas 2Dの10次元レーダーチャートと6ゾーン解説、8種類の肌ペルソナ、肌トレンド曲線とチェックイン、動的スコアポスター、商品フィードバック、AI / 有人アドバイザーチャット、再診断サブスクリプションメッセージに対応。",
  },
  {
    slug: "member-center-miniprogram",
    id: "project-member-miniprogram",
    name: "NIHPLOD 会員センター ミニプログラム",
    date: "2026年10月 – 現在",
    owner: "プロダクト・ミニプログラム開発・デプロイ・運用：独立担当",
    summary:
      "ネイティブTypeScriptの会員センターミニプログラム：19ページ、3タブ（会員 / ポイント / マイページ）。WeChatワンクリックログイン、会員ランクと昇格進捗、ポイント残高と履歴、ポイント交換（requestId冪等 + expectedPoints価格検証）、アドレス帳、SF Express追跡、オフライン購入履歴の後付け登録、セキュリティセンター、アカウント削除を搭載。公式サイトのOAuth 2.0と業務APIに直接接続し、独自バックエンドを持たない。",
  },
  {
    slug: "authorization-verification",
    id: "project-authorization",
    name: "NIHPLOD 認証検証プラットフォーム（BA）",
    date: "2026年4月 – 現在",
    owner: "プロダクト・デザイン・フルスタック開発・デプロイ・運用：独立担当",
    link: { href: "https://ba.nihplod.cn", label: "ba.nihplod.cn" },
    summary:
      "販売店認証管理・偽造防止検証プラットフォーム：Next.js 16 + PostgreSQLネイティブドライバー基盤で、2段階審査ワークフローと証明書状態マシンを実装。サーバー側Canvas + PDFで電子印鑑と動的QRコード付き認証書を合成（SHA-256成果物検証）。公開検証は証明書番号 / 店舗名の3段階マッチングとカメラQRスキャンに対応し、匿名侵害通報と非公開証拠保管、管理者メインサイトSSO + TOTP + Step-up、JWTブラックリスト、append-only監査、通知リトライ / デッドレターキューを備える。",
  },
  {
    slug: "myskin-website",
    id: "project-myskin",
    name: "That's Skin（Myskin.Today）B2Bサイト & Vision Engine",
    date: "2026年1月 – 2026年2月；2026年12月 – 現在",
    owner: "プロダクト・デザイン・フルスタック開発・AIGCビジュアル・デプロイ・運用：独立担当",
    link: { href: "https://myskin.today", label: "myskin.today" },
    summary:
      "AI肌診断プラットフォームThat's SkinのB2BサイトとVision Engine：Next.js 16 + Tailwind CSS v4基盤で、製品機能紹介、API連携 / ホワイトラベル / 戦略提携の3種類のビジネスモデルランディングページ、APIドキュメント、顔アップロード可能な内部解析デモを掲載。提携問い合わせフォームはUpstash Redisで冪等送信、分散レート制限、WeComボット通知を実装。Python FastAPI Vision Engineを追加し、MediaPipe 468キーポイントによる顔の品質ゲート、4領域マスク、赤み / 脂質 / テクスチャ / 毛穴の特徴推定、ヒートマップ、オプションのニキビモデルを提供。元画像はメモリ内のみで処理し保存しない。",
  },
];
