import type { Project, ProjectUi } from "./types";

export const ui: ProjectUi = {
  sectionTitle: "프로젝트",
  githubLabel: "GitHub에서 더 보기",
  githubAria: "GitHub에서 더 보기",
  detailsLabel: "상세 보기",
  detailsAriaPrefix: "상세 보기: ",
  moreLabel: "프로젝트 더 보기",
  lessLabel: "접기",
  backLabel: "이력서로 돌아가기",
  personName: "Hongkun Wang",
  reportLabel: "프로젝트 보고서",
  languageLabel: "언어",
  headingsLabel: "제목",
  overviewLabel: "개요",
  detailsSectionLabel: "프로젝트 상세",
  infoLabel: "프로젝트 정보",
  roleLabel: "역할",
  timelineLabel: "기간",
  websiteLabel: "웹사이트",
  stackLabel: "기술 스택",
  printWarning: "본 이력서에는 개인정보가 포함되어 있으며 채용 평가 목적으로만 사용 가능합니다. 무단 저장, 재배포 또는 기타 용도로의 사용을 금합니다.",
};

export const projects: Project[] = [
  {
    slug: "nihplod-website",
    id: "project-website",
    name: "NIHPLOD 브랜드 공식 사이트(nihplod.cn)",
    displayName: "브랜드 공식 사이트",
    date: "2025년 11월 – 현재",
    owner: "제품, UI/UX, 풀스택 개발, 배포 및 운영 독립 담당",
    logo: "/images/NIHPLOD-logo.svg",
    link: { href: "https://nihplod.cn", label: "nihplod.cn" },
    summary:
      "중국 시장을 위한 공식 포털이자 제품 콘텐츠 플랫폼: 상품 전시, 성분과 효능, 외부 전자상거래 연동(티몰 / 더우인 / 샤오홍슈 / 위챗 샵 링크 + GA 이벤트 추적), Journal CMS, 사용자 센터 진입점, SEO / GEO / AEO를 통합해 브랜드의 온라인 판매 론칭과 재구매를 지원.",
    details: [
      {
        title: "브랜드 공식 사이트 & 구매 경험:",
        body: "Next.js 16 + Prisma + PostgreSQL 기반으로 브랜드 포털과 제품 콘텐츠 시스템을 구축: 상품 카탈로그와 상세 페이지(카테고리 노출, 성분 / 효능 / 사용법, 다중 이미지와 관련 아티클), 외부 전자상거래 연동(티몰 글로벌 / 더우인 / 샤오홍슈 / 위챗 샵 링크 및 미니프로그램 단축 링크), 사용자 센터 진입점(프로필 / 피부 아카이브 / 멤버십 / 포인트 샵 / 보안 센터), 전 기기 반응형 레이아웃과 로딩 / 에러 경계; 상품, 가격, 구매 링크는 디지털 플랫폼에서 일원 관리.",
      },
      {
        title: "콘텐츠 & 제품 경험 디자인:",
        body: "제품 기획(PRD)을 독립적으로 작성하고 제품 디자인을 주도; 정보 아키텍처, 인터랙션, UI/UX 디자인을 독립적으로 완성하고 코드로 직접 구현. Framer Motion + View Transitions로 다단계 스킨케어 리추얼 가이드와 몰입형 브랜드 스토리텔링을 구현하고 제품 드로어와 상세 페이지를 연동; Journal 아티클 / 토픽 / RSS / 레거시 슬러그 리다이렉트와 JSON-LD(BlogPosting / CollectionPage / Blog)로 장기 콘텐츠 운영 지원.",
      },
      {
        title: "검색 및 AI 발견 가능성(SEO / GEO / AEO):",
        body: "SEO / GEO / AEO(생성형·답변 엔진 최적화; 동적 sitemap, AI 크롤러 허용 목록 및 Content-Signal, Organization / Product / FAQ / HowTo JSON-LD, llms.txt / llms-full.txt, 제품별 GEO FAQ(최대 20개, 관리자 편집 가능 + 규칙 기반 폴백), Baidu 푸시 / IndexNow) 구현.",
      },
    ],
  },
  {
    slug: "nihplod-sso",
    id: "project-sso",
    name: "NIHPLOD 디지털 플랫폼(SSO / 멤버십 / 포인트 샵 / 운영 백오피스)",
    displayName: "디지털 플랫폼(SSO / 멤버십 / 포인트 샵 / 운영 백오피스)",
    date: "2025년 11월 – 현재",
    owner: "제품, 풀스택 개발, 배포 및 운영 독립 담당",
    logo: "/images/NIHPLOD-logo.svg",
    summary:
      "중화권을 위한 통합 디지털 플랫폼: 통합 인증(OAuth 2.0 / OIDC SSO + 관리자 SSO + 내부 서비스 HMAC 서명 채널), 4단계 멤버십과 포인트 샵(포인트 원장, 11단계 교환 상태 머신과 사후 서비스, 오프라인 구매 보정 / Excel 가져오기 / 대사), 운영 백오피스(상품 / 콘텐츠 / 채용 / 법무 / 메일 / OAuth 클라이언트 / 서브사이트 관리) 및 보안 거버넌스(TOTP / Step-up / Owner 승인 / 감사 해시 체인); 위챗 미니프로그램 2종, 공식 사이트, 피부 측정 서브사이트, BA 플랫폼 등 5개 시스템을 지원하며 메인 사이트 저장소 합계 353 API 라우트 / 97 데이터 모델 / 3,300+ 자동화 테스트 케이스.",
    details: [
      {
        title: "통합 인증 및 오픈 플랫폼(SSO / OIDC):",
        body: "자체 구축 OAuth 2.0 / OIDC SSO(공식 메인 사이트와 동일 도메인에 Authorization Server로 배포), authorize / token / userinfo / introspect / revoke / end-session 및 .well-known 디스커버리 엔드포인트 구현, RS256·PKCE·DPoP·Refresh Token 회전 및 재사용 탐지 지원; scope + 클라이언트 허용 목록 이중 허용 방식의 OAuth 리소스 엔드포인트(멤버십, 포인트, 주소, 구매 보정, 보안 센터 등) 제공; @nihplod/sso-sdk / @nihplod/sso-verify를 패키징·배포해 5개 시스템이 몇 분 내 연동 가능; 관리자 SSO는 일회성 code + RS256 어설션 + TOTP 필수 + Step-up를 사용하고 내부 서비스는 HMAC-SHA256(method / path / query / timestamp / nonce / bodyHash 바인딩, nonce 재전송 방지, previousSecrets 회전)으로 통신.",
      },
      {
        title: "멤버십, 포인트 및 샵 체계:",
        body: "4단계 멤버십(REGULAR / SILVER / GOLD / DIAMOND, 누적 소비 기준 실시간 재계산)과 포인트 원장(1위안 소비 = 1포인트, 6개월 만료, FIFO 소진, 멱등 적립과 대사 불변식) 설계·구현; 포인트 샵과 교환(재고 / 구매 제한, 11단계 상태 머신, 사후 서비스 / 반품 / 검수 / 포인트 환급, 순펑 물류 추적, 상호 견제 분리), 오프라인 구매 보정(비공개 증빙, 대기 상한, Excel 일괄 가져오기 / 취소 / 충돌 점유) 및 배송지 관리 구현, 내부 API로 서브사이트 출석 체크 포인트와 샵 동기화 지원.",
      },
      {
        title: "운영 백오피스 및 콘텐츠 시스템:",
        body: "상품 / 카테고리 / Journal 아티클과 토픽 / 채용 / 미디어 / 법무 문서 버전 관리 / 메일 송수신 / OAuth 클라이언트 / 서브사이트 관리를 아우르는 운영 백오피스 구축(Tiptap 3 리치 텍스트, 초안 / 리비전 / 휴지통 / 예약 발행, IMAP + SMTP 비동기 발송 및 첨부 스캔 등), 데이터베이스 기반 레이트 리미팅, 60+ 예약 작업(임대 잠금 및 실행 로그), 알림 Outbox / 웹훅 / 백채널 재시도와 데드레터 관리.",
      },
      {
        title: "보안 거버넌스 및 컴플라이언스:",
        body: "플랫폼 수준 보안과 컴플라이언스 구축: TOTP 2단계 인증과 2단계 재바인딩 / 복구 코드, 민감 작업 Step-up, 6개 역할 + 90+ 권한의 RBAC와 Owner 승인(금액 기준선 / 상호 견제), 감사 해시 체인 + 일일 앵커 + 아카이브 / 법적 보존 / 보존 기간 정리, CSP / CSRF / 작업 증명 / 로그인 레이트 리미팅과 토큰 블랙리스트; 법무 문서 버전 관리와 동의 증빙 체인, 계정 삭제 7일 냉각기 및 서브사이트 간 데이터 삭제 오케스트레이션.",
      },
      {
        title: "신뢰성 및 다중 시스템 연동:",
        body: "Next.js 16 + Prisma 7 + PostgreSQL 기반 멀티 인스턴스 실행 가능 아키텍처 구축(Redis cacheHandler, 데이터베이스 레이트 리미팅과 블랙리스트, HMAC 내부 API, 웹훅 / Outbox 재시도, 헬스 체크와 알림 라우팅), 위챗 미니프로그램 2종·공식 사이트·피부 측정 서브사이트·BA 플랫폼의 계정, 멤버십, 포인트, 데이터 동기화 지원.",
      },
    ],
  },
  {
    slug: "ai-skincare-advisor",
    id: "project-ai-advisor",
    name: "NIHPLOD AI 피부 측정(smart.nihplod.cn)",
    displayName: "AI 피부 측정(smart.nihplod.cn)",
    date: "2026년 1월 – 현재",
    owner: "제품, 인터랙션, 풀스택 개발, 배포 및 운영 독립 담당, UI 비주얼 디자인 협업",
    logo: "/images/NIHPLOD-logo.svg",
    link: { href: "https://smart.nihplod.cn", label: "smart.nihplod.cn" },
    summary:
      "소비자용 AI 피부 측정·리포트 시스템: 설문 + 정면 얼굴 단일 이미지 스캔으로 10차원 + 6구역 피부 분석을 수행하고 8가지 피부 페르소나 프로필과 개인화 제품 플랜을 매칭하며 ReportV3 리포트, 제품 추천, 스킨케어 일기와 추세 아카이브를 제공; 105 API 라우트 / 27 데이터 모델 / 700+ 자동화 테스트 케이스(피부 측정 서브사이트 저장소 합계, 어드바이저 AI 생성 API 포함).",
    details: [
      {
        title: "AI 피부 측정 및 개인화 추천:",
        body: "Qwen3-VL-Plus 비전 모델과 Qwen / DeepSeek 텍스트 모델을 연동해 「설문 + 정면 스캔」 피부 측정 구현(4단계 자세는 기기 단말 안내용이며, 정면 단일 이미지만 AI에 입력, 측면 / 턱 사진은 AI에 업로드하지 않고 분석 성공 후 로컬 캐시 삭제); 자체 룰 엔진으로 10차원 + 6구역 평가와 8가지 피부 페르소나 프로필을 출력하고 피부 타입 / 계절 / 지역 / 임신 / 성분 금기 기반으로 제품을 점수화·매칭, 관리자 화면에서 추천 규칙, 제품 금기, AI FAQ를 시각적으로 설정 가능.",
      },
      {
        title: "전환 및 어트리뷰션:",
        body: "모델 통합과 핵심 API 개발 주도; 외부 이커머스 링크(티몰 / 더우인 / 샤오홍슈 / 위챗 샵)에 UTM / pid 추적과 클릭 이벤트 계측을 지원하고 사이트 내 어드바이저 컨텍스트 및 채널 ref 어트리뷰션과 결합해 어트리뷰션 가능한 상담 전환 경로 구축; 29종 이벤트가 설문, 스캔, 리포트, 제품 클릭, 어드바이저, 재검사 여정을 커버.",
      },
      {
        title: "성장 및 멤버십 운영:",
        body: "4단계 회원 피부 측정 쿼터 통합(일반: 평생 10회; 실버: 기본 10회 + ¥1,000 소비마다 20회 추가; 골드 / 다이아몬드: 총량 무제한; 모든 유료 등급: 일 최대 10회), 리포트와 프로필을 로그인 계정에 연결; 스킨케어 일기 출석과 연속 출석 포인트, 28일 제품 피드백, 공유 포스터(8 페르소나 × 남/여), 채널 ref 어트리뷰션, 가입 전환 팝업을 추가하고 비식별 집계 CSV 통계를 브랜드 백서와 시장 인사이트에 제공.",
      },
      {
        title: "AI 비용 및 신뢰성 엔지니어링:",
        body: "AI 요청 큐와 동시성 제어, 서킷 브레이커, 일 / 월 토큰 및 비용 예산 상한, 호출별 과금 영속화(AIUsageLog), 모델 화이트리스트와 Qwen / DeepSeek 멀티 키 상호 백업 폴백 설계; 멱등 재시도와 쿼터 예약 / 해제로 중복 과금 방지; 업로드한 얼굴 이미지는 사용 후 즉시 삭제, 동일 이미지 결과는 10분 캐시; 피부 프로필은 90일 롤링 유효기간으로 재검사 안내, 전체 리포트는 365일 보관, 핫 / 콜드 계층화로 최근 10건 전체 리포트와 비식별 콜드 요약을 최대 3년 보관.",
      },
      {
        title: "데이터 자산 및 내부 API:",
        body: "HMAC 서명 + 시간창 + nonce 재전송 방지 서버 간(S2S) API를 설계해 메인 사이트, 피부 측정 서브사이트, 미니프로그램 간 리포트, 피부 프로필, 사용량, 출석 데이터를 동기화; AI 스킨케어 어드바이저에 최근 90일 리포트 요약, 피부 프로필, 제품 컨텍스트 기반을 제공하고 계정 병합 / 삭제 시 데이터 정리를 지원.",
      },
      {
        title: "검색 및 AI 발견 가능성(SEO / GEO / AEO):",
        body: "독립 피부 측정 사이트에 Organization / WebApplication / FAQPage / Breadcrumb JSON-LD, AI 크롤러 허용 목록, sitemap, llms.txt / llms-full.txt, FAQ 10개 답변을 구성하고 Google / Baidu 사이트 인증 완료.",
      },
    ],
  },
  {
    slug: "ai-skincare-consultant",
    id: "project-ai-consultant",
    name: "NIHPLOD AI 스킨케어 어드바이저(AI + 사람)",
    date: "2026년 8월 – 현재",
    owner: "제품, 풀스택 개발, 배포 및 운영 독립 담당",
    summary:
      "메인 사이트 대화 플랫폼과 피부 측정 서브사이트 AI 역량 기반의 AI / 사람 이중 모드 스킨케어 어드바이저: 실버 이상 회원은 AI 어드바이저, 다이아몬드 회원은 엄격한 FIFO 대기의 전담 사람 어드바이저를 제공; 텍스트 / 이미지 메시지, 일일 5장 AI 이미지 해석 쿼터, 제품 카드, 90일 리포트 / 피부 프로필 컨텍스트, 프로필 업데이트(profilePatch), 버전 관리되는 AI 동의, 고객서비스 워크벤치(인수 / 이관 / 빠른 답장 / CSAT / SLA) 지원; 기존 위챗워크 AI 고객서비스(FastAPI + Redis + DeepSeek, 44KB 지식베이스, 49개 골든 회귀 케이스, 370+ 테스트)에서 통합.",
  },
  {
    slug: "skin-analysis-miniprogram",
    id: "project-skin-miniprogram",
    name: "NIHPLOD AI 피부 측정 미니프로그램(肌智派)",
    date: "2026년 10월 – 현재",
    owner: "제품, 디자인, 미니프로그램 개발, 배포 및 운영 독립 담당",
    summary:
      "피부 측정 H5의 위챗 미니프로그램 버전: 17개 페이지, 4개 탭(홈 / 아카이브 / 어드바이저 / 내 정보), 위챗 VisionKit과 106개 키포인트로 정면 / 오른쪽 / 왼쪽 / 턱 들기 4단계 자세 안내와 자동 촬영(정면만 AI 입력, 측면 / 턱 사진은 촬영 즉시 삭제); 비동기 분석 폴링, Canvas 2D 10차원 레이더 차트와 6구역 해석, 8가지 피부 페르소나, 피부 트렌드 곡선과 출석, 동적 점수 포스터, 제품 피드백, AI / 사람 어드바이저 채팅, 재검사 구독 메시지.",
  },
  {
    slug: "member-center-miniprogram",
    id: "project-member-miniprogram",
    name: "NIHPLOD 멤버십 센터 미니프로그램",
    date: "2026년 10월 – 현재",
    owner: "제품, 미니프로그램 개발, 배포 및 운영 독립 담당",
    summary:
      "네이티브 TypeScript 멤버십 센터 미니프로그램: 19개 페이지, 3개 탭(멤버십 / 포인트 / 내 정보), 위챗 원클릭 로그인, 회원 등급과 승급 진행률, 포인트 잔액과 거래 내역, 포인트 교환(requestId 멱등 + expectedPoints 가격 검증), 주소록, 순펑 물류, 오프라인 구매 내역 보정, 보안 센터와 계정 삭제를 포함; 공식 사이트의 OAuth 2.0과 비즈니스 API에 직접 연결하며 자체 백엔드 없음.",
  },
  {
    slug: "authorization-verification",
    id: "project-authorization",
    name: "NIHPLOD 인증 검증 플랫폼(BA)",
    date: "2026년 4월 – 현재",
    owner: "제품, 디자인, 풀스택 개발, 배포 및 운영 독립 담당",
    link: { href: "https://ba.nihplod.cn", label: "ba.nihplod.cn" },
    summary:
      "대리점 인증 관리 및 위조 방지 검증 플랫폼: Next.js 16 + PostgreSQL 네이티브 드라이버 기반, 2단계 심사 워크플로우와 인증서 상태 머신, 서버 측 Canvas + PDF로 전자 도장과 동적 QR 코드가 포함된 인증서 합성(SHA-256 산출물 검증); 공개 검증은 인증서 번호 / 상점명 3단계 매칭과 카메라 QR 스캔을 지원하며, 익명 침해 신고와 비공개 증빙 저장, 관리자 메인 사이트 SSO + TOTP + Step-up, JWT 블랙리스트, append-only 감사, 알림 재시도 / 데드레터 큐를 갖춤.",
  },
  {
    slug: "myskin-website",
    id: "project-myskin",
    name: "That's Skin(Myskin.Today) B2B 웹사이트 & Vision Engine",
    date: "2026년 1월 – 2026년 2월; 2026년 12월 – 현재",
    owner: "제품, 디자인, 풀스택 개발, AIGC 비주얼, 배포 및 운영 독립 담당",
    link: { href: "https://myskin.today", label: "myskin.today" },
    summary:
      "AI 피부 측정 플랫폼 That's Skin의 B2B 웹사이트와 Vision Engine: Next.js 16 + Tailwind CSS v4 기반으로 제품 역량 전시, API 연동 / 화이트 라벨 / 전략 제휴 세 가지 비즈니스 모델 랜딩 페이지, API 문서, 얼굴 업로드가 가능한 내부 분석 데모 제공; 제휴 문의 폼은 Upstash Redis로 멱등 제출, 분산 레이트 리미팅, 위챗워크 봇 알림 구현; Python FastAPI Vision Engine을 추가해 MediaPipe 468개 키포인트로 얼굴 품질 게이트, 4개 영역 마스크, 홍조 / 피지 / 텍스처 / 모공 특징 추정, 히트맵, 선택적 여드름 모델을 제공하며 원본 이미지는 메모리에서만 처리하고 저장하지 않음.",
  },
];
