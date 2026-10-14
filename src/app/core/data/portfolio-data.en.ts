import { PortfolioData } from '../models/portfolio.models';

export const PORTFOLIO_DATA_EN: PortfolioData = {
  lang: 'en',
  dir: 'ltr',
  name: 'Saleh Mohamed',
  monogram: 'SM',
  role: 'Software Engineer // Backend & Systems Integrations',
  nav: [
    { id: 'work', label: 'Work', href: '#work' },
    { id: 'expertise', label: 'Expertise', href: '#expertise' },
    { id: 'services', label: 'Services', href: '#services' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],
  hero: {
    eyebrow: 'SOFTWARE ENGINEER / BACKEND & INTEGRATIONS',
    headline: 'I build reliable backend systems and integrations that solve real business problems.',
    supporting:
      'Specializing in .NET and ASP.NET Core backend services, transactional data modeling, mission-critical third-party integrations, and end-to-end business workflow automation.',
    primaryCta: 'Explore Selected Work',
    secondaryCta: 'Get in Touch',
    cvCta: 'Curriculum Vitae',
    availability: {
      status: 'Open for Backend Roles & Integrations',
      location: 'Cairo, Egypt (UTC+2)',
      focus: 'Gulf & International Opportunities',
      timezone: 'Available for Remote & Hybrid Engagements',
    },
    specCard: {
      systemTag: 'SYS.ARCH // SPEC-2026',
      systemTitle: 'BACKEND CORE SPECIFICATION',
      principlesHeader: 'ARCHITECTURAL PRINCIPLES',
      principles: [
        'Domain-Driven & Clean Architecture boundaries',
        'Idempotent API endpoints & resilient webhook ingest',
        'Strict transactional consistency & concurrency control',
        'Decoupled business logic from external dependencies',
      ],
      coreStackHeader: 'PRIMARY TECHNOLOGY FOCUS',
      coreStack: [
        'C# / .NET 8 & 9',
        'ASP.NET Core Web APIs',
        'Entity Framework Core',
        'SQL Server / PostgreSQL',
        'REST & Webhook Integrations',
        'n8n / Node.js Automation',
      ],
      pipelineHeader: 'DATA & WORKFLOW PIPELINE',
      pipelineSteps: [
        { num: '01', label: 'Ingest & Validate', desc: 'Schema validation, Auth & rate limiting' },
        { num: '02', label: 'Domain Core', desc: 'Business rules & transactional state changes' },
        { num: '03', label: 'Persistence & Events', desc: 'ACID storage, audit trails & webhooks' },
      ],
      architectureBadge: 'STABILITY // SCALABILITY // AUDITABILITY',
    },
  },
  workHeader: {
    eyebrow: 'SELECTED WORK',
    title: 'Featured Engineering Systems',
    description:
      'Curated backend architectures, custom data platforms, and workflow automation engines built for verifiable business utility.',
    viewCaseStudy: 'View System Architecture',
    closeCaseStudy: 'Close Case Study',
    featuredTag: 'FEATURED ARCHITECTURE',
    sourceCodeTag: 'Repository',
    liveDemoTag: 'Live System',
    configuredNotice: 'Live deployment / source URL configured upon formal inquiry',
  },
  projects: [
    {
      id: 'homeai-marketplace',
      index: '01',
      title: 'HomeAI Furniture Marketplace',
      tagline: 'Multi-Vendor Commerce Engine & Product Variant Schema',
      category: 'Enterprise Backend & Relational Architecture',
      featured: true,
      badge: 'ARCHITECTURAL CORE',
      problem:
        'Furniture commerce requires complex, multi-dimensional product modeling (materials, dimensions, finishes, custom fabrics) combined with vendor-specific stock allocations and dynamic markup rules.',
      solutionSummary:
        'Architected an ASP.NET Core and Entity Framework Core backend utilizing SQL Server for rigorous data consistency, normalized variant attribute matrices, and optimized relational querying.',
      tags: ['ASP.NET Core', 'C#', 'EF Core', 'SQL Server', 'Angular', 'Clean Architecture', 'RESTful API'],
      repoUrl: undefined,
      liveUrl: undefined,
      caseStudy: {
        challenge:
          'In multi-vendor furniture retail, a single sofa may have 40+ variations across upholstery, wood stain, and modular configurations. Standard flat e-commerce catalogs fail when vendors require independent lead times, tiered shipping calculations, and atomic inventory locks during multi-item checkouts.',
        solution:
          'Engineered a normalized database schema with separated product definitions, SKU matrices, and vendor pricing layers. Implemented repository-pattern domain handlers in ASP.NET Core with strict validation pipelines, ensuring data integrity before persistence.',
        architectureHighlights: [
          {
            title: 'Attribute & Variant Matrix Engine',
            description:
              'Dynamic attribute schema permitting arbitrary dimensional specifications without schema migrations or unstructured JSON query bottlenecks.',
          },
          {
            title: 'Vendor-Level Inventory & Pricing Partitioning',
            description:
              'Isolated vendor catalogs with custom commission algorithms and optimistic concurrency tokens on inventory ledger tables.',
          },
          {
            title: 'Optimized Query Execution with EF Core',
            description:
              'Split queries, explicit projections (`AsNoTracking`), and indexed foreign keys ensuring sub-50ms catalog retrieval under concurrent load.',
          },
        ],
        keyDecisions: [
          'Employed Clean Architecture to isolate catalog domain rules from EF Core persistence mechanics.',
          'Used SQL Server indexed views and composite indexes for multi-faceted catalog filtering.',
          'Integrated Angular frontend client via strongly-typed OpenAPI contracts.',
        ],
        techStackDetailed: [
          { category: 'Backend Engine', items: ['ASP.NET Core Web API', '.NET 8', 'C#'] },
          { category: 'Data & ORM', items: ['SQL Server', 'Entity Framework Core', 'LINQ Projections'] },
          { category: 'Frontend Client', items: ['Angular', 'TypeScript', 'SCSS'] },
          { category: 'Patterns', items: ['Clean Architecture', 'Repository & Unit of Work', 'DTO Validation'] },
        ],
        takeaways:
          'Demonstrates how disciplined relational modeling eliminates edge-case inventory discrepancies while maintaining snappy catalog performance across complex product hierarchies.',
      },
    },
    {
      id: 'whatsapp-automation',
      index: '02',
      title: 'WhatsApp Automation & AI Integrations',
      tagline: 'Event-Driven Messaging & Intelligent Ingestion Workflows',
      category: 'API Integration & Workflow Automation',
      featured: false,
      badge: 'EVENT-DRIVEN AUTOMATION',
      problem:
        'Customer service teams frequently face message volume spikes, unstructured customer inquiries, and manual data transcription errors between messaging channels and CRM systems.',
      solutionSummary:
        'Built event-driven webhook ingestion pipelines connecting the WhatsApp Cloud API with n8n workflow orchestration and AI models for automated triage, inquiry routing, and database synchronization.',
      tags: ['Node.js', 'WhatsApp Cloud API', 'n8n', 'Webhooks', 'REST APIs', 'AI Extraction'],
      repoUrl: undefined,
      liveUrl: undefined,
      caseStudy: {
        challenge:
          'Inbound WhatsApp messages arrive asynchronously in unstructured conversational formats. Businesses struggle with lost leads, duplicate CRM records, and delayed response times during off-peak hours.',
        solution:
          'Designed a resilient webhook handler that ingests incoming events, verifies signatures, and queues processing through an n8n orchestration flow with LLM classification for structured intent extraction.',
        architectureHighlights: [
          {
            title: 'Resilient Webhook Handlers',
            description:
              'Signature validation, idempotent message deduplication, and fast 200 OK responses with decoupled background worker processing.',
          },
          {
            title: 'Structured Intent & Lead Extraction',
            description:
              'Extracts phone numbers, customer names, product requests, and urgency scores into standardized JSON schemas.',
          },
          {
            title: 'Two-Way System Synchronization',
            description:
              'Synchronizes real-time status updates back to client databases and triggers staff alerts on escalation criteria.',
          },
        ],
        keyDecisions: [
          'Decoupled initial message receipt from heavy AI processing to respect WhatsApp webhook timeout constraints.',
          'Implemented idempotency keys based on message IDs to prevent double-processing on network retries.',
        ],
        techStackDetailed: [
          { category: 'Runtime & APIs', items: ['Node.js', 'Express', 'WhatsApp Business Cloud API'] },
          { category: 'Orchestration', items: ['n8n Workflow Engine', 'Custom JS Nodes', 'Webhooks'] },
          { category: 'Intelligence', items: ['OpenAI / Anthropic APIs', 'Prompt Schema Validation'] },
        ],
        takeaways:
          'Validates the power of event-driven architecture to transform chaotic external messaging into structured, auditable business data.',
      },
    },
    {
      id: 'pos-inventory-system',
      index: '03',
      title: 'POS & Inventory Management System',
      tagline: 'Transactional Retail Ledger & Multi-Location Stock Tracking',
      category: 'Business Systems & Data Integrity',
      featured: false,
      badge: 'TRANSACTIONAL CONSISTENCY',
      problem:
        'Retail operations suffer from inventory drift, double-depletion during concurrent checkouts, and system slowdowns during peak sales hours across branch locations.',
      solutionSummary:
        'Engineered point-of-sale business workflows, barcode scanner integrations, and an inventory ledger architecture prioritizing atomic transaction boundaries and audit trails.',
      tags: ['Laravel', 'PHP', 'MySQL', 'REST APIs', 'Thermal Printers', 'Stock Auditing'],
      repoUrl: undefined,
      liveUrl: undefined,
      caseStudy: {
        challenge:
          'A multi-register retail environment requires checkout transactions to be fast (< 2 seconds) while ensuring that stock quantities, cash drawer totals, and discount authorizations balance precisely without discrepancies.',
        solution:
          'Implemented database transactions around order creation and stock adjustment with row-level locks on inventory items, coupled with an immutable audit ledger recording every stock movement.',
        architectureHighlights: [
          {
            title: 'Atomic Checkout Transactions',
            description:
              'All line items, payment records, and stock deductions execute within single ACID boundaries, rolling back completely on any failure.',
          },
          {
            title: 'Immutable Stock Movement Ledger',
            description:
              'Stock is never updated without an accompanying ledger entry (Sale, Return, Transfer, Adjustment), eliminating unexplained quantity drift.',
          },
          {
            title: 'Hardware & Peripheral Integration',
            description:
              'Structured ESC/POS command formatting for receipt printers and fast barcode event ingestion.',
          },
        ],
        keyDecisions: [
          'Used database transactions with pessimistic locking on stock balance rows during checkout commits.',
          'Designed clean REST endpoints consumed by lightweight frontend terminals.',
        ],
        techStackDetailed: [
          { category: 'Backend Framework', items: ['Laravel', 'PHP 8.2'] },
          { category: 'Database', items: ['MySQL (InnoDB Engine)', 'ACID Transactions'] },
          { category: 'Hardware Protocols', items: ['ESC/POS Thermal Printing', 'Barcode Scanner APIs'] },
        ],
        takeaways:
          'Underlines how rigorous transaction design prevents revenue loss and inventory discrepancies in day-to-day retail operations.',
      },
    },
  ],
  expertiseHeader: {
    eyebrow: 'ENGINEERING APPROACH',
    title: 'How I Solve Backend Problems',
    description:
      'Rather than collecting technology buzzwords, my focus is on architectural fundamentals: predictability, data consistency, clean interfaces, and operational resilience.',
  },
  approachPillars: [
    {
      number: '01',
      title: 'Backend Architecture & Business Logic',
      focus: 'Domain boundaries, Clean Architecture, Maintainability',
      summary:
        'Structuring software so business rules remain independent of UI changes and database engines. Decoupling domain logic into isolated handlers makes testing straightforward and future refactoring safe.',
      principles: [
        'Explicit domain entities and value objects',
        'Command/Query separation for readable code paths',
        'Rich domain validations instead of anemic models',
        'Depend on abstractions, not concrete implementations',
      ],
      techSnippet: 'ASP.NET Core // C# // Clean Architecture // MediatR / CQRS',
    },
    {
      number: '02',
      title: 'API Design & Third-Party Integrations',
      focus: 'Contracts, Idempotency, Resilient Webhooks',
      summary:
        'Designing APIs that external systems and frontend clients can consume with confidence. Every public endpoint incorporates versioning, standard HTTP status codes, structured error payloads, and idempotent guarantees.',
      principles: [
        'Predictable RESTful conventions and OpenAPI specifications',
        'Idempotency keys for payment and mutating requests',
        'Webhook signature verification and replay prevention',
        'Exponential backoff and dead-letter handling for retries',
      ],
      techSnippet: 'REST // Webhooks // JSON Schema // OAuth2 / JWT // OpenAPI',
    },
    {
      number: '03',
      title: 'Database Design & Data Modeling',
      focus: 'Relational Integrity, Indexing, EF Core Optimization',
      summary:
        'A system is only as sound as its data foundation. I craft normalized relational schemas, implement audit trails, optimize LINQ and SQL queries, and manage database migrations safely in production.',
      principles: [
        'Normalization for data integrity and minimal anomalies',
        'Strategic composite and covering indexes for hot queries',
        'Concurrency tokens to prevent silent overwrites',
        'Splitting complex queries to avoid cartesian explosions',
      ],
      techSnippet: 'SQL Server // PostgreSQL // EF Core // Migrations // ACID',
    },
    {
      number: '04',
      title: 'Payment & Messaging Integrations',
      focus: 'Transactional State Machines, Webhook Ingestion',
      summary:
        'Payment gateways and communication services require zero tolerance for unhandled failures. I design state machines that track checkout from initiation to webhook confirmation and refund handling.',
      principles: [
        'Never trust client-side payment confirmations; verify server-to-server',
        'Strict state machine transitions (Pending -> Paid / Failed -> Refunded)',
        'Detailed audit logging for financial transaction reconciliations',
        'Graceful fallbacks when external gateways experience downtime',
      ],
      techSnippet: 'Payment Gateways // Webhooks // WhatsApp Cloud API // SMS APIs',
    },
    {
      number: '05',
      title: 'Workflow Automation & AI Integration',
      focus: 'Process Automation, n8n, Pragmatic LLM Pipelines',
      summary:
        'Connecting disconnected business tools into cohesive, automated workflows. Applying AI models where they genuinely deliver value — such as structured document extraction, categorization, and routing.',
      principles: [
        'Orchestrate complex multi-step tasks using n8n and event workers',
        'Strict schema enforcement on LLM outputs (JSON Mode / Zod / Pydantic)',
        'Comprehensive logging and alert hooks on workflow failure',
        'Human-in-the-loop escalation paths for uncertain edge cases',
      ],
      techSnippet: 'n8n // Node.js // Background Workers // LLM Structured Output',
    },
  ],
  servicesHeader: {
    eyebrow: 'SERVICES',
    title: 'How We Can Work Together',
    description:
      'Clear, practical engineering capabilities for companies and clients seeking dependable backend infrastructure, integrations, and business automation.',
    targetAudienceNote: 'Available for full-time engineering roles, technical contracts, and specialized freelance systems.',
  },
  services: [
    {
      index: '01',
      title: 'Backend API & Microservice Development',
      scope: 'ASP.NET Core / .NET 8 & 9',
      valueProposition:
        'Build high-performance, maintainable APIs that power your web and mobile applications with dependable business logic and rock-solid uptime.',
      deliverables: [
        'Clean Architecture API solution structure',
        'Structured authentication (JWT, OAuth2, API Keys)',
        'Complete Swagger/OpenAPI documentation',
        'Unit and integration test suites',
      ],
      badge: 'CORE EXPERTISE',
    },
    {
      index: '02',
      title: 'Third-Party & Payment Gateway Integrations',
      scope: 'Gateways, CRMs, Logistics, External Services',
      valueProposition:
        'Seamlessly connect your platform with regional payment gateways, messaging providers, and enterprise software without data drops or sync failures.',
      deliverables: [
        'Secure webhook listeners with signature verification',
        'Idempotent transaction and payment reconciliation',
        'Custom error alerting and automated retry mechanisms',
        'Comprehensive integration staging and sandbox testing',
      ],
      badge: 'HIGH DEMAND',
    },
    {
      index: '03',
      title: 'Business Workflow Automation & AI Ingestion',
      scope: 'n8n, Custom Node.js Workers, LLM Extractors',
      valueProposition:
        'Automate repetitive operational tasks, customer intake from WhatsApp or email, and route validated data straight into your core databases.',
      deliverables: [
        'Custom event-driven workflow pipelines',
        'AI-assisted lead and message classification',
        'Automated database and spreadsheet synchronization',
        'Operational dashboard alerts and failure notifications',
      ],
      badge: 'EFFICIENCY',
    },
    {
      index: '04',
      title: 'Database Architecture & Performance Optimization',
      scope: 'SQL Server, MySQL, EF Core, Indexing',
      valueProposition:
        'Eliminate slow queries, fix concurrency bugs, and design scalable schemas that handle growth without needing constant emergency fixes.',
      deliverables: [
        'Schema review and normalization modeling',
        'Index optimization and execution plan analysis',
        'EF Core query refactoring (`AsNoTracking`, split queries)',
        'Safe migration and data backup strategies',
      ],
      badge: 'RELIABILITY',
    },
    {
      index: '05',
      title: 'Existing System Improvements & Maintenance',
      scope: 'Legacy Codebases, Bug Triage, Modernization',
      valueProposition:
        'Stabilize existing backend applications, refactor technical debt, add missing logging, and prepare legacy code for new feature additions.',
      deliverables: [
        'System audit and vulnerability identification',
        'Refactoring legacy controllers into clean service layers',
        'Structured logging and error tracking integration',
        'Clear documentation for your ongoing engineering team',
      ],
      badge: 'LONG-TERM VALUE',
    },
  ],
  about: {
    eyebrow: 'ABOUT ME',
    title: 'Software Engineer Focused on Backend Reliability',
    leadParagraph:
      'I am Saleh Mohamed, a software engineer specialized in backend architecture, .NET ecosystems, and systems integration. I enjoy building systems where business requirements are translated into clean, predictable, and resilient code.',
    bodyParagraphs: [
      'My focus is on the backbone of software applications: the APIs that handle user traffic, the databases that preserve transactional truth, and the integrations that keep disparate business tools synchronized.',
      'Whether collaborating with an engineering team on an international product, supporting Gulf-region businesses with regional payment and messaging integrations, or crafting automation pipelines, I prioritize code clarity and pragmatic engineering over unnecessary complexity.',
      'I value clear communication, honest technical trade-offs, and building systems that teammates can maintain and extend with confidence long after deployment.',
    ],
    coreValues: [
      {
        title: 'Pragmatism Over Cleverness',
        description: 'Simple, readable code with clear intent is always superior to convoluted cleverness.',
      },
      {
        title: 'Data Integrity as First Principle',
        description: 'UI state can be refreshed, but corrupted database records can break business trust permanently.',
      },
      {
        title: 'Defensive Integration Design',
        description: 'Third-party APIs fail, timeout, and change. Backend code must handle failure gracefully by design.',
      },
    ],
    toolkit: [
      {
        category: 'Languages & Core Runtimes',
        items: ['C#', 'TypeScript', 'JavaScript (Node.js)', 'PHP', 'SQL'],
      },
      {
        category: 'Frameworks & Platforms',
        items: ['ASP.NET Core', '.NET 8 / 9', 'Entity Framework Core', 'Angular', 'Laravel', 'Express.js'],
      },
      {
        category: 'Data Stores & Tools',
        items: ['SQL Server', 'PostgreSQL', 'MySQL', 'n8n', 'Git / GitHub', 'Docker', 'Postman'],
      },
      {
        category: 'Architectural Practices',
        items: ['Clean Architecture', 'RESTful API Design', 'Webhook Systems', 'Idempotency', 'Relational Modeling'],
      },
    ],
  },
  contact: {
    eyebrow: 'CONTACT & ENGAGEMENT',
    title: "Let's Discuss Your Next Backend System",
    subtitle:
      'Whether you are an engineering manager looking for a dedicated backend developer or a business owner seeking custom API integrations, I would welcome hearing from you.',
    directChannelsTitle: 'DIRECT CHANNELS',
    directChannelsHint: 'Verified profiles and direct contact channels:',
    emailLabel: 'Direct Email',
    linkedinLabel: 'LinkedIn Profile',
    githubLabel: 'GitHub Repositories',
    cvLabel: 'Download Curriculum Vitae',
    form: {
      title: 'Send a Direct Project or Role Inquiry',
      nameLabel: 'Your Name or Company',
      namePlaceholder: 'e.g., Alex Reed or TechCorp LLC',
      emailLabel: 'Email Address',
      emailPlaceholder: 'name@company.com',
      typeLabel: 'Inquiry Category',
      types: [
        { value: 'backend-role', label: 'Full-time / Contract Backend Developer (.NET)' },
        { value: 'api-integration', label: 'API & Third-Party Integration Project' },
        { value: 'workflow-automation', label: 'Business Automation / WhatsApp / n8n' },
        { value: 'system-consulting', label: 'Database / Architecture Consulting' },
        { value: 'other', label: 'General Technical Inquiry' },
      ],
      messageLabel: 'Project Context or Role Details',
      messagePlaceholder:
        'Please describe the scope, timeline, and key technical requirements of your inquiry...',
      submitButton: 'Send Inquiry via Direct Mail',
      submittingButton: 'Preparing...',
      successMessage:
        'Your inquiry has been prepared. Your email client will open with the formatted message, or you can copy details directly.',
      errorMessage: 'Please fill in all required fields with valid information before proceeding.',
      mailtoPrompt:
        'Note: Form submissions launch your email client with pre-filled details to ensure direct, unintercepted communication.',
    },
  },
  footer: {
    tagline: 'Engineered with clarity, discipline, and verifiable business purpose.',
    copyright: `© ${new Date().getFullYear()} Saleh Mohamed. All rights reserved.`,
    statusText: 'Systems Operational // Gulf (UTC+3) & International Availability',
    designedWith: 'Built with Angular & TypeScript — Editorial Engineering Identity',
    backToTop: 'Back to Top ↑',
  },
};
