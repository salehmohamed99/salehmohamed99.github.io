import { PortfolioData } from '../models/portfolio.models';

export const PORTFOLIO_DATA_AR: PortfolioData = {
  lang: 'ar',
  dir: 'rtl',
  name: 'صالح محمد',
  fullName: 'صالح محمد عبد الجابر',
  monogram: 'SM',
  role: 'مطور باك إند .NET | تطبيقات الذكاء الاصطناعي والأتمتة',
  nav: [
    { id: 'home', label: 'الرئيسية', href: '/', fragment: 'home' },
    { id: 'about', label: 'نبذة عني', href: '/', fragment: 'about' },
    { id: 'case-studies', label: 'دراسات الحالة', href: '/', fragment: 'case-studies' },
    { id: 'experience', label: 'الخبرات', href: '/', fragment: 'experience' },
    { id: 'skills', label: 'المهارات', href: '/', fragment: 'skills' },
    { id: 'projects', label: 'المشاريع', href: '/projects' },
    { id: 'contact', label: 'تواصل', href: '/', fragment: 'contact' },
  ],
  hero: {
    greeting: 'أهلاً، أنا',
    name: 'صالح محمد',
    taglineParts: ['مطور باك إند .NET', 'تطبيقات الذكاء الاصطناعي', 'أتمتة الأعمال'],
    pitch:
      'أبني واجهات برمجية (APIs) بتقنية .NET وأربطها بالأدوات التي يستخدمها الناس يومياً. يمتد عملي من تحويل إشعارات الدفع إلى سجلات قابلة للبحث، إلى مساعدة العملاء على إتمام الطلبات مباشرة داخل واتساب.',
    stackNote:
      'خبرة تتجاوز 3 سنوات في تطوير الباك إند والأتمتة، تشمل نحو 18 شهراً في بناء تطبيقات الذكاء الاصطناعي — باستخدام C# و ASP.NET Core، و Python لنظام Odoo، و Node.js و n8n للتكاملات.',
    availabilityChips: [
      { label: 'متاح للفرص الوظيفية والمشاريع', icon: 'pulse', highlight: true },
      { label: 'قنا، مصر', icon: 'location' },
      { label: 'عن بُعد · مصر، عُمان، السعودية والعراق', icon: 'globe' },
      { label: 'العربية والإنجليزية', icon: 'language' },
    ],
    downloadCvLabel: 'تحميل السيرة الذاتية',
    emailCtaLabel: 'راسلني',
    caseStudiesCtaLabel: 'استعراض دراسات الحالة',
    trustHighlight: 'خريج برنامج Full Stack .NET بمعهد ITI',
    trustLine: 'أنظمة مُسلّمة لعملاء في مصر وعُمان والسعودية والعراق',
    avatarBadge: 'SM',
    avatarSub: '.NET · AI · n8n',
  },
  impactMetrics: [
    { value: '+3 سنوات', label: 'تطوير الباك إند والأتمتة (منها ~18 شهراً في الذكاء الاصطناعي)' },
    { value: '+15', label: 'نظام أتمتة واتساب لعملاء في مصر وعُمان والسعودية والعراق' },
    { value: '+30', label: 'نقطة نهاية REST باستخدام ASP.NET Core و EF Core و JWT في ITI' },
    { value: '209', label: 'اختبار باك إند مؤتمت ناجح في مشروع Al Eman Grocery (.NET 10)' },
    { value: '3', label: 'موديلات Odoo ERP منشورة لعملاء دوليين في شركة مدار' },
  ],
  about: {
    eyebrow: 'ملخص الملف المهني',
    title: 'نبذة عني',
    leadParagraph:
      'أبني واجهات برمجية (APIs) بتقنية .NET وأربطها بالأدوات التي يستخدمها الناس يومياً. يمتد عملي من تحويل إشعارات الدفع إلى سجلات قابلة للبحث، إلى مساعدة العملاء على إتمام الطلبات مباشرة داخل واتساب.',
    bodyParagraphs: [
      'أمتلك خبرة تتجاوز 3 سنوات في تطوير الباك إند والأتمتة، تشمل نحو 18 شهراً في بناء تطبيقات الذكاء الاصطناعي (متداخلة مع عملي في الباك إند والأتمتة). أعمل بـ C# و ASP.NET Core، و Python لنظام Odoo، و Node.js و n8n للتكاملات.',
      'بصفتي مطور برمجيات مستقل (Freelance)، سلّمت أكثر من 15 نظام أتمتة واتساب لعملاء في مصر وعُمان والسعودية والعراق، وبنيت وكلاء ذكاء اصطناعي لمسارات واتساب و webhooks باستخدام نماذج OpenAI و Google Gemini و Anthropic Claude و xAI Grok عبر مشاريع مختلفة.',
      'في معهد تكنولوجيا المعلومات (ITI) بقنا، أتممت برنامج Full Stack .NET المكثف، وبنيت 4 تطبيقات متكاملة من بينها FurniMind AI، ونفّذت أكثر من 30 نقطة نهاية REST بـ ASP.NET Core و EF Core و JWT، وعالجت ما متوسطه 10 أعطال يومياً مع توثيق الأسباب الجذرية.',
      'سابقاً في شركة مدار بالمعادي، طوّرت ونشرت 3 موديلات Odoo ERP لعملاء دوليين، تشمل منطق الأعمال بـ Python وصفحات المستخدم لتطبيقات التأشيرات في العراق وطلبات القروض في السعودية.',
    ],
    highlights: [
      { icon: 'backend', text: 'ASP.NET Core و C# و EF Core و REST APIs و JWT و SQL Server' },
      { icon: 'ai', text: 'وكلاء ذكاء اصطناعي و tool calling و RAG وقواعد بيانات المتجهات' },
      { icon: 'whatsapp', text: 'أكثر من 15 نظام WhatsApp Cloud API عبر Node.js و n8n' },
      { icon: 'erp', text: '3 موديلات Odoo ERP منشورة باستخدام Python و PostgreSQL' },
    ],
    quote:
      'أركز على ربط هندسة الباك إند المتينة بالأتمتة العملية لتعمل مسارات الأعمال اليومية بوضوح وأمان واعتمادية.',
    coreValues: [
      {
        title: 'حدود معمارية واضحة وسهولة صيانة',
        description:
          'أطبق مبادئ SOLID وأنماط التصميم ومعماريات Clean و Onion والثلاث طبقات ليبقى منطق الأعمال منظماً وقابلاً للاختبار.',
      },
      {
        title: 'الأمان والتحقق العملي',
        description:
          'أؤمّن الواجهات البرمجية بـ JWT وصلاحيات الأدوار، وأتحقق من السلوك عبر الاختبارات اليدوية والتكاملية والمؤتمتة.',
      },
      {
        title: 'تتبع الأسباب الجذرية للأعطال',
        description:
          'أشخّص المشكلات عبر تنقيح EF Core و SQL Server، وأعالج السبب الجذري مع توثيق الحل.',
      },
    ],
  },
  servicesHeader: {
    eyebrow: 'ماذا أقدم',
    title: 'القدرات الأساسية',
    description:
      'هندسة باك إند عملية، وتكاملات ذكاء اصطناعي، وأتمتة أعمال تخدم التشغيل اليومي الحقيقي.',
  },
  services: [
    {
      index: '01',
      icon: 'api',
      title: 'تطوير الباك إند و REST APIs بـ .NET',
      description:
        'أصمم وأبني ASP.NET Core Web APIs باستخدام C# و EF Core و LINQ مع توثيق وصلاحيات JWT.',
      deliverables: [
        'معماريات Clean Architecture و Onion Architecture والثلاث طبقات',
        'توثيق وتفويض JWT مبني على الأدوار',
        'توثيق واختبار الـ APIs باستخدام Swagger و Scalar و Postman',
      ],
    },
    {
      index: '02',
      icon: 'ai',
      title: 'تطبيقات الذكاء الاصطناعي ومسارات الوكلاء',
      description:
        'أبني مسارات وكلاء ذكاء اصطناعي باستخدام tool calling و RAG، وربط قواعد بيانات المتجهات و LLM APIs بإجراءات فعلية.',
      deliverables: [
        'مسارات وكلاء عبر webhooks وواتساب باستخدام n8n',
        'استرجاع سياقي RAG مدعوم بالبحث في قواعد بيانات المتجهات',
        'تكامل مع OpenAI و Google Gemini و Anthropic Claude و xAI Grok',
      ],
    },
    {
      index: '03',
      icon: 'whatsapp',
      title: 'أتمتة واتساب والأعمال',
      description:
        'أربط Meta WhatsApp Cloud API بـ Node.js و n8n ليتمكن العملاء من الطلب والدفع وطلب الخدمات مباشرة داخل المحادثة.',
      deliverables: [
        'تدفقات محادثة للطلبات وطلبات الخدمة',
        'أتمتة مسارات الباك إند المعتمدة على webhooks في n8n و Node.js',
        'ربط قنوات المحادثة مباشرة بمنطق الأعمال الخلفي',
      ],
    },
    {
      index: '04',
      icon: 'database',
      title: 'البيانات و ERP وضمان الجودة',
      description:
        'أعمل بـ SQL Server و PostgreSQL و MongoDB، وأخصص موديلات Odoo بـ Python، وأدعم الـ APIs بالاختبارات ومراجعة الكود.',
      deliverables: [
        'تصميم وتحسين قواعد البيانات',
        'منطق أعمال وصفحات Odoo ERP مخصصة بـ Python',
        'اختبارات يدوية وتكاملية ومؤتمتة مع تتبع الأسباب الجذرية',
      ],
    },
  ],
  workHeader: {
    eyebrow: 'دراسات الحالة',
    title: 'المشاريع المميزة',
    description:
      'مشاريع مختارة توضح مساهمتي الشخصية، والتحديات التقنية، والتقنيات المستخدمة، والنتائج الموثّقة.',
    challengeLabel: 'التحدي',
    contributionLabel: 'مساهمتي الشخصية',
    resultsLabel: 'أبرز النتائج الموثّقة',
    viewCaseStudy: 'دراسة الحالة الكاملة',
    quickPreview: 'معاينة سريعة',
    closeCaseStudy: 'إغلاق التفاصيل',
    backToProjects: 'العودة للمشاريع',
  },
  moreProjectsHeader: {
    title: 'مشاريع أخرى',
    description:
      'مسارات ذكاء اصطناعي إضافية، وموديلات ERP دولية، ومشروع التخرج الجامعي.',
  },
  projects: [
    {
      id: 'furnimind-ai',
      index: '01',
      title: 'FurniMind AI',
      subtitle: 'مشروع تخرج ITI',
      category: 'دوت نت والذكاء الاصطناعي',
      filterGroup: 'dotnet',
      icon: 'furnimind',
      featured: true,
      summary:
        'تطبيق لتسوق الأثاث يجمع بين توصيات المنتجات وأتمتة الطلبات عبر واتساب. كما استخدم الفريق توليد الصور بالذكاء الاصطناعي والواقع المعزز.',
      myContribution: [
        'بنيت مسار العمل الكامل (end-to-end) في n8n لتشغيل أتمتة الطلبات.',
        'ربطت قاعدة بيانات متجهات بخطوة الاسترجاع (RAG) ليستخدم الوكيل معلومات ذات صلة في ردوده.',
        'ربطت أدوات (tools) تمكّن الوكيل من تنفيذ إجراءات داخل مسار العمل.',
        'بنيت واجهات REST APIs بصلاحيات مبنية على الأدوار، ودمجت خدمة التوصيات، وأتمتّ الطلبات عبر WhatsApp Cloud API، وساهمت في واجهة Angular.',
      ],
      metrics: [
        { value: 'متكامل', label: 'مسار n8n مع RAG و tool calling' },
        { value: 'RBAC', label: 'صلاحيات REST APIs بـ JWT' },
        { value: 'WhatsApp', label: 'أتمتة الطلبات عبر Cloud API' },
      ],
      tags: ['ASP.NET Core', 'EF Core', 'Angular', 'JWT', 'n8n', 'RAG', 'Vector Search', 'WhatsApp Cloud API'],
      caseStudy: {
        challenge:
          'احتاج مشروع FurniMind AI إلى دمج تجربة تسوق أثاث عبر الويب مع توصيات المنتجات، وردود ذكاء اصطناعي مستندة إلى معلومات ذات صلة، وأتمتة الطلبات عبر واتساب — مع تطبيق صلاحيات مبنية على الأدوار للواجهات البرمجية. كما عمل الفريق الأوسع على توليد الصور بالذكاء الاصطناعي والواقع المعزز.',
        solution:
          'بنيت مسار عمل n8n الكامل الذي يربط الطلبات بخطوة استرجاع معزز بالتوليد (RAG) تعتمد على قاعدة بيانات متجهات، وربطت أدوات تتيح للوكيل تنفيذ إجراءات داخل المسار. وعلى صعيد الباك إند، بنيت REST APIs بصلاحيات JWT باستخدام ASP.NET Core و EF Core، ودمجت خدمة التوصيات، وأتمتّ الطلبات عبر WhatsApp Cloud API، وساهمت في واجهة Angular.',
        architectureHighlights: [
          {
            title: 'مسار n8n متكامل مع RAG',
            description:
              'بنيت مسار n8n الكامل وربطت قاعدة بيانات متجهات بخطوة الاسترجاع ليعتمد الوكيل على معلومات ذات صلة في ردوده.',
          },
          {
            title: 'أدوات تنفيذ إجراءات للوكيل',
            description:
              'ربطت أدوات داخل مسار العمل بحيث يتمكن الوكيل من تنفيذ إجراءات فعلية لا الاكتفاء بالرد النصي.',
          },
          {
            title: 'واجهات REST بصلاحيات الأدوار ومساهمة في Angular',
            description:
              'بنيت نقاط نهاية ASP.NET Core و EF Core محمية بـ JWT حسب الأدوار، ودمجت خدمة التوصيات، وساهمت في الواجهة الأمامية بـ Angular.',
          },
        ],
        keyDecisions: [
          'استخدام RAG عبر قاعدة بيانات متجهات لتزويد الوكيل بسياق ذي صلة أثناء الرد.',
          'ربط إجراءات مسار العمل كأدوات للوكيل لتنفيذ مهام داخل التدفق.',
          'حماية نقاط النهاية الخلفية بـ JWT وصلاحيات الأدوار مع ربط التوصيات وأتمتة طلبات واتساب عبر APIs.',
        ],
        techStackDetailed: [
          { category: 'الباك إند والتوثيق', items: ['ASP.NET Core', 'EF Core', 'JWT', 'REST APIs'] },
          { category: 'الذكاء الاصطناعي والأتمتة', items: ['n8n', 'RAG', 'Vector Search', 'WhatsApp Cloud API'] },
          { category: 'الواجهة الأمامية', items: ['Angular'] },
        ],
        results: [
          'ربط توصيات المنتجات، وردود الوكيل المعززة بـ RAG، والأدوات التنفيذية، وطلبات WhatsApp Cloud API في مسار عمل واحد متكامل.',
          'تنفيذ واجهات REST بصلاحيات الأدوار ضمن مشروع التخرج من ITI (وعلى مستوى برنامج ITI بالكامل بنيت أكثر من 30 نقطة نهاية REST عبر 4 تطبيقات متكاملة).',
        ],
        takeaways:
          'أتاح لي FurniMind AI خبرة عملية في الجمع بين واجهات ASP.NET Core، والمساهمة في Angular، ومسارات RAG و tool calling، وأتمتة WhatsApp Cloud API ضمن فريق عمل.',
      },
    },
    {
      id: 'al-eman-grocery',
      index: '02',
      title: 'Al Eman Grocery',
      subtitle: 'إدارة المعاملات المالية',
      category: '.NET 10 وأندرويد',
      filterGroup: 'dotnet',
      icon: 'finance',
      featured: true,
      summary:
        'تطبيق أندرويد أصلي وباك إند .NET لتتبع معاملات Vodafone Cash و InstaPay عبر عدة مستخدمين.',
      myContribution: [
        'بنيت تطبيق الأندرويد الأصلي (Kotlin و Jetpack Compose) والباك إند الآمن بـ .NET 10 و ASP.NET Core Web API.',
        'أتمتّ استخراج تفاصيل المعاملات من رسائل SMS لتتحول إشعارات الدفع إلى سجلات قابلة للبحث.',
        'أضفت عوامل تصفية متقدمة وميزة التأكيد الجماعي لتسهيل المتابعة بين عدة مستخدمين.',
        'نجحت مجموعة اختبارات الباك إند المؤتمتة في اجتياز 209 اختبارات.',
      ],
      metrics: [
        { value: '209', label: 'اختبار باك إند مؤتمت ناجح' },
        { value: '.NET 10', label: 'ASP.NET Core Web API + MongoDB' },
        { value: 'SMS', label: 'استخراج آلي لرسائل Vodafone Cash و InstaPay' },
      ],
      tags: ['.NET 10', 'ASP.NET Core Web API', 'C#', 'MongoDB', 'JWT', 'Kotlin', 'Jetpack Compose'],
      caseStudy: {
        challenge:
          'تتبع إشعارات تحويلات Vodafone Cash و InstaPay يدوياً عبر عدة مستخدمين يبطئ المطابقة ويزيد الأخطاء. احتاج النظام لتحويل رسائل SMS الخام إلى سجلات منظمة وقابلة للبحث مع أمان متعدد المستخدمين وتصفية وتأكيد جماعي.',
        solution:
          'بنيت حلاً متكاملاً يجمع تطبيق أندرويد أصلي بـ Kotlin و Jetpack Compose مع ASP.NET Core Web API على .NET 10 وقاعدة بيانات MongoDB وتوثيق JWT. كما أتمتّ استخراج بيانات المعاملة من رسائل SMS وأضفت الفلاتر المتقدمة والتأكيد الجماعي.',
        architectureHighlights: [
          {
            title: 'استخراج آلي للمعاملات من SMS',
            description:
              'تحويل رسائل Vodafone Cash و InstaPay تلقائياً إلى سجلات منظمة وقابلة للبحث.',
          },
          {
            title: 'باك إند .NET 10 آمن لعدة مستخدمين',
            description:
              'ASP.NET Core Web API بلغة C# على .NET 10 مع MongoDB وتوثيق JWT لدعم تعدد المستخدمين.',
          },
          {
            title: 'فلاتر متقدمة وتأكيد جماعي',
            description:
              'إضافة خيارات تصفية متقدمة وتأكيد عدة معاملات دفعة واحدة لتسريع المراجعة اليومية.',
          },
        ],
        keyDecisions: [
          'بناء تطبيق أندرويد أصلي بـ Kotlin و Jetpack Compose للتكامل المباشر مع مسار استخراج رسائل SMS.',
          'الجمع بين .NET 10 و MongoDB لتخزين مرن للمعاملات و JWT لتأمين الوصول متعدد المستخدمين.',
          'تغطية الباك إند بمجموعة اختبارات مؤتمتة اجتازت 209 اختبارات.',
        ],
        techStackDetailed: [
          { category: 'الباك إند', items: ['.NET 10', 'ASP.NET Core Web API', 'C#', 'JWT'] },
          { category: 'قاعدة البيانات', items: ['MongoDB'] },
          { category: 'تطبيق الموبايل', items: ['Kotlin', 'Jetpack Compose'] },
          { category: 'الاختبارات', items: ['مجموعة اختبارات باك إند مؤتمتة (209 ناجحة)'] },
        ],
        results: [
          'اجتياز 209 اختبارات مؤتمتة في مجموعة اختبارات الباك إند.',
          'أتمتة استخراج تفاصيل Vodafone Cash و InstaPay من SMS إلى سجلات قابلة للبحث مع فلاتر متقدمة وتأكيد جماعي.',
        ],
        takeaways:
          'أثبت المشروع قدرتي على بناء شريحة عمودية متكاملة من واجهة الأندرويد واستخراج SMS إلى .NET 10 Web API و MongoDB مع اختبارات مؤتمتة.',
      },
    },
    {
      id: 'whatsapp-commerce',
      index: '03',
      title: 'WhatsApp commerce',
      subtitle: 'مشاريع عملاء في عُمان',
      category: 'الأتمتة والـ APIs',
      filterGroup: 'ai-automation',
      icon: 'whatsapp',
      featured: true,
      summary:
        'أتاحت للعملاء إتمام نفس عمليات الطلب وطلب الخدمة المتاحة على موقع النشاط التجاري مباشرة داخل واتساب.',
      myContribution: [
        'كيّفت مسارات المحادثة لثلاثة أنشطة في عُمان: مغسلة سيارات، ومطعم بيتزا، ومتجر تمور وتوابل.',
        'ربطت الرسائل الواردة عبر Meta Cloud API بمسارات خلفية في Node.js و n8n للطلبات والمدفوعات وطلبات الخدمة.',
        'تُعد هذه المشاريع جزءاً من أكثر من 15 نظام أتمتة واتساب سلّمتها عبر مصر وعُمان والسعودية والعراق.',
      ],
      metrics: [
        { value: '+15', label: 'إجمالي أنظمة أتمتة واتساب إقليمياً' },
        { value: '3', label: 'أنشطة تجارية في عُمان' },
        { value: 'شات', label: 'طلبات ومدفوعات وطلبات خدمة' },
      ],
      tags: ['Node.js', 'n8n', 'Meta Cloud API', 'Webhooks'],
      caseStudy: {
        challenge:
          'احتاج كل نشاط أن يتمكن عملاؤه من إتمام الطلب والدفع وطلب الخدمة داخل واتساب دون الانتقال لموقع منفصل، مع تكييف المحادثة لطبيعة كل نشاط.',
        solution:
          'ربطت الرسائل الواردة عبر Meta Cloud API بـ Node.js و n8n لتنفيذ مسارات الطلبات والمدفوعات وطلبات الخدمة، وكيّفت التدفقات لمغسلة سيارات ومطعم بيتزا ومتجر تمور وتوابل في عُمان.',
        architectureHighlights: [
          {
            title: 'مسارات مكافئة للموقع داخل الشات',
            description:
              'إتمام نفس الطلبات وطلبات الخدمة المتوفرة على موقع النشاط مباشرة داخل محادثة واتساب.',
          },
          {
            title: 'Node.js و n8n و Meta Cloud API',
            description:
              'توجيه الرسائل الواردة عبر Meta Cloud API إلى مسارات خلفية تعالج الطلبات والمدفوعات وطلبات الخدمة.',
          },
          {
            title: 'تخصيص عبر قطاعات مختلفة',
            description:
              'مغسلة سيارات، مطعم بيتزا، ومتجر تمور وتوابل ضمن أكثر من 15 نظام واتساب إقليمياً.',
          },
        ],
        keyDecisions: [
          'الجمع بين Node.js و n8n و Meta Cloud API لتخصيص تدفق كل عميل بمرونة.',
          'فصل استقبال الرسائل الواردة عن تنفيذ خطوات الطلب والدفع وطلب الخدمة.',
        ],
        techStackDetailed: [
          { category: 'التكامل والـ API', items: ['Meta Cloud API', 'WhatsApp Cloud API', 'Webhooks'] },
          { category: 'الأتمتة والباك إند', items: ['Node.js', 'n8n'] },
        ],
        results: [
          'جزء من أكثر من 15 نظام أتمتة واتساب مُسلّم لعملاء في مصر وعُمان والسعودية والعراق.',
          'تمكين عملاء مغسلة سيارات ومطعم بيتزا ومتجر تمور وتوابل في عُمان من الطلب والدفع وطلب الخدمة عبر واتساب.',
        ],
        takeaways:
          'العمل مع أنشطة تجارية متنوعة صقل قدرتي على تحويل مسارات العمل الواقعية إلى محادثات واتساب عملية وسلسة.',
      },
    },
    {
      id: 'ai-agents',
      index: '04',
      title: 'AI agents',
      subtitle: 'واتساب و webhooks',
      category: 'الذكاء الاصطناعي والأتمتة',
      filterGroup: 'ai-automation',
      icon: 'agents',
      featured: false,
      summary:
        'بنيت مسارات عمل تستقبل رسائل واتساب أو طلبات webhook، وتمررها إلى وكيل ذكاء اصطناعي، ثم توجه النتيجة عبر بقية خطوات المسار.',
      myContribution: [
        'بنيت مسارات أتمتة تستقبل رسائل واتساب أو webhooks، وتمررها إلى وكيل ذكاء اصطناعي وتوجه المخرجات للخطوات التالية.',
        'عملت عبر مشاريع مختلفة مع OpenAI و Google Gemini و Anthropic Claude و xAI Grok.',
        'وفي تجارب مستقلة، قمت بتثبيت وتشغيل نماذج ذكاء اصطناعي محلياً على جهازي الشخصي.',
      ],
      tags: ['AI Agents', 'LLM APIs', 'OpenAI', 'Gemini', 'Claude', 'Grok', 'n8n', 'Webhooks'],
      caseStudy: {
        challenge:
          'غالباً ما تحتاج رسائل واتساب وطلبات webhook الواردة إلى فهم طلبات غير مقيدة بقوالب ثابتة وتوجيه نتيجتها إلى الخطوات التالية تلقائياً.',
        solution:
          'بنيت مسارات تعتمد على وكلاء ذكاء اصطناعي تستقبل الرسائل أو الـ webhooks وتعالجها ثم توجه النتيجة لبقية المسار، مستخدماً OpenAI و Google Gemini و Anthropic Claude و xAI Grok بحسب المشروع.',
        architectureHighlights: [
          {
            title: 'استقبال من واتساب و webhooks',
            description:
              'تشغيل المسارات عند وصول رسالة واتساب أو طلب webhook وتمرير السياق للوكيل.',
          },
          {
            title: 'خبرة مع عدة مزودي LLM',
            description:
              'العمل مع OpenAI و Google Gemini و Anthropic Claude و xAI Grok في مشاريع منفصلة.',
          },
          {
            title: 'توجيه النتائج تلقائياً',
            description:
              'تمرير مخرجات الوكيل إلى الخطوات اللاحقة داخل مسار الأتمتة.',
          },
        ],
        keyDecisions: [
          'فصل خطوة استدعاء الوكيل عن خطوات التوجيه اللاحقة لسهولة استخدام نماذج مختلفة عبر المشاريع.',
          'إجراء تجارب مستقلة لتثبيت وتشغيل نماذج ذكاء اصطناعي محلياً على جهازي.',
        ],
        techStackDetailed: [
          { category: 'مزودو النماذج', items: ['OpenAI', 'Google Gemini', 'Anthropic Claude', 'xAI Grok'] },
          { category: 'الأتمتة والقنوات', items: ['n8n', 'Webhooks', 'WhatsApp Cloud API', 'Tool Calling'] },
        ],
        results: [
          'بناء مسارات وكلاء ذكاء اصطناعي لمشاريع أتمتة عبر واتساب و webhooks.',
          'خبرة عملية عبر أربعة مزودي LLM بالإضافة إلى تجارب تشغيل محلية مستقلة.',
        ],
        independentNote:
          'تجارب مستقلة: قمت أيضاً بتثبيت وتشغيل نماذج ذكاء اصطناعي محلياً على جهازي الشخصي.',
        takeaways:
          'العمل عبر عدة واجهات LLM ونماذج محلية عمّق فهمي لكيفية دمج الذكاء الاصطناعي داخل مسارات أتمتة عملية.',
      },
    },
    {
      id: 'odoo-erp',
      index: '05',
      title: 'Odoo ERP',
      subtitle: 'طلبات التأشيرات والقروض',
      category: 'أنظمة ERP و Python',
      filterGroup: 'erp-systems',
      icon: 'odoo',
      featured: false,
      summary:
        'بنيت منطق الباك إند وصفحات التطبيق لاثنين من الموديلات الثلاثة التي نشرتها في مدار؛ أحدهما لدعم طلبات التأشيرات في العراق، والآخر لإدارة طلبات القروض في السعودية.',
      myContribution: [
        'طوّرت ونشرت 3 موديلات Odoo ERP لعملاء دوليين خلال عملي في شركة مدار (نوفمبر 2023 – يوليو 2024).',
        'بنيت منطق الأعمال بـ Python وصفحات المستخدم لموديل طلبات التأشيرات في العراق.',
        'بنيت منطق الأعمال بـ Python وصفحات المستخدم لموديل طلبات القروض في السعودية.',
      ],
      tags: ['Python', 'Odoo', 'PostgreSQL'],
      caseStudy: {
        challenge:
          'احتاج العملاء الدوليون في شركة مدار إلى موديلات ERP مخصصة تدعم مسارات طلبات التأشيرات في العراق وطلبات القروض في السعودية داخل Odoo.',
        solution:
          'بنيت منطق الأعمال بلغة Python وصفحات التطبيق المعتمدة على PostgreSQL لاثنين من الموديلات الثلاثة التي طوّرتها ونشرتها في شركة مدار.',
        architectureHighlights: [
          {
            title: 'موديل طلبات التأشيرات (العراق)',
            description:
              'بناء منطق Python وصفحات المستخدم الداعمة لمسار طلبات التأشيرات في العراق.',
          },
          {
            title: 'موديل طلبات القروض (السعودية)',
            description:
              'بناء منطق Python وصفحات التطبيق للتعامل مع طلبات القروض في السعودية.',
          },
          {
            title: 'ضمن ثلاثة موديلات منشورة',
            description:
              'يُعد هذان الموديلان جزءاً من الموديلات الثلاثة التي طوّرتها ونشرتها في مدار.',
          },
        ],
        keyDecisions: [
          'التطوير المباشر بـ Python و Odoo و PostgreSQL لضمان تكامل المنطق الخلفي وصفحات التطبيق داخل بيئة ERP.',
        ],
        techStackDetailed: [
          { category: 'النظام واللغة', items: ['Python', 'Odoo'] },
          { category: 'قاعدة البيانات', items: ['PostgreSQL'] },
        ],
        results: [
          'تطوير ونشر 3 موديلات Odoo ERP لعملاء دوليين في شركة مدار بين نوفمبر 2023 ويوليو 2024.',
        ],
        takeaways:
          'بناء موديلات مخصصة لعملاء دوليين عزّز قدرتي على تحويل متطلبات الأعمال الإقليمية إلى منطق خلفي وصفحات متماسكة.',
      },
    },
    {
      id: 'smart-attendance-system',
      index: '06',
      title: 'Smart Attendance System',
      subtitle: 'مشروع تخرج Modern Academy',
      category: 'باك إند و NFC',
      filterGroup: 'erp-systems',
      icon: 'nfc',
      featured: false,
      summary:
        'استبدل النظام الحضور الورقي بتسجيل دخول عبر تقنية NFC عبر ثلاثة تطبيقات.',
      myContribution: [
        'طوّرت الباك إند المشترك الذي يخدم التطبيقات الثلاثة في النظام.',
        'ربط الباك إند المشترك تطبيق الأندرويد للطلاب مع تطبيقي ويندوز للمحاضرين والإداريين.',
      ],
      tags: ['Shared Backend', 'NFC', 'Android', 'Windows Desktop'],
      caseStudy: {
        challenge:
          'تطلب استبدال الحضور الورقي تنسيق تسجيلات الدخول عبر NFC بين ثلاثة تطبيقات مختلفة للطلاب والمحاضرين والإداريين.',
        solution:
          'طوّرت الباك إند المشترك الذي ربط تطبيق الطلاب على أندرويد وتطبيقي ويندوز للمحاضرين والإدارة حول سجلات حضور NFC.',
        architectureHighlights: [
          {
            title: 'باك إند مشترك لثلاثة تطبيقات',
            description:
              'طبقة خلفية واحدة تربط تطبيق الطالب (Android) وتطبيقي المحاضر والإدارة (Windows).',
          },
          {
            title: 'تسجيل حضور بتقنية NFC',
            description:
              'استبدال الكشوف الورقية بتسجيل دخول عبر NFC موحد بين تطبيقات الطلاب والموظفين.',
          },
        ],
        keyDecisions: [
          'توحيد منطق الخادم في باك إند مشترك لضمان اتساق البيانات عبر تطبيق الموبايل وتطبيقي سطح المكتب.',
        ],
        techStackDetailed: [
          { category: 'المساهمة الأساسية', items: ['تطوير باك إند مشترك'] },
          { category: 'التطبيقات المرتبطة', items: ['تطبيق طلاب Android', 'تطبيق محاضرين Windows', 'تطبيق إدارة Windows', 'NFC'] },
        ],
        results: [
          'أُنجز كمشروع تخرج بكالوريوس علوم الحاسب في Modern Academy (2019 – 2023).',
          'ربط ثلاثة تطبيقات موبايل وسطح مكتب عبر باك إند مشترك واحد.',
        ],
        takeaways:
          'أرسى مشروع التخرج أساسي في تصميم باك إند موحد يخدم عدة منصات عملاء مختلفة.',
      },
    },
  ],
  experienceHeader: {
    eyebrow: 'المسار المهني',
    title: 'الخبرات والتدريب',
    description:
      'تمييز واضح بين الخبرة العملية (العمل الحر والتوظيف) وبين التدريب المكثف.',
    employmentGroupLabel: 'الخبرة العملية',
    trainingGroupLabel: 'التدريب المكثف',
  },
  experience: [
    {
      role: 'مطور برمجيات مستقل (Freelance)',
      company: 'عمل حر / مشاريع عملاء',
      location: 'عن بُعد',
      period: '2023 – حتى الآن',
      kind: 'freelance',
      badgeLabel: 'عمل حر',
      monogram: 'FS',
      bullets: [
        'سلّمت أكثر من 15 نظام أتمتة واتساب لعملاء في مصر وعُمان والسعودية والعراق (منها مسارات عُمان لمغسلة سيارات ومطعم بيتزا ومتجر تمور وتوابل).',
        'ربطت Meta Cloud API بـ Node.js و n8n ليتمكن العملاء من الطلب والدفع وطلب الخدمات عبر الشات.',
        'بنيت وكلاء ذكاء اصطناعي لمسارات واتساب و webhooks باستخدام نماذج OpenAI و Google Gemini و Anthropic Claude و xAI Grok عبر مشاريع مختلفة.',
      ],
      technologies: ['Node.js', 'n8n', 'Meta Cloud API', 'Webhooks', 'AI Agents', 'LLM APIs'],
    },
    {
      role: 'مطور Odoo',
      company: 'شركة مدار (Madar Company)',
      location: 'المعادي، مصر',
      period: 'نوفمبر 2023 – يوليو 2024',
      kind: 'employment',
      badgeLabel: 'توظيف',
      monogram: 'MC',
      bullets: [
        'طوّرت ونشرت 3 موديلات Odoo ERP لعملاء دوليين.',
        'بنيت منطق الأعمال بـ Python وصفحات المستخدم لاثنين من الموديلات: طلبات التأشيرات في العراق وطلبات القروض في السعودية.',
      ],
      technologies: ['Python', 'Odoo', 'PostgreSQL'],
    },
    {
      role: 'متدرب Full Stack .NET',
      company: 'معهد تكنولوجيا المعلومات (ITI)',
      location: 'قنا، مصر',
      period: 'يناير – يوليو 2026',
      kind: 'training',
      badgeLabel: 'تدريب مكثف',
      monogram: 'ITI',
      bullets: [
        'بنيت 4 تطبيقات متكاملة في معهد تكنولوجيا المعلومات، من بينها FurniMind AI.',
        'نفّذت أكثر من 30 نقطة نهاية REST على مستوى البرنامج باستخدام ASP.NET Core و Entity Framework Core وتوثيق وصلاحيات JWT.',
        'راجعت الأكواد عبر Git واختبرت نقاط النهاية يدوياً وعبر اختبارات التكامل.',
        'عالجت ما متوسطه 10 أعطال في اليوم التدريبي ووثّقت الأسباب الجذرية باستخدام تنقيح EF Core و SQL Server.',
      ],
      technologies: ['ASP.NET Core', 'C#', 'EF Core', 'SQL Server', 'JWT', 'Angular', 'Git'],
    },
  ],
  skillsHeader: {
    eyebrow: 'التقنيات والأدوات',
    title: 'المهارات التقنية',
    description:
      'منظمة ضمن الباك إند والبيانات، والذكاء الاصطناعي والتكامل، والويب والموبايل، والهندسة البرمجية، والأدوات والاختبارات.',
  },
  skillCategories: [
    {
      id: 'backend-data',
      title: 'الباك إند والبيانات',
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
        { name: 'تصميم وتحسين قواعد البيانات', iconClass: 'fas fa-database', color: '#10b981' },
      ],
    },
    {
      id: 'ai-integration',
      title: 'الذكاء الاصطناعي والتكامل',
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
      title: 'الويب والموبايل',
      iconClass: 'fas fa-laptop-code',
      iconColor: '#38bdf8',
      items: [
        { name: 'Angular', iconClass: 'devicon-angularjs-plain colored' },
        { name: 'JavaScript (ES6+)', iconClass: 'devicon-javascript-plain colored' },
        { name: 'HTML5', iconClass: 'devicon-html5-plain colored' },
        { name: 'CSS3', iconClass: 'devicon-css3-plain colored' },
        { name: 'Bootstrap', iconClass: 'devicon-bootstrap-plain colored' },
        { name: 'التصميم المتجاوب', iconClass: 'fas fa-mobile-screen-button', color: '#38bdf8' },
        { name: 'Kotlin', iconClass: 'devicon-kotlin-plain colored' },
        { name: 'Jetpack Compose', iconClass: 'devicon-jetpackcompose-plain colored' },
      ],
    },
    {
      id: 'engineering',
      title: 'الهندسة البرمجية',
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
        { name: 'العمل ضمن Agile', iconClass: 'fas fa-users-gear', color: '#38bdf8' },
      ],
    },
    {
      id: 'tools-testing',
      title: 'الأدوات والاختبار',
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
        { name: 'الاختبار اليدوي والمؤتمت', iconClass: 'fas fa-vial-circle-check', color: '#22c55e' },
        { name: 'مراجعة الكود', iconClass: 'fas fa-code-pull-request', color: '#a855f7' },
        { name: 'التنقيح (Debugging)', iconClass: 'fas fa-bug', color: '#ef4444' },
      ],
    },
  ],
  howIWorkHeader: {
    eyebrow: 'المنهجية الهندسية',
    title: 'كيف أعمل',
    description:
      'ممارسات هندسية متسقة تشكلت عبر بناء واجهات .NET، وتنقيح SQL و EF Core، وربط مسارات الأتمتة.',
  },
  howIWork: [
    {
      icon: 'architecture',
      title: 'معمارية منظمة',
      description:
        'أطبق مبادئ SOLID وأنماط التصميم ومعماريات Clean و Onion والثلاث طبقات ليبقى منطق الأعمال واضحاً وسهل التعديل.',
    },
    {
      icon: 'testing',
      title: 'الاختبار ومراجعة الكود',
      description:
        'أراجع التغييرات عبر Git وأتحقق من نقاط النهاية بالاختبار اليدوي والتكاملي والمؤتمت — مثل 209 اختبارات ناجحة في Al Eman Grocery.',
    },
    {
      icon: 'debug',
      title: 'تشخيص الأسباب الجذرية',
      description:
        'أتتبع الأعطال باستخدام تنقيح EF Core و SQL Server، بمعدل حل 10 أعطال في اليوم التدريبي بـ ITI مع توثيق الأسباب.',
    },
    {
      icon: 'integration',
      title: 'تكاملات عملية',
      description:
        'أربط الـ APIs مباشرة بالقنوات التي يستخدمها العملاء — WhatsApp Cloud API و webhooks و n8n و RAG ووكلاء LLM.',
    },
  ],
  educationHeader: {
    eyebrow: 'التعليم والشهادات',
    title: 'التعليم والتدريب واللغات',
    credentialsSubtitle: 'شهادة التدريب',
    languagesLabel: 'اللغات',
  },
  education: [
    {
      degree: 'بكالوريوس علوم الحاسب',
      institution: 'Modern Academy',
      period: '2019 – 2023',
      location: 'مصر',
      graduationProject:
        'Smart Attendance System — حضور بتقنية NFC بباك إند مشترك يربط تطبيق طلاب Android وتطبيقي Windows.',
    },
  ],
  certificates: [
    {
      title: 'تطوير Full Stack .NET',
      issuer: 'معهد تكنولوجيا المعلومات (ITI)',
      period: '2026',
      note: 'رابط التحقق من الشهادة بانتظار التأكيد.',
    },
  ],
  languages: [
    { name: 'العربية', proficiency: 'اللغة الأم' },
    { name: 'الإنجليزية', proficiency: 'إجادة عالية (Proficient)' },
  ],
  contact: {
    eyebrow: 'تواصل معي',
    title: 'التواصل',
    ctaHeading: 'تبحث عن مطور باك إند .NET بخبرة في الذكاء الاصطناعي والأتمتة؟',
    subtitle:
      'متاح لفرص عمل باك إند .NET ومشاريع الـ APIs ومسارات الذكاء الاصطناعي وأتمتة واتساب. يمكنك التواصل مباشرة عبر البريد أو LinkedIn و GitHub.',
    directChannelsTitle: 'القنوات المباشرة',
    emailLabel: 'البريد الإلكتروني',
    linkedinLabel: 'LinkedIn',
    githubLabel: 'GitHub',
    cvLabel: 'تحميل السيرة الذاتية',
    form: {
      title: 'إرسال رسالة مباشرة',
      nameLabel: 'الاسم أو الشركة',
      namePlaceholder: 'اسمك أو اسم الشركة',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'name@company.com',
      typeLabel: 'نوع الاستفسار',
      types: [
        { value: 'backend-role', label: 'فرصة عمل مطور باك إند .NET' },
        { value: 'ai-automation', label: 'وكلاء الذكاء الاصطناعي / RAG / n8n' },
        { value: 'whatsapp-integration', label: 'تكامل WhatsApp Cloud API' },
        { value: 'odoo-erp', label: 'تطوير موديلات Odoo ERP' },
        { value: 'other', label: 'استفسار عام' },
      ],
      messageLabel: 'الرسالة',
      messagePlaceholder: 'شاركني تفاصيل الدور الوظيفي أو نطاق المشروع والجدول الزمني...',
      submitButton: 'فتح في تطبيق البريد',
      submittingButton: 'جاري التجهيز...',
      successMessage: 'تم فتح تطبيق البريد الإلكتروني برسالتك جاهزة للإرسال.',
      errorMessage: 'يرجى إكمال جميع الحقول المطلوبة ببيانات صحيحة.',
      mailtoPrompt:
        'يفتح الإرسال تطبيق البريد الافتراضي موجهاً إلى salehmohamed.official01@gmail.com.',
    },
  },
  footer: {
    tagline: 'صالح محمد عبد الجابر — مطور باك إند .NET | تطبيقات الذكاء الاصطناعي والأتمتة',
    copyright: `© ${new Date().getFullYear()} صالح محمد عبد الجابر`,
    backToTop: 'العودة للأعلى',
  },
};
