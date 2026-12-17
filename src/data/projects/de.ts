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
    slug: "nihplod-website",
    id: "project-website",
    name: "NIHPLOD Markenwebsite (nihplod.cn)",
    displayName: "Markenwebsite",
    date: "Nov. 2025 – heute",
    owner: "Produkt, UI/UX, Full-Stack-Entwicklung, Deployment und Betrieb eigenverantwortlich geleitet",
    logo: "/images/NIHPLOD-logo.svg",
    link: { href: "https://nihplod.cn", label: "nihplod.cn" },
    summary:
      "Offizielles Portal und Produktinhalts-Plattform für den China-Markt: verbindet Produktpräsentation, Inhaltsstoffe und Wirkung, Drittanbieter-E-Commerce-Verlinkung (Tmall / Douyin / Xiaohongshu / WeChat Shop + GA-Event-Tracking), Journal-CMS, Nutzercenter-Einstieg und SEO / GEO / AEO; unterstützt den Online-Handel der Marke von Grund auf sowie Wiederkäufe.",
    details: [
      {
        title: "Markenwebsite & Einkaufserlebnis:",
        body: "Markenportal und Produktinhalts-System mit Next.js 16 + Prisma + PostgreSQL aufgebaut: Produktkatalog und Detailseiten (Kategorie-Sichtbarkeit, Inhaltsstoffe / Wirkung / Anwendung, Bildergalerien und verwandte Artikel), Drittanbieter-E-Commerce-Verlinkung (Tmall Global / Douyin / Xiaohongshu / WeChat Shop sowie Mini-Programm-Kurzlinks), Nutzercenter-Einstieg (Profil / Hautpflegearchiv / Mitgliedschaft / Punkte-Shop / Sicherheitszentrum) sowie responsive Layouts mit Lade- / Fehlergrenzen; Produkte, Preise und Kauflinks werden zentral in der digitalen Plattform gepflegt.",
      },
      {
        title: "Inhalts- & Produkterlebnis-Design:",
        body: "Produktdesign eigenverantwortlich übernommen und PRD erstellt; Informationsarchitektur, Interaktion und UI/UX-Design eigenverantwortlich umgesetzt und direkt im Code realisiert. Mehrstufige Hautpflegeritual-Guides und immersives Marken-Storytelling mit Framer Motion + View Transitions umgesetzt, den Produkt-Drawer mit Detailseiten verknüpft sowie Journal-Artikel / Themen / RSS / Legacy-Slug-Redirects mit JSON-LD (BlogPosting / CollectionPage / Blog) für langfristigen Content-Betrieb integriert.",
      },
      {
        title: "Suche & KI-Auffindbarkeit (SEO / GEO / AEO):",
        body: "SEO / GEO / AEO umgesetzt (generative & answer engine optimization; dynamische Sitemap, KI-Crawler-Allowlist & Content-Signal, Organization-/Product-/FAQ-/HowTo-JSON-LD, llms.txt / llms-full.txt, produktspezifische GEO-FAQs (bis zu 20, im Admin-Bereich pflegbar mit regelbasiertem Fallback), Baidu-Push & IndexNow).",
      },
    ],
  },
  {
    slug: "nihplod-sso",
    id: "project-sso",
    name: "NIHPLOD Digitale Plattform (SSO / Mitgliedschaft / Punkte-Shop / Betrieb)",
    displayName: "Digitale Plattform (SSO / Mitgliedschaft / Punkte-Shop / Betrieb)",
    date: "Nov. 2025 – heute",
    owner: "Produkt, Full-Stack-Entwicklung, Deployment und Betrieb eigenverantwortlich geleitet",
    logo: "/images/NIHPLOD-logo.svg",
    summary:
      "Einheitliche digitale Plattform für Greater China: Identität (OAuth 2.0 / OIDC SSO + Admin-SSO + interner HMAC-signierter Kanal), vierstufige Mitgliedschaft und Punkte-Shop (Punktejournal, 11-stufige Einlöse-Zustandsmaschine mit After-Sales, Ausgaben-Erfassung / Excel-Import / Abgleich), Betriebskonsole (Produkte / Inhalte / Karriere / Recht / E-Mail / OAuth-Clients / Subsite-Verwaltung) und Sicherheits-Governance (TOTP / Step-up / Owner-Freigaben / Audit-Hash-Kette); deckt 5 Systeme ab — zwei WeChat-Mini-Programme, die offizielle Website, die Hautanalyse-Subsite und die BA-Plattform; Hauptseiten-Codebasis gesamt: 353 API-Routen / 97 Datenmodelle / 3.300+ automatisierte Testfälle.",
    details: [
      {
        title: "Einheitliche Identität & offene Plattform (SSO / OIDC):",
        body: "Self-hosted OAuth 2.0 / OIDC Single Sign-on aufgebaut (auf derselben Domain wie die Hauptseite als Authorization Server) mit authorize / token / userinfo / introspect / revoke / end-session und .well-known-Discovery-Endpunkten sowie RS256, PKCE, DPoP, Refresh-Token-Rotation und Reuse-Erkennung; stellt OAuth-Ressourcen-Endpunkte (Mitgliedschaft, Punkte, Adressen, Ausgaben-Erfassung, Sicherheitszentrum) mit Scope- und Client-Allowlist-Zugang bereit; @nihplod/sso-sdk / @nihplod/sso-verify verpackt und veröffentlicht für Integration in Minuten über 5 Systeme; Admin-SSO mit Einmal-Code + RS256-Assertion + verpflichtendem TOTP + Step-up, interne Dienste kommunizieren per HMAC-SHA256 (method / path / query / timestamp / nonce / bodyHash-Bindung, Nonce-Anti-Replay, previousSecrets-Rotation).",
      },
      {
        title: "Mitgliedschafts-, Punkte- & Shop-System:",
        body: "Vierstufiges Mitgliedschaftssystem entworfen und umgesetzt (REGULAR / SILVER / GOLD / DIAMOND, Echtzeit-Neuberechnung anhand des kumulierten Umsatzes) sowie das Punktejournal (1 Punkt pro ¥1 Umsatz, 6 Monate Gültigkeit, FIFO-Verbrauch, idempotente Gutschrift und Abgleichs-Invarianten); Punkte-Shop und Einlösung implementiert (Bestand / Kaufgrenzen, 11-stufige Zustandsmaschine, After-Sales / Rücksendung / Prüfung / Punkterstattung, SF-Express-Tracking, Vier-Augen-Trennung), Offline-Ausgaben-Erfassung (private Nachweise, Grenzen für offene Anträge, Excel-Batch-Import / Rücknahme / Konfliktbelegung) und Lieferadressen, mit internen APIs für Check-in-Punkte und Shop-Sync der Subsites.",
      },
      {
        title: "Betriebskonsole & Content-System:",
        body: "Betriebskonsole für Produkte / Kategorien / Journal-Artikel und -Themen / Karriere / Medien / versionierte Rechtsdokumente / E-Mail-Ein- und -Ausgang / OAuth-Clients / Subsite-Verwaltung aufgebaut (Tiptap 3 Rich Text, Entwürfe / Revisionen / Papierkorb / geplante Veröffentlichung, IMAP + SMTP asynchroner Versand und Anhang-Scanning), abgesichert durch datenbankgestütztes Rate-Limiting, 60+ geplante Jobs (Lease-Locks und Ausführungsprotokolle) sowie Notification-Outbox / Webhook / Backchannel-Wiederholung und Dead-Letter-Verwaltung.",
      },
      {
        title: "Sicherheits-Governance & Compliance:",
        body: "Plattformweite Sicherheit und Compliance aufgebaut: TOTP-2FA mit zweiphasigem Neu-Binden / Recovery-Codes, Step-up-Verifizierung für sensible Aktionen, RBAC mit 6 Rollen + 90+ Berechtigungen und Owner-Freigaben (Betragsgrenzen / Vier-Augen-Prinzip), Audit-Hash-Kette + tägliche Anker + Archivierung / Legal Hold / Aufbewahrungsbereinigung, CSP / CSRF / Proof-of-Work / Login-Rate-Limiting und Token-Blacklist; versionierte Rechtsdokumente mit Einwilligungsnachweis-Kette, 7-tägige Kündigungsfrist bei Kontolöschung und orchestrierte Datenlöschung über Subsites.",
      },
      {
        title: "Zuverlässigkeit & Multi-System-Integration:",
        body: "Mehrinstanzfähige Architektur mit Next.js 16 + Prisma 7 + PostgreSQL aufgebaut (Redis cacheHandler, Datenbank-Rate-Limiting und -Blacklist, HMAC-interne APIs, Webhook- / Outbox-Wiederholungen, Health-Checks und Alert-Routing), die Konto-, Mitgliedschafts-, Punkte- und Datensynchronisation über zwei WeChat-Mini-Programme, die offizielle Website, die Hautanalyse-Subsite und die BA-Plattform unterstützt.",
      },
    ],
  },
  {
    slug: "ai-skincare-advisor",
    id: "project-ai-advisor",
    name: "NIHPLOD KI-Hautanalyse (smart.nihplod.cn)",
    displayName: "KI-Hautanalyse (smart.nihplod.cn)",
    date: "Jan. 2026 – heute",
    owner: "Produkt, Interaktion, Full-Stack-Entwicklung, Deployment und Betrieb eigenverantwortlich geleitet, UI-Visualdesign in Zusammenarbeit",
    logo: "/images/NIHPLOD-logo.svg",
    link: { href: "https://smart.nihplod.cn", label: "smart.nihplod.cn" },
    summary:
      "KI-Hautanalyse- und Berichtssystem für Verbraucher: Fragebogen plus einzelner Frontal-Gesichtsscan erzeugt eine 10-Dimensionen- + 6-Zonen-Analyse, ordnet 8 Haut-Persona-Profile und personalisierte Produktpläne zu und liefert ReportV3-Berichte, Produktempfehlungen, Hautpflegetagebuch und Trendarchiv; 105 API-Routen / 27 Datenmodelle / 700+ automatisierte Testfälle (Hautanalyse-Codebasis gesamt, inkl. KI-Generierungs-APIs des Beraters).",
    details: [
      {
        title: "KI-Hautanalyse & personalisierte Empfehlungen:",
        body: "Qwen3-VL-Plus-Vision sowie Qwen- / DeepSeek-Textmodelle für Fragebogen + Frontal-Scan integriert (die vierstufige Pose-Führung ist reine Geräteführung; nur das Frontalbild geht in die KI, Seiten- / Kinnbilder werden nicht hochgeladen und der lokale Cache nach Erfolg gelöscht); eine eigene Regel-Engine liefert 10-Dimensionen- + 6-Zonen-Bewertungen und 8 Haut-Persona-Profile, bewertet und matcht Produkte anhand von Hauttyp / Jahreszeit / Region / Schwangerschaft und Inhaltsstoff-Kontraindikationen, mit im Admin-Bereich konfigurierbaren Empfehlungsregeln, Kontraindikationen und KI-FAQs.",
      },
      {
        title: "Conversion & Attribution:",
        body: "Modellintegration und Entwicklung der Kern-APIs geleitet; E-Commerce-Ausgangslinks (Tmall / Douyin / Xiaohongshu / WeChat Shop) unterstützen UTM-/pid-Tracking und Click-Event-Instrumentierung und bilden zusammen mit dem Berater-Kontext auf der Site und Kanal-ref-Attribution einen attribuierbaren Beratungs-Conversion-Pfad; 29 Event-Typen decken Fragebogen, Scan, Bericht, Produktklicks, Beratung und Retest ab.",
      },
      {
        title: "Wachstum & Mitgliederbetrieb:",
        body: "Vierstufige Hautanalyse-Kontingente integriert (Standard: 10 lebenslange Sitzungen; Silber: Basis 10 + 20 pro ¥1.000 Umsatz; Gold / Diamant: unbegrenzt insgesamt; alle bezahlten Stufen: max. 10/Tag), Berichte und Profile an das angemeldete Konto gebunden; Hautpflegetagebuch-Check-ins mit Serienpunkten, 28-Tage-Produktfeedback, Teilen-Poster (8 Personas × männlich/weiblich), Kanal-ref-Attribution und Registrierungs-Conversion-Popups ergänzt sowie anonymisierte aggregierte CSV-Statistiken für Marken-Whitepaper und Markt-Insights exportiert.",
      },
      {
        title: "KI-Kosten- & Zuverlässigkeits-Engineering:",
        body: "KI-Anfragewarteschlange mit Nebenläufigkeitskontrolle, Circuit Breaker, Tages-/Monatslimits für Tokens und Kosten, persistenter Abrechnung pro Aufruf (AIUsageLog) sowie Modell-Whitelist mit Qwen-/DeepSeek-Multi-Key-Aktiv-Standby-Fallback entworfen; idempotente Wiederholungsversuche und Kontingent-Reservierung / -Freigabe verhindern Doppelbelastungen; hochgeladene Gesichtsbilder werden sofort nach Nutzung gelöscht und identische Bilder 10 Minuten gecacht; Hautprofile haben eine rollierende 90-Tage-Gültigkeit mit Retest-Hinweisen, vollständige Berichte werden 365 Tage aufbewahrt, und die heiß/kalt-Archivierung behält die letzten 10 vollständigen Berichte sowie anonymisierte Cold-Tier-Zusammenfassungen für bis zu 3 Jahre.",
      },
      {
        title: "Datenassets & interne APIs:",
        body: "Server-zu-Server-API mit HMAC-Signaturen, Zeitfenstern und Nonce-Anti-Replay entworfen, um Berichte, Hautpflegeprofile, Nutzung und Check-in-Daten zwischen Hauptseite, Hautanalyse-Subsite und Mini-Programmen zu synchronisieren; stellt 90-Tage-Berichtszusammenfassungen, Profile und Produktkontext für den KI-Hautpflegeberater bereit und unterstützt Konto-Zusammenführung / Löschungsbereinigung.",
      },
      {
        title: "Suche & KI-Auffindbarkeit (SEO / GEO / AEO):",
        body: "Für die eigenständige Hautanalyse-Site Organization-/WebApplication-/FAQPage-/Breadcrumb-JSON-LD, KI-Crawler-Allowlist, Sitemap, llms.txt / llms-full.txt und 10 FAQ-Antworten konfiguriert sowie Google-/Baidu-Site-Verification abgeschlossen.",
      },
    ],
  },
  {
    slug: "ai-skincare-consultant",
    id: "project-ai-consultant",
    name: "NIHPLOD KI-Hautpflegeberater (KI + Mensch)",
    date: "Aug. 2026 – heute",
    owner: "Produkt, Full-Stack-Entwicklung, Deployment und Betrieb eigenverantwortlich geleitet",
    summary:
      "KI- / Mensch-Hautpflegeberater auf Basis der Gesprächsplattform der Hauptseite und der KI-Fähigkeiten der Hautanalyse-Subsite: Silber+ Mitglieder erhalten den KI-Berater, Diamant-Mitglieder einen persönlichen menschlichen Berater mit strenger FIFO-Warteschlange; unterstützt Text- / Bildnachrichten, ein Tageslimit von 5 KI-Bildern, Produktkarten, 90-Tage-Berichts- / Profilkontext, profilePatch-Aktualisierungen, versionierte KI-Einwilligung und eine Kundenservice-Konsole (Übernahme / Transfer / Schnellantworten / CSAT / SLA); hervorgegangen aus dem früheren WeCom-KI-Kundenservice (FastAPI + Redis + DeepSeek, 44KB Wissensbasis, 49 Golden-Regressionfälle, 370+ Tests).",
  },
  {
    slug: "skin-analysis-miniprogram",
    id: "project-skin-miniprogram",
    name: "NIHPLOD KI-Hautanalyse-Mini-Programm (Jizhipai)",
    date: "Okt. 2026 – heute",
    owner: "Produkt, Design, Mini-Programm-Entwicklung, Deployment und Betrieb eigenverantwortlich geleitet",
    summary:
      "WeChat-Mini-Programm-Version des Hautanalyse-Flows: 17 Seiten in 4 Tabs (Start / Archiv / Berater / Ich), mit WeChat VisionKit und 106 Keypoints für vierstufige Pose-Führung (vorne / rechts / links / Kinn hoch) und automatischer Aufnahme (nur das Frontalbild geht in die KI; Seiten- / Kinnfotos werden direkt nach der Aufnahme gelöscht); asynchrone Analyse-Abfragen, Canvas-2D-10-Dimensionen-Radardiagramm und 6-Zonen-Einblicke, 8 Haut-Personas, Hauttrendkurve und Check-ins, dynamisches Score-Poster, Produktfeedback, KI- / Mensch-Berater-Chat und Retest-Abo-Nachrichten.",
  },
  {
    slug: "member-center-miniprogram",
    id: "project-member-miniprogram",
    name: "NIHPLOD Mitgliedercenter-Mini-Programm",
    date: "Okt. 2026 – heute",
    owner: "Produkt, Mini-Programm-Entwicklung, Deployment und Betrieb eigenverantwortlich geleitet",
    summary:
      "19-seitiges Mitgliedercenter-Mini-Programm in nativem TypeScript mit 3 Tabs (Mitgliedschaft / Punkte / Ich): WeChat-One-Click-Login, Mitgliedsstufen und Upgrade-Fortschritt, Punktestand und -verlauf, Geschenk-Einlösung (requestId-Idempotenz + expectedPoints-Preisprüfung), Adressbuch, SF-Express-Tracking, manuelle Erfassung von Offline-Käufen, Sicherheitszentrum und Kontolöschung; direkte Anbindung an OAuth 2.0 und Business-APIs der offiziellen Website ohne eigenes Backend.",
  },
  {
    slug: "authorization-verification",
    id: "project-authorization",
    name: "NIHPLOD Autorisierungs- und Verifizierungsplattform (BA)",
    date: "Apr. 2026 – heute",
    owner: "Produkt, Design, Full-Stack-Entwicklung, Deployment und Betrieb eigenverantwortlich geleitet",
    link: { href: "https://ba.nihplod.cn", label: "ba.nihplod.cn" },
    summary:
      "Händlerautorisierungs- und Fälschungsschutzplattform mit Next.js 16 + nativem PostgreSQL-Treiber: zweistufiger Prüf-Workflow und Zertifikats-Zustandsmaschine, serverseitige Canvas- + PDF-Erzeugung von Autorisierungszertifikaten mit E-Siegel und dynamischem QR-Code (SHA-256-Artefaktprüfung); öffentliche Verifizierung mit Zertifikatsnummer- / Shopnamen-Drei-Stufen-Matching und Kamera-QR-Scan, plus anonyme Verletzungsmeldungen mit privater Beweisspeicherung, Admin-Hauptseiten-SSO + TOTP + Step-up, JWT-Blacklist, Append-only-Audit und Benachrichtigungs-Wiederholungs- / Dead-Letter-Warteschlangen.",
  },
  {
    slug: "myskin-website",
    id: "project-myskin",
    name: "That's Skin (Myskin.Today) B2B-Website & Vision Engine",
    date: "Jan. 2026 – Feb. 2026; Dez. 2026 – heute",
    owner: "Produkt, Design, Full-Stack-Entwicklung, AIGC-Visuals, Deployment und Betrieb eigenverantwortlich geleitet",
    link: { href: "https://myskin.today", label: "myskin.today" },
    summary:
      "That's Skin B2B-Website und Vision Engine für die KI-Hautanalyseplattform: mit Next.js 16 + Tailwind CSS v4 umgesetzt, mit Produktpräsentation, drei Landingpages für Geschäftsmodelle (API-Integration / White-Label / strategische Partnerschaft), API-Dokumentation und interner Demo mit Gesichts-Upload; Partnerschaftsanfragen nutzen Upstash Redis für idempotente Übermittlung, verteiltes Rate-Limiting und WeCom-Bot-Benachrichtigungen; neu hinzugekommen ist eine Python-FastAPI-Vision-Engine mit MediaPipe 468 Landmarks für Gesichtsqualitäts-Gating, vier Regionsmasken und Schätzung von Rötung / Öligkeit / Textur / Poren, Heatmap-Overlays und optionalem Akne-Modell, wobei Bilder nur im Speicher verarbeitet und nie gespeichert werden.",
  },
];
