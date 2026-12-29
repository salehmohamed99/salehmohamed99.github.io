import { PortfolioData } from '../models/portfolio.models';

export const PORTFOLIO_DATA_EN: PortfolioData = {
  lang: 'en',
  dir: 'ltr',
  name: 'Saleh Mohamed',
  fullName: 'Saleh Mohamed Abdelgaber',
  monogram: 'SM',
  role: '.NET Backend Developer | AI Applications & Automation',
  nav: [
    { id: 'home', label: 'Home', href: '/', fragment: 'home' },
    { id: 'about', label: 'About', href: '/', fragment: 'about' },
    { id: 'case-studies', label: 'Case Studies', href: '/', fragment: 'case-studies' },
    { id: 'experience', label: 'Experience', href: '/', fragment: 'experience' },
    { id: 'skills', label: 'Skills', href: '/', fragment: 'skills' },
    { id: 'projects', label: 'Projects', href: '/projects' },
    { id: 'contact', label: 'Contact', href: '/', fragment: 'contact' },
  ],
  hero: {
    greeting: 'Hey, my name is',
    name: 'Saleh Mohamed',
    taglineParts: ['.NET Backend Developer', 'AI Applications', 'Business Automation'],
    pitch:
      'I build .NET APIs and connect them to the tools people use every day. My work ranges from turning payment notifications into searchable records to helping customers place orders inside WhatsApp.',
    stackNote:
      '3+ years in backend development and automation, including about 18 months building AI applications — working with C# and ASP.NET Core, Python for Odoo, and Node.js and n8n for integrations.',
    availabilityChips: [
      { label: 'Available for roles & projects', icon: 'pulse', highlight: true },
      { label: 'Qena, Egypt', icon: 'location' },
      { label: 'Remote · Egypt, Oman, KSA & Iraq', icon: 'globe' },
      { label: 'Arabic & English', icon: 'language' },
    ],
    downloadCvLabel: 'Download CV',
    emailCtaLabel: 'Email me',
    caseStudiesCtaLabel: 'See case studies',
    trustHighlight: 'ITI Full Stack .NET Graduate',
    trustLine: 'Systems delivered across Egypt, Oman, Saudi Arabia & Iraq',
    avatarBadge: 'SM',
    avatarSub: '.NET · AI · n8n',
  },
  impactMetrics: [
    { value: '3+ yrs', label: 'Backend development & automation (~18 mos in AI applications)' },
    { value: '15+', label: 'WhatsApp automation systems for Egypt, Oman, KSA & Iraq' },
    { value: '30+', label: 'REST endpoints built with ASP.NET Core, EF Core & JWT across ITI' },
    { value: '209', label: 'Automated backend tests passing on Al Eman Grocery (.NET 10)' },
    { value: '3', label: 'Odoo ERP modules deployed for international clients at Madar' },
  ],
  about: {
    eyebrow: 'Profile Insight',
    title: 'About Me',
    leadParagraph:
      'I build .NET APIs and connect them to the tools people use every day. My work ranges from turning payment notifications into searchable records to helping customers place orders inside WhatsApp.',
    bodyParagraphs: [
      'I have 3+ years of experience in backend development and automation, including about 18 months building AI applications (overlapping with my backend and automation work). I work with C# and ASP.NET Core, Python for Odoo, and Node.js and n8n for integrations.',
      'As a freelance software developer, I have delivered 15+ WhatsApp automation systems for clients across Egypt, Oman, Saudi Arabia, and Iraq, and built AI agent workflows using OpenAI models, Google Gemini, Anthropic Claude, and xAI Grok across different projects.',
      'At the Information Technology Institute (ITI) in Qena, I completed intensive Full Stack .NET training where I built four full-stack applications including FurniMind AI, implemented 30+ REST endpoints with ASP.NET Core, EF Core, and JWT, and resolved an average of 10 defects per training day with documented root causes.',
      'Earlier, at Madar Company in Maadi, I developed and deployed three Odoo ERP modules for international clients, including Python business logic and user-facing pages for visa applications in Iraq and loan applications in Saudi Arabia.',
    ],
    highlights: [
      { icon: 'backend', text: 'ASP.NET Core, C#, EF Core, REST APIs, JWT & SQL Server' },
      { icon: 'ai', text: 'AI agents, tool calling, RAG, vector databases & LLM APIs' },
      { icon: 'whatsapp', text: '15+ WhatsApp Cloud API workflows with Node.js & n8n' },
      { icon: 'erp', text: '3 deployed Odoo ERP modules with Python & PostgreSQL' },
    ],
    quote:
      'I focus on connecting solid backend engineering with practical automation so everyday business workflows run cleanly, securely, and reliably.',
    coreValues: [
      {
        title: 'Clean Boundaries & Maintainability',
        description:
          'I apply SOLID principles, design patterns, and Clean, Onion, and three-tier architectures so backend logic stays organized and testable.',
      },
      {
        title: 'Security & Verified Behavior',
        description:
          'I protect APIs with JWT authentication and role-based access, and verify behavior through manual, integration, and automated tests.',
      },
      {
        title: 'Root-Cause Debugging',
        description:
          'I trace issues to their source using EF Core and SQL Server debugging, fix the underlying defect, and document what caused it.',
      },
    ],
  },
  servicesHeader: {
    eyebrow: 'What I Bring',
    title: 'Core Capabilities',
    description:
      'Practical backend engineering, AI integration, and business automation tailored to real operational workflows.',
  },
  services: [
    {
      index: '01',
      icon: 'api',
      title: '.NET Backend & REST APIs',
      description:
        'I design and build ASP.NET Core Web APIs with C#, Entity Framework Core, LINQ, and JWT authentication and role-based authorization.',
      deliverables: [
        'Clean Architecture, Onion Architecture, or three-tier solutions',
        'Role-based JWT authentication and authorization',
        'API documentation and testing with Swagger, Scalar, and Postman',
      ],
    },
    {
      index: '02',
      icon: 'ai',
      title: 'AI Applications & Agent Workflows',
      description:
        'I build AI agent workflows with tool calling and retrieval-augmented generation (RAG), connecting vector retrieval and LLM APIs to real actions.',
      deliverables: [
        'Webhook and WhatsApp AI agent pipelines in n8n',
        'RAG retrieval workflows backed by vector search',
        'Integrations across OpenAI, Google Gemini, Anthropic Claude, and xAI Grok',
      ],
    },
    {
      index: '03',
      icon: 'whatsapp',
      title: 'WhatsApp & Business Automation',
      description:
        'I connect Meta WhatsApp Cloud API to Node.js and n8n so customers can place orders, handle payments, and request services right inside chat.',
      deliverables: [
        'Conversational ordering and service-request chat flows',
        'Webhook-driven backend workflow automation in n8n and Node.js',
        'Integration between chat channels and backend business logic',
      ],
    },
    {
      index: '04',
      icon: 'database',
      title: 'Data, ERP & Quality Engineering',
      description:
        'I work with SQL Server, PostgreSQL, and MongoDB, customize Odoo ERP modules in Python, and back critical APIs with automated tests and code review.',
      deliverables: [
        'Database design and query optimization',
        'Custom Odoo ERP backend logic and user-facing pages in Python',
        'Manual, integration, and automated testing with root-cause debugging',
      ],
    },
  ],
  workHeader: {
    eyebrow: 'Case Studies',
    title: 'Featured Projects',
    description:
      'Selected projects highlighting my personal contributions, technical challenges, stack decisions, and documented results.',
    challengeLabel: 'Challenge',
    contributionLabel: 'My contribution',
    resultsLabel: 'Documented highlights',
    viewCaseStudy: 'Full Case Study',
    quickPreview: 'Quick View',
    closeCaseStudy: 'Close Case Study',
    backToProjects: 'Back to Projects',
  },
  moreProjectsHeader: {
    title: 'More Projects',
    description:
      'Additional AI workflows, international ERP modules, and academic backend engineering work.',
  },
  projects: [
    {
      id: 'furnimind-ai',
      index: '01',
      title: 'FurniMind AI',
      subtitle: 'ITI graduation project',
      category: 'Full Stack .NET & AI',
      filterGroup: 'dotnet',
      icon: 'furnimind',
      featured: true,
      summary:
        'A furniture shopping application that combined product recommendations with WhatsApp order automation. The team also used AI image generation and augmented reality.',
      myContribution: [
        'I built the end-to-end n8n workflow powering conversational order automation.',
        'I connected a vector database to the retrieval step so the AI agent could use relevant information in its responses.',
        'I connected tools that let the agent take actions within the workflow.',
        'I built REST APIs with role-based access, integrated the recommendation service, automated orders through WhatsApp Cloud API, and contributed to the Angular frontend.',
      ],
      metrics: [
        { value: 'End-to-End', label: 'n8n workflow with RAG & tool calling' },
        { value: 'RBAC', label: 'JWT role-based REST API access' },
        { value: 'WhatsApp', label: 'Automated order flow via Cloud API' },
      ],
      tags: ['ASP.NET Core', 'EF Core', 'Angular', 'JWT', 'n8n', 'RAG', 'Vector Search', 'WhatsApp Cloud API'],
      caseStudy: {
        challenge:
          'FurniMind AI needed to bring together a furniture shopping web experience, product recommendations, AI-assisted customer responses grounded in relevant data, and automated ordering through WhatsApp — while enforcing role-based access on backend endpoints. The broader team also worked on AI image generation and augmented reality features.',
        solution:
          'I built the end-to-end n8n automation workflow connecting incoming requests to a retrieval-augmented generation (RAG) step backed by a vector database and wired tools so the agent could perform actions inside the workflow. On the backend, I implemented REST APIs with role-based JWT access using ASP.NET Core and EF Core, integrated the recommendation service, automated order flows through WhatsApp Cloud API, and contributed to the Angular frontend.',
        architectureHighlights: [
          {
            title: 'End-to-End n8n Automation & RAG Retrieval',
            description:
              'I wired the full n8n workflow and connected a vector database to the retrieval step so the agent could ground its responses in relevant context.',
          },
          {
            title: 'Tool-Calling Agent Actions',
            description:
              'I connected workflow tools directly to the AI agent so it could move beyond answering questions and take concrete actions inside the workflow.',
          },
          {
            title: 'Role-Based REST APIs & Frontend Contribution',
            description:
              'I implemented ASP.NET Core and EF Core endpoints secured with JWT role-based access, integrated the recommendation service, and contributed to the Angular UI.',
          },
        ],
        keyDecisions: [
          'Used retrieval-augmented generation (RAG) via a vector database step so agent responses pull relevant information during the workflow.',
          'Exposed workflow actions as tools connected to the agent rather than relying on static single-turn replies.',
          'Protected backend endpoints with JWT authentication and role-based access control while keeping recommendation and WhatsApp order flows connected through APIs.',
        ],
        techStackDetailed: [
          { category: 'Backend & Auth', items: ['ASP.NET Core', 'EF Core', 'JWT', 'REST APIs'] },
          { category: 'AI & Automation', items: ['n8n', 'RAG', 'Vector Search', 'WhatsApp Cloud API'] },
          { category: 'Frontend', items: ['Angular'] },
        ],
        results: [
          'Connected product recommendations, RAG-backed agent responses, tool actions, and WhatsApp Cloud API ordering in one end-to-end workflow.',
          'Delivered role-based REST API access as part of my ITI graduation project (across the wider ITI program, I built 30+ REST endpoints across four full-stack applications).',
        ],
        takeaways:
          'Building FurniMind AI gave me hands-on experience combining ASP.NET Core APIs, Angular frontend contributions, RAG retrieval workflows, tool-calling AI agents, and WhatsApp Cloud API automation inside a collaborative graduation team.',
      },
    },
    {
      id: 'al-eman-grocery',
      index: '02',
      title: 'Al Eman Grocery',
      subtitle: 'Financial transaction management',
      category: '.NET 10 & Android',
      filterGroup: 'dotnet',
      icon: 'finance',
      featured: true,
      summary:
        'A native Android app and .NET backend for tracking Vodafone Cash and InstaPay transactions across multiple users.',
      myContribution: [
        'I built both the native Android app (Kotlin, Jetpack Compose) and the secure .NET 10 ASP.NET Core Web API backend.',
        'I automated the extraction of transaction details from incoming SMS messages so payment notifications become searchable records.',
        'I implemented advanced filters and bulk confirmation workflows for multi-user transaction tracking.',
        'I backed the API with an automated backend test suite that passed 209 tests.',
      ],
      metrics: [
        { value: '209', label: 'Automated backend tests passing' },
        { value: '.NET 10', label: 'ASP.NET Core Web API + MongoDB' },
        { value: 'SMS', label: 'Automated Vodafone Cash & InstaPay parsing' },
      ],
      tags: ['.NET 10', 'ASP.NET Core Web API', 'C#', 'MongoDB', 'JWT', 'Kotlin', 'Jetpack Compose'],
      caseStudy: {
        challenge:
          'Managing Vodafone Cash and InstaPay payment notifications across multiple users manually makes reconciliation slow and error-prone. The system needed to turn raw SMS payment notifications into structured, searchable records while supporting secure multi-user access, filtering, and bulk confirmation.',
        solution:
          'I built an end-to-end solution combining a native Android client in Kotlin and Jetpack Compose with a .NET 10 ASP.NET Core Web API backed by MongoDB and JWT authentication. I automated extraction of transaction details from SMS messages and added advanced filtering plus bulk confirmation to speed up daily review.',
        architectureHighlights: [
          {
            title: 'Automated SMS Transaction Extraction',
            description:
              'I automated parsing of Vodafone Cash and InstaPay SMS notifications into structured, searchable transaction records.',
          },
          {
            title: 'Secure Multi-User .NET 10 API',
            description:
              'I implemented the ASP.NET Core Web API in C# on .NET 10 with MongoDB storage and JWT authentication to support multi-user access.',
          },
          {
            title: 'Advanced Filters & Bulk Confirmation',
            description:
              'I added filtering options and bulk confirmation actions in the workflow so users can locate and confirm transactions efficiently.',
          },
        ],
        keyDecisions: [
          'Built a native Android app with Kotlin and Jetpack Compose to integrate directly with SMS-based payment notification workflows.',
          'Paired .NET 10 ASP.NET Core Web API with MongoDB for flexible transaction record storage and JWT for securing multi-user endpoints.',
          'Invested in automated backend testing, achieving 209 passing automated tests.',
        ],
        techStackDetailed: [
          { category: 'Backend', items: ['.NET 10', 'ASP.NET Core Web API', 'C#', 'JWT'] },
          { category: 'Database', items: ['MongoDB'] },
          { category: 'Mobile Client', items: ['Kotlin', 'Jetpack Compose'] },
          { category: 'Verification', items: ['Automated Backend Test Suite (209 passing)'] },
        ],
        results: [
          'Backend automated test suite passed 209 tests.',
          'Automated extraction of Vodafone Cash and InstaPay SMS details into searchable multi-user records with advanced filters and bulk confirmation.',
        ],
        takeaways:
          'This project demonstrates owning a full vertical slice — from Kotlin/Jetpack Compose mobile UX and automated SMS extraction to a tested .NET 10 Web API and MongoDB data layer.',
      },
    },
    {
      id: 'whatsapp-commerce',
      index: '03',
      title: 'WhatsApp commerce',
      subtitle: 'Client projects in Oman',
      category: 'Automation & APIs',
      filterGroup: 'ai-automation',
      icon: 'whatsapp',
      featured: true,
      summary:
        "Customers could complete the same ordering and service requests available on a business's website directly in WhatsApp.",
      myContribution: [
        'I adapted WhatsApp chat flows for three distinct Oman businesses: a car wash, a pizza restaurant, and a dates and spices retailer.',
        'I connected incoming WhatsApp messages via Meta Cloud API to Node.js and n8n backend workflows for orders, payments, and service requests.',
        'These deployments form part of the 15+ WhatsApp automation systems I have delivered across Egypt, Oman, Saudi Arabia, and Iraq.',
      ],
      metrics: [
        { value: '15+', label: 'Regional WhatsApp automation systems total' },
        { value: '3', label: 'Oman business verticals adapted' },
        { value: 'Chat', label: 'Orders, payments & service requests' },
      ],
      tags: ['Node.js', 'n8n', 'Meta Cloud API', 'Webhooks'],
      caseStudy: {
        challenge:
          'Each business needed customers to complete ordering, payment, and service requests inside WhatsApp instead of switching to a separate website, while adapting the conversation flow to match different service models.',
        solution:
          'I built and adapted conversational flows connected through Meta Cloud API, Node.js, and n8n. Incoming messages are routed to backend workflows handling orders, payments, and service requests — tailored for a car wash, a pizza restaurant, and a dates and spices retailer in Oman.',
        architectureHighlights: [
          {
            title: 'Web-Equivalent Flows in Chat',
            description:
              'Customers could browse and complete the same ordering and service requests available on each business website directly inside WhatsApp.',
          },
          {
            title: 'Node.js, n8n & Meta Cloud API',
            description:
              'Incoming chat messages connect through Meta Cloud API to Node.js services and n8n workflows covering orders, payments, and service requests.',
          },
          {
            title: 'Adapted Across Multiple Verticals',
            description:
              'I customized flows for a car wash, a pizza restaurant, and a dates and spices retailer as part of 15+ regional WhatsApp systems.',
          },
        ],
        keyDecisions: [
          'Combined Node.js and n8n with Meta Cloud API so each client chat flow could be adapted cleanly for its specific business process.',
          'Kept incoming message handling decoupled from individual workflow actions for orders, payments, and service requests.',
        ],
        techStackDetailed: [
          { category: 'Integration & API', items: ['Meta Cloud API', 'WhatsApp Cloud API', 'Webhooks'] },
          { category: 'Workflow & Backend', items: ['Node.js', 'n8n'] },
        ],
        results: [
          'Included within 15+ WhatsApp automation systems delivered across Egypt, Oman, Saudi Arabia, and Iraq.',
          'Enabled customers of a car wash, pizza restaurant, and dates & spices retailer in Oman to place orders, pay, and request services inside WhatsApp.',
        ],
        takeaways:
          'Working directly with diverse small and medium businesses taught me how to map real operational workflows into straightforward WhatsApp conversations.',
      },
    },
    {
      id: 'ai-agents',
      index: '04',
      title: 'AI agents',
      subtitle: 'WhatsApp and webhooks',
      category: 'AI & Workflow Automation',
      filterGroup: 'ai-automation',
      icon: 'agents',
      featured: false,
      summary:
        'I built workflows that accept incoming WhatsApp messages or webhook requests, pass them to an AI agent and route the result through the rest of the workflow.',
      myContribution: [
        'I designed automation workflows that receive incoming WhatsApp messages or webhook payloads, invoke an AI agent, and route its output downstream.',
        'Across different projects, I worked with OpenAI models, Google Gemini, Anthropic Claude, and xAI Grok.',
        'In independent experiments, I also installed and ran AI models locally on my own computer.',
      ],
      tags: ['AI Agents', 'LLM APIs', 'OpenAI', 'Gemini', 'Claude', 'Grok', 'n8n', 'Webhooks'],
      caseStudy: {
        challenge:
          'Incoming WhatsApp messages and webhook events often require interpreting free-form requests and routing the outcome into automated follow-up steps rather than rigid keyword trees.',
        solution:
          'I built agentic workflows that ingest WhatsApp messages or webhook requests, send them through an AI agent, and route the result into the next workflow steps. Depending on project requirements, I integrated models from OpenAI, Google Gemini, Anthropic Claude, and xAI Grok.',
        architectureHighlights: [
          {
            title: 'WhatsApp & Webhook Ingestion',
            description:
              'Workflows trigger from incoming WhatsApp messages or external webhook requests and hand context to an AI agent.',
          },
          {
            title: 'Multi-Provider LLM Experience',
            description:
              'I worked across OpenAI, Google Gemini, Anthropic Claude, and xAI Grok on separate projects.',
          },
          {
            title: 'Result Routing Downstream',
            description:
              'Agent outputs are routed through subsequent workflow steps to complete automated processing.',
          },
        ],
        keyDecisions: [
          'Structured workflows to isolate agent invocation from downstream routing so different LLM providers can be used across projects.',
          'Ran independent local experiments installing and running AI models on my own machine to explore local execution firsthand.',
        ],
        techStackDetailed: [
          { category: 'LLM Providers', items: ['OpenAI', 'Google Gemini', 'Anthropic Claude', 'xAI Grok'] },
          { category: 'Automation & Channels', items: ['n8n', 'Webhooks', 'WhatsApp Cloud API', 'Tool Calling'] },
        ],
        results: [
          'Delivered AI agent workflows across WhatsApp and webhook-triggered automation projects.',
          'Gained practical experience comparing and integrating four major LLM providers alongside independent local model experiments.',
        ],
        independentNote:
          'Independent experiments: I also installed and ran AI models locally on my own computer.',
        takeaways:
          'Working across multiple LLM APIs and local models sharpened my intuition for connecting AI reasoning cleanly into deterministic automation pipelines.',
      },
    },
    {
      id: 'odoo-erp',
      index: '05',
      title: 'Odoo ERP',
      subtitle: 'Visa and loan applications',
      category: 'ERP & Python',
      filterGroup: 'erp-systems',
      icon: 'odoo',
      featured: false,
      summary:
        'I built the backend logic and application pages for two of the three modules I deployed at Madar. One supported visa applications in Iraq. The other handled loan applications in Saudi Arabia.',
      myContribution: [
        'I developed and deployed three Odoo ERP modules for international clients during my role at Madar Company (Nov 2023 – Jul 2024).',
        'I wrote the Python backend business logic and user-facing application pages for the visa-application module in Iraq.',
        'I wrote the Python backend business logic and user-facing application pages for the loan-application module in Saudi Arabia.',
      ],
      tags: ['Python', 'Odoo', 'PostgreSQL'],
      caseStudy: {
        challenge:
          'International clients at Madar needed custom ERP modules tailored to structured application processes — specifically visa applications in Iraq and loan applications in Saudi Arabia — implemented inside Odoo.',
        solution:
          'I built the Python business logic and user-facing pages on top of Odoo and PostgreSQL for two highlighted modules (part of three Odoo ERP modules I developed and deployed during my tenure at Madar).',
        architectureHighlights: [
          {
            title: 'Visa Application Module (Iraq)',
            description:
              'I implemented backend Python logic and user-facing application pages supporting visa application workflows in Iraq.',
          },
          {
            title: 'Loan Application Module (Saudi Arabia)',
            description:
              'I built backend Python logic and user-facing pages for handling loan applications in Saudi Arabia.',
          },
          {
            title: 'Part of Three Deployed Modules',
            description:
              'These two international modules are part of the three Odoo ERP modules I developed and deployed at Madar Company.',
          },
        ],
        keyDecisions: [
          'Built directly on Python, Odoo, and PostgreSQL so both backend business logic and application pages integrated natively into the ERP environment.',
        ],
        techStackDetailed: [
          { category: 'ERP & Language', items: ['Python', 'Odoo'] },
          { category: 'Database', items: ['PostgreSQL'] },
        ],
        results: [
          'Developed and deployed three Odoo ERP modules for international clients at Madar Company between November 2023 and July 2024.',
        ],
        takeaways:
          'Delivering custom ERP modules for international clients strengthened my ability to translate regional business requirements into reliable backend logic and PostgreSQL-backed application pages.',
      },
    },
    {
      id: 'smart-attendance-system',
      index: '06',
      title: 'Smart Attendance System',
      subtitle: 'Modern Academy graduation project',
      category: 'Backend & NFC',
      filterGroup: 'erp-systems',
      icon: 'nfc',
      featured: false,
      summary:
        'The system replaced paper attendance with NFC-based check-ins across three applications.',
      myContribution: [
        'I developed the shared backend serving all three applications in the system.',
        'The shared backend connected the student Android app with two Windows applications used by instructors and administrators.',
      ],
      tags: ['Shared Backend', 'NFC', 'Android', 'Windows Desktop'],
      caseStudy: {
        challenge:
          'Replacing paper-based attendance required coordinating NFC-based check-ins across three separate client applications used by students, instructors, and administrators.',
        solution:
          'I built the shared backend that connected the student Android app and the two Windows desktop applications (for instructors and administrators) around NFC-based check-in records.',
        architectureHighlights: [
          {
            title: 'Shared Backend Across Three Apps',
            description:
              'A single backend layer connected the student Android app, the instructor Windows app, and the administrator Windows app.',
          },
          {
            title: 'NFC-Based Check-Ins',
            description:
              'Replaced manual paper attendance sheets with NFC check-in workflows shared across student and staff applications.',
          },
        ],
        keyDecisions: [
          'Centralized backend logic into one shared service so the Android mobile app and both Windows desktop apps operated against consistent attendance data.',
        ],
        techStackDetailed: [
          { category: 'Core Contribution', items: ['Shared Backend Development'] },
          { category: 'Clients & Workflow', items: ['Student Android App', 'Instructor Windows App', 'Admin Windows App', 'NFC Check-Ins'] },
        ],
        results: [
          'Completed as my Bachelor of Computer Science graduation project at Modern Academy (2019 – 2023).',
          'Unified three applications across mobile and desktop through a shared backend.',
        ],
        takeaways:
          'My graduation project built my foundation in designing a single backend serving multiple distinct client platforms.',
      },
    },
  ],
  experienceHeader: {
    eyebrow: 'Career Path',
    title: 'Experience & Training',
    description:
      'Professional freelance and employment roles separated clearly from intensive training.',
    employmentGroupLabel: 'Work Experience',
    trainingGroupLabel: 'Intensive Training',
  },
  experience: [
    {
      role: 'Freelance Software Developer',
      company: 'Self-Employed / Client Projects',
      location: 'Remote',
      period: '2023 – Present',
      kind: 'freelance',
      badgeLabel: 'Freelance',
      monogram: 'FS',
      bullets: [
        'Delivered 15+ WhatsApp automation systems for clients in Egypt, Oman, Saudi Arabia, and Iraq (including Oman flows for a car wash, a pizza restaurant, and a dates and spices retailer).',
        'Connected Meta Cloud API to Node.js and n8n so customers could place orders, make payments, and request services through chat.',
        'Built AI agents for WhatsApp and webhook workflows using OpenAI models, Google Gemini, Anthropic Claude, and xAI Grok across different projects.',
      ],
      technologies: ['Node.js', 'n8n', 'Meta Cloud API', 'Webhooks', 'AI Agents', 'LLM APIs'],
    },
    {
      role: 'Odoo Developer',
      company: 'Madar Company',
      location: 'Maadi, Egypt',
      period: 'Nov 2023 – Jul 2024',
      kind: 'employment',
      badgeLabel: 'Employment',
      monogram: 'MC',
      bullets: [
        'Developed and deployed three Odoo ERP modules for international clients.',
        'Built Python business logic and user-facing pages for two highlighted modules: visa applications in Iraq and loan applications in Saudi Arabia.',
      ],
      technologies: ['Python', 'Odoo', 'PostgreSQL'],
    },
    {
      role: 'Full Stack .NET Trainee',
      company: 'Information Technology Institute (ITI)',
      location: 'Qena, Egypt',
      period: 'Jan – Jul 2026',
      kind: 'training',
      badgeLabel: 'Intensive Training',
      monogram: 'ITI',
      bullets: [
        'Built four full-stack applications at the Information Technology Institute, including FurniMind AI.',
        'Implemented 30+ REST endpoints across the program with ASP.NET Core, Entity Framework Core, and JWT authentication and authorization.',
        'Reviewed code with Git and tested endpoints manually and through integration tests.',
        'Resolved an average of 10 defects per training day and documented root causes using EF Core and SQL Server debugging.',
      ],
      technologies: ['ASP.NET Core', 'C#', 'EF Core', 'SQL Server', 'JWT', 'Angular', 'Git'],
    },
  ],
  skillsHeader: {
    eyebrow: 'Tech Stack & Tools',
    title: 'Technical Skills',
    description:
      'Grouped across backend engineering, AI & integration, web & mobile, software engineering principles, and daily tooling.',
  },
  skillCategories: [
    {
      id: 'backend-data',
      title: 'Backend and Data',
      iconClass: 'fas fa-server',
      iconColor: '#22c55e',
      items: [
        { name: 'C#', iconClass: 'devicon-csharp-plain colored' },
        { name: 'ASP.NET Core', iconClass: 'devicon-dotnetcore-plain colored' },
        { name: 'MVC', iconClass: 'fas fa-sitemap', color: '#6366f1' },
        { name: 'EF Core', iconClass: 'fas fa-cubes', color: '#8b5cf6' },
        { name: 'LINQ', iconClass: 'fas fa-filter', color: '#38bdf8' },
        { name: 'REST', iconClass: 'fas fa-code', color: '#0ea5e9' },
        { name: 'JWT', iconClass: 'fas fa-key', color: '#ec4899' },
        { name: 'Python', iconClass: 'devicon-python-plain colored' },
        { name: 'Odoo', iconClass: 'fas fa-layer-group', color: '#a24689' },
        { name: 'Node.js', iconClass: 'devicon-nodejs-plain colored' },
        { name: 'SQL Server', iconClass: 'devicon-microsoftsqlserver-plain colored' },
        { name: 'PostgreSQL', iconClass: 'devicon-postgresql-plain colored' },
        { name: 'MongoDB', iconClass: 'devicon-mongodb-plain colored' },
        { name: 'Database design & optimization', iconClass: 'fas fa-database', color: '#10b981' },
      ],
    },
    {
      id: 'ai-integration',
      title: 'AI and Integration',
      iconClass: 'fas fa-brain',
      iconColor: '#a855f7',
      items: [
        { name: 'LLM APIs', iconClass: 'fas fa-wand-magic-sparkles', color: '#a855f7' },
        { name: 'AI agents', iconClass: 'fas fa-robot', color: '#06b6d4' },
        { name: 'Tool calling', iconClass: 'fas fa-plug', color: '#f59e0b' },
        { name: 'RAG', iconClass: 'fas fa-magnifying-glass-chart', color: '#22c55e' },
        { name: 'Vector databases', iconClass: 'fas fa-diagram-project', color: '#8b5cf6' },
        { name: 'n8n', iconClass: 'fas fa-share-nodes', color: '#ea4b71' },
        { name: 'Webhooks', iconClass: 'fas fa-bolt', color: '#f97316' },
        { name: 'WhatsApp Cloud API', iconClass: 'fab fa-whatsapp', color: '#25d366' },
      ],
    },
    {
      id: 'web-mobile',
      title: 'Web and Mobile',
      iconClass: 'fas fa-laptop-code',
      iconColor: '#38bdf8',
      items: [
        { name: 'Angular', iconClass: 'devicon-angularjs-plain colored' },
        { name: 'JavaScript (ES6+)', iconClass: 'devicon-javascript-plain colored' },
        { name: 'HTML5', iconClass: 'devicon-html5-plain colored' },
        { name: 'CSS3', iconClass: 'devicon-css3-plain colored' },
        { name: 'Bootstrap', iconClass: 'devicon-bootstrap-plain colored' },
        { name: 'Responsive design', iconClass: 'fas fa-mobile-screen-button', color: '#38bdf8' },
        { name: 'Kotlin', iconClass: 'devicon-kotlin-plain colored' },
        { name: 'Jetpack Compose', iconClass: 'devicon-jetpackcompose-plain colored' },
      ],
    },
    {
      id: 'engineering',
      title: 'Engineering',
      iconClass: 'fas fa-compass-drafting',
      iconColor: '#f59e0b',
      items: [
        { name: 'C++', iconClass: 'devicon-cplusplus-plain colored' },
        { name: 'OOP', iconClass: 'fas fa-cube', color: '#38bdf8' },
        { name: 'Data structures', iconClass: 'fas fa-network-wired', color: '#22c55e' },
        { name: 'SOLID', iconClass: 'fas fa-shield-halved', color: '#f59e0b' },
        { name: 'Design patterns', iconClass: 'fas fa-puzzle-piece', color: '#a855f7' },
        { name: 'Clean Architecture', iconClass: 'fas fa-layer-group', color: '#10b981' },
        { name: 'Onion Architecture', iconClass: 'fas fa-bullseye', color: '#06b6d4' },
        { name: 'Three-tier architecture', iconClass: 'fas fa-bars-staggered', color: '#6366f1' },
        { name: 'Agile collaboration', iconClass: 'fas fa-users-gear', color: '#38bdf8' },
      ],
    },
    {
      id: 'tools-testing',
      title: 'Tools and Testing',
      iconClass: 'fas fa-screwdriver-wrench',
      iconColor: '#0ea5e9',
      items: [
        { name: 'Git', iconClass: 'devicon-git-plain colored' },
        { name: 'GitHub', iconClass: 'fab fa-github' },
        { name: 'Visual Studio', iconClass: 'devicon-visualstudio-plain colored' },
        { name: 'VS Code', iconClass: 'devicon-vscode-plain colored' },
        { name: 'Postman', iconClass: 'devicon-postman-plain colored' },
        { name: 'Swagger', iconClass: 'devicon-swagger-plain colored' },
        { name: 'Scalar', iconClass: 'fas fa-book-open', color: '#10b981' },
        { name: 'HTTP', iconClass: 'fas fa-globe', color: '#0ea5e9' },
        { name: 'Manual & automated testing', iconClass: 'fas fa-vial-circle-check', color: '#22c55e' },
        { name: 'Code review', iconClass: 'fas fa-code-pull-request', color: '#a855f7' },
        { name: 'Debugging', iconClass: 'fas fa-bug', color: '#ef4444' },
      ],
    },
  ],
  howIWorkHeader: {
    eyebrow: 'Engineering Approach',
    title: 'How I Work',
    description:
      'Consistent engineering habits shaped by building .NET APIs, debugging SQL/EF Core issues, and connecting production automation workflows.',
  },
  howIWork: [
    {
      icon: 'architecture',
      title: 'Structured Architecture',
      description:
        'I apply SOLID principles, design patterns, and Clean, Onion, or three-tier separation so APIs and business logic stay easy to reason about.',
    },
    {
      icon: 'testing',
      title: 'Testing & Code Review',
      description:
        'I review changes with Git and verify endpoints with manual, integration, and automated testing — including 209 passing backend tests on Al Eman Grocery.',
    },
    {
      icon: 'debug',
      title: 'Root-Cause Debugging',
      description:
        'I trace defects systematically with EF Core and SQL Server debugging, resolving an average of 10 defects per training day at ITI with documented root causes.',
    },
    {
      icon: 'integration',
      title: 'Practical Integrations',
      description:
        'I connect APIs directly to the channels businesses already use — WhatsApp Cloud API, webhooks, n8n workflows, RAG retrieval, and LLM agents.',
    },
  ],
  educationHeader: {
    eyebrow: 'Education & Credentials',
    title: 'Education, Training & Languages',
    credentialsSubtitle: 'Training Credential',
    languagesLabel: 'Languages',
  },
  education: [
    {
      degree: 'Bachelor of Computer Science',
      institution: 'Modern Academy',
      period: '2019 – 2023',
      location: 'Egypt',
      graduationProject:
        'Smart Attendance System — NFC-based check-ins with a shared backend across a student Android app and two Windows apps.',
    },
  ],
  certificates: [
    {
      title: 'Full Stack .NET Development',
      issuer: 'Information Technology Institute (ITI)',
      period: '2026',
      note: 'Credential verification link pending confirmation.',
    },
  ],
  languages: [
    { name: 'Arabic', proficiency: 'Native' },
    { name: 'English', proficiency: 'Proficient' },
  ],
  contact: {
    eyebrow: "Let's Talk",
    title: 'Contact',
    ctaHeading: 'Looking for a .NET Backend Developer with AI & automation experience?',
    subtitle:
      'I am open to .NET backend roles and selected API, AI workflow, or WhatsApp automation projects. Reach out directly by email or connect on LinkedIn and GitHub.',
    directChannelsTitle: 'Direct Channels',
    emailLabel: 'Email',
    linkedinLabel: 'LinkedIn',
    githubLabel: 'GitHub',
    cvLabel: 'Download CV',
    form: {
      title: 'Send a Direct Message',
      nameLabel: 'Your Name or Company',
      namePlaceholder: 'Your name or company',
      emailLabel: 'Email Address',
      emailPlaceholder: 'name@company.com',
      typeLabel: 'Inquiry Type',
      types: [
        { value: 'backend-role', label: '.NET Backend Developer Role' },
        { value: 'ai-automation', label: 'AI Agents / RAG / n8n Automation' },
        { value: 'whatsapp-integration', label: 'WhatsApp Cloud API Integration' },
        { value: 'odoo-erp', label: 'Odoo ERP Module Development' },
        { value: 'other', label: 'General Inquiry' },
      ],
      messageLabel: 'Message',
      messagePlaceholder:
        'Share details about the role, project scope, timeline, or technical requirements...',
      submitButton: 'Open in Email Client',
      submittingButton: 'Preparing Email...',
      successMessage:
        'Your email client has been opened with your message pre-filled and ready to send.',
      errorMessage: 'Please complete all required fields with valid information.',
      mailtoPrompt:
        'Submitting opens your default email client addressed to salehmohamed.official01@gmail.com.',
    },
  },
  footer: {
    tagline: 'Saleh Mohamed Abdelgaber — .NET Backend Developer | AI Applications & Automation',
    copyright: `© ${new Date().getFullYear()} Saleh Mohamed Abdelgaber`,
    backToTop: 'Back to Top',
  },
};
