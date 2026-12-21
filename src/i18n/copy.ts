/**
 * All UI strings — ported from cv-website/ Modern_CV/i18n.js
 * Step 5+ sections will use the about/skills/… blocks here.
 */
export const COPY = {
  en: {
    meta: {
      title:
        "Lotfar Kaes · Senior Full-Stack Developer · MVP & Next.js, Malmö",
      description:
        "Lotfar Kaes — senior full-stack developer in Malmö (10+ years). React, Next.js, TypeScript, Node.js. MVP rescue, auth, payments, and safe launches for clients in Sweden and remote EU.",
    },
    skip: "Skip to content",
    nav: {
      label: "Main navigation",
      about: "About",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      services: "Services",
      references: "References",
      contact: "Contact",
      education: "Education",
    },
    lang: { group: "Choose language", en: "English", sv: "Swedish" },
    theme: { label: "Toggle dark mode", title: "Toggle theme" },
    menu: { open: "Open menu", close: "Close menu", cta: "Book a call (email)" },
    hero: {
      badge: "Senior full-stack · 10+ years",
      greeting:
        'Hi, I\'m <span class="swash">Lotfar Kaes</span><span class="dot">.</span>',
      summary: [
        "A full-stack developer based in Malmö with 10+ years of experience building business applications.",
        "I develop complete web solutions, from frontend and backend to databases and deployment, using technologies like React, Next.js, TypeScript and C#/.NET.",
        "After 8 years at Vessinge IT, I'm now freelancing, building products and developing custom solutions for clients.",
        "I'm open to full-time opportunities in Skåne, Copenhagen, and remote positions worldwide.",
      ],
      ctaBook: "Book a call (email)",
      ctaLinkedIn: "Message on LinkedIn",
      ctaPricing: "See launch pricing",
      appKlarPrefix: "Founder,",
      ctaPdf: "Download CV (English PDF)",
      availability:
        "Available for MVP projects and consulting in Sweden and remote EU.",
      role: "Senior Software Developer · Full-stack",
      stat1: "years experience",
      stat2: "React & Node",
      stat3: "own products",
      floatCloud: "AI & cloud",
      typed: [
        "builds scalable web platforms.",
        "delivers full-stack with React and Node.",
        "turns complex needs into clear code.",
      ],
      altLinkedIn: "LinkedIn profile",
      altEmail: "Send email",
      altPhoto: "Portrait of Lotfar Kaes",
    },
    placeholders: {
      step5: "— full section in Step 5",
    },
    footer: "Built with React, Tailwind CSS and TypeScript.",
    footerAppKlar: "Founder, AppKlar — launches & pricing at",
    about: {
      eyebrow: "( 01 ) — About",
      title: "Who I am and <em>how I work</em>",
      p1: "I enjoy solving real business problems through simple, reliable software. I work closely with clients to understand their needs, suggest practical solutions and turn ideas into applications that are easy to use and maintain.",
      p2: "I take responsibility throughout the development process, from planning and problem-solving to implementation and delivery. I value clean code, clear communication, attention to detail and building solutions that make everyday work easier.",
      factsLabel: "Quick facts",
      factsTitle: "Quick facts",
      factName: "Name",
      factNameValue: "Lotfar Kaes",
      factLive: "Based in",
      factLang: "Languages",
      factFocus: "Focus",
      factWork: "Ways of working",
      factWorkVal: "Agile · TDD · SCRUM",
      factLangVal: "Swedish · English",
      chips: [
        "Client-focused",
        "Code Review & TDD",
        "API Design",
        "Technical Leadership",
        "Agile & Scrum",
        "Team Player",
        "Problem Solving",
        "System Design",
      ],
      githubTitle: "GitHub Activity",
      githubIntro: "A snapshot of my coding activity, including commits, contributions and ongoing development.",
      githubStatHighlight: "1,472",
      githubStatLabel: "contributions in the last year",
      githubCaption:
        "Contribution graph from GitHub — busier greens show days with more commits and collaboration.",
      githubImageAlt:
        "GitHub contribution graph showing coding activity over the last year, with over 1,400 contributions",
      githubCta: "View GitHub profile",
    },
    skills: {
      eyebrow: "( 02 ) — Tech",
      title: "Skills & <em>Technologies</em>",
      intro: "The tools and technologies I use to build, develop and deliver real-world applications.",
      groupFrontend: "Frontend",
      groupBackend: "Backend & data",
      groupAiCloud: "AI & cloud",
      groupDevOps: "Tools & DevOps",
    },
    experience: {
      eyebrow: "( 03 ) — Experience",
      title: "Where I've <em>built</em>",
      e1when: "Jan 2026 — present",
      e1role:
        'Independent software developer <span class="at">· Self-employed</span>',
      e1desc:
        "I design, build and deliver custom web applications for clients, develop and manage my own SaaS products, and integrate LLM APIs and cloud services to create intelligent features and automate business processes.",
      e2when: "Dec 2017 — Nov 2025",
      e2role:
        'Software developer <span class="at">· Vessinge IT, Malmö</span>',
      e2desc:
        "Full-stack developer at Vessinge IT in Malmö, delivering custom B2B web applications from requirements through production support. Systems: online skills-testing for recruiters, CRM, surveys, invoicing, reporting, e-commerce, employee management, real estate services. Owned features from client meetings through release: requirements, backend, APIs, frontend, and support after go-live. Worked in small Agile/Scrum teams with direct customer contact.",
      e3when: "Nov 2016 — Jun 2017",
      e3role:
        'Systems developer <span class="at">· Barkfors Fleet AB, Malmö</span>',
      e3desc:
        "Developed a comprehensive transport management system, enhancing daily operations for transport companies. Customized modules and implemented new features based on client requirements, improving user satisfaction. Conducted thorough reviews and testing of team members' features, ensuring high-quality deliverables.",
    },
    projects: {
      eyebrow: "( 04 ) — Projects",
      title: 'Products I\'m <em>building</em>',
      p1desc:
        "SvenskaFlow — Swedish learning platform for career and job market. SFI levels, AI tutor, streaks/XP, pricing and testimonials. Live at svenskaflow.se.",
      p1link: "Visit site",
      showMore: "Show more",
      showLess: "Show less",
      p2desc:
        "Bloomkini — book summaries and kids learning platform. Built end to end: summaries, parenting guides, kids stories, sign-in and free trial.",
      p3title: "Enterprise Platforms · Vessinge IT, Malmö",
      p3meta:
        "Dec 2017 – Nov 2025 · 8 years · Software Developer / Delivery Lead",
      p3desc:
        "For 8 years I built and led business-critical systems for Vessinge IT: custom CRM, e-commerce, employee management and real-estate platforms. I worked full-stack — from client requirements and API design to frontend, deployment and code quality — and led small teams of 4–5 people with Scrum practices.",
      p3detailTitle: "What I did:",
      p3details: [
        "Led full-stack development of enterprise systems used in daily business operations.",
        "Designed API and microservice architectures for clean data flow between systems.",
        "Built high-performance backends in PHP/Laravel and C#, with interactive frontends in Vue.js and React.",
        "Talked directly with clients and stakeholders, gathered requirements, planned sprints and distributed work in small teams.",
        "Improved deployment reliability with Docker, Git and Linux.",
        "Kept quality high with TDD, code reviews and refactoring.",
      ],
      p3tags: [
        "PHP",
        "Laravel",
        "C#/.NET",
        "Vue.js",
        "React",
        "REST APIs",
        "Microservices",
        "MySQL",
        "SQL Server",
        "Docker",
        "Linux",
        "TDD",
      ],
      p3link: "See my experience",
    },
    services: {
      eyebrow: "( 05 ) — Services",
      title: "From ideas to <em>production-ready applications</em>",
      intro:
        "I help businesses turn ideas and requirements into reliable, user-friendly web applications. With 10+ years of full-stack development experience, I handle the entire process, from planning and development to deployment and ongoing improvements.",
      card1Title: "Custom Web Applications",
      card1Text:
        "Build tailored software that fits your business needs, improves workflows and solves real problems.",
      card2Title: "MVP Development",
      card2Text:
        "Turn your idea into a working product, or improve an existing MVP and prepare it for real users.",
      card3Title: "Application Modernisation",
      card3Text:
        "Improve existing systems, upgrade outdated technologies and migrate to modern platforms without losing sight of performance, functionality and SEO.",
      processTitle: "How I work",
      step1: "Understand & Plan — Discuss your needs, goals and requirements.",
      step2: "Plan & Estimate — Define the scope, timeline and priorities.",
      step3: "Develop & Test — Build, review and refine the solution.",
      step4: "Launch & Handover — Deploy the application and provide documentation.",
      ctaLinkedIn: "Message on LinkedIn",
      ctaBook: "Book a call (email)",
    },
    references: {
      eyebrow: "( 06 ) — References",
      title: "<em>References</em>",
      intro:
        "People I have worked with. Full contact details available on request.",
      viewLinkedIn: "View LinkedIn",
      note: "More references available on request.",
    },
    education: {
      eyebrow: "( 07 ) — Education",
      title: "Formal <em>background</em>",
      degree: "B.Sc. Software Development",
      school: "Kristianstad University",
      note: "Foundation in programming, systems design and web development — the base I've built on in every role since.",
      langTitle: "Languages",
      langOrg: "Everyday and professional communication",
      langSv:
        "<strong>Swedish</strong> — intermediate (improving in practice)",
      langEn: "<strong>English</strong> — professional working level",
      certsTitle: "Certifications",
      certsIntro:
        "Verified credentials — click to open the public verification page.",
      verifyCert: "View certificate",
    },
    contact: {
      eyebrow: "( 08 ) — Contact",
      title: "Let's <em>talk</em>",
      lead: "Email or book a call if you need a senior full-stack developer for an MVP, rescue project, or longer collaboration.",
      email: "Email",
      location: "Location",
      copy: "Copy email address",
      copied: "Email copied",
      quote:
        '"I like turning complex needs into software people actually want to use."',
      bookCall: "Book a call (email)",
      send: "Send email",
      pdf: "Download CV (English PDF)",
    },
    notices: {
      languageChanged: "Site language set to English",
      emailCopied: "Email address copied to your clipboard",
      emailCopyFailed:
        "Could not copy the email. You can still tap the address to send a message.",
    },
    toTop: "Back to top",
  },
  sv: {
    meta: {
      title:
        "Lotfar Kaes · Senior fullstack-utvecklare · MVP & Next.js, Malmö",
      description:
        "Lotfar Kaes — senior fullstackutvecklare i Malmö (10+ år). React, Next.js, TypeScript, Node.js. MVP-räddning, inloggning, betalningar och säkra lanseringar i Sverige och remote EU.",
    },
    skip: "Hoppa till innehåll",
    nav: {
      label: "Huvudmeny",
      about: "Om mig",
      skills: "Kompetens",
      experience: "Erfarenhet",
      projects: "Projekt",
      services: "Tjänster",
      references: "Referenser",
      contact: "Kontakt",
      education: "Utbildning",
    },
    lang: { group: "Välj språk", en: "Engelska", sv: "Svenska" },
    theme: { label: "Byt mörkt/ljust läge", title: "Byt tema" },
    menu: { open: "Öppna meny", close: "Stäng meny", cta: "Boka samtal (e-post)" },
    hero: {
      badge: "Senior fullstack · 10+ års erfarenhet",
      greeting:
        'Hej, jag är <span class="swash">Lotfar Kaes</span><span class="dot">.</span>',
      summary: [
        "En fullstackutvecklare i Malmö med 10+ års erfarenhet av att bygga affärsapplikationer.",
        "Jag utvecklar kompletta webblösningar — från frontend och backend till databaser och driftsättning — med teknik som React, Next.js, TypeScript och C#/.NET.",
        "Efter 8 år på Vessinge IT arbetar jag nu som freelance, bygger produkter och utvecklar skräddarsydda lösningar åt kunder.",
        "Jag är öppen för heltid i Skåne, Köpenhamn och remote-uppdrag världen över.",
      ],
      ctaBook: "Boka samtal (e-post)",
      ctaLinkedIn: "Meddelande på LinkedIn",
      ctaPricing: "Se lanseringspriser",
      appKlarPrefix: "Grundare,",
      ctaPdf: "Ladda ner CV (Svenska PDF)",
      availability:
        "Tillgänglig för MVP-projekt och konsultuppdrag i Sverige och remote inom EU.",
      role: "Senior mjukvaruutvecklare · Fullstack",
      stat1: "års erfarenhet",
      stat2: "React & Node",
      stat3: "egna produkter",
      floatCloud: "AI & moln",
      typed: [
        "bygger skalbara webbplattformar.",
        "levererar fullstack med React och Node.",
        "gör komplexa behov enkla i kod.",
      ],
      altLinkedIn: "LinkedIn-profil",
      altEmail: "Skicka e-post",
      altPhoto: "Porträtt av Lotfar Kaes",
    },
    placeholders: {
      step5: "— hela sektionen i steg 5",
    },
    footer: "Byggd med React, Tailwind CSS och TypeScript.",
    footerAppKlar: "Grundare, AppKlar — lansering och priser på",
    about: {
      eyebrow: "( 01 ) — Om mig",
      title: "Vem jag är och <em>hur jag jobbar</em>",
      p1: "Jag gillar att lösa konkreta affärsproblem med enkel, pålitlig mjukvara. Jag jobbar nära kunder för att förstå behov, föreslå praktiska lösningar och omsätta idéer till applikationer som är lätta att använda och underhålla.",
      p2: "Jag tar ansvar genom hela utvecklingsprocessen — från planering och problemlösning till implementation och leverans. Jag värdesätter ren kod, tydlig kommunikation, noggrannhet och lösningar som gör vardagen enklare.",
      factsLabel: "Snabbinfo",
      factsTitle: "Snabbinfo",
      factName: "Namn",
      factNameValue: "Lotfar Kaes",
      factLive: "Bor",
      factLang: "Språk",
      factFocus: "Fokus",
      factWork: "Arbetssätt",
      factWorkVal: "Agilt · TDD · SCRUM",
      factLangVal: "Svenska · Engelska",
      chips: [
        "Kundorienterad",
        "Kodgranskning & TDD",
        "API-design",
        "Tekniskt ledarskap",
        "Agile & Scrum",
        "Teamspelare",
        "Problemlösning",
        "Systemdesign",
      ],
      githubTitle: "GitHub-aktivitet",
      githubIntro: "En ögonblicksbild av min kodaktivitet — commits, bidrag och pågående utveckling.",
      githubStatHighlight: "1 472",
      githubStatLabel: "bidrag det senaste året",
      githubCaption:
        "Bidragskarta från GitHub — mörkare grönt visar dagar med fler commits och samarbete.",
      githubImageAlt:
        "GitHub-bidragskarta som visar kodaktivitet det senaste året, med över 1 400 bidrag",
      githubCta: "Visa GitHub-profil",
    },
    skills: {
      eyebrow: "( 02 ) — Teknik",
      title: "Kompetens & <em>teknik</em>",
      intro: "Verktyg och tekniker jag använder för att bygga, utveckla och leverera applikationer i praktiken.",
      groupFrontend: "Frontend",
      groupBackend: "Backend & data",
      groupAiCloud: "AI & moln",
      groupDevOps: "Verktyg & DevOps",
    },
    experience: {
      eyebrow: "( 03 ) — Erfarenhet",
      title: "Var jag har <em>utvecklat</em>",
      e1when: "jan 2026 — nu",
      e1role:
        'Självständig mjukvaruutvecklare <span class="at">· Egenföretagare</span>',
      e1desc:
        "Jag designar, bygger och levererar skräddarsydda webbapplikationer åt kunder, utvecklar och driver egna SaaS-produkter och integrerar LLM-API:er och molntjänster för smarta funktioner och automatiserade affärsprocesser.",
      e2when: "dec 2017 — nov 2025",
      e2role:
        'Mjukvaruutvecklare <span class="at">· Vessinge IT, Malmö</span>',
      e2desc:
        "Fullstackutvecklare på Vessinge IT i Malmö med skräddarsydda B2B-webbapplikationer från krav till produktionssupport. System: kompetenstester online för rekryterare, CRM, enkäter, fakturering, rapportering, e-handel, personalhantering och fastighetstjänster. Ägde funktioner från kundmöten till release: krav, backend, API:er, frontend och support efter lansering. Arbetade i små Agile/Scrum-team med direkt kundkontakt.",
      e3when: "nov 2016 — jun 2017",
      e3role:
        'Systemutvecklare <span class="at">· Barkfors Fleet AB, Malmö</span>',
      e3desc:
        "Utvecklade ett omfattande transportledningssystem som förbättrade vardagen för transportföretag. Anpassade moduler och implementerade nya funktioner utifrån kundkrav, vilket ökade användarnöjdheten. Granskade och testade teammedlemmars funktioner noggrant för att säkerställa hög kvalitet i leveranserna.",
    },
    projects: {
      eyebrow: "( 04 ) — Projekt",
      title: "Produkter jag <em>bygger</em>",
      p1desc:
        "SvenskaFlow — plattform för att lära sig svenska inför karriär och arbetsmarknad. SFI-nivåer, AI-handledare, streaks/XP, priser och omdömen. Live på svenskaflow.se.",
      p1link: "Besök sajten",
      showMore: "Visa mer",
      showLess: "Visa mindre",
      p2desc:
        "Bloomkini — boksummeringar och lärande för barn. Byggd från idé till live: summeringar, föräldraguider, barnberättelser, inloggning och gratis provperiod.",
      p3title: "Företagsplattformar · Vessinge IT, Malmö",
      p3meta:
        "Dec 2017 – Nov 2025 · 8 år · Mjukvaruutvecklare / Delivery Lead",
      p3desc:
        "I 8 år byggde och ledde jag affärskritiska system för Vessinge IT: skräddarsydd CRM, e-handel, personalhantering och fastighetsplattformar. Jag arbetade fullstack — från kundkrav och API-design till frontend, driftsättning och kodkvalitet — och ledde små team på 4–5 personer med Scrum-arbetssätt.",
      p3detailTitle: "Vad jag gjorde:",
      p3details: [
        "Ledde fullstackutveckling av företagssystem som används i daglig drift.",
        "Designade API- och mikrotjänstarkitektur för ren dataflöde mellan system.",
        "Byggde högpresterande backend i PHP/Laravel och C#, med interaktiva frontend i Vue.js och React.",
        "Pratade direkt med kunder och intressenter, tog fram krav, planerade sprintar och fördelade arbete i små team.",
        "Förbättrade driftsäkerhet med Docker, Git och Linux.",
        "Höll kvaliteten hög med TDD, kodgranskning och refaktorering.",
      ],
      p3tags: [
        "PHP",
        "Laravel",
        "C#/.NET",
        "Vue.js",
        "React",
        "REST-API:er",
        "Mikrotjänster",
        "MySQL",
        "SQL Server",
        "Docker",
        "Linux",
        "TDD",
      ],
      p3link: "Se min erfarenhet",
    },
    services: {
      eyebrow: "( 05 ) — Tjänster",
      title: "Från idéer till <em>produktionsklara applikationer</em>",
      intro:
        "Jag hjälper företag att omsätta idéer och krav till pålitliga, användarvänliga webbapplikationer. Med 10+ års fullstack-erfarenhet tar jag hela processen — från planering och utveckling till driftsättning och fortsatta förbättringar.",
      card1Title: "Skräddarsydda webbapplikationer",
      card1Text:
        "Mjukvara anpassad efter er verksamhet som förbättrar arbetsflöden och löser konkreta problem.",
      card2Title: "MVP-utveckling",
      card2Text:
        "Förvandla en idé till en fungerande produkt, eller förbättra en befintlig MVP inför riktiga användare.",
      card3Title: "Applikationsmodernisering",
      card3Text:
        "Förbättra befintliga system, uppgradera föråldrade tekniker och migrera till moderna plattformar utan att tappa prestanda, funktion eller SEO.",
      processTitle: "Så jobbar jag",
      step1: "Förstå & planera — Vi går igenom behov, mål och krav.",
      step2: "Plan & uppskattning — Scope, tidsplan och prioriteringar.",
      step3: "Utveckla & testa — Bygga, granska och förfina lösningen.",
      step4: "Lansera & överlämna — Driftsätta applikationen och lämna dokumentation.",
      ctaLinkedIn: "Meddelande på LinkedIn",
      ctaBook: "Boka samtal (e-post)",
    },
    references: {
      eyebrow: "( 06 ) — Referenser",
      title: "<em>Referenser</em>",
      intro:
        "Personer jag har arbetat med. Fullständiga kontaktuppgifter lämnas på begäran.",
      viewLinkedIn: "Se LinkedIn",
      note: "Fler referenser lämnas på begäran.",
    },
    education: {
      eyebrow: "( 07 ) — Utbildning",
      title: "Formell <em>bakgrund</em>",
      degree: "Kandidatexamen, mjukvaruutveckling",
      school: "Högskolan Kristianstad",
      note: "Grund i programmering, systemdesign och webbutveckling — den bas jag byggt vidare på i varje anställning sedan dess.",
      langTitle: "Språk",
      langOrg: "Kommunikation i vardagen och på jobbet",
      langSv:
        "<strong>Svenska</strong> — medelgod nivå (växer i praktiken)",
      langEn: "<strong>English</strong> — professionell arbetsnivå",
      certsTitle: "Certifieringar",
      certsIntro:
        "Verifierade intyg — klicka för att öppna den offentliga verifieringssidan.",
      verifyCert: "Visa certifikat",
    },
    contact: {
      eyebrow: "( 08 ) — Kontakt",
      title: "Hör av <em>dig</em>",
      lead: "Maila eller boka samtal om du behöver en senior fullstackutvecklare för MVP, räddningsprojekt eller längre samarbete.",
      email: "E-post",
      location: "Plats",
      copy: "Kopiera e-postadress",
      copied: "E-post kopierad",
      quote:
        "“Jag gillar att göra komplexa behov enkla i mjukvara som folk faktiskt vill använda.”",
      bookCall: "Boka samtal (e-post)",
      send: "Skicka e-post",
      pdf: "Ladda ner CV (Svenska PDF)",
    },
    notices: {
      languageChanged: "Språk på sidan: Svenska",
      emailCopied: "E-postadressen är kopierad till urklipp",
      emailCopyFailed:
        "Kunde inte kopiera e-posten. Du kan fortfarande klicka på adressen för att skicka ett meddelande.",
    },
    toTop: "Tillbaka till toppen",
  },
} as const;

export type Lang = keyof typeof COPY;
export type CopyPack = (typeof COPY)[Lang];

export const defaultLang: Lang = "en";