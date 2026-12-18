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
  tocLabel: "Inhalt",
  abstractLabel: "Zusammenfassung",
  diagramCaption: "Systemarchitektur",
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
    date: "Nov. 2025 – heute",
    owner: "Produkt, UX-Interaktion, Full-Stack-Entwicklung, Deployment und Betrieb eigenverantwortlich geleitet (UI-Visuals in Zusammenarbeit)",
    intro:
      "Zu den Websites gehören www.nihplod.cn, smart.nihplod.cn und ba.nihplod.cn; der Stack umfasst Next.js 16, TypeScript, Prisma, PostgreSQL, Redis, OAuth 2.0 / OIDC, DeepSeek-Flash / Qwen und WeChat VisionKit.",
    links: [
      { href: "https://www.nihplod.cn", label: "www.nihplod.cn" },
      { href: "https://smart.nihplod.cn", label: "smart.nihplod.cn" },
      { href: "https://ba.nihplod.cn", label: "ba.nihplod.cn" },
    ],
    logo: "/images/NIHPLOD-logo.svg",
    diagram: true,
    diagramAlt: "Architekturübersicht der digitalen Systeme von Moidas · NIHPLOD: Markenwebsite, Mitgliedercenter-Mini-Programm und Jizhipai AI-Hautanalyse-Mini-Programm sind mit digitaler Plattform und Jizhipai AI-Hautanalyse verbunden; die digitale Plattform umfasst einheitliche Authentifizierung, Mitgliedschaft, Punkte-Shop und Betrieb; der KI-Hautpflegeberater verbindet Website-Gespräche mit den KI-Funktionen der Hautanalyse; die BA-Autorisierungs- und Verifizierungsplattform ist eigenständig an Admin-SSO und Benachrichtigungen angebunden",
    summary:
      "Ein aus 7 Systemen von Grund auf aufgebauter Cluster für das Greater-China-Geschäft der Marke: die digitale Plattform als Fundament, Markenwebsite und zwei Mini-Programme als Touchpoints, Jizhipai AI-Hautanalyse und KI-Hautpflegeberater als intelligente Engines sowie die BA-Plattform für Kanal-Governance; einheitliche Konten und Profildaten verbinden den Kreislauf „Hautanalyse → Pflegeplan → KI- / menschliche Beratung → Wiederkauf“. Hauptseite und Hautanalyse-Codebasen zusammen: 458 API-Routen / 124 Datenmodelle / 4.000+ automatisierte Testfälle.",
    details: [
      {
        title: "Cluster-Architektur & Beziehungen:",
        body: "Die digitale Plattform liefert einheitliche Identität, Mitgliedschaft, Punkte-Shop und Betriebskonsole; Markenwebsite und zwei Mini-Programme sind Touchpoints mit gemeinsamen Konten und Mitgliedschaft; die Hautanalyse-Subsite liefert 10-Dimensionen- + 6-Zonen-Berichte und Produktempfehlungen, während der KI-Hautpflegeberater Gespräche / Nachrichten / Anhänge auf der Hauptseite persistiert und die Subsite KI-Generierung sowie Profilkontext über HMAC-signierte APIs bereitstellt; BA ist ein eigenständiges Geschäftssystem, dessen Admins das Hauptseiten-SSO + TOTP + Step-up wiederverwenden, und übernimmt unabhängig Händlerautorisierung und öffentliche Verifizierung.",
      },
      {
        title: "Markenwebsite (www.nihplod.cn):",
        body: "Markenportal und Produktinhalts-Plattform: Produktpräsentation, Inhaltsstoffe und Wirkung, E-Commerce-Verlinkung (Tmall Global / Douyin / Xiaohongshu / WeChat Shop) sowie Journal-Artikel / Themen / RSS / Weiterleitungen alter Slugs; bietet Einstiege ins Nutzerzentrum (Hautpflegearchiv, Mitgliedschaft, Punkte-Shop, Sicherheitszentrum), Produkte, Preise und Kauf-Links werden zentral in der digitalen Plattform gepflegt; inkl. responsiver Layouts, Lade- / Fehlergrenzen und Framer-Motion-Interaktionen – unterstützt den Online-Handel-Launch sowie Wiederkäufe.",
      },
      {
        title: "Digitale Plattform (SSO / Mitgliedschaft / Punkte-Shop / Betrieb):",
        body: "Einheitliche Identität, vierstufige Mitgliedschaft und Punkte-Shop, 11-stufige Einlösung und After-Sales, Ausgaben-Erfassung, Betriebskonsole sowie Sicherheits-Governance und Audit – für 5 Systeme. SSO basiert auf OAuth 2.0 / OIDC mit RS256, PKCE, DPoP, Refresh-Token-Rotation und Reuse-Erkennung sowie Scope- / Client-Allowlists; RBAC umfasst 6 Rollen / 90+ Berechtigungen mit Vier-Augen-Prinzip, TOTP-2FA, Step-up für sensible Aktionen, Audit-Hash-Kette mit täglichen Ankern, CSP / CSRF / Rate-Limiting; die Betriebskonsole unterstützt versionierte Tiptap-Inhalte, 60+ geplante Jobs sowie Outbox- / Dead-Letter-Wiederholungen. Hauptseiten-Codebasis: 353 API-Routen / 97 Datenmodelle / 3.300+ Tests.",
      },
      {
        title: "Jizhipai AI-Hautanalyse (smart.nihplod.cn):",
        body: "Fragebogen + Multi-Winkel-Gesichtsscan (vorne / links / rechts / Kinn hoch) nutzt DeepSeek-Flash als primäres Vision- und Textmodell (Qwen als Fallback) für die 10-Dimensionen- + 6-Zonen-Analyse, Match mit 8 Haut-Personas und Produktplänen sowie ReportV3-Berichte, Produktempfehlungen, Hautpflegetagebuch und Trendarchiv; unterstützt UTM- / pid-Attribution und 29 Conversion-Events. Gestaffelte Mitgliederquoten: Standard 10 Sitzungen; Silber 10 + 20 pro ¥1.000 Umsatz; Gold / Diamant unbegrenzt; bezahlte Stufen max. 10/Tag. Enthält KI-Anfrage-Warteschlange, Circuit Breaker, tägliche / monatliche Token- und Kostenbudgetgrenzen, Multi-Key-Fallback, 10-Minuten-Cache für identische Bilder sowie Quota-Reservierung / -Freigabe; Berichte / Profile werden über HMAC-APIs synchronisiert, Berichte 365 Tage mit Hot-/Cold-Tiering aufbewahrt. Hautanalyse-Codebasis: 105 API-Routen / 27 Datenmodelle / 700+ Tests.",
      },
      {
        title: "KI-Hautpflegeberater (KI + Mensch):",
        body: "Silber+ Mitglieder erhalten den KI-Berater, Diamant-Mitglieder einen persönlichen Berater mit FIFO-Warteschlange; unterstützt Text- / Bildnachrichten, ein Tageslimit von 5 KI-Bildern, Produktkarten, 90-Tage-Berichts- / Profilkontext, profilePatch-Updates und versionierte KI-Einwilligung. Die Hauptseite persistiert Gespräche / Nachrichten / Anhänge, die Hautanalyse-Subsite übernimmt die KI-Generierung; Bilder werden serverseitig zu WebP komprimiert, privat gespeichert und über kurzlebige signierte URLs ausgeliefert; die Kundenservice-Konsole unterstützt Claim / Transfer / Quick Replies / CSAT / SLA.",
      },
      {
        title: "Jizhipai AI-Hautanalyse-Mini-Programm:",
        body: "17 Seiten in 4 Tabs, mit WeChat VisionKit 106 Keypoints für vierstufige Pose-Führung (vorne / rechts / links / Kinn hoch) und automatische Aufnahme; der Fragebogen unterstützt dependsOn-Bedingungsfragen und Quota-Interception. Komprimierte Gesichtsbilder werden als Base64 übermittelt, asynchrone Analysen alle 3 s bis zu 60 Runden gepollt; Retries verwenden sessionId wieder und serverseitige Reservierung verhindert doppelte Quota-Abzüge. Canvas 2D rendert 10-Dimensionen-Radardiagramm, 6-Zonen-Insights und Hauttrend-Kurve; unterstützt Zertifikatsposter mit dynamischem Score, Verlauf, Trend-Check-ins, Produktfeedback, KI- / Menschen-Berater-Chat sowie Abo-Nachrichten zu Berichtsabschluss / Retest. Integriert den OAuth-Public-Client der Website und die Dual-Backends der Hautanalyse über eine einheitliche Request-Schicht für Token-Injection, Single-Flight-Refresh, 401-Replay und Cache-Bereinigung bei Kontolöschung.",
      },
      {
        title: "Mitgliedercenter-Mini-Programm:",
        body: "19 Seiten in 3 Tabs (Mitgliedschaft / Punkte / Ich): WeChat-One-Click-Login und Telefonnummernbindung, Mitgliedsstufen und Upgrade-Fortschritt, Punkteverlauf der letzten 12 Monate mit Seriennummern, Geschenk-Einlösung (requestId-Idempotenz + expectedPoints-Prüfung), Einlösungsverlauf, Adressbuch, SF-Express-Tracking, Offline-Ausgaben-Erfassung, Sicherheitszentrum (Geräte / Autorisierungen / Login-Verlauf) und Kontolöschung. Direkte Anbindung an OAuth 2.0 und Business-APIs; eine eigene TypeScript-Request-Schicht unterstützt Dual-Tokens, Single-Flight-Refresh, 401-Replay, Klassifizierung von Refresh-Fehlern und erzwungenes Logout. Teilt UnionID / Punkte-Vorteile mit dem Hautanalyse-Mini-Programm und unterstützt bidirektionale Sprünge; die Startseite aggregiert Punkte, Mitgliedskarte, Hautanalyse-Zähler und Hinweise auf ablaufende Punkte und abonniert Versand- / Ausgabenprüfungs-Nachrichten.",
      },
      {
        title: "Autorisierungs- und Verifizierungsplattform (ba.nihplod.cn):",
        body: "Auf Next.js 16 + nativem PostgreSQL-Treiber aufgebaut: zweistufige Zertifikatsprüfung und Zustandsmaschine, serverseitige Canvas- + PDF-Zertifikatserzeugung (E-Siegel / dynamischer QR-Code / SHA-256-Prüfung); öffentliche Verifizierung mit dreistufigem Abgleich nach Zertifikatsnummer / Shop-Name und Kamera-QR-Scan; anonyme Beschwerden wegen Rechtsverletzungen mit privater Nachweisablage, Admin-SSO + TOTP + Step-up, JWT-Blacklist, Append-only-Audit sowie Benachrichtigungs- / Dead-Letter-Warteschlangen.",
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
