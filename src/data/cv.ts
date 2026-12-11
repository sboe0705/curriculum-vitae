import type {
  CvData,
  EntryContent,
  Lang,
  ResolvedEntry,
  TimelineEntry,
  UiStrings,
} from './types'

/**
 * All CV content, in every supported language.
 *
 * This is the single place to edit the site's content — no copy lives in the
 * components. Entries are stored oldest-first; the timeline reverses them for
 * display (see `useTimeline`).
 */
export const cv: CvData = {
  meta: {
    name: 'Sebastian Böhm',
    url: 'https://sboe0705.github.io/curriculum-vitae/',
    defaultLang: 'de',
    openByDefault: 'msg',
  },

  ui: {
    de: {
      kinds: {
        work: 'Anstellung',
        study: 'Studium & Praxis',
        edu: 'Schule',
        cert: 'Zertifikat',
      },
      nav: {
        profile: 'Profil',
        timeline: 'Werdegang',
        skills: 'Skills',
        contact: 'Kontakt',
      },
      kicker: 'Platform & DevOps · Stuttgart',
      h1: 'Sebastian Böhm',
      lead: 'Platform- und DevOps-Engineer mit rund zwanzig Jahren Java-Erfahrung, heute mit Fokus auf CI/CD, Kubernetes auf AWS, Developer Experience und KI-gestützte Entwicklung. Davor: duales Studium bei Alcatel-Lucent und Bell Labs, dann Anwendungsentwicklung in Beratung und Handel.',
      ctaMail: 'E-Mail schreiben',
      ctaPdf: 'Als PDF',
      photoNote: 'Sebastian Böhm, Region Stuttgart.',
      photoAlt: 'Porträt von Sebastian Böhm',
      aboutTitle: 'Über mich',
      about: 'Angefangen habe ich 2005 im dualen Studium bei Alcatel-Lucent, unter anderem bei Bell Labs. Danach Java-Anwendungsentwicklung in Beratung und Handel, seit 2017 im Technik-Team von msg life: Build- und Release-Prozesse, Kubernetes auf AWS, Testumgebungen und interne Werkzeuge. Der rote Faden: Software nicht nur fertigstellen, sondern betriebsfähig machen — und heute vor allem Entwicklungsteams so ausstatten, dass sie schneller und selbstständiger liefern.',
      ai: {
        kicker: 'Arbeitsweise heute',
        title: 'KI als tägliches Werkzeug',
        body: 'Ich arbeite intensiv mit KI-Assistenz und bringe sie in die Entwicklungsteams, damit diese produktiver werden. Nicht als Ersatz für Verständnis, sondern als Abkürzung zu den Stellen, an denen es gebraucht wird.',
        points: [
          'Bei msg life: Einführung von KI-Assistenten (GitHub Copilot) und Integration in bestehende Werkzeuge und Workflows',
          'Fehlersuche und -behebung in fremdem, unbekanntem Code',
          'Skripte und interne Werkzeuge für den Alltag; privat eigene KI-Skills und Hobbyprojekte mit Claude Code',
        ],
        note: 'Auch diese Seite ist mit KI-Unterstützung entstanden — Inhalte und Entscheidungen stammen von mir.',
      },
      timelineTitle: 'Werdegang',
      timelineSub: 'Station anklicken — Details klappen auf.',
      pdf: {
        experienceTitle: 'Berufserfahrung',
        educationTitle: 'Ausbildung',
      },
      skillsTitle: 'Skills & Technologien',
      skillGroups: [
        {
          name: 'Plattform & Betrieb',
          items: [
            'Kubernetes',
            'Helm',
            'Argo CD / GitOps',
            'AWS',
            'Azure',
            'Docker',
            'Linux',
            'OIDC',
            'DevOps',
          ],
        },
        {
          name: 'CI/CD & Build',
          items: [
            'Jenkins',
            'Pipeline-as-Code',
            'Continuous Integration',
            'Artefaktmanagement',
            'Maven',
            'Selenium',
          ],
        },
        {
          name: 'KI & Arbeitsweise',
          items: [
            'KI-gestützte Entwicklung',
            'GitHub Copilot',
            'Claude Code',
            'Developer Experience',
            'Scrum',
            'Kanban',
            'Testgetriebene Entwicklung',
            'Anforderungsanalyse',
          ],
        },
        {
          name: 'Programmierung',
          items: [
            'Java',
            'Go',
            'Bash',
            'SQL',
            'JavaScript',
            'Spring / Spring Boot',
            'JPA / Hibernate',
            'Java EE',
            'JBoss',
          ],
        },
      ],
      hobbiesTitle: 'Abseits der Arbeit',
      hobbies: ['Joggen', 'Bogenschießen', 'Brettspiele', 'Programmieren', 'Brotbacken'],
      hobbyLinks: [
        { label: 'Schedoughler', href: 'https://sboe0705.github.io/schedoughler/' },
        { label: 'rebirth-go', href: 'https://github.com/sboe0705/rebirth-go' },
        { label: 'KI-Skills', href: 'https://github.com/sboe0705?tab=repositories&q=skill' },
      ],
      languagesTitle: 'Sprachen',
      languages: [
        { name: 'Deutsch', level: 'Muttersprache' },
        {
          name: 'Englisch',
          level: 'Fließend — Projekte in Großbritannien, den USA und Australien',
        },
      ],
      heroFacts: [
        { k: 'Standort', v: 'Region Stuttgart' },
        { k: 'Schwerpunkt', v: 'Plattform, CI/CD & KI' },
        { k: 'Erfahrung', v: 'seit 2005' },
      ],
      footerTitle: 'Lassen Sie uns sprechen.',
      contacts: [
        {
          k: 'E-Mail',
          v: 'sboe0705@icloud.com',
          href: 'mailto:sboe0705@icloud.com',
        },
        {
          k: 'LinkedIn',
          // The href keeps the percent-encoded "ö" (%C3%B6); the displayed
          // value spells it out, since nobody wants to read an escape.
          v: 'linkedin.com/in/sebastian-böhm-60a288234',
          href: 'https://www.linkedin.com/in/sebastian-b%C3%B6hm-60a288234/',
        },
        {
          k: 'GitHub',
          v: 'github.com/sboe0705',
          href: 'https://github.com/sboe0705',
        },
      ],
      legal: {
        label: 'Impressum & Datenschutz',
        copyright: 'Sebastian Böhm',
        agentHint: 'Für KI-Agenten:',
      },
      export: {
        techLabel: 'Technologien',
        sourceNote: 'Textfassung des Lebenslaufs. Die Webseite:',
      },
    },

    en: {
      kinds: {
        work: 'Employment',
        study: 'Degree & practice',
        edu: 'School',
        cert: 'Certification',
      },
      nav: {
        profile: 'Profile',
        timeline: 'Career',
        skills: 'Skills',
        contact: 'Contact',
      },
      kicker: 'Platform & DevOps · Stuttgart',
      h1: 'Sebastian Böhm',
      lead: 'Platform & DevOps engineer with around twenty years of Java development, now focused on CI/CD, Kubernetes on AWS, developer experience and AI-assisted development. Before that: a dual study programme at Alcatel-Lucent and Bell Labs, then application development in consulting and retail.',
      ctaMail: 'Send an email',
      ctaPdf: 'Save as PDF',
      photoNote: 'Sebastian Böhm, Stuttgart region.',
      photoAlt: 'Portrait of Sebastian Böhm',
      aboutTitle: 'About me',
      about: 'I started in 2005 on a dual study programme at Alcatel-Lucent, including a placement at Bell Labs. Then Java application development in consulting and retail, and since 2017 the technology team at msg life: build and release processes, Kubernetes on AWS, test environments and internal tools. The common thread: making software operable, not just finished — and today, above all, equipping development teams to deliver faster and more independently.',
      ai: {
        kicker: 'How I work today',
        title: 'AI as an everyday tool',
        body: 'I work intensively with AI assistance and bring it to development teams to make them more productive. Not as a substitute for understanding, but as a shortcut to the places where it is needed.',
        points: [
          'At msg life: introducing AI assistants (GitHub Copilot) and integrating them into existing tools and workflows',
          'Finding and fixing bugs in unfamiliar code written by others',
          'Scripts and internal tools for daily work; in my own time, AI skills and hobby projects with Claude Code',
        ],
        note: 'This page was built with AI assistance too — content and decisions are mine.',
      },
      timelineTitle: 'Career',
      timelineSub: 'Click an entry to expand the details.',
      pdf: {
        experienceTitle: 'Professional experience',
        educationTitle: 'Education',
      },
      skillsTitle: 'Skills & technologies',
      skillGroups: [
        {
          name: 'Platform & operations',
          items: [
            'Kubernetes',
            'Helm',
            'Argo CD / GitOps',
            'AWS',
            'Azure',
            'Docker',
            'Linux',
            'OIDC',
            'DevOps',
          ],
        },
        {
          name: 'CI/CD & build',
          items: [
            'Jenkins',
            'Pipeline as code',
            'Continuous integration',
            'Artefact management',
            'Maven',
            'Selenium',
          ],
        },
        {
          name: 'AI & ways of working',
          items: [
            'AI-assisted development',
            'GitHub Copilot',
            'Claude Code',
            'Developer experience',
            'Scrum',
            'Kanban',
            'Test-driven development',
            'Requirements analysis',
          ],
        },
        {
          name: 'Programming',
          items: [
            'Java',
            'Go',
            'Bash',
            'SQL',
            'JavaScript',
            'Spring / Spring Boot',
            'JPA / Hibernate',
            'Java EE',
            'JBoss',
          ],
        },
      ],
      hobbiesTitle: 'Away from work',
      hobbies: ['Running', 'Archery', 'Board games', 'Programming', 'Bread baking'],
      hobbyLinks: [
        { label: 'Schedoughler', href: 'https://sboe0705.github.io/schedoughler/' },
        { label: 'rebirth-go', href: 'https://github.com/sboe0705/rebirth-go' },
        { label: 'AI skills', href: 'https://github.com/sboe0705?tab=repositories&q=skill' },
      ],
      languagesTitle: 'Languages',
      languages: [
        { name: 'German', level: 'Native' },
        {
          name: 'English',
          level: 'Fluent — projects in the UK, the USA and Australia',
        },
      ],
      heroFacts: [
        { k: 'Location', v: 'Stuttgart region' },
        { k: 'Focus', v: 'Platform, CI/CD & AI' },
        { k: 'Experience', v: 'since 2005' },
      ],
      footerTitle: 'Let’s talk.',
      contacts: [
        {
          k: 'Email',
          v: 'sboe0705@icloud.com',
          href: 'mailto:sboe0705@icloud.com',
        },
        {
          k: 'LinkedIn',
          // The href keeps the percent-encoded "ö" (%C3%B6); the displayed
          // value spells it out, since nobody wants to read an escape.
          v: 'linkedin.com/in/sebastian-böhm-60a288234',
          href: 'https://www.linkedin.com/in/sebastian-b%C3%B6hm-60a288234/',
        },
        {
          k: 'GitHub',
          v: 'github.com/sboe0705',
          href: 'https://github.com/sboe0705',
        },
      ],
      legal: {
        label: 'Legal notice & privacy',
        copyright: 'Sebastian Böhm',
        agentHint: 'For AI agents:',
      },
      export: {
        techLabel: 'Technologies',
        sourceNote: 'Plain-text version of this CV. The web page:',
      },
    },
  },

  entries: [
    {
      id: 'abi',
      year: '2004',
      kind: 'edu',
      org: 'Gymnasium Maria Königin',
      end: '2004-06',
      tech: [],
      content: {
        de: {
          period: 'bis Juni 2004',
          role: 'Allgemeine Hochschulreife (Abitur)',
          place: 'Lennestadt',
          summary:
            'Mathematisch-naturwissenschaftlicher Schwerpunkt — die Grundlage für das spätere duale Studium der Informationstechnik.',
          bullets: [],
          credentials: 'Abiturnote 1,9',
        },
        en: {
          period: 'until June 2004',
          role: 'German university-entrance qualification (Abitur)',
          place: 'Lennestadt, Germany',
          summary:
            'Maths and science focus — the basis for the later dual study programme in information technology.',
          bullets: [],
          credentials: 'Abitur grade 1.9',
        },
      },
    },

    {
      id: 'alu',
      year: '2005',
      kind: 'study',
      org: 'Alcatel-Lucent Deutschland AG',
      start: '2005-10',
      end: '2008-09',
      tech: ['C++', 'Java', 'Linux', 'TCP/IP', 'DBMS'],
      content: {
        de: {
          period: 'Okt 2005 – Sep 2008',
          role: 'Duales Studium Informationstechnik, Netz- und Softwaretechnik — Diplom-Ingenieur (BA)',
          place: 'Stuttgart',
          summary:
            'Dreijähriges duales Studium an der Berufsakademie Stuttgart (heute DHBW), mit Praxisphasen in vier Entwicklungsbereichen des Konzerns — darunter Bell Labs Deutschland und Alcatel-Lucent USA.',
          bullets: [
            'Alcatel University: Messenger mit zusätzlicher Bildübertragung (NetPaint)',
            'Mobile Access Division: Anwendung zum Auslesen von Daten aus dem Ethernet-Interface einer Mobilfunk-Basisstation',
            'Bell Labs, Intelligent IP Infrastructure: Software-Tool zur Darstellung und Bewertung von Mobilfunk-Backhaul-Netzen',
            'Alcatel-Lucent USA, Proof-of-Concept Lab: Push-to-Talk-over-Cellular-Recorder für den IMS Application Server A5350',
            'Diplomarbeit: Traffic Shaping und Scheduling für konkurrierende Datenströme aus Xen-basierten virtuellen Maschinen zur Umsetzung von QoS-Anforderungen',
          ],
          credentials:
            'Abschlüsse: Ingenieurassistent (BA) 2007 · Diplom-Ingenieur (BA) Informationstechnik 2008, Gesamtnote 1,6 · BSc (Hons) Engineering (Information Technology), The Open University, 2008',
        },
        en: {
          period: 'Oct 2005 – Sep 2008',
          role: 'Dual study programme in Information Technology, Network and Software Engineering — Dipl.-Ing. (BA)',
          place: 'Stuttgart, Germany',
          summary:
            'Three-year dual study programme at Berufsakademie Stuttgart, today’s Baden-Wuerttemberg Cooperative State University (DHBW), with placements in four of the company’s engineering units — including Bell Labs Germany and Alcatel-Lucent USA.',
          bullets: [
            'Alcatel University: a messenger with image transfer (NetPaint)',
            'Mobile Access Division: an application reading data from the Ethernet interface of a mobile network base station',
            'Bell Labs, Intelligent IP Infrastructure: a tool to visualise and assess mobile backhaul networks',
            'Alcatel-Lucent USA, Proof-of-Concept Lab: a Push-to-Talk-over-Cellular recorder for the A5350 IMS application server',
            'Diploma thesis: traffic shaping and scheduling for competing data streams from Xen-based virtual machines to meet QoS requirements',
          ],
          credentials:
            'Qualifications: Engineering assistant (BA) 2007 · Dipl.-Ing. (BA) in information technology 2008, final grade 1.6 (German scale, 1.0 best) · BSc (Hons) Engineering (Information Technology), The Open University, 2008',
        },
      },
    },

    {
      id: 'acc',
      year: '2008',
      kind: 'work',
      org: 'Accelsis Technologies GmbH',
      start: '2008-10',
      end: '2010-11',
      tech: [
        'Java',
        'J2EE / EJB3',
        'Spring',
        'Hibernate',
        'GWT',
        'Magnolia CMS',
        'Maven',
        'JUnit',
        'Test-Driven Development',
        'Scrum',
      ],
      content: {
        de: {
          period: 'Okt 2008 – Nov 2010',
          role: 'Software-Ingenieur & IT-Consultant',
          place: 'München',
          summary:
            'Java/J2EE-Consultant in Kundenprojekten für Behörden und Industrie — von Middleware und Datenbankschichten bis zu kompletten CMS-Plattformen.',
          bullets: [
            'Behörde: Client-Server-Anwendung zur Verwaltung landwirtschaftlicher Antragsdaten — EJB3-Middleware, Framework für komplexe fachliche Berechnungen, Performance-Optimierung der Datenbank-Zugriffsschicht',
            'Stadtportal-Relaunch: Datenbankschema und Hibernate-Zugriffsschicht, Oberfläche mit GWT/Ext-GWT, Volltext- und Stadtplansuche',
            'Internationale Unternehmens-Website auf Magnolia: Server-Setup, Templates und Taglibs, Build mit Maven, Schulung des Kunden',
            'Migration und Erweiterung einer Website: Captcha-Integration, LDAP-Anbindung der Benutzerverwaltung, Kompatibilitätstests',
          ],
          credentials: '',
        },
        en: {
          period: 'Oct 2008 – Nov 2010',
          role: 'Software engineer & IT consultant',
          place: 'Munich, Germany',
          summary:
            'Java/J2EE consultant on client projects for public authorities and industry — from middleware and persistence layers to complete CMS platforms.',
          bullets: [
            'Public authority: a client-server application managing agricultural application data — EJB3 middleware, a framework for complex domain calculations, performance work on the persistence layer',
            'City portal relaunch: database schema and Hibernate layer, UI in GWT/Ext-GWT, full-text and map search',
            'International corporate website on Magnolia: server setup, templates and taglibs, Maven build, client training',
            'Website migration and extension: captcha integration, LDAP-backed user management, compatibility checks',
          ],
          credentials: '',
        },
      },
    },

    {
      id: 'geb',
      year: '2010',
      kind: 'work',
      org: 'GEBIT Solutions',
      start: '2010-12',
      end: '2016-12',
      tech: [
        'Java',
        'Spring',
        'JPA',
        'OSGi',
        'SQL',
        'Ant',
        'Docker',
        'Selenium',
        'Model-Driven Development',
        'Test-Driven Development',
        'Requirement Engineering',
        'Scrum',
      ],
      content: {
        de: {
          period: 'Dez 2010 – Dez 2016',
          role: 'Software Consultant',
          place: 'Stuttgart',
          summary:
            'Modellgetriebene Entwicklung für den Handel: Kassen- und Backoffice-Systeme, Terminalanbindungen und Anforderungsanalyse im internationalen Umfeld (Österreich, Großbritannien, Australien, USA).',
          bullets: [
            'Anbindung internationaler Kartenterminals über JNI und Sockets sowie Middleware-Lösungen wie Pepper und OpenEPS',
            'Modellgetriebene Entwicklung von Kassen-Workflows',
            'Beratung und Entwicklung für ein System zum Druck von Preisetiketten — Anforderungen und Ideen in enger Abstimmung mit Fachbereich und Produktmanagement, agil mit Scrum und Kanban',
            'Ab 2014 Mitentwicklung eines Kassensystems mit Schwerpunkt Backoffice: Komponentenverantwortung, Kundenabstimmung und Betreuung externer Mitarbeiter',
          ],
          credentials: '',
        },
        en: {
          period: 'Dec 2010 – Dec 2016',
          role: 'Software consultant',
          place: 'Stuttgart, Germany',
          summary:
            'Model-driven development for retail: point-of-sale and back-office systems, terminal integrations and requirements analysis in an international setting (Austria, UK, Australia, USA).',
          bullets: [
            'Integration of international payment terminals via JNI and sockets, plus middleware such as Pepper and OpenEPS',
            'Model-driven development of point-of-sale workflows',
            'Consulting and development for a price-label printing system — requirements and ideas in close alignment with business units and product management, using Scrum and Kanban',
            'From 2014, co-development of a POS system focused on the back office: component ownership, client coordination and guidance of external staff',
          ],
          credentials: '',
        },
      },
    },

    {
      id: 'msg',
      year: '2017',
      kind: 'work',
      org: 'msg life',
      start: '2017',
      tech: [
        'Jenkins',
        'Pipeline-as-Code',
        'CI/CD',
        'Kubernetes',
        'Helm',
        'Argo CD',
        'GitOps',
        'AWS',
        'Azure',
        'Docker',
        'DevOps',
        'GitHub Copilot',
        'Java',
        'Spring Boot',
        'JBoss',
        'Hibernate',
        'SQL',
        'Maven',
        'OIDC',
        'Model-Driven Development',
        'Scrum',
      ],
      content: {
        de: {
          period: 'seit 2017',
          role: 'Software-Entwicklung, Technik — Schwerpunkt Plattform & DevOps',
          place: 'Bestandsführungssoftware für Lebensversicherer',
          summary:
            'Plattform- und DevOps-Themen rund um die Software: CI/CD, Deployment auf Kubernetes in AWS, Testumgebungen und KI-gestützte Entwicklung für die Teams.',
          bullets: [
            'Etablierung von Continuous Integration und Artefaktmanagement; Entwurf und Betreuung der Build- und Release-Automatisierung mit Jenkins (Pipeline-as-Code) für mehrere Produktlinien',
            'Deployment auf Kubernetes in AWS mit Helm und GitOps (Argo CD); Fehleranalyse im Betrieb und nachvollziehbare Dokumentation der Ursachen',
            'Containerisierte, standardisierte Testumgebungen, vor allem für die Testteams; Skripte für wiederkehrende Abläufe; interne Werkzeuge',
            'Einführung von KI-Assistenten (GitHub Copilot) und Integration in bestehende Werkzeuge und Workflows der Entwicklungsteams',
            'Zerlegung monolithischer Anwendungen in eigenständige Komponenten; Single Sign-on mit OpenID Connect (OIDC)',
            'Integration von Komponenten, Unterstützung von Kundenprojekten und Entwicklungsteams',
          ],
          credentials: '',
        },
        en: {
          period: 'since 2017',
          role: 'Software engineering, technology team — platform & DevOps focus',
          place: 'Policy administration software for life insurers',
          summary:
            'Platform and DevOps work around the product: CI/CD, deployment on Kubernetes in AWS, test environments and AI-assisted development for the teams.',
          bullets: [
            'Establishing continuous integration and artefact management; designing and maintaining build and release automation with Jenkins (pipeline as code) for several product lines',
            'Deployment on Kubernetes in AWS with Helm and GitOps (Argo CD); troubleshooting in production and traceable documentation of root causes',
            'Containerised, standardised test environments, mainly for the test teams; scripting recurring tasks; internal tools',
            'Introducing AI assistants (GitHub Copilot) and integrating them into the development teams’ existing tools and workflows',
            'Splitting monolithic applications into independent components; single sign-on with OpenID Connect (OIDC)',
            'Integrating components, supporting client projects and development teams',
          ],
          credentials: '',
        },
      },
    },
  ],
}

/** The UI strings for one language. */
export function uiFor(lang: Lang): UiStrings {
  return cv.ui[lang]
}

/**
 * Flatten a timeline entry to a single language.
 *
 * This is the seam other consumers of the content should use — it keeps the
 * `Localized<T>` shape an implementation detail of the data module.
 */
export function resolveEntry(entry: TimelineEntry, lang: Lang): ResolvedEntry {
  const content: EntryContent = entry.content[lang]
  return {
    id: entry.id,
    year: entry.year,
    kind: entry.kind,
    org: entry.org,
    start: entry.start,
    end: entry.end,
    tech: entry.tech,
    ...content,
    kindLabel: cv.ui[lang].kinds[entry.kind],
  }
}

/** All entries in display order (newest first), flattened to one language. */
export function resolveEntries(lang: Lang, entries: TimelineEntry[] = cv.entries): ResolvedEntry[] {
  return entries
    .slice()
    .reverse()
    .map((entry) => resolveEntry(entry, lang))
}
