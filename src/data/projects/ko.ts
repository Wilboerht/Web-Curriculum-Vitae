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
  tocLabel: "목차",
  abstractLabel: "초록",
  diagramCaption: "시스템 아키텍처",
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
    slug: "nihplod-cluster",
    id: "project-nihplod-cluster",
    name: "NIHPLOD 프로젝트 클러스터",
    displayName: "NIHPLOD 프로젝트 클러스터",
    date: "2025년 11월 – 현재",
    owner: "제품, UX 인터랙션, 풀스택 개발, 배포 및 운영 독립 담당 (UI 비주얼 협업)",
    intro:
      "관련 사이트는 www.nihplod.cn, smart.nihplod.cn, ba.nihplod.cn이며, 기술 스택은 Next.js 16, TypeScript, Prisma, PostgreSQL, Redis, OAuth 2.0 / OIDC, DeepSeek-Flash / Qwen, WeChat VisionKit입니다.",
    links: [
      { href: "https://www.nihplod.cn", label: "www.nihplod.cn" },
      { href: "https://smart.nihplod.cn", label: "smart.nihplod.cn" },
      { href: "https://ba.nihplod.cn", label: "ba.nihplod.cn" },
    ],
    logo: "/images/NIHPLOD-logo.svg",
    diagram: true,
    diagramAlt: "Moidas · NIHPLOD 디지털 시스템 아키텍처: 브랜드 공식 사이트, 멤버십 센터 미니프로그램, Jizhipai AI 피부 측정 미니프로그램이 디지털 플랫폼과 Jizhipai AI 피부 측정에 연결; 디지털 플랫폼은 통합 인증, 멤버십, 포인트 샵, 운영 백오피스를 담당; AI 스킨케어 어드바이저는 공식 사이트 대화와 피부 측정 AI 기능을 연결; BA 인증 검증 플랫폼은 관리자 SSO와 알림에 독립적으로 연결",
    summary:
      "브랜드 중화권 사업을 위해 처음부터 구축한 7개 시스템 클러스터: 디지털 플랫폼을 기반으로 공식 사이트와 미니프로그램 2종이 사용자 접점, Jizhipai AI 피부 측정과 AI 스킨케어 어드바이저가 지능형 엔진, BA 플랫폼이 채널 거버넌스를 담당; 통합 계정과 프로필 데이터가 「피부 측정 → 솔루션 → AI / 사람 어드바이저 → 재구매」 전 과정을 연결. 메인 사이트와 피부 측정 코드베이스 합계 458 API 라우트 / 124 데이터 모델 / 4,000+ 자동화 테스트 케이스.",
    details: [
      {
        title: "클러스터 아키텍처 및 관계:",
        body: "디지털 플랫폼이 통합 인증, 멤버십, 포인트 샵, 운영 백오피스를 제공; 브랜드 공식 사이트와 미니프로그램 2종은 동일한 계정과 멤버십을 공유하는 사용자 접점; 피부 측정 서브사이트는 10차원 + 6구역 리포트와 제품 추천을 제공하고, AI 스킨케어 어드바이저는 메인 사이트에서 대화 / 메시지 / 첨부파일을 영속화하며 서브사이트가 HMAC 서명 API로 AI 생성과 프로필 컨텍스트를 제공; BA는 독립 업무 시스템으로 관리자는 메인 사이트 SSO + TOTP + Step-up을 재사용하고 대리점 인증과 공개 검증을 독립 처리.",
      },
      {
        title: "브랜드 공식 사이트(www.nihplod.cn):",
        body: "브랜드 포털이자 제품 콘텐츠 플랫폼: 상품 전시, 성분과 효능, 외부 전자상거래 연동(티몰 글로벌 / 더우인 / 샤오홍슈 / 위챗 샵), Journal 글 / 주제 / RSS / 구 링크 리다이렉트; 사용자 센터 진입점(피부 아카이브, 멤버십, 포인트 샵, 보안 센터) 제공, 상품·가격·구매 링크는 디지털 플랫폼에서 일괄 관리; 반응형 레이아웃, 로딩 / 에러 경계, Framer Motion 인터랙션을 갖추고 온라인 판매 론칭과 재구매 지원.",
      },
      {
        title: "디지털 플랫폼(SSO / 멤버십 / 포인트 샵 / 운영 백오피스):",
        body: "통합 인증, 4단계 멤버십과 포인트 샵, 11단계 교환·사후 서비스, 구매 보정, 운영 백오피스, 보안 거버넌스와 감사로 5개 시스템 지원. SSO는 OAuth 2.0 / OIDC 기반으로 RS256, PKCE, DPoP, Refresh Token 로테이션과 재사용 탐지, Scope / Client 허용 목록을 지원; RBAC는 6개 역할 / 90+ 권한과 상호 견제, TOTP 2단계 인증, 민감 작업 Step-up, 감사 해시 체인과 일일 앵커, CSP / CSRF / 레이트 리미팅을 포함; 운영 백오피스는 Tiptap 콘텐츠 버전 관리, 60+ 예약 작업, Outbox / 데드레터 재시도를 지원. 메인 사이트 코드베이스: 353 API 라우트 / 97 데이터 모델 / 3,300+ 테스트.",
      },
      {
        title: "Jizhipai AI 피부 측정(smart.nihplod.cn):",
        body: "설문 + 다각도 얼굴 스캔(정면 / 좌측 / 우측 / 턱 들기)이 DeepSeek-Flash를 비전·텍스트 우선 모델로 사용하고(Qwen 폴백) 10차원 + 6구역 분석을 수행하며 8가지 피부 페르소나와 제품 플랜을 매칭하며 ReportV3 리포트, 제품 추천, 스킨케어 일기와 추세 아카이브를 제공; UTM / pid 기여도 추적과 29개 전환 이벤트 지원. 회원 쿼터: 스탠다드 10회; 실버 10 + ¥1,000 소비당 20회 추가; 골드 / 다이아몬드 무제한, 유료 회원 일일 최대 10회. AI 요청 큐, 서킷 브레이커, 일 / 월 token·비용 예산 상한, 멀티 키 폴백, 동일 이미지 10분 캐시, 쿼터 예약 / 해제 포함; HMAC API로 리포트 / 프로필 동기화, 리포트는 365일 보관 및 핫 / 콜드 계층화. 피부 측정 코드베이스: 105 API 라우트 / 27 데이터 모델 / 700+ 테스트.",
      },
      {
        title: "AI 스킨케어 어드바이저(AI + 사람):",
        body: "실버 이상 회원은 AI 어드바이저, 다이아몬드 회원은 FIFO 대기의 전담 사람 어드바이저를 제공; 텍스트 / 이미지 메시지, 일일 5장 AI 이미지 해석 쿼터, 제품 카드, 90일 리포트 / 프로필 컨텍스트, profilePatch 업데이트, 버전화된 AI 동의 지원. 메인 사이트가 대화 / 메시지 / 첨부파일을 영속화하고 피부 측정 서브사이트가 AI 생성을 담당; 이미지는 서버에서 WebP로 압축해 비공개 저장하고 단기 서명 URL로 제공; 고객서비스 워크벤치는 claim / transfer / quick replies / CSAT / SLA 지원.",
      },
      {
        title: "Jizhipai AI 피부 측정 미니프로그램:",
        body: "17개 페이지(4개 탭), 위챗 VisionKit 106개 키포인트로 정면 / 우측 / 좌측 / 턱 들기 4단계 자세 안내와 자동 촬영; 설문은 dependsOn 조건 질문과 쿼터 차단 지원. 압축 얼굴 이미지를 base64로 제출하고 비동기 분석은 3초마다 최대 60회 폴링; 재시도 시 sessionId를 재사용하며 서버 측 예약으로 중복 쿼터 차감 방지. Canvas 2D로 10차원 레이더 차트, 6구역 인사이트, 피부 추세 곡선을 렌더링하고 동적 점수 인증서 포스터, 히스토리, 트렌드 출석, 제품 피드백, AI / 사람 어드바이저 채팅, 리포트 완료 / 재검사 구독 메시지 지원. 공식 사이트 OAuth 공개 클라이언트와 피부 측정 서브사이트 듀얼 백엔드를 통합 요청 계층으로 연결해 Token 주입, 단일 비행 갱신, 401 재전송, 계정 삭제 시 캐시 정리를 처리.",
      },
      {
        title: "멤버십 센터 미니프로그램:",
        body: "19개 페이지(3개 탭: 멤버십 / 포인트 / 마이): 위챗 원클릭 로그인과 휴대폰 번호 바인딩, 회원 등급과 승급 진행률, 최근 1년 포인트 내역(일련번호 포함), 포인트 교환(requestId 멱등 + expectedPoints 검증), 교환 내역, 주소록, 순펑 물류, 오프라인 구매 보정, 보안 센터(기기 / 권한 / 로그인 기록), 계정 삭제. 공식 OAuth 2.0과 비즈니스 API에 직접 연결하고 자체 TypeScript 요청 계층으로 듀얼 토큰, 단일 비행 갱신, 401 재전송, 갱신 실패 분류, 강제 로그아웃을 지원; 피부 측정 미니프로그램과 UnionID / 포인트 혜택을 공유하며 양방향 점프 지원, 홈에서 포인트·멤버십 카드·피부 측정 횟수·만료 예정 포인트 알림을 집계하고 배송 / 구매 보정 심사 구독 메시지 지원.",
      },
      {
        title: "인증 검증 플랫폼(ba.nihplod.cn):",
        body: "Next.js 16 + 네이티브 PostgreSQL 드라이버 기반 인증 검증 플랫폼: 인증서 2단계 심사와 상태 머신, 서버 측 Canvas + PDF 인증서 합성(전자 도장 / 동적 QR / SHA-256 검증); 공개 검증은 인증서 번호 / 매장명 3단계 매칭과 카메라 QR 스캔 지원; 익명 권리 침해 신고와 비공개 증빙 저장, 관리자 SSO + TOTP + Step-up, JWT 블랙리스트, append-only 감사, 알림 재시도 / 데드레터 큐.",
      },
    ],
  },
  {
    slug: "thats-skin-website",
    id: "project-thats-skin",
    name: "That's Skin 웹사이트",
    date: "2026년 1월 – 2026년 2월; 2026년 12월 – 현재",
    owner: "제품, 디자인, 풀스택 개발, AIGC 비주얼, 배포 및 운영 독립 담당",
    link: { href: "https://www.thats.skin/", label: "www.thats.skin" },
    summary:
      "That's Skin 웹사이트: Next.js 16 + Tailwind v4로 제품 전시, API 문서, 내부 분석 데모를 구성하고 FastAPI + MediaPipe 기반 Vision Engine(얼굴 품질 검사, 4개 영역 특징 추정, 히트맵, 선택적 여드름 모델, 원본 이미지는 메모리에서만 처리)을 통합; 문의 폼은 Upstash Redis 멱등 / 레이트 리미팅과 위챗워크 봇 알림을 연동.",
  },
  {
    slug: "codata",
    id: "project-codata",
    name: "Co-data 크리에이터 협업 관리 플랫폼",
    date: "2026년 11월 – 현재",
    owner: "제품, 디자인, 풀스택 개발, 배포 및 운영 독립 담당",
    summary:
      "그룹 사업을 위한 크리에이터 협업 관리 플랫폼: 다양한 데이터 획득 채널과 연동해 크리에이터 검색, 리드 등록 및 계정 검증, 수동 검토, 협업 후속 관리와 이메일 커뮤니케이션 흐름을 연결; 작업 스케줄링, 장애 조치 및 비용 추적, 템플릿과 발송 정책, 원클릭 수신 거부와 차단 목록, 역할 기반 권한 및 감사 로그 지원. React 19 + TypeScript + Tailwind CSS v4 프런트엔드, FastAPI + SQLite(WAL + FTS5) 백엔드.",
  },
  {
    slug: "lingangjh-website",
    id: "project-lingangjh",
    name: "Lingang Jinghong 기업 웹사이트",
    date: "2025년 7월 – 2025년 9월",
    owner: "제품, 디자인, UI 에셋, 풀스택 개발 독립 담당",
    link: { href: "https://www.lingangjh.com", label: "www.lingangjh.com" },
    summary:
      "보안 산업을 위한 기업 웹사이트 및 콘텐츠 관리 시스템: Next.js 15(App Router) + React 19 + TypeScript + Tailwind CSS로 홈페이지, 제품 센터, 솔루션, 서비스 지원, 회사 소개, 채용을 구축하고 CMS 백오피스에서 콘텐츠, 채용, 미디어 리소스, 관리자 권한, SEO 설정을 관리; SQLite + Prisma + NextAuth.js를 사용하며 반응형 레이아웃, SEO, WCAG 접근성을 지원하고 Docker + Nginx 배포 구성을 포함, 첫 화면 로딩 1.5초 미만.",
  },
];
