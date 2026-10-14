import { PortfolioData } from '../models/portfolio.models';

export const PORTFOLIO_DATA_EN: PortfolioData = {
  lang: 'en',
  dir: 'ltr',
  name: 'Saleh Mohamed',
  fullName: 'Saleh Mohamed Abdelgaber',
  monogram: 'SM',
  role: 'Software Engineer | Backend .NET Developer',
  nav: [
    { id: 'home', label: 'Home', href: '/' },
    { id: 'about', label: 'About', href: '/about' },
    { id: 'projects', label: 'Projects', href: '/projects' },
    { id: 'services', label: 'Services', href: '/services' },
    { id: 'contact', label: 'Contact', href: '/contact' },
  ],
  hero: {
    eyebrow: 'Software Engineer | Backend .NET Developer',
    headline: 'I engineer dependable backend architectures, secure RESTful APIs, and mission-critical business integrations.',
    supporting:
      'Backend-focused Software Engineer with deep hands-on expertise in ASP.NET Core, C#, Entity Framework Core, SQL Server, and Clean Architecture. Over 3 years of practical experience delivering 15+ automated production systems, Odoo ERP modules, and high-throughput integrations across Egypt, Saudi Arabia, Oman, and Iraq.',
    primaryCta: 'View Projects',
    secondaryCta: 'Get in Touch',
    availability: {
      status: 'Open for Backend Roles & Selected Contracts',
      location: 'Based in Cairo, Egypt (UTC+2)',
      note: 'Available for Gulf & International Remote/Relocation Opportunities',
    },
    editorialCard: {
      title: 'Engineering Philosophy',
      statement:
        'Software architecture is about building systems that are predictable under load, resilient against failure, and straightforward to maintain long after deployment.',
      focusAreas: [
        'ASP.NET Core & C# Enterprise APIs',
        'Clean & Onion Architecture Separation',
        'Relational Schema Design & SQL Optimization',
        'Event-Driven Webhook & Messaging Integrations',
      ],
      caption: 'Saleh Mohamed · Backend .NET Engineer',
    },
  },
  workHeader: {
    eyebrow: 'Portfolio',
    title: 'Featured Projects',
    description:
      'Production-tested backend systems, full-stack applications, and automated integration pipelines built for real-world enterprise utility.',
    viewCaseStudy: 'Read Case Study',
    closeCaseStudy: 'Close Case Study',
  },
  projects: [
    {
      id: 'furnimind-ai',
      index: '01',
      title: 'FurniMind AI Marketplace & Catalog Engine',
      tagline: 'ITI Graduation Project: ASP.NET Core & Angular platform with 30+ secure REST endpoints and automated WhatsApp ordering.',
      category: 'Full Stack .NET & AI',
      featured: true,
      problem:
        'Modern furniture commerce requires multi-dimensional product modeling (materials, dimensions, finishes) linked to role-based vendor allocations, AI recommendations, and automated customer order notifications.',
      solutionSummary:
        'Engineered 30+ secure RESTful API endpoints using ASP.NET Core and EF Core with JWT authentication, Clean Architecture, AI recommendation integration, and automated n8n WhatsApp order notifications.',
      tags: ['ASP.NET Core', 'C#', 'EF Core', 'JWT', 'SQL Server', 'Angular', 'N8N', 'WhatsApp Cloud API'],
      caseStudy: {
        challenge:
          'The platform demanded a secure multi-role architecture (Admin, Vendor, Customer) capable of handling dynamic product variants, AI recommendation services, and synchronous order triage with external chat channels while strictly guarding against unauthorized API access.',
        solution:
          'Implemented Clean Architecture with domain handlers in ASP.NET Core, secured all 30+ endpoints with JWT claims-based authorization, utilized SQL Server with EF Core query optimizations, and connected n8n automated workflows for WhatsApp order notifications.',
        architectureHighlights: [
          {
            title: '30+ Secured RESTful Endpoints',
            description:
              'Built and documented comprehensive REST APIs using Swagger/OpenAPI with strict JWT role-based access control and payload validation.',
          },
          {
            title: 'Automated Messaging Workflows',
            description:
              'Integrated Meta Cloud API via n8n to dispatch instant order confirmations, customer triage, and vendor updates over WhatsApp.',
          },
          {
            title: 'EF Core & SQL Server Tuning',
            description:
              'Employed split queries, non-tracking reads (`AsNoTracking`), and relational normalization to achieve sub-50ms catalog retrieval.',
          },
        ],
        keyDecisions: [
          'Employed Clean Architecture to completely decouple domain logic from API controllers and EF Core data mapping.',
          'Adopted Git-based code reviews and rigorous integration testing before each milestone submission.',
          'Integrated Angular frontend client via strongly-typed contract models matching ASP.NET Core DTOs.',
        ],
        techStackDetailed: [
          { category: 'Backend Engine', items: ['ASP.NET Core Web API', '.NET 8', 'C#', 'JWT Auth'] },
          { category: 'Data & ORM', items: ['SQL Server', 'Entity Framework Core', 'LINQ Projections'] },
          { category: 'Automation & APIs', items: ['n8n', 'WhatsApp Cloud API', 'REST APIs', 'Swagger'] },
          { category: 'Frontend Client', items: ['Angular', 'TypeScript', 'Responsive SCSS'] },
        ],
        takeaways:
          'Delivered a robust, high-performance graduation project demonstrating complete mastery of modern enterprise .NET development, clean domain boundaries, and multi-channel system integration.',
      },
    },
    {
      id: 'whatsapp-commerce',
      index: '02',
      title: 'Multi-Client WhatsApp Commerce Platforms',
      tagline: 'Delivered 15+ WhatsApp-integrated commerce platforms across Egypt, Oman, Saudi Arabia, and Iraq with full web parity.',
      category: 'API Integration & Automation',
      featured: true,
      problem:
        'Businesses in the Gulf region lose sales when forcing customers into heavy web apps. They needed full e-commerce functionality (catalog browsing, ordering, payments, service requests) entirely inside WhatsApp chat.',
      solutionSummary:
        'Engineered conversational ordering workflows using Node.js and N8N integrated with Meta Cloud API, replicating complete e-commerce feature parity across diverse industries (pizza restaurant, car wash, perfumery).',
      tags: ['Node.js', 'Meta Cloud API', 'N8N', 'Webhooks', 'REST APIs', 'PostgreSQL'],
      caseStudy: {
        challenge:
          'WhatsApp messages arrive asynchronously without guaranteed ordering. The solution had to track user conversational states, validate cart items, process payment confirmations, and sync data into client databases without losing leads.',
        solution:
          'Designed a resilient stateful webhook ingestion engine with idempotent event processing, n8n workflow pipelines, and live database synchronization for orders, inventory deductions, and staff escalations.',
        architectureHighlights: [
          {
            title: 'Full E-Commerce Parity in Chat',
            description:
              'Enabled catalog browsing, item selection with custom options, order placement, and delivery address verification inside WhatsApp.',
          },
          {
            title: 'Resilient Webhook Handlers',
            description:
              'Signature validation, idempotent deduplication based on message IDs, and sub-second 200 OK webhook acknowledgments.',
          },
          {
            title: 'Multi-Sector Adaptability',
            description:
              'Successfully deployed across restaurant ordering, car wash appointment booking, and dates & spices retail in Oman and KSA.',
          },
        ],
        keyDecisions: [
          'Decoupled incoming webhook reception from business workflow execution to prevent webhook timeouts.',
          'Utilized state persistence to allow customers to resume order building seamlessly across multiple hours.',
        ],
        techStackDetailed: [
          { category: 'Runtime & APIs', items: ['Node.js', 'Express', 'Meta Cloud API (WhatsApp)', 'Webhooks'] },
          { category: 'Orchestration', items: ['n8n Engine', 'Custom JS Workflow Nodes'] },
          { category: 'Databases', items: ['PostgreSQL', 'MySQL', 'Redis Caching'] },
        ],
        takeaways:
          'Proven ability to design and deliver high-conversion, mission-critical automation systems that drive actual business revenue for international clients.',
      },
    },
    {
      id: 'smart-attendance-system',
      index: '03',
      title: 'Smart Attendance System (NFC-Based)',
      tagline: 'Bachelor Graduation Project: 3-application architecture replacing manual paper attendance with contactless NFC authentication.',
      category: 'Enterprise Systems & IoT',
      featured: false,
      problem:
        'University and institutional attendance relying on physical sheets suffered from proxy signing, manual tallying errors, and significant lecture time loss.',
      solutionSummary:
        'Architected a 3-tier attendance ecosystem connecting a Student Android app, Doctor Windows desktop app, and Management Windows dashboard backed by a central database.',
      tags: ['C#', '.NET', 'NFC Technology', 'SQL Server', '3-Tier Architecture'],
      caseStudy: {
        challenge:
          'Simultaneous verification of hundreds of students entering lecture halls required instant (< 500ms) validation without allowing duplicate card taps or fraudulent offline logs.',
        solution:
          'Engineered a synchronized client-server architecture with NFC hardware readers, validation algorithms against student enrollment rosters, and automated attendance reporting for administration.',
        architectureHighlights: [
          {
            title: '3-Application Architecture',
            description:
              'Designed cohesive interfaces for Student Android scanning, Doctor Windows lecture management, and Admin audit dashboards.',
          },
          {
            title: 'Hardware NFC Protocols',
            description:
              'Securely read and decrypted card IDs to match student records with anti-passback and duplicate-scan prevention rules.',
          },
          {
            title: 'Centralized Relational Ledger',
            description:
              'SQL Server database recording lecture instances, attendance timestamps, and absence thresholds with zero data loss.',
          },
        ],
        keyDecisions: [
          'Implemented 3-Tier architecture to isolate data access logic from Android and Windows presentation layers.',
          'Utilized optimistic locking to handle peak concurrent taps at lecture start.',
        ],
        techStackDetailed: [
          { category: 'Backend & Desktop', items: ['C#', '.NET', 'Windows Forms / WPF'] },
          { category: 'Mobile & Hardware', items: ['Android SDK', 'NFC Tag Readers'] },
          { category: 'Database', items: ['SQL Server', 'Relational Schemas', 'Stored Procedures'] },
        ],
        takeaways:
          'Showcased deep software architecture foundation, hardware protocol integration, and building reliable distributed systems during university graduation.',
      },
    },
    {
      id: 'odoo-erp-modules',
      index: '04',
      title: 'International Odoo ERP Custom Modules',
      tagline: 'Custom business modules for international clients, including visa application (Iraq) and loan management (Saudi Arabia).',
      category: 'ERP & Business Systems',
      featured: false,
      problem:
        'International enterprises required specialized ERP workflows not supported by out-of-the-box software, including government visa compliance and financial loan calculations.',
      solutionSummary:
        'Built and deployed 3 custom Odoo modules by writing Python backend logic, complex state workflows, and PostgreSQL database queries at Madar Company.',
      tags: ['Python', 'Odoo ERP', 'PostgreSQL', 'XML', 'Business Automation'],
      caseStudy: {
        challenge:
          'Handling sensitive financial transactions in Saudi Arabia and regulatory visa approval hierarchies in Iraq with strict audit trails and zero data corruption.',
        solution:
          'Created modular Odoo extensions implementing automated multi-stage approval pipelines, fee schedules, document attachments, and PDF report generation.',
        architectureHighlights: [
          {
            title: 'Visa Application Workflow (Iraq)',
            description:
              'Multi-tier verification pipeline tracking applicant documentation, consular verification, and status alerts.',
          },
          {
            title: 'Loan Application System (Saudi Arabia)',
            description:
              'Financial computation engine calculating repayment schedules, risk evaluations, and branch authorization states.',
          },
          {
            title: 'Relational PostgreSQL Modeling',
            description:
              'Custom models and relational constraints ensuring atomic updates across ledgers and customer profiles.',
          },
        ],
        keyDecisions: [
          'Used native Odoo ORM methods with Python to ensure full compatibility with enterprise updates.',
          'Implemented role-based permissions preventing unauthorized stage transitions.',
        ],
        techStackDetailed: [
          { category: 'Backend Engine', items: ['Python', 'Odoo Framework (v16/v17)'] },
          { category: 'Database', items: ['PostgreSQL', 'Complex Relational Queries'] },
          { category: 'Reporting & Views', items: ['XML', 'QWeb Reports'] },
        ],
        takeaways:
          'Demonstrated expertise in enterprise ERP customization, international client collaboration, and complex domain workflow modeling.',
      },
    },
  ],
  experienceHeader: {
    eyebrow: 'Career Path',
    title: 'Professional Experience',
    description:
      '3+ years of building backend software, enterprise training, and delivering automated client systems across the Middle East.',
  },
  experience: [
    {
      role: 'Freelance Software Developer',
      company: 'Self-employed',
      location: 'Remote',
      period: '2023 – present',
      remote: true,
      bullets: [
        'Delivered 15+ WhatsApp-integrated automation systems for clients across Egypt, Oman, Saudi Arabia, and Iraq by building chat-based ordering workflows using Node.js and N8N with feature parity to full web applications.',
        'Replicated complete e-commerce functionality (ordering, payments, service requests) through chat interfaces by integrating Meta Cloud API with backend automation logic across 15+ client projects.',
      ],
      technologies: ['Node.js', 'N8N', 'Meta Cloud API', 'Webhooks', 'REST APIs', 'PostgreSQL / MySQL'],
    },
    {
      role: 'Full Stack .NET Trainee',
      company: 'Information Technology Institute (ITI)',
      location: 'Qena, Egypt',
      period: '01/2026 – 07/2026',
      remote: false,
      bullets: [
        'Delivered 4 full-stack applications, including the FurniMind AI graduation project, by building 30+ RESTful API endpoints using ASP.NET Core, EF Core, and JWT authentication, following MVC architecture and Git-based code review practices.',
        'Maintained stable application performance across all trainee projects by resolving an average of 10 bugs/defects daily, debugging with Entity Framework Core and SQL Server and documenting root causes for each fix.',
        'Secured all built REST APIs against unauthorized access by implementing JWT-based authentication and authorization on 30+ endpoints, validating functionality through manual and integration testing before each submission.',
      ],
      technologies: ['ASP.NET Core', 'C#', 'Entity Framework Core', 'SQL Server', 'JWT Auth', 'REST APIs', 'Angular'],
    },
    {
      role: 'Odoo Developer',
      company: 'Madar Company',
      location: 'Maadi, Egypt',
      period: '11/2023 – 07/2024',
      remote: false,
      bullets: [
        'Built and deployed 3 Odoo (ERP) modules for international clients by developing backend logic and front-end pages in Python, including a visa-application system (Iraq) and a loan-application system (Saudi Arabia).',
      ],
      technologies: ['Python', 'Odoo ERP', 'PostgreSQL', 'XML', 'Business Logic'],
    },
  ],
  educationHeader: {
    eyebrow: 'Academics',
    title: 'Education',
  },
  education: [
    {
      degree: 'Bachelor of Computer Science',
      institution: 'Modern Academy',
      period: '2019 – 2023',
      location: 'Cairo, Egypt',
      graduationProject: 'Smart Attendance System (NFC-based, 3-application architecture)',
    },
  ],
  certificatesHeader: {
    eyebrow: 'Credentials',
    title: 'Certificates & Intensive Programs',
  },
  certificates: [
    {
      title: 'Full Stack .NET Development',
      issuer: 'Information Technology Institute (ITI)',
      period: '2026',
      url: 'https://drive.google.com/drive/folders/1gtORFZ4C65gYT_kYbB8fscnhjoU0uLSV?usp=sharing',
    },
  ],
  expertiseHeader: {
    eyebrow: 'Approach',
    title: 'How I Approach Technical Problems',
    description:
      'Disciplined backend development: systems that run predictably, handle edge cases gracefully, and keep business data safe.',
  },
  approachPillars: [
    {
      number: '01',
      title: 'Backend Architecture & Clean Boundaries',
      summary:
        'Structuring software so core domain rules remain decoupled from frameworks, user interfaces, and database drivers. Clean boundaries make systems straightforward to test, audit, and evolve over time.',
      principles: [
        'Clean Architecture, Onion Architecture, and 3-Tier separation',
        'Explicit domain entities with rich validations and SOLID principles',
        'Command/Query separation for readable execution paths',
      ],
      technologies: ['ASP.NET Core', 'C#', 'Clean Architecture', 'SOLID Principles'],
    },
    {
      number: '02',
      title: 'Secure API Design & Contract Standards',
      summary:
        'Designing public contracts that frontend applications and external platforms consume with confidence. Every endpoint incorporates standard HTTP conventions, structured error payloads, and idempotent guarantees.',
      principles: [
        'Strict RESTful conventions and OpenAPI / Swagger specifications',
        'JWT claims-based authentication and role-based authorization',
        'Signature verification and replay protection on webhooks',
      ],
      technologies: ['REST APIs', 'JWT', 'Swagger', 'Scalar', 'Postman'],
    },
    {
      number: '03',
      title: 'Database Architecture & Query Optimization',
      summary:
        'A backend application is only as resilient as its data model. I focus on normalized relational schemas, disciplined indexing strategies, safe migrations, and optimizing queries to eliminate bottlenecks.',
      principles: [
        'Relational normalization to prevent data redundancy and anomalies',
        'Index optimization and query refactoring (EF Core `AsNoTracking`, split queries)',
        'Concurrency tokens to avoid accidental silent data overwrites',
      ],
      technologies: ['SQL Server', 'PostgreSQL', 'EF Core', 'LINQ', 'MongoDB'],
    },
    {
      number: '04',
      title: 'Automation Workflows & Third-Party Integrations',
      summary:
        'Connecting disparate operational tools into automated workflows. Building event-driven pipelines that link webhooks with WhatsApp Cloud API and databases to remove manual bottlenecks.',
      principles: [
        'Multi-step workflow orchestration using n8n and Node.js',
        'Idempotent message deduplication and decoupled background processing',
        'Two-way system synchronization between messaging and core databases',
      ],
      technologies: ['N8N', 'Node.js', 'Meta Cloud API', 'Webhooks', 'REST APIs'],
    },
    {
      number: '05',
      title: 'Debugging, Root-Cause Troubleshooting & Quality',
      summary:
        'Proven ability to detect issues and troubleshoot their root causes quickly, resolving 10+ defects daily during intensive ITI training and maintaining rock-solid production stability under tight deadlines.',
      principles: [
        'Systematic root-cause analysis and clear fix documentation',
        'Comprehensive manual and integration testing before deployments',
        'Git-based code reviews and agile collaboration practices',
      ],
      technologies: ['Git / GitHub', 'Visual Studio', 'Integration Testing', 'Code Reviews'],
    },
  ],
  servicesHeader: {
    eyebrow: 'Offerings',
    title: 'Areas of Collaboration',
    description:
      'Practical engineering capabilities for companies seeking dependable backend infrastructure, integrations, and business automation.',
  },
  services: [
    {
      index: '01',
      title: 'ASP.NET Core Web API & Backend Development',
      description:
        'Build high-performance, maintainable APIs that power web and mobile applications with dependable business logic, security, and rock-solid uptime.',
      deliverables: [
        'Clean Architecture API solution structure (.NET / ASP.NET Core)',
        'Authentication and role-based authorization (JWT, claims-based)',
        'Comprehensive OpenAPI / Swagger / Scalar documentation',
      ],
    },
    {
      index: '02',
      title: 'WhatsApp Automation & Meta Cloud API Integrations',
      description:
        'Automate customer ordering, inquiries, appointment booking, and notifications directly inside WhatsApp with feature parity to full web apps.',
      deliverables: [
        'Custom conversational workflows (Node.js & n8n)',
        'Secure webhook listeners with signature verification and retry logic',
        'Real-time database and CRM synchronization',
      ],
    },
    {
      index: '03',
      title: 'Enterprise ERP & Odoo Custom Modules',
      description:
        'Design, build, and deploy custom business logic, approval workflows, and specialized modules tailored to your organizational requirements.',
      deliverables: [
        'Custom Python backend logic and PostgreSQL schema extensions',
        'Multi-stage approval hierarchies and regulatory compliance checks',
        'Custom reporting and third-party data synchronization',
      ],
    },
    {
      index: '04',
      title: 'Database Design, Optimization & EF Core Refactoring',
      description:
        'Eliminate slow queries, resolve concurrency issues, and design scalable relational schemas that handle growth without constant emergency fixes.',
      deliverables: [
        'Relational schema design and normalization review',
        'EF Core query optimization (`AsNoTracking`, projection queries)',
        'Indexing strategies for high-frequency search and transaction tables',
      ],
    },
  ],
  about: {
    eyebrow: 'About',
    title: 'Crafting Predictable, Resilient Backend Systems',
    leadParagraph:
      'I am Saleh Mohamed Abdelgaber, a Software Engineer and Backend .NET Developer based in Cairo, Egypt. I specialize in building reliable web APIs, scalable database architectures, and automated business integrations.',
    bodyParagraphs: [
      'My journey combines intensive full-stack .NET software engineering at the Information Technology Institute (ITI) with 3+ years of delivering production automation and ERP systems for international clients across Egypt, Saudi Arabia, Oman, and Iraq.',
      'During my time at ITI, I built 4 full-stack applications including the FurniMind AI graduation project with 30+ secured API endpoints, maintaining a record of resolving 10+ defects daily with deep EF Core and SQL Server root-cause debugging.',
      'As a freelance developer, I have engineered 15+ WhatsApp-integrated commerce platforms with full web parity using Node.js and N8N, helping businesses automate ordering, payments, and customer workflows directly through chat.',
      'I believe great backend software is quiet, predictable under load, and straightforward for teammates to maintain and evolve.',
    ],
    coreValues: [
      {
        title: 'Pragmatism Over Cleverness',
        description: 'Simple, readable code with explicit domain intent is always superior to convoluted cleverness.',
      },
      {
        title: 'Data Integrity First',
        description: 'UI state can be refreshed, but corrupted database records can break business trust permanently.',
      },
      {
        title: 'Defensive Integration Design',
        description: 'Third-party APIs fail and change. Backend code must handle failure gracefully by design.',
      },
    ],
    toolkit: [
      {
        category: 'Backend (Professional)',
        items: ['ASP.NET Core', 'C#', 'EF Core', 'LINQ', 'JWT', 'RESTful API', 'MVC', 'Odoo (Python)', 'Node.js'],
      },
      {
        category: 'Databases (Professional)',
        items: ['SQL Server', 'Database Design & Optimization', 'PostgreSQL', 'MongoDB'],
      },
      {
        category: 'Architecture & Principles',
        items: ['Clean Architecture', 'Onion Architecture', '3-Tier Architecture', 'SOLID Principles', 'Design Patterns'],
      },
      {
        category: 'Tools & Practices',
        items: ['Git / GitHub', 'Visual Studio', 'VS Code', 'Swagger', 'Postman', 'Scalar', 'N8N', 'Code Reviews', 'Debugging & Root-Cause Troubleshooting'],
      },
      {
        category: 'Frontend & Foundations',
        items: ['Angular', 'JavaScript (ES6+)', 'C++', 'OOP', 'Data Structures', 'HTML5', 'CSS3', 'Bootstrap'],
      },
    ],
  },
  contact: {
    eyebrow: 'Connect',
    title: "Let's Build Something Dependable",
    subtitle:
      'Whether you are hiring a dedicated Backend .NET Developer for your engineering team or seeking custom API integrations and automation systems, feel free to reach out directly.',
    directChannelsTitle: 'Direct Channels',
    directChannelsHint: 'Verified profiles and direct communication channels:',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    linkedinLabel: 'LinkedIn',
    githubLabel: 'GitHub',
    cvLabel: 'Curriculum Vitae (PDF)',
    certificatesLabel: 'ITI Certificates (Google Drive)',
    form: {
      title: 'Send a Direct Message',
      nameLabel: 'Your Name or Company',
      namePlaceholder: 'Alex Reed or TechCorp',
      emailLabel: 'Email Address',
      emailPlaceholder: 'name@company.com',
      typeLabel: 'Inquiry Type',
      types: [
        { value: 'backend-role', label: 'Backend / .NET Engineering Role' },
        { value: 'api-integration', label: 'API & Third-Party Integration Project' },
        { value: 'whatsapp-automation', label: 'WhatsApp & Messaging Automation' },
        { value: 'odoo-consulting', label: 'Odoo ERP / Business Systems' },
        { value: 'database-optimization', label: 'Database & Architecture Consulting' },
        { value: 'other', label: 'General Inquiry' },
      ],
      messageLabel: 'Project Context or Role Details',
      messagePlaceholder:
        'Please describe the scope, timeline, and key technical requirements of your inquiry...',
      submitButton: 'Send Message via Email',
      submittingButton: 'Preparing Message...',
      successMessage:
        'Your inquiry has been prepared! Your email client will open with the prefilled message.',
      errorMessage: 'Please fill in all required fields with valid information before proceeding.',
      mailtoPrompt:
        'Submitting opens your default email client with your message pre-filled for direct communication.',
    },
  },
  footer: {
    tagline: 'Engineering reliable backend systems with discipline, clarity, and purpose.',
    copyright: `© ${new Date().getFullYear()} Saleh Mohamed Abdelgaber. All rights reserved.`,
    statusText: 'Open for Backend Roles & Selected Contracts · Gulf & Global Remote',
    backToTop: 'Back to Top ↑',
  },
};
