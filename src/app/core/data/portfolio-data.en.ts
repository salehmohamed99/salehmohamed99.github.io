import { PortfolioData } from '../models/portfolio.models';

export const PORTFOLIO_DATA_EN: PortfolioData = {
  lang: 'en',
  dir: 'ltr',
  name: 'Saleh Mohamed',
  monogram: 'SM',
  role: 'Software Engineer · Backend & Integrations',
  nav: [
    { id: 'work', label: 'Work', href: '#work' },
    { id: 'expertise', label: 'Expertise', href: '#expertise' },
    { id: 'services', label: 'Services', href: '#services' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],
  hero: {
    eyebrow: 'Software Engineer · Backend & Integrations',
    headline: 'I build reliable backend systems and integrations that solve real business problems.',
    supporting:
      'Focused on .NET and ASP.NET Core backend architectures, transactional data modeling, mission-critical third-party integrations, and business automation.',
    primaryCta: 'Explore Projects',
    secondaryCta: 'Contact Me',
    availability: {
      status: 'Open for Backend Roles & Selected Contracts',
      location: 'Based in Cairo, Egypt (UTC+2)',
      note: 'Available for Gulf & International Opportunities',
    },
    editorialCard: {
      title: 'Engineering Focus',
      statement:
        'Software architecture is not about adding complexity — it is about making systems predictable, resilient to failure, and straightforward to maintain.',
      focusAreas: [
        'ASP.NET Core & C# Runtimes',
        'Clean & Modular Architecture',
        'Relational Schema Design & SQL',
        'Event-Driven Webhook Integrations',
      ],
      caption: 'Saleh Mohamed · Systems & API Engineer',
    },
  },
  workHeader: {
    eyebrow: 'Selected Work',
    title: 'Featured Projects',
    description:
      'A selection of backend systems, custom integrations, and data architectures built for real business utility.',
    viewCaseStudy: 'Read Case Study',
    closeCaseStudy: 'Close Case Study',
  },
  projects: [
    {
      id: 'homeai-marketplace',
      index: '01',
      title: 'HomeAI Furniture Marketplace',
      tagline: 'Multi-vendor catalog engine with dynamic variant matrices and tiered pricing rules.',
      category: 'Commerce Architecture',
      featured: true,
      problem:
        'Furniture retail requires multi-dimensional product modeling (materials, dimensions, custom finishes) linked with vendor-specific stock allocations and dynamic pricing tiers.',
      solutionSummary:
        'Designed an ASP.NET Core backend using Entity Framework Core and SQL Server to ensure transactional integrity, normalized variant matrices, and sub-50ms catalog query performance.',
      tags: ['ASP.NET Core', 'C#', 'EF Core', 'SQL Server', 'Angular', 'Clean Architecture'],
      caseStudy: {
        challenge:
          'In multi-vendor furniture retail, a single product configuration can have dozens of variants across dimensions, fabric choices, and finishes. Standard flat catalogs fail when independent vendors require distinct lead times, tiered delivery rates, and atomic inventory locks during concurrent checkouts.',
        solution:
          'Engineered a normalized database schema separating core product definitions from SKU attribute matrices and vendor pricing tiers. Implemented Clean Architecture with domain handlers in ASP.NET Core to enforce validation pipelines before data persistence.',
        architectureHighlights: [
          {
            title: 'Variant Matrix Engine',
            description:
              'Dynamic attribute schema permitting arbitrary dimensional specifications without schema migrations or unstructured JSON bottlenecks.',
          },
          {
            title: 'Vendor Inventory Partitioning',
            description:
              'Isolated vendor stock allocations with custom commission rules and optimistic concurrency tokens on inventory ledger tables.',
          },
          {
            title: 'Query Optimization with EF Core',
            description:
              'Utilized split queries, explicit projections (`AsNoTracking`), and composite indexes for fast catalog retrieval under concurrent load.',
          },
        ],
        keyDecisions: [
          'Employed Clean Architecture to isolate catalog domain rules from persistence mechanics.',
          'Used composite indexing strategies for multi-attribute filtering.',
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
      title: 'WhatsApp Automation & AI Workflows',
      tagline: 'Event-driven customer messaging pipeline with automated triage and database synchronization.',
      category: 'API Integration & Automation',
      featured: false,
      problem:
        'Customer service teams frequently face volume spikes, unstructured customer inquiries, and manual data entry bottlenecks between messaging channels and core databases.',
      solutionSummary:
        'Built event-driven webhook ingestion pipelines connecting WhatsApp Cloud API with n8n workflow orchestration and AI models for automated triage, inquiry routing, and database synchronization.',
      tags: ['Node.js', 'WhatsApp Cloud API', 'n8n', 'Webhooks', 'REST APIs'],
      caseStudy: {
        challenge:
          'Inbound WhatsApp messages arrive asynchronously in unstructured conversational formats. Businesses struggle with lost leads, duplicate CRM records, and delayed response times during off-peak hours.',
        solution:
          'Designed a resilient webhook handler that ingests incoming events, verifies signatures, and queues processing through an n8n orchestration flow with LLM classification for structured intent extraction.',
        architectureHighlights: [
          {
            title: 'Resilient Webhook Handlers',
            description:
              'Signature validation, idempotent message deduplication, and immediate 200 OK responses with decoupled background processing.',
          },
          {
            title: 'Structured Intent Extraction',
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
          { category: 'Intelligence', items: ['OpenAI APIs', 'Prompt Schema Validation'] },
        ],
        takeaways:
          'Validates the power of event-driven architecture to transform chaotic external messaging into structured, auditable business data.',
      },
    },
    {
      id: 'pos-inventory-system',
      index: '03',
      title: 'POS & Inventory Management System',
      tagline: 'Transactional retail sales ledger with real-time multi-branch stock reconciliation.',
      category: 'Business Systems',
      featured: false,
      problem:
        'Retail operations suffer from inventory drift, double-depletion during concurrent checkouts, and system slowdowns during peak sales hours across branch locations.',
      solutionSummary:
        'Engineered point-of-sale business workflows, barcode scanner integrations, and an inventory ledger architecture prioritizing atomic transaction boundaries and audit trails.',
      tags: ['Laravel', 'PHP', 'MySQL', 'REST APIs', 'Hardware Integration'],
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
    eyebrow: 'Engineering Approach',
    title: 'How I Approach Technical Problems',
    description:
      'Good backend software is quiet: it runs reliably, handles edge cases gracefully, and lets business operations proceed without friction.',
  },
  approachPillars: [
    {
      number: '01',
      title: 'Backend Architecture & Domain Logic',
      summary:
        'Structuring software so core business rules remain decoupled from frameworks, user interfaces, and database drivers. Clean boundaries make systems straightforward to test, audit, and evolve over time.',
      principles: [
        'Domain-Driven Design and Clean Architecture separation',
        'Explicit domain entities with rich internal validations',
        'Command/Query separation for readable execution paths',
      ],
      technologies: ['ASP.NET Core', 'C#', 'Clean Architecture', 'MediatR / CQRS'],
    },
    {
      number: '02',
      title: 'API Design & Third-Party Integrations',
      summary:
        'Designing public contracts that frontend applications and external platforms consume with confidence. Every endpoint incorporates standard HTTP conventions, structured error payloads, and idempotent guarantees.',
      principles: [
        'Strict RESTful conventions and OpenAPI specifications',
        'Idempotency keys for financial and state-mutating requests',
        'Signature verification and replay protection on webhooks',
      ],
      technologies: ['REST APIs', 'Webhooks', 'OAuth2 & JWT', 'OpenAPI'],
    },
    {
      number: '03',
      title: 'Database Design & Relational Modeling',
      summary:
        'A backend application is only as resilient as its data model. I focus on normalized relational schemas, disciplined indexing strategies, safe migrations, and optimizing queries to prevent bottlenecks.',
      principles: [
        'Normalization to preserve relational integrity and prevent anomalies',
        'Composite and covering indexes tailored to hot query paths',
        'Concurrency tokens to avoid accidental silent data overwrites',
      ],
      technologies: ['SQL Server', 'PostgreSQL', 'EF Core', 'ACID Transactions'],
    },
    {
      number: '04',
      title: 'Payment Gateways & Messaging Channels',
      summary:
        'Financial transactions and communication pipelines demand zero tolerance for unhandled exceptions. I build explicit state machines that track checkout from initiation to webhook verification.',
      principles: [
        'Server-to-server confirmation; never rely solely on client-side status',
        'Strict state transitions: Pending → Completed or Failed → Refunded',
        'Graceful fallbacks and alert notifications during gateway downtime',
      ],
      technologies: ['Payment Gateways', 'WhatsApp Cloud API', 'Webhooks', 'SMS Services'],
    },
    {
      number: '05',
      title: 'Pragmatic Automation & AI Integration',
      summary:
        'Connecting disparate operational tools into automated workflows. Applying AI models where they provide genuine utility, such as parsing unstructured messages and categorizing inquiries into structured database records.',
      principles: [
        'Multi-step workflow orchestration using n8n and background workers',
        'Strict schema enforcement on LLM outputs (JSON Mode)',
        'Human-in-the-loop escalation paths for edge cases',
      ],
      technologies: ['n8n', 'Node.js', 'Background Workers', 'LLM Structured Output'],
    },
  ],
  servicesHeader: {
    eyebrow: 'Services',
    title: 'Areas of Collaboration',
    description:
      'Clear, practical engineering capabilities for companies and clients seeking dependable backend infrastructure, integrations, and business automation.',
  },
  services: [
    {
      index: '01',
      title: 'Backend API & Microservice Development',
      description:
        'Build high-performance, maintainable APIs that power web and mobile applications with dependable business logic, security, and rock-solid uptime.',
      deliverables: [
        'Clean Architecture API solution structure (.NET / ASP.NET Core)',
        'Authentication and role-based authorization (JWT, OAuth2)',
        'Comprehensive OpenAPI / Swagger documentation',
      ],
    },
    {
      index: '02',
      title: 'Payment Gateways & Third-Party Integrations',
      description:
        'Connect your platform with regional payment gateways, messaging providers, and enterprise software without data drops or sync failures.',
      deliverables: [
        'Secure webhook listeners with signature verification',
        'Idempotent transaction and payment reconciliation',
        'Automated retry mechanisms with error alerts',
      ],
    },
    {
      index: '03',
      title: 'Workflow Automation & Messaging Pipelines',
      description:
        'Automate repetitive operational tasks, customer intake from WhatsApp or email, and route validated data straight into your core databases.',
      deliverables: [
        'Custom event-driven workflow pipelines (n8n / Node.js)',
        'AI-assisted lead and message classification',
        'Real-time database and CRM synchronization',
      ],
    },
    {
      index: '04',
      title: 'Database Architecture & Query Optimization',
      description:
        'Eliminate slow queries, resolve concurrency issues, and design scalable schemas that handle growth without needing constant emergency fixes.',
      deliverables: [
        'Schema review and normalization modeling',
        'Index optimization and execution plan analysis',
        'EF Core query refactoring (`AsNoTracking`, split queries)',
      ],
    },
    {
      index: '05',
      title: 'System Improvements & Legacy Modernization',
      description:
        'Stabilize existing backend applications, refactor technical debt, add structured logging, and prepare legacy codebases for new feature additions.',
      deliverables: [
        'Codebase audit and architecture review',
        'Refactoring legacy controllers into clean domain services',
        'Structured logging and error tracking integration',
      ],
    },
  ],
  about: {
    eyebrow: 'About Me',
    title: 'A Focus on Clarity, Reliability, and Real Utility',
    leadParagraph:
      'I am Saleh Mohamed, a software engineer specialized in backend architecture, .NET ecosystems, and systems integration. I enjoy building software where business requirements are translated into clean, predictable, and resilient code.',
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
        category: 'Core Runtimes & Languages',
        items: ['C#', 'TypeScript', 'JavaScript (Node.js)', 'PHP', 'SQL'],
      },
      {
        category: 'Frameworks & Platforms',
        items: ['ASP.NET Core', '.NET 8 / 9', 'Entity Framework Core', 'Angular', 'Laravel', 'Express.js'],
      },
      {
        category: 'Databases & Tools',
        items: ['SQL Server', 'PostgreSQL', 'MySQL', 'n8n', 'Git / GitHub', 'Docker', 'Postman'],
      },
      {
        category: 'Architectural Practices',
        items: ['Clean Architecture', 'RESTful API Design', 'Webhook Systems', 'Idempotency', 'Relational Modeling'],
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's Start a Conversation",
    subtitle:
      'Whether you are an engineering manager looking for a dedicated backend developer or a business seeking custom API integrations, I would welcome hearing from you.',
    directChannelsTitle: 'Direct Channels',
    directChannelsHint: 'Verified profiles and direct communication:',
    emailLabel: 'Email',
    linkedinLabel: 'LinkedIn',
    githubLabel: 'GitHub',
    cvLabel: 'Curriculum Vitae',
    form: {
      title: 'Send a Message',
      nameLabel: 'Your Name or Company',
      namePlaceholder: 'Alex Reed or TechCorp',
      emailLabel: 'Email Address',
      emailPlaceholder: 'name@company.com',
      typeLabel: 'Inquiry Type',
      types: [
        { value: 'backend-role', label: 'Backend / .NET Engineering Role' },
        { value: 'api-integration', label: 'API & Third-Party Integration Project' },
        { value: 'workflow-automation', label: 'Workflow & Messaging Automation' },
        { value: 'system-consulting', label: 'Database & Architecture Consulting' },
        { value: 'other', label: 'General Inquiry' },
      ],
      messageLabel: 'Project Context or Role Details',
      messagePlaceholder:
        'Please describe the scope, timeline, and key technical requirements of your inquiry...',
      submitButton: 'Send Message via Email',
      submittingButton: 'Preparing...',
      successMessage:
        'Your inquiry has been prepared. Your email client will open with the formatted message, or you can copy details directly.',
      errorMessage: 'Please fill in all required fields with valid information before proceeding.',
      mailtoPrompt:
        'Submitting opens your default email client with your message pre-filled to ensure direct, unintercepted communication.',
    },
  },
  footer: {
    tagline: 'Crafting reliable backend systems with discipline, clarity, and purpose.',
    copyright: `© ${new Date().getFullYear()} Saleh Mohamed. All rights reserved.`,
    statusText: 'Available for Remote & Hybrid Opportunities · Gulf (UTC+3) & Global',
    backToTop: 'Back to Top ↑',
  },
};
