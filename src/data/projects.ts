export const PROJECTS = [
  {
    id: 14,
    slug: "e-inventory",
    title: { en: "E-Inventory", ar: "إي-إنفنتوري" },
    description: {
      en: "A web-based inventory management system that helps businesses organize stock, track product levels, and streamline inventory workflows with dynamic reporting.",
      ar: "نظام إدارة مخزون عبر الويب يساعد الشركات على تنظيم المخزون وتتبع مستويات المنتجات وتبسيط سير عمل المخزون مع تقارير ديناميكية.",
    },
    longDescription: {
      en: "E-Inventory is a comprehensive, modern inventory management platform built with React 18, TypeScript, and shadcn/ui. It covers the full spectrum of inventory operations: product CRUD with bulk CSV/Excel import-export, real-time stock level tracking across multiple warehouse locations, low-stock alerts, and a complete audit trail of every inventory transaction. The analytics module delivers revenue trends, product performance insights, and inventory utilization charts (line, bar, area, pie) with CSV/PDF export. Team collaboration is built in with role-based access control (Admin, Manager, Staff), activity tracking, and an email invitation flow. The UI supports both English and Arabic with full RTL layout, Arabic-Indic numerals, and persistent language preference — all switchable without a page reload.",
      ar: "إي-إنفنتوري منصة إدارة مخزون شاملة وحديثة مبنية بـ React 18 وTypeScript وshadcn/ui. تغطي كامل عمليات المخزون: إضافة وتعديل وحذف المنتجات مع استيراد وتصدير CSV/Excel بالجملة، وتتبع مستويات المخزون في الوقت الفعلي عبر مستودعات متعددة، وتنبيهات انخفاض المخزون، وسجل تدقيق كامل لكل معاملة. تقدم وحدة التحليلات اتجاهات الإيرادات ورؤى أداء المنتجات ومخططات استخدام المخزون (خطي، شريطي، مساحي، دائري) مع تصدير CSV/PDF. يتضمن التعاون الجماعي التحكم في الوصول بناءً على الأدوار (مدير، مشرف، موظف) وتتبع النشاط وتدفق دعوة البريد الإلكتروني. تدعم الواجهة العربية والإنجليزية مع تخطيط RTL كامل وأرقام عربية هندية وتفضيل لغة دائم — قابل للتبديل دون إعادة تحميل الصفحة.",
    },
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui"],
    techStack: { frontend: ["React 18", "TypeScript 5", "Vite 5", "Tailwind CSS 3", "shadcn/ui"], backend: [], devops: ["Vercel"] },
    categories: [
      { en: "Frontend", ar: "الواجهة الأمامية" },
      { en: "Personal Project", ar: "مشروع شخصي" },
      { en: "OpenSource", ar: "مفتوح المصدر" },
    ],
    status: { en: "Completed", ar: "مكتمل" },
    year: "2025",
    phase: { en: "Production", ar: "إنتاج" },
    type: { en: "OpenSource", ar: "مفتوح المصدر" },
    githubUrl: "https://github.com/Mostafa-SAID7/E-Inventory",
    liveUrl: "https://e-inventory73.netlify.app/login",
    image: "projects/e-inventory/main.png",
    gallery: ["projects/e-inventory/main.png", "projects/e-inventory/products.png", "projects/e-inventory/inventory.png", "projects/e-inventory/analytics.png", "projects/e-inventory/team.png", "projects/e-inventory/system.png"],
    featured: true,
    badge: "Latest",
    likes: 0,
    views: 0,
    comments: 0,
  },
  {
    id: 13,
    slug: "clothing-shop",
    title: { en: "Clothing Shop", ar: "متجر الملابس" },
    description: {
      en: "A production-ready e-commerce platform for a clothing brand with smart product catalog, Stripe checkout, wishlist, and real-time search.",
      ar: "منصة تجارة إلكترونية جاهزة للإنتاج لعلامة ملابس مع كتالوج منتجات ذكي ودفع Stripe وقائمة أمنيات وبحث فوري.",
    },
    longDescription: {
      en: "Clothing Shop (Style Haven) is a production-grade e-commerce web application built with Next.js 15 and React 18. It features a smart product catalog with category filtering and real-time search, a persistent shopping cart using localStorage, a wishlist system, product variants (sizes & colors), and a full Stripe-powered checkout flow with order confirmation. Feature flags are managed via Statsig for safe A/B rollouts. The codebase is fully typed in TypeScript 5.8 and styled with Tailwind CSS and shadcn/ui components, with Dockerfile and CI/CD configs included for deployment.",
      ar: "متجر الملابس (Style Haven) تطبيق ويب للتجارة الإلكترونية بمستوى الإنتاج مبني بـ Next.js 15 وReact 18. يتميز بكتالوج منتجات ذكي مع تصفية الفئات والبحث الفوري، وعربة تسوق دائمة باستخدام localStorage، ونظام قائمة أمنيات، ومتغيرات المنتج (المقاسات والألوان)، وتدفق دفع كامل مدعوم بـ Stripe مع تأكيد الطلب. تُدار علامات الميزات عبر Statsig لطرح A/B آمن. الكود مكتوب بالكامل بـ TypeScript 5.8 ومصمم بـ Tailwind CSS ومكونات shadcn/ui، مع تضمين Dockerfile وإعدادات CI/CD للنشر.",
    },
    tech: ["Next.js", "React", "TypeScript", "Stripe", "Tailwind CSS"],
    techStack: { frontend: ["Next.js 15", "React 18", "TypeScript 5.8", "Tailwind CSS", "shadcn/ui", "Radix UI"], backend: ["Stripe Checkout", "Stripe API"], devops: ["Netlify", "Docker"] },
    categories: [
      { en: "FullStack", ar: "تطوير متكامل" },
      { en: "Personal Project", ar: "مشروع شخصي" },
      { en: "OpenSource", ar: "مفتوح المصدر" },
    ],
    status: { en: "Completed", ar: "مكتمل" },
    year: "2025",
    phase: { en: "Production", ar: "إنتاج" },
    type: { en: "OpenSource", ar: "مفتوح المصدر" },
    githubUrl: "https://github.com/Mostafa-SAID7/clothing-shop",
    liveUrl: "https://meerkat-clothing.netlify.app/",
    image: "projects/clothing-shop/main.png",
    gallery: ["projects/clothing-shop/main.png", "projects/clothing-shop/products.png", "projects/clothing-shop/cart.png", "projects/clothing-shop/checkout.png", "projects/clothing-shop/product-detail.png"],
    featured: true,
    badge: "Featured",
    likes: 2,
    views: 45,
    comments: 0,
  },
  {
    id: 15,
    slug: "bella",
    title: { en: "Bella Restaurant", ar: "مطعم بيلا" },
    description: {
      en: "A premium restaurant landing page built with Angular 19, featuring menu showcase, chef profiles, reservation booking, and a restaurant story — powered by NgRx state management.",
      ar: "صفحة هبوط مطعم فاخرة مبنية بـ Angular 19، تتضمن عرض القائمة وملفات الطهاة وحجز الطاولات وقصة المطعم — مدعومة بإدارة حالة NgRx.",
    },
    longDescription: {
      en: "Bella Restaurant is a modern, high-performance restaurant landing page built with Angular 19 (Standalone) and NgRx for global state management. The site covers all the key sections a premium dining brand needs: an immersive homepage, an interactive menu page, a chef profile page, a brand story section, and a reservation booking flow. The architecture follows a modular Core/Shared/Features/Layout pattern that keeps business logic, reusable UI, and page-level components cleanly separated. PrimeNG powers the UI component layer while Tailwind CSS handles responsive styling. HTTP calls are handled via Axios with RxJS integration. The project is deployed on Vercel with automated CI/CD via GitHub Actions, Dockerfile support for containerized deployments, and Lighthouse-checked performance scores.",
      ar: "مطعم بيلا صفحة هبوط مطعم حديثة وعالية الأداء مبنية بـ Angular 19 (Standalone) وNgRx لإدارة الحالة العامة. يغطي الموقع جميع الأقسام الرئيسية التي تحتاجها علامة مطعم فاخرة: صفحة رئيسية غامرة، وصفحة قائمة تفاعلية، وصفحة ملف الطاهي، وقسم قصة العلامة، وتدفق حجز الطاولات. تتبع البنية نمط Core/Shared/Features/Layout المعياري. يدعم PrimeNG طبقة مكونات الواجهة بينما يتولى Tailwind CSS التصميم المتجاوب. يتم نشر المشروع على Vercel مع CI/CD تلقائي عبر GitHub Actions.",
    },
    tech: ["Angular 19", "NgRx", "Tailwind CSS", "PrimeNG", "TypeScript"],
    techStack: {
      frontend: ["Angular 19", "NgRx Store", "NgRx Effects", "PrimeNG", "Tailwind CSS", "Lucide Angular", "Axios"],
      backend: [],
      devops: ["Vercel", "Docker", "GitHub Actions"],
    },
    categories: [
      { en: "Frontend", ar: "الواجهة الأمامية" },
      { en: "Personal Project", ar: "مشروع شخصي" },
      { en: "OpenSource", ar: "مفتوح المصدر" },
    ],
    status: { en: "Completed", ar: "مكتمل" },
    year: "2026",
    phase: { en: "Production", ar: "إنتاج" },
    type: { en: "OpenSource", ar: "مفتوح المصدر" },
    githubUrl: "https://github.com/Mostafa-SAID7/Bella",
    liveUrl: "https://bella-73.vercel.app/",
    image: "projects/bella/home.png",
    gallery: ["projects/bella/home.png", "projects/bella/menu.png", "projects/bella/chef.png", "projects/bella/story.png", "projects/bella/reservation.png"],
    featured: true,
    badge: "Latest",
    likes: 0,
    views: 0,
    comments: 0,
  },
  {
    id: 16,
    slug: "under-armour",
    title: { en: "Under Armour", ar: "أندر آرمور" },
    description: {
      en: "A high-performance e-commerce platform built with Next.js 15 featuring Under Armour's bold athletic branding, product catalog, Stripe checkout, user accounts, and order tracking.",
      ar: "منصة تجارة إلكترونية عالية الأداء مبنية بـ Next.js 15 تتميز بهوية أندر آرمور الرياضية الجريئة وكتالوج المنتجات ودفع Stripe وحسابات المستخدمين وتتبع الطلبات.",
    },
    longDescription: {
      en: "Under Armour E-Commerce is a full-stack, production-grade shopping platform built with Next.js 15 (App Router) and TypeScript. It brings Under Armour's signature athletic aesthetic to life with sketchy-border UI styling, a bold dark theme, and a category-driven product catalog spanning men's, women's, shoes, and sports gear. Features include a real-time shopping cart, wishlist, Stripe-powered secure checkout, user account management with order history and order tracking, product image galleries, reviews, size selection, and toast notifications for all user actions. The app supports dark/light mode via next-themes and is fully responsive across all devices. Deployed on Vercel with GitHub Actions CI/CD and Vercel Analytics for performance monitoring.",
      ar: "أندر آرمور للتجارة الإلكترونية منصة تسوق متكاملة بمستوى الإنتاج مبنية بـ Next.js 15 (App Router) وTypeScript. تُجسّد الجمالية الرياضية المميزة لأندر آرمور بتصميم حدود خشنة وثيم داكن جريء وكتالوج منتجات مصنف (رجال، نساء، أحذية، معدات رياضية). تشمل الميزات عربة تسوق فورية وقائمة أمنيات ودفع آمن بـ Stripe وإدارة حسابات المستخدمين مع سجل الطلبات وتتبعها. يدعم التطبيق الوضع الداكن/الفاتح وهو متجاوب بالكامل.",
    },
    tech: ["Next.js 15", "TypeScript", "Tailwind CSS", "Stripe", "shadcn/ui"],
    techStack: {
      frontend: ["Next.js 15", "React", "TypeScript", "Tailwind CSS 3.4", "Radix UI", "shadcn/ui", "Lucide React", "Embla Carousel"],
      backend: ["Stripe", "Next.js API Routes", "React Hook Form", "Zod"],
      devops: ["Vercel", "Vercel Analytics", "GitHub Actions"],
    },
    categories: [
      { en: "FullStack", ar: "تطوير متكامل" },
      { en: "Personal Project", ar: "مشروع شخصي" },
      { en: "OpenSource", ar: "مفتوح المصدر" },
    ],
    status: { en: "Completed", ar: "مكتمل" },
    year: "2026",
    phase: { en: "Production", ar: "إنتاج" },
    type: { en: "OpenSource", ar: "مفتوح المصدر" },
    githubUrl: "https://github.com/Mostafa-SAID7/UNDER-ARMOUR",
    liveUrl: "https://under-armour73.vercel.app/",
    image: "projects/under-armour/home.png",
    gallery: ["projects/under-armour/home.png", "projects/under-armour/men.png", "projects/under-armour/women.png", "projects/under-armour/shoes.png", "projects/under-armour/checkout.png", "projects/under-armour/account.png"],
    featured: true,
    badge: "Trending",
    likes: 0,
    views: 0,
    comments: 0,
  },
  {
    id: 17,
    slug: "shof-tv",
    title: { en: "ShofTV", ar: "شوف TV" },
    description: {
      en: "A modern Arabic streaming platform for live TV channels and on-demand video content, featuring user profiles, an admin dashboard, and a clean responsive UI.",
      ar: "منصة بث عربية حديثة للقنوات التلفزيونية المباشرة والمحتوى المرئي عند الطلب، تتضمن ملفات المستخدمين ولوحة تحكم إدارية وواجهة متجاوبة أنيقة.",
    },
    longDescription: {
      en: "ShofTV (شوف TV) is a full-featured streaming platform built with Next.js and TypeScript, designed to deliver a seamless live TV and on-demand viewing experience. The platform includes a rich channel browser, video player integration, user profile management, and a powerful admin dashboard for content moderation and analytics. The UI is fully responsive with a dark-first aesthetic optimized for media consumption. Deployed on Vercel with edge-optimized delivery for low-latency streaming.",
      ar: "شوف TV منصة بث متكاملة مبنية بـ Next.js وTypeScript، مصممة لتقديم تجربة مشاهدة سلسة للتلفزيون المباشر والمحتوى عند الطلب. تتضمن المنصة متصفح قنوات غني ومشغل فيديو وإدارة ملفات المستخدمين ولوحة تحكم إدارية قوية لإدارة المحتوى والتحليلات. الواجهة متجاوبة بالكامل بتصميم داكن أولاً محسّن لاستهلاك الوسائط. منشورة على Vercel مع تسليم محسّن للحافة لبث منخفض الكمون.",
    },
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
    techStack: {
      frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      backend: ["Next.js API Routes"],
      devops: ["Vercel"],
    },
    categories: [
      { en: "FullStack", ar: "تطوير متكامل" },
      { en: "Personal Project", ar: "مشروع شخصي" },
      { en: "OpenSource", ar: "مفتوح المصدر" },
    ],
    status: { en: "Completed", ar: "مكتمل" },
    year: "2026",
    phase: { en: "Production", ar: "إنتاج" },
    type: { en: "OpenSource", ar: "مفتوح المصدر" },
    githubUrl: "https://github.com/Mostafa-SAID7/ShofTV",
    liveUrl: "https://shof-tv.vercel.app/",
    image: "projects/shof-tv/home.png",
    gallery: ["projects/shof-tv/home.png", "projects/shof-tv/admin.png", "projects/shof-tv/profile.png"],
    featured: true,
    badge: "Latest",
    likes: 0,
    views: 0,
    comments: 0,
  },
];

export const ALL_TECH_TAGS = Array.from(
  new Set(PROJECTS.flatMap(p => p.tech))
).sort();

export type LocalizedString = { en: string; ar: string };

export const KEY_FEATURES: Record<string, LocalizedString[]> = {
  'e-inventory': [
    { en: 'Product CRUD with bulk CSV/Excel import-export', ar: 'إضافة وتعديل وحذف المنتجات مع استيراد وتصدير CSV/Excel بالجملة' },
    { en: 'Real-time stock level tracking across multiple warehouse locations', ar: 'تتبع مستويات المخزون في الوقت الفعلي عبر مستودعات متعددة' },
    { en: 'Low-stock alerts and complete audit trail of every transaction', ar: 'تنبيهات انخفاض المخزون وسجل تدقيق كامل لكل معاملة' },
    { en: 'Analytics module with revenue trends, charts (line, bar, area, pie) and CSV/PDF export', ar: 'وحدة تحليلات مع اتجاهات الإيرادات ومخططات متنوعة وتصدير CSV/PDF' },
    { en: 'Role-based access control (Admin, Manager, Staff) with email invitation flow', ar: 'تحكم في الوصول بناءً على الأدوار (مدير، مشرف، موظف) مع دعوة بالبريد الإلكتروني' },
    { en: 'Full RTL layout with Arabic-Indic numerals and persistent language preference', ar: 'تخطيط RTL كامل مع أرقام عربية هندية وتفضيل لغة دائم' },
  ],
  'clothing-shop': [
    { en: 'Smart product catalog with category filtering and real-time search', ar: 'كتالوج منتجات ذكي مع تصفية الفئات والبحث الفوري' },
    { en: 'Persistent shopping cart and wishlist using localStorage', ar: 'عربة تسوق دائمة وقائمة أمنيات باستخدام localStorage' },
    { en: 'Product variants (sizes & colors) with detailed product pages', ar: 'متغيرات المنتج (المقاسات والألوان) مع صفحات منتج تفصيلية' },
    { en: 'Full Stripe-powered checkout flow with order confirmation', ar: 'تدفق دفع كامل مدعوم بـ Stripe مع تأكيد الطلب' },
    { en: 'Feature flags via Statsig for safe A/B rollouts', ar: 'علامات الميزات عبر Statsig لطرح A/B آمن' },
    { en: 'Dockerfile and CI/CD configs included for deployment', ar: 'Dockerfile وإعدادات CI/CD مضمنة للنشر' },
  ],
  'nexus-dashboard': [
    { en: 'Real-time WebSocket data feeds with sub-100ms latency', ar: 'تغذية بيانات WebSocket في الوقت الفعلي بكمون أقل من 100ms' },
    { en: 'Customizable drag-and-drop widget layouts', ar: 'تخطيطات ودجت قابلة للتخصيص بالسحب والإفلات' },
    { en: 'Powerful query builder accessible to non-technical users', ar: 'منشئ استعلامات قوي يمكن للمستخدمين غير التقنيين الوصول إليه' },
    { en: 'Intelligent caching with optimized PostgreSQL views', ar: 'تخزين مؤقت ذكي مع طرق عرض PostgreSQL محسّنة' },
    { en: 'Multi-tenant support with isolated data per organization', ar: 'دعم متعدد المستأجرين مع عزل البيانات لكل مؤسسة' },
  ],
  'aura-ai-chat': [
    { en: 'Switch between GPT-4, Claude, and Gemini mid-conversation', ar: 'التبديل بين GPT-4 وClaude وGemini في منتصف المحادثة' },
    { en: 'Streaming responses with partial JSON handling', ar: 'ردود متدفقة مع معالجة JSON الجزئي' },
    { en: 'Conversation branching and version history', ar: 'تفريع المحادثة وسجل الإصدارات' },
    { en: 'Custom system prompts per chat session', ar: 'موجهات نظام مخصصة لكل جلسة محادثة' },
    { en: 'Persistent chat history backed by Prisma + PostgreSQL', ar: 'سجل محادثات دائم مدعوم بـ Prisma + PostgreSQL' },
  ],
  'flux-design-system': [
    { en: '60+ accessible components on Radix UI primitives', ar: 'أكثر من 60 مكوناً سهل الوصول على أساسيات Radix UI' },
    { en: 'Full TypeScript support with strict typings', ar: 'دعم كامل لـ TypeScript مع أنواع صارمة' },
    { en: '1:1 Figma kit for seamless designer-developer handoff', ar: 'مجموعة Figma 1:1 لتسليم سلس بين المصمم والمطور' },
    { en: 'Light, dark, and custom palette theme support', ar: 'دعم ثيمات فاتح وداكن ولوحة ألوان مخصصة' },
    { en: 'Tree-shakeable — import only what you use', ar: 'قابل للتقليص — استيراد ما تحتاجه فقط' },
  ],
  'echo-cms': [
    { en: 'Visual block-based editor with drag-and-drop', ar: 'محرر مرئي قائم على الكتل مع السحب والإفلات' },
    { en: 'Real-time collaboration via Yjs CRDT sync', ar: 'تعاون في الوقت الفعلي عبر مزامنة Yjs CRDT' },
    { en: 'REST and GraphQL content API with auto-generated schema', ar: 'واجهة برمجة محتوى REST وGraphQL مع مخطط تلقائي' },
    { en: 'Plugin system for custom blocks and field types', ar: 'نظام إضافات للكتل المخصصة وأنواع الحقول' },
    { en: 'Headless architecture — bring your own frontend', ar: 'بنية بدون رأس — أحضر واجهتك الأمامية الخاصة' },
  ],
  'orbit-tasks': [
    { en: 'Natural language date parsing (e.g. "next Monday 9am")', ar: 'تحليل التاريخ بلغة طبيعية (مثل "الاثنين القادم 9 صباحاً")' },
    { en: 'Lightning-fast command palette capture', ar: 'لوحة أوامر سريعة للغاية' },
    { en: 'GTD-inspired project and area structure', ar: 'هيكل مشاريع ومناطق مستوحى من GTD' },
    { en: 'Frictionless daily review workflow', ar: 'سير عمل مراجعة يومية سلس' },
    { en: 'Offline-first PWA — installs on any device', ar: 'تطبيق ويب تقدمي يعمل بدون إنترنت — يُثبَّت على أي جهاز' },
  ],
  'community-cars': [
    { en: '360-degree photo galleries for listings', ar: 'معارض صور 360 درجة للإعلانات' },
    { en: 'Live price comparison and intelligent recommendations', ar: 'مقارنة أسعار مباشرة وتوصيات ذكية' },
    { en: 'Verified dealer onboarding and dashboards', ar: 'إعداد وتأهيل الوكلاء الموثقين ولوحات التحكم' },
    { en: 'Sub-200ms search response via Redis caching', ar: 'استجابة بحث أقل من 200ms عبر تخزين Redis المؤقت' },
    { en: 'Advanced filters: make, model, year, price, location', ar: 'فلاتر متقدمة: الماركة، الموديل، السنة، السعر، الموقع' },
  ],
  'vengo-roll': [
    { en: 'Real-time order tracking synced across kitchen displays', ar: 'تتبع الطلبات في الوقت الفعلي متزامن عبر شاشات المطبخ' },
    { en: 'Multi-location order management system', ar: 'نظام إدارة طلبات متعدد المواقع' },
    { en: 'Loyalty points engine with reward tiers', ar: 'محرك نقاط الولاء مع مستويات المكافآت' },
    { en: 'Handles 500+ concurrent users during peak hours', ar: 'يتعامل مع أكثر من 500 مستخدم متزامن خلال ساعات الذروة' },
    { en: 'Deployed on Azure with horizontal auto-scaling', ar: 'منشور على Azure مع توسع أفقي تلقائي' },
  ],
  'pulse-monitor': [
    { en: 'Agent-based metrics collection every 10 seconds', ar: 'جمع مقاييس قائم على الوكيل كل 10 ثوانٍ' },
    { en: 'Live WebSocket streaming to React dashboard', ar: 'بث WebSocket مباشر إلى لوحة تحكم React' },
    { en: 'Alert rules with Slack and email escalation policies', ar: 'قواعد تنبيه مع سياسات تصعيد Slack والبريد الإلكتروني' },
    { en: 'Historical data with configurable retention policies', ar: 'بيانات تاريخية مع سياسات احتفاظ قابلة للتهيئة' },
    { en: 'CPU, memory, disk, and network monitoring', ar: 'مراقبة المعالج والذاكرة والقرص والشبكة' },
  ],
  'forma-ui': [
    { en: '40+ enterprise Angular components on CDK primitives', ar: 'أكثر من 40 مكون Angular للمؤسسات على أساسيات CDK' },
    { en: 'CSS custom properties theme generator', ar: 'مولد ثيمات خصائص CSS المخصصة' },
    { en: 'Virtual scrolling for large data tables', ar: 'تمرير افتراضي لجداول البيانات الكبيرة' },
    { en: 'Rich text editor with full plugin support', ar: 'محرر نص غني مع دعم كامل للإضافات' },
    { en: '30% bundle size reduction vs previous solution', ar: 'تقليل حجم الحزمة بنسبة 30% مقارنة بالحل السابق' },
  ],
  'dotnet-starter': [
    { en: 'Clean Architecture with MediatR CQRS pattern', ar: 'بنية نظيفة مع نمط MediatR CQRS' },
    { en: 'JWT authentication with refresh token support', ar: 'مصادقة JWT مع دعم رمز التحديث' },
    { en: 'FluentValidation + Serilog structured logging', ar: 'FluentValidation + تسجيل منظم بـ Serilog' },
    { en: 'Swagger/OpenAPI docs auto-generated', ar: 'توثيق Swagger/OpenAPI يُولَّد تلقائياً' },
    { en: 'Docker + docker-compose ready out of the box', ar: 'Docker + docker-compose جاهز للاستخدام فوراً' },
  ],
  'hive-collab': [
    { en: 'CRDT-based Kanban board for conflict-free simultaneous editing', ar: 'لوحة Kanban قائمة على CRDT للتحرير المتزامن بدون تعارض' },
    { en: 'Rich-text documents with inline comments and version history', ar: 'مستندات نص غني مع تعليقات مضمنة وسجل إصدارات' },
    { en: 'WebRTC video calls via custom SFU for up to 25 participants', ar: 'مكالمات فيديو WebRTC عبر SFU مخصص لما يصل إلى 25 مشاركاً' },
    { en: 'Integrated task management and document editing', ar: 'إدارة مهام وتحرير مستندات متكاملان' },
    { en: 'Real-time presence indicators', ar: 'مؤشرات تواجد في الوقت الفعلي' },
  ],
  'invoice-forge': [
    { en: 'Drag-and-drop line-item invoice builder', ar: 'منشئ فواتير بالسحب والإفلات لبنود السطر' },
    { en: 'Pixel-perfect PDF generation via headless Chrome', ar: 'توليد PDF دقيق للبكسل عبر Chrome بدون رأس' },
    { en: 'Automated payment reminder email sequences', ar: 'تسلسلات بريد إلكتروني تلقائية لتذكير الدفع' },
    { en: 'Stripe integration for one-click payment links', ar: 'تكامل Stripe لروابط دفع بنقرة واحدة' },
    { en: 'Multi-currency support with live exchange rates', ar: 'دعم متعدد العملات مع أسعار صرف مباشرة' },
  ],
  'bella': [
    { en: 'Angular 19 Standalone architecture with modular Core/Shared/Features/Layout pattern', ar: 'بنية Angular 19 المستقلة مع نمط Core/Shared/Features/Layout المعياري' },
    { en: 'NgRx Store & Effects for predictable global state management', ar: 'NgRx Store & Effects لإدارة حالة عامة قابلة للتنبؤ' },
    { en: 'Interactive menu page with category-based dish showcase', ar: 'صفحة قائمة تفاعلية مع عرض الأطباق حسب الفئة' },
    { en: 'Online reservation booking flow with form validation', ar: 'تدفق حجز الطاولات عبر الإنترنت مع التحقق من النموذج' },
    { en: 'CI/CD via GitHub Actions with Docker and Lighthouse performance checks', ar: 'CI/CD عبر GitHub Actions مع Docker وفحوصات أداء Lighthouse' },
  ],
  'under-armour': [
    { en: 'Category-driven product catalog: men, women, shoes, and sports gear', ar: 'كتالوج منتجات مصنف: رجال، نساء، أحذية، ومعدات رياضية' },
    { en: 'Real-time shopping cart and wishlist with persistent state', ar: 'عربة تسوق فورية وقائمة أمنيات مع حالة دائمة' },
    { en: 'Stripe-powered secure checkout with order confirmation', ar: 'دفع آمن مدعوم بـ Stripe مع تأكيد الطلب' },
    { en: 'User accounts with order history and real-time order tracking', ar: 'حسابات المستخدمين مع سجل الطلبات وتتبعها في الوقت الفعلي' },
    { en: 'Bold athletic UI with signature sketchy-border styling and dark/light mode', ar: 'واجهة رياضية جريئة بتصميم حدود خشنة مميز ووضع داكن/فاتح' },
  ],
  'shof-tv': [
    { en: 'Live TV channel browser with category filtering', ar: 'متصفح قنوات تلفزيونية مباشرة مع تصفية الفئات' },
    { en: 'On-demand video player with responsive controls', ar: 'مشغل فيديو عند الطلب مع أدوات تحكم متجاوبة' },
    { en: 'User profile management with watch history', ar: 'إدارة ملف المستخدم مع سجل المشاهدة' },
    { en: 'Admin dashboard for content moderation and analytics', ar: 'لوحة تحكم إدارية لإدارة المحتوى والتحليلات' },
    { en: 'Dark-first UI optimized for media consumption on all screen sizes', ar: 'واجهة داكنة أولاً محسّنة لاستهلاك الوسائط على جميع أحجام الشاشات' },
  ],
};

export const CHANGELOG: Record<string, { version: string; date: string; changes: LocalizedString[] }[]> = {
  'e-inventory': [
    { version: 'v1.2.0', date: 'Jan 2025', changes: [{ en: 'Added CSV/PDF export for analytics reports', ar: 'إضافة تصدير CSV/PDF لتقارير التحليلات' }, { en: 'RTL layout and Arabic-Indic numerals support', ar: 'دعم تخطيط RTL والأرقام العربية الهندية' }, { en: 'Low-stock alert notifications', ar: 'إشعارات تنبيه انخفاض المخزون' }] },
    { version: 'v1.1.0', date: 'Nov 2024', changes: [{ en: 'Role-based access control (Admin, Manager, Staff)', ar: 'تحكم في الوصول بناءً على الأدوار (مدير، مشرف، موظف)' }, { en: 'Email invitation flow for team members', ar: 'تدفق دعوة البريد الإلكتروني لأعضاء الفريق' }, { en: 'Bulk CSV/Excel import-export for products', ar: 'استيراد وتصدير CSV/Excel بالجملة للمنتجات' }] },
    { version: 'v1.0.0', date: 'Sep 2024', changes: [{ en: 'Initial release with product CRUD', ar: 'الإصدار الأولي مع إدارة المنتجات' }, { en: 'Real-time stock tracking across warehouses', ar: 'تتبع المخزون في الوقت الفعلي عبر المستودعات' }, { en: 'Analytics dashboard with charts', ar: 'لوحة تحليلات مع مخططات' }] },
  ],
  'clothing-shop': [
    { version: 'v1.2.0', date: 'Feb 2025', changes: [{ en: 'Statsig feature flags for A/B rollouts', ar: 'علامات ميزات Statsig لطرح A/B' }, { en: 'Product variants (sizes & colors)', ar: 'متغيرات المنتج (المقاسات والألوان)' }, { en: 'Dockerfile and CI/CD configs added', ar: 'إضافة Dockerfile وإعدادات CI/CD' }] },
    { version: 'v1.1.0', date: 'Dec 2024', changes: [{ en: 'Stripe checkout flow complete', ar: 'اكتمال تدفق الدفع بـ Stripe' }, { en: 'Wishlist system with localStorage persistence', ar: 'نظام قائمة الأمنيات مع استمرارية localStorage' }, { en: 'Real-time search improvements', ar: 'تحسينات البحث الفوري' }] },
    { version: 'v1.0.0', date: 'Oct 2024', changes: [{ en: 'Initial release with Next.js 15', ar: 'الإصدار الأولي بـ Next.js 15' }, { en: 'Product catalog with category filtering', ar: 'كتالوج منتجات مع تصفية الفئات' }, { en: 'Shopping cart with localStorage', ar: 'عربة تسوق بـ localStorage' }] },
  ],
  'nexus-dashboard': [
    { version: 'v2.3.0', date: 'Mar 2024', changes: [{ en: 'Added query builder UI for non-technical users', ar: 'إضافة واجهة منشئ الاستعلامات للمستخدمين غير التقنيين' }, { en: 'Improved WebSocket reconnection with exponential backoff', ar: 'تحسين إعادة اتصال WebSocket مع التراجع الأسي' }, { en: 'Dark mode refinements', ar: 'تحسينات الوضع الداكن' }] },
    { version: 'v2.0.0', date: 'Jan 2024', changes: [{ en: 'Major redesign of widget layout system', ar: 'إعادة تصميم رئيسية لنظام تخطيط الودجت' }, { en: 'Introduced multi-tenant support', ar: 'تقديم دعم متعدد المستأجرين' }, { en: 'PostgreSQL view optimizations', ar: 'تحسينات طرق عرض PostgreSQL' }] },
    { version: 'v1.0.0', date: 'Nov 2023', changes: [{ en: 'Initial public release', ar: 'الإصدار العام الأولي' }, { en: 'Core dashboard and analytics', ar: 'لوحة التحكم الأساسية والتحليلات' }, { en: 'Basic widget system', ar: 'نظام ودجت أساسي' }] },
  ],
  'aura-ai-chat': [
    { version: 'v1.4.0', date: 'Dec 2024', changes: [{ en: 'Added Gemini provider support', ar: 'إضافة دعم مزود Gemini' }, { en: 'Conversation branching feature', ar: 'ميزة تفريع المحادثة' }, { en: 'Streaming performance improvements', ar: 'تحسينات أداء البث' }] },
    { version: 'v1.2.0', date: 'Oct 2024', changes: [{ en: 'Custom system prompts per session', ar: 'موجهات نظام مخصصة لكل جلسة' }, { en: 'Persistent history via Prisma', ar: 'سجل دائم عبر Prisma' }, { en: 'Mobile-responsive redesign', ar: 'إعادة تصميم متجاوب للجوال' }] },
    { version: 'v1.0.0', date: 'Aug 2024', changes: [{ en: 'Initial release with GPT-4 and Claude support', ar: 'الإصدار الأولي مع دعم GPT-4 وClaude' }, { en: 'Basic streaming responses', ar: 'ردود بث أساسية' }, { en: 'Chat history', ar: 'سجل المحادثات' }] },
  ],
  'flux-design-system': [
    { version: 'v0.9.0', date: 'Feb 2024', changes: [{ en: 'Added 12 new components', ar: 'إضافة 12 مكوناً جديداً' }, { en: 'Custom palette theme generator', ar: 'مولد ثيمات لوحة ألوان مخصصة' }, { en: 'Storybook docs updated', ar: 'تحديث توثيق Storybook' }] },
    { version: 'v0.7.0', date: 'Nov 2023', changes: [{ en: 'Radix UI migration complete', ar: 'اكتمال الترحيل إلى Radix UI' }, { en: 'Full TypeScript strict mode', ar: 'وضع TypeScript الصارم الكامل' }, { en: 'Figma kit v2 released', ar: 'إصدار مجموعة Figma v2' }] },
    { version: 'v0.5.0', date: 'Sep 2023', changes: [{ en: 'Beta release', ar: 'إصدار تجريبي' }, { en: '30 initial components', ar: '30 مكوناً أولياً' }, { en: 'Basic theming support', ar: 'دعم ثيمات أساسي' }] },
  ],
  'bella': [
    { version: 'v1.1.0', date: 'Mar 2026', changes: [{ en: 'Added reservation booking page with form validation', ar: 'إضافة صفحة حجز الطاولات مع التحقق من النموذج' }, { en: 'Lighthouse performance score optimizations', ar: 'تحسينات درجة أداء Lighthouse' }, { en: 'Docker deployment support added', ar: 'إضافة دعم نشر Docker' }] },
    { version: 'v1.0.0', date: 'Mar 2026', changes: [{ en: 'Initial release with Angular 19 Standalone', ar: 'الإصدار الأولي بـ Angular 19 المستقل' }, { en: 'NgRx Store & Effects integration', ar: 'تكامل NgRx Store & Effects' }, { en: 'Menu, Chef, Story, and Home pages live', ar: 'صفحات القائمة والطاهي والقصة والرئيسية مباشرة' }] },
  ],
  'under-armour': [
    { version: 'v1.2.0', date: 'Mar 2026', changes: [{ en: 'Added account page with order history and tracking', ar: 'إضافة صفحة الحساب مع سجل الطلبات وتتبعها' }, { en: 'Vercel Analytics integration', ar: 'تكامل Vercel Analytics' }, { en: 'Dark/light mode toggle improvements', ar: 'تحسينات تبديل الوضع الداكن/الفاتح' }] },
    { version: 'v1.1.0', date: 'Mar 2026', changes: [{ en: 'Stripe checkout flow complete', ar: 'اكتمال تدفق الدفع بـ Stripe' }, { en: 'Wishlist and cart persistence', ar: 'استمرارية قائمة الأمنيات وعربة التسوق' }, { en: 'Toast notification system added', ar: 'إضافة نظام إشعارات Toast' }] },
    { version: 'v1.0.0', date: 'Mar 2026', changes: [{ en: 'Initial release with Next.js 15 App Router', ar: 'الإصدار الأولي بـ Next.js 15 App Router' }, { en: 'Product catalog with men, women, shoes categories', ar: 'كتالوج منتجات بفئات الرجال والنساء والأحذية' }, { en: 'shadcn/ui component system', ar: 'نظام مكونات shadcn/ui' }] },
  ],
  'shof-tv': [
    { version: 'v1.1.0', date: 'Mar 2026', changes: [{ en: 'Admin dashboard with content analytics', ar: 'لوحة تحكم إدارية مع تحليلات المحتوى' }, { en: 'User profile and watch history', ar: 'ملف المستخدم وسجل المشاهدة' }, { en: 'Performance optimizations for faster load times', ar: 'تحسينات الأداء لأوقات تحميل أسرع' }] },
    { version: 'v1.0.0', date: 'Mar 2026', changes: [{ en: 'Initial release with live TV channel browser', ar: 'الإصدار الأولي مع متصفح القنوات التلفزيونية المباشرة' }, { en: 'Responsive video player', ar: 'مشغل فيديو متجاوب' }, { en: 'Category filtering and search', ar: 'تصفية الفئات والبحث' }] },
  ],
  default: [
    { version: 'v1.2.0', date: 'Jan 2025', changes: [{ en: 'Performance improvements and bug fixes', ar: 'تحسينات الأداء وإصلاح الأخطاء' }, { en: 'Added new configuration options', ar: 'إضافة خيارات تهيئة جديدة' }, { en: 'Improved error handling', ar: 'تحسين معالجة الأخطاء' }] },
    { version: 'v1.1.0', date: 'Oct 2024', changes: [{ en: 'UI redesign and accessibility improvements', ar: 'إعادة تصميم الواجهة وتحسينات إمكانية الوصول' }, { en: 'New features based on user feedback', ar: 'ميزات جديدة بناءً على ملاحظات المستخدمين' }] },
    { version: 'v1.0.0', date: 'Jul 2024', changes: [{ en: 'Initial stable release', ar: 'الإصدار المستقر الأولي' }, { en: 'Core functionality', ar: 'الوظائف الأساسية' }, { en: 'Documentation', ar: 'التوثيق' }] },
  ],
};

export const UPDATES: Record<string, { date: string; title: LocalizedString; body: LocalizedString }[]> = {
  'e-inventory': [
    { date: 'Jan 2025', title: { en: 'RTL & Arabic support shipped', ar: 'شحن دعم RTL والعربية' }, body: { en: 'E-Inventory now fully supports Arabic with RTL layout, Arabic-Indic numerals, and persistent language preference — all switchable without a page reload.', ar: 'يدعم E-Inventory الآن العربية بالكامل مع تخطيط RTL والأرقام العربية الهندية وتفضيل لغة دائم — قابل للتبديل دون إعادة تحميل الصفحة.' } },
    { date: 'Nov 2024', title: { en: 'Analytics module launched', ar: 'إطلاق وحدة التحليلات' }, body: { en: 'The analytics module is live with revenue trends, product performance insights, and inventory utilization charts. CSV and PDF export are available for all reports.', ar: 'وحدة التحليلات مباشرة مع اتجاهات الإيرادات ورؤى أداء المنتجات ومخططات استخدام المخزون. تصدير CSV وPDF متاح لجميع التقارير.' } },
  ],
  'clothing-shop': [
    { date: 'Feb 2025', title: { en: 'Statsig feature flags integrated', ar: 'تكامل علامات ميزات Statsig' }, body: { en: 'Feature flags via Statsig are now live, enabling safe A/B rollouts for new features without redeployment. The first experiment targets the checkout flow.', ar: 'علامات الميزات عبر Statsig مباشرة الآن، مما يتيح طرح A/B آمن للميزات الجديدة دون إعادة النشر. التجربة الأولى تستهدف تدفق الدفع.' } },
    { date: 'Dec 2024', title: { en: 'Stripe checkout complete', ar: 'اكتمال الدفع بـ Stripe' }, body: { en: 'The full Stripe-powered checkout flow is live with order confirmation emails. Customers can now complete purchases end-to-end on the platform.', ar: 'تدفق الدفع الكامل المدعوم بـ Stripe مباشر مع رسائل تأكيد الطلب. يمكن للعملاء الآن إتمام المشتريات من البداية إلى النهاية على المنصة.' } },
  ],
  'nexus-dashboard': [
    { date: 'Mar 15, 2024', title: { en: 'Performance milestone reached', ar: 'تحقيق معلم الأداء' }, body: { en: 'Query response times dropped below 80ms average after the latest PostgreSQL view optimization pass. Real-world load tests confirm stability at 1M+ daily events.', ar: 'انخفضت أوقات استجابة الاستعلام إلى أقل من 80ms في المتوسط بعد أحدث تمريرة تحسين لطرق عرض PostgreSQL. تؤكد اختبارات الحمل الواقعية الاستقرار عند أكثر من مليون حدث يومي.' } },
    { date: 'Feb 3, 2024', title: { en: 'Multi-tenant rollout complete', ar: 'اكتمال طرح متعدد المستأجرين' }, body: { en: 'All existing customers have been migrated to the new isolated tenant architecture. Zero downtime during migration thanks to the blue-green deployment strategy.', ar: 'تم ترحيل جميع العملاء الحاليين إلى بنية المستأجر المعزولة الجديدة. صفر توقف خلال الترحيل بفضل استراتيجية النشر الأزرق-الأخضر.' } },
  ],
  'aura-ai-chat': [
    { date: 'Dec 20, 2024', title: { en: 'Gemini support is live', ar: 'دعم Gemini مباشر' }, body: { en: 'You can now switch to Google Gemini mid-conversation. The new provider uses the same streaming abstraction as GPT-4 and Claude, so the experience is seamless.', ar: 'يمكنك الآن التبديل إلى Google Gemini في منتصف المحادثة. يستخدم المزود الجديد نفس تجريد البث مثل GPT-4 وClaude، لذا التجربة سلسة.' } },
    { date: 'Nov 8, 2024', title: { en: 'Mistral on the roadmap', ar: 'Mistral في خارطة الطريق' }, body: { en: 'Based on community requests, Mistral AI support is next. The abstraction layer makes adding new providers straightforward — expect a release by end of Q1 2025.', ar: 'بناءً على طلبات المجتمع، دعم Mistral AI هو التالي. طبقة التجريد تجعل إضافة مزودين جدد أمراً مباشراً — توقع إصداراً بنهاية الربع الأول من 2025.' } },
  ],
  'flux-design-system': [
    { date: 'Feb 28, 2024', title: { en: 'npm package coming soon', ar: 'حزمة npm قادمة قريباً' }, body: { en: 'The @flux/ui npm package is in final review. It will be the easiest way to adopt the design system — just install and import. Publishing target is end of March.', ar: 'حزمة @flux/ui npm في المراجعة النهائية. ستكون أسهل طريقة لاعتماد نظام التصميم — فقط ثبّت واستورد. الهدف النشر بنهاية مارس.' } },
    { date: 'Jan 12, 2024', title: { en: 'Figma kit v2 released', ar: 'إصدار مجموعة Figma v2' }, body: { en: 'The updated Figma kit now mirrors 100% of the coded components, including all variant states. Download it from the community page.', ar: 'مجموعة Figma المحدثة تعكس الآن 100% من المكونات المبرمجة، بما في ذلك جميع حالات المتغيرات. حمّلها من صفحة المجتمع.' } },
  ],
  'bella': [
    { date: 'Mar 22, 2026', title: { en: 'Deployed to Vercel', ar: 'النشر على Vercel' }, body: { en: 'Bella Restaurant is now live at bella-73.vercel.app. The full Angular 19 build passed all Lighthouse checks and is production-ready with automated GitHub Actions CI/CD.', ar: 'مطعم بيلا مباشر الآن على bella-73.vercel.app. اجتاز بناء Angular 19 الكامل جميع فحوصات Lighthouse وهو جاهز للإنتاج مع CI/CD تلقائي عبر GitHub Actions.' } },
    { date: 'Mar 17, 2026', title: { en: 'Project launched on GitHub', ar: 'إطلاق المشروع على GitHub' }, body: { en: 'The repository is now public. The architecture follows the Core/Shared/Features/Layout pattern with full NgRx state management for a clean and maintainable codebase.', ar: 'المستودع عام الآن. تتبع البنية نمط Core/Shared/Features/Layout مع إدارة حالة NgRx كاملة لقاعدة كود نظيفة وقابلة للصيانة.' } },
  ],
  'under-armour': [
    { date: 'Mar 22, 2026', title: { en: 'Live on Vercel', ar: 'مباشر على Vercel' }, body: { en: 'Under Armour e-commerce is now live at under-armour73.vercel.app. Stripe checkout, user accounts, and order tracking are all fully functional in production.', ar: 'تجارة أندر آرمور الإلكترونية مباشرة الآن على under-armour73.vercel.app. الدفع بـ Stripe وحسابات المستخدمين وتتبع الطلبات كلها تعمل بالكامل في الإنتاج.' } },
    { date: 'Mar 10, 2026', title: { en: 'Stripe integration complete', ar: 'اكتمال تكامل Stripe' }, body: { en: 'The full Stripe checkout flow is wired up — customers can complete purchases, receive confirmation emails, and track their orders from the account page.', ar: 'تدفق الدفع الكامل بـ Stripe مُوصَّل — يمكن للعملاء إتمام المشتريات وتلقي رسائل التأكيد وتتبع طلباتهم من صفحة الحساب.' } },
  ],
  'shof-tv': [
    { date: 'Mar 22, 2026', title: { en: 'ShofTV is live', ar: 'شوف TV مباشر' }, body: { en: 'ShofTV is now deployed at shof-tv.vercel.app. The live TV browser, video player, and admin dashboard are all fully functional and accessible to users.', ar: 'شوف TV منشور الآن على shof-tv.vercel.app. متصفح التلفزيون المباشر ومشغل الفيديو ولوحة التحكم الإدارية كلها تعمل بالكامل ومتاحة للمستخدمين.' } },
    { date: 'Mar 15, 2026', title: { en: 'Admin dashboard shipped', ar: 'شحن لوحة التحكم الإدارية' }, body: { en: 'The admin panel is complete with content management, user moderation, and analytics. Managing channels and on-demand content is now a one-page experience.', ar: 'لوحة الإدارة مكتملة مع إدارة المحتوى وإشراف المستخدمين والتحليلات. إدارة القنوات والمحتوى عند الطلب أصبحت تجربة صفحة واحدة.' } },
  ],
  default: [
    { date: 'Jan 2025', title: { en: 'Project status update', ar: 'تحديث حالة المشروع' }, body: { en: 'Development is progressing well. Key milestones have been reached and the project is on track for the next major release. Stay tuned for more updates.', ar: 'التطوير يسير بشكل جيد. تم الوصول إلى معالم رئيسية والمشروع في المسار الصحيح للإصدار الرئيسي التالي. ترقبوا المزيد من التحديثات.' } },
    { date: 'Oct 2024', title: { en: 'Community feedback integrated', ar: 'تكامل ملاحظات المجتمع' }, body: { en: 'After collecting feedback from early adopters, several improvements have been shipped based on real-world usage patterns and requests.', ar: 'بعد جمع الملاحظات من المتبنين الأوائل، تم شحن عدة تحسينات بناءً على أنماط الاستخدام الواقعي والطلبات.' } },
  ],
};

export const WIREFRAME_DATA: Record<string, { tools: string[]; pages: string[] }> = {
  'e-inventory':        { tools: ['Figma'],              pages: ['Dashboard', 'Products', 'Inventory', 'Analytics', 'Team', 'Settings'] },
  'clothing-shop':      { tools: ['Figma'],              pages: ['Home', 'Listings', 'Detail', 'Cart', 'Checkout', 'Account'] },
  'nexus-dashboard':    { tools: ['Figma', 'FigJam'],   pages: ['Dashboard', 'Analytics', 'Reports', 'Settings'] },
  'aura-ai-chat':       { tools: ['Figma'],              pages: ['Chat', 'History', 'Settings', 'Onboarding'] },
  'flux-design-system': { tools: ['Figma', 'Storybook'], pages: ['Components', 'Documentation', 'Playground', 'Tokens'] },
  'echo-cms':           { tools: ['Figma', 'FigJam'],    pages: ['Editor', 'Content List', 'Media', 'Settings'] },
  'orbit-tasks':        { tools: ['Figma', 'Balsamiq'],  pages: ['Tasks', 'Projects', 'Calendar', 'Settings'] },
  'community-cars':     { tools: ['Figma'],              pages: ['Home', 'Listings', 'Detail', 'Account'] },
  'vengo-roll':         { tools: ['Sketch', 'Figma'],    pages: ['Home', 'Menu', 'Cart', 'Checkout'] },
  'pulse-monitor':      { tools: ['Figma'],              pages: ['Overview', 'Metrics', 'Alerts', 'Settings'] },
  'forma-ui':           { tools: ['Figma', 'FigJam'],    pages: ['Components', 'Themes', 'Documentation'] },
  'dotnet-starter':     { tools: ['FigJam'],             pages: ['Architecture', 'Setup', 'Routes', 'Models'] },
  'hive-collab':        { tools: ['Figma'],              pages: ['Board', 'Documents', 'Video', 'Settings'] },
  'invoice-forge':      { tools: ['Figma', 'Sketch'],    pages: ['Dashboard', 'Invoices', 'Clients', 'Settings'] },
  'bella':              { tools: ['Figma'],              pages: ['Home', 'Menu', 'Chef', 'Story', 'Reservation'] },
  'under-armour':       { tools: ['Figma'],              pages: ['Home', 'Men', 'Women', 'Shoes', 'Checkout', 'Account'] },
  'shof-tv':            { tools: ['Figma'],              pages: ['Home', 'Channel Browser', 'Video Player', 'Profile', 'Admin'] },
};

export function getOverviewData(slug: string) {
  const features = KEY_FEATURES[slug] ?? KEY_FEATURES['dotnet-starter'];
  const changelog = CHANGELOG[slug] ?? CHANGELOG['default'];
  const updates = UPDATES[slug] ?? UPDATES['default'];
  return { features, changelog, updates };
}
