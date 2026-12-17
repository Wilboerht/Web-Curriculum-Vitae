import type { Project, ProjectUi } from "./types";

export const ui: ProjectUi = {
  sectionTitle: "Projekte",
  githubLabel: "Mehr auf GitHub ansehen",
  githubAria: "Mehr auf GitHub ansehen",
  detailsLabel: "Details ansehen",
  detailsAriaPrefix: "Details ansehen: ",
  moreLabel: "Weitere Projekte anzeigen",
  lessLabel: "Weniger anzeigen",
  backLabel: "Zurück zum Lebenslauf",
  personName: "Hongkun Wang",
  reportLabel: "Projektbericht",
  languageLabel: "Sprache",
  headingsLabel: "Überschriften",
  overviewLabel: "Überblick",
  detailsSectionLabel: "Projektdetails",
  infoLabel: "Projektinformationen",
  roleLabel: "Rolle",
  timelineLabel: "Zeitraum",
  websiteLabel: "Website",
  stackLabel: "Tech-Stack",
  printWarning: "Dieser Lebenslauf enthält persönliche Daten und ist ausschließlich für die Bewertung im Rahmen von Einstellungsverfahren bestimmt. Unbefugte Speicherung, Weitergabe oder sonstige Nutzung ist untersagt.",
};

export const projects: Project[] = [
  {
    slug: "nihplod-cluster",
    id: "project-nihplod-cluster",
    name: "NIHPLOD Projekt-Cluster",
    displayName: "NIHPLOD Projekt-Cluster",
    date: "Okt. 2025 – heute",
    owner: "Produkt, Design, Full-Stack-Entwicklung, Deployment und Betrieb eigenverantwortlich geleitet",
    links: [
      { href: "https://www.nihplod.cn", label: "www.nihplod.cn" },
      { href: "https://smart.nihplod.cn", label: "smart.nihplod.cn" },
      { href: "https://ba.nihplod.cn", label: "ba.nihplod.cn" },
    ],
    logo: "/images/NIHPLOD-logo.svg",
    diagram: true,
    diagramAlt: "Architekturübersicht der digitalen Systeme von Moidas · NIHPLOD: Markenwebsite, Mitgliedercenter-Mini-Programm und KI-Hautanalyse-Mini-Programm sind mit digitaler Plattform und KI-Hautanalyse verbunden; die digitale Plattform umfasst einheitliche Authentifizierung, Mitgliedschaft, Punkte-Shop und Betrieb; der KI-Hautpflegeberater verbindet Website-Gespräche mit den KI-Funktionen der Hautanalyse; die BA-Autorisierungs- und Verifizierungsplattform ist eigenständig an Admin-SSO und Benachrichtigungen angebunden",
    summary:
      "Ein aus 7 Systemen von Grund auf aufgebauter Cluster für das Greater-China-Geschäft der Marke: die digitale Plattform als Fundament, Markenwebsite und zwei Mini-Programme als Touchpoints, KI-Hautanalyse und KI-Hautpflegeberater als intelligente Engines sowie die BA-Plattform für Kanal-Governance; einheitliche Konten und Profildaten verbinden den Kreislauf „Hautanalyse → Pflegeplan → KI- / menschliche Beratung → Wiederkauf“. Hauptseite und Hautanalyse-Codebasen zusammen: 458 API-Routen / 124 Datenmodelle / 4.000+ automatisierte Testfälle.",
    details: [
      {
        title: "Cluster-Architektur & Beziehungen:",
        body: "Die digitale Plattform liefert einheitliche Identität, Mitgliedschaft, Punkte-Shop und Betriebskonsole; Markenwebsite und zwei Mini-Programme sind Touchpoints mit gemeinsamen Konten und Mitgliedschaft; die Hautanalyse-Subsite liefert 10-Dimensionen- + 6-Zonen-Berichte und Produktempfehlungen, während der KI-Hautpflegeberater Gesprächsplattform der Hauptseite und KI-Funktionen der Subsite über HMAC-signierte APIs verbindet; die BA-Plattform übernimmt unabhängig Händlerautorisierung und öffentliche Verifizierung.",
      },
      {
        title: "Markenwebsite (www.nihplod.cn):",
        body: "Markenportal und Produktinhalts-Plattform: Produktpräsentation, Inhaltsstoffe und Wirkung, E-Commerce-Verlinkung und Journal-Inhalte – unterstützt den Online-Handel von Grund auf sowie Wiederkäufe.",
      },
      {
        title: "Digitale Plattform (SSO / Mitgliedschaft / Punkte-Shop / Betrieb):",
        body: "Einheitliche Identität, vierstufige Mitgliedschaft und Punkte-Shop, 11-stufige Einlösung und After-Sales, Ausgaben-Erfassung und Betriebskonsole, Sicherheits-Governance und Audit – für 5 Systeme. Hauptseiten-Codebasis: 353 API-Routen / 97 Datenmodelle / 3.300+ Tests.",
      },
      {
        title: "KI-Hautanalyse (smart.nihplod.cn):",
        body: "Fragebogen + Multi-Winkel-Gesichtsscan für 10-Dimensionen- + 6-Zonen-Analyse, Match mit 8 Haut-Personas und Produktplänen sowie ReportV3-Berichte, Produktempfehlungen, Hautpflegetagebuch und Trendarchiv. Enthält eine KI-Anfrage-Warteschlange, Circuit Breaker, tägliche / monatliche Token- und Kostenbudgetgrenzen sowie Multi-Key-Fallback. Hautanalyse-Codebasis: 105 API-Routen / 27 Datenmodelle / 700+ Tests.",
      },
      {
        title: "KI-Hautpflegeberater (KI + Mensch):",
        body: "Silber+ Mitglieder erhalten den KI-Berater, Diamant-Mitglieder einen persönlichen Berater mit FIFO-Warteschlange; unterstützt Text- / Bildnachrichten, ein Tageslimit von 5 KI-Bildern, Produktkarten, 90-Tage-Berichts- / Profilkontext und eine Kundenservice-Konsole.",
      },
      {
        title: "KI-Hautanalyse-Mini-Programm (Jizhipai):",
        body: "17 Seiten in 4 Tabs, mit WeChat VisionKit 106 Keypoints für vierstufige Multi-Winkel-Pose-Führung und automatische Aufnahme; unterstützt asynchrone Analyse, 10-Dimensionen-Radardiagramm, Trend-Check-ins, Zertifikatsposter, Produktfeedback und Berater-Chat.",
      },
      {
        title: "Mitgliedercenter-Mini-Programm:",
        body: "19 Seiten in 3 Tabs: WeChat-One-Click-Login, Mitgliedsstufen, Punkteverlauf, Geschenk-Einlösung (requestId-Idempotenz + expectedPoints-Prüfung), Adressbuch, SF-Express-Tracking, Ausgaben-Erfassung, Sicherheitszentrum und Kontolöschung; direkte Anbindung an OAuth 2.0 und Business-APIs.",
      },
      {
        title: "Autorisierungs- und Verifizierungsplattform (BA):",
        body: "Zweistufige Zertifikatsprüfung und Zustandsmaschine, serverseitige Canvas- + PDF-Zertifikatserzeugung (Siegel / QR-Code / SHA-256-Prüfung), öffentliche Verifizierung und QR-Scan, anonyme Meldungen mit privaten Nachweisen, Admin-SSO + TOTP + Step-up, Append-only-Audit und Benachrichtigungs- / Dead-Letter-Warteschlangen.",
      },
    ],
  },
  {
    slug: "thats-skin-website",
    id: "project-thats-skin",
    name: "That's Skin Website",
    date: "Jan. 2026 – Feb. 2026; Dez. 2026 – heute",
    owner: "Produkt, Design, Full-Stack-Entwicklung, AIGC-Visuals, Deployment und Betrieb eigenverantwortlich geleitet",
    link: { href: "https://www.thats.skin/", label: "www.thats.skin" },
    summary:
      "That's Skin Website: Next.js 16 + Tailwind v4 für Produktpräsentation, API-Doku und interne Analyse-Demo, mit integrierter FastAPI- + MediaPipe-Vision-Engine (Gesichtsqualitätsprüfung, Feature-Schätzung in vier Regionen, Heatmaps und optionales Akne-Modell – Bilder werden nur im Speicher verarbeitet); Kontaktformular mit Upstash-Redis-Idempotenz / Rate-Limiting und WeCom-Bot-Benachrichtigungen.",
  },
  {
    slug: "codata",
    id: "project-codata",
    name: "Co-data – Creator-Partnerschaftsplattform",
    date: "Nov. 2026 – heute",
    owner: "Produkt, Design, Full-Stack-Entwicklung, Deployment und Betrieb eigenverantwortlich geleitet",
    summary:
      "Eine Creator-Partnerschaftsplattform für das Geschäft der Gruppe: bindet mehrere Datenbezugskanäle an und verbindet Creator-Suche, Lead-Erfassung und Kontoprüfung, manuelle Prüfung, Partnerschafts-Follow-up sowie E-Mail-Kommunikationsworkflows; mit Job-Scheduling, Failover und Kostenverfolgung, Vorlagen und Versandrichtlinien, Ein-Klick-Abmeldung und Sperrlisten, rollenbasierten Berechtigungen und Audit-Logs. React 19 + TypeScript + Tailwind CSS v4 im Frontend; FastAPI + SQLite (WAL + FTS5) im Backend.",
  },
  {
    slug: "lingangjh-website",
    id: "project-lingangjh",
    name: "Lingang Jinghong Unternehmenswebsite",
    date: "Juli 2025 – Sep. 2025",
    owner: "Produkt, Design, UI-Assets und Full-Stack-Entwicklung eigenverantwortlich geleitet",
    link: { href: "https://www.lingangjh.com", label: "www.lingangjh.com" },
    summary:
      "Unternehmenswebsite und Content-Management-System für die Sicherheitsbranche: entwickelt mit Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS für Startseite, Produktcenter, Lösungen, Service & Support, Über uns und Karriere, inkl. CMS-Backend für Inhalte, Recruiting, Medien, Admin-Berechtigungen und SEO-Einstellungen; nutzt SQLite + Prisma + NextAuth.js, unterstützt responsive Layouts, SEO und WCAG-Barrierefreiheit und enthält eine Docker- + Nginx-Deployment-Konfiguration bei einer First-Screen-Ladezeit unter 1,5 s.",
  },
];
