import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack,
} from '@/types/project';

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
      ar: "إي-إنفنتوري منصة إدارة مخزون شاملة وحديثة مبنية بـ React 18 وTypeScript وshadcn/ui. تغطي كامل عمليات المخزون: إضافة وتعديل وحذف المنتجات مع استيراد وتصدير CSV/Excel بالجملة، وتتبع مستويات المخزون في الوقت الفعلي عبر مستودعات متعددة، وتنبيهات انخفاض المخزون، وسجل تدقيق كامل لكل معاملة.",
    },
    techStack: { frontend: ["React 18", "TypeScript 5", "Vite 5", "Tailwind CSS 3", "shadcn/ui"], backend: [], database: [], testing: [], devops: ["Vercel"] } satisfies TechStack,
    categories: ["FrontEnd"] as ProjectCategory[],
    context: "Personal" as ProjectContext,
    status: "Completed" as ProjectStatus,
    workType: "Initial" as ProjectWorkType,
    architecture: "Layered" as ArchitectureType,
    niche: "SaaS" as ProjectNiche,
    subNiche: "Inventory",
    year: "2025",
    phase: { en: "Production", ar: "إنتاج" },
    githubUrl: "https://github.com/Mostafa-SAID7/E-Inventory",
    liveUrl: "https://e-inventory73.netlify.app/login",
    image: "projects/e-inventory/main.png",
    gallery: ["projects/e-inventory/main.png", "projects/e-inventory/products.png", "projects/e-inventory/inventory.png", "projects/e-inventory/analytics.png", "projects/e-inventory/team.png", "projects/e-inventory/system.png"],
    featured: true, badge: "Latest", likes: 0, views: 0, comments: 0,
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
      en: "Clothing Shop (Style Haven) is a production-grade e-commerce web application built with Next.js 15 and React 18. It features a smart product catalog with category filtering and real-time search, a persistent shopping cart using localStorage, a wishlist system, product variants (sizes & colors), and a full Stripe-powered checkout flow with order confirmation. Feature flags are managed via Statsig for safe A/B rollouts.",
      ar: "متجر الملابس (Style Haven) تطبيق ويب للتجارة الإلكترونية بمستوى الإنتاج مبني بـ Next.js 15 وReact 18. يتميز بكتالوج منتجات ذكي مع تصفية الفئات والبحث الفوري، وعربة تسوق دائمة باستخدام localStorage، ونظام قائمة أمنيات، ومتغيرات المنتج (المقاسات والألوان)، وتدفق دفع كامل مدعوم بـ Stripe مع تأكيد الطلب.",
    },
    techStack: { frontend: ["Next.js 15", "React 18", "TypeScript 5.8", "Tailwind CSS", "shadcn/ui", "Radix UI"], backend: ["Stripe Checkout", "Stripe API"], database: [], testing: [], devops: ["Netlify", "Docker"] } satisfies TechStack,
    categories: ["FullStack"] as ProjectCategory[],
    context: "Personal" as ProjectContext,
    status: "Completed" as ProjectStatus,
    workType: "Initial" as ProjectWorkType,
    architecture: "Mvc" as ArchitectureType,
    niche: "ECommerce" as ProjectNiche,
    subNiche: "Fashion",
    year: "2025",
    phase: { en: "Production", ar: "إنتاج" },
    githubUrl: "https://github.com/Mostafa-SAID7/clothing-shop",
    liveUrl: "https://meerkat-clothing.netlify.app/",
    image: "projects/clothing-shop/main.png",
    gallery: ["projects/clothing-shop/main.png", "projects/clothing-shop/products.png", "projects/clothing-shop/cart.png", "projects/clothing-shop/checkout.png", "projects/clothing-shop/product-detail.png"],
    featured: true, badge: "Featured", likes: 2, views: 45, comments: 0,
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
      en: "Bella Restaurant is a modern, high-performance restaurant landing page built with Angular 19 (Standalone) and NgRx for global state management. The site covers all the key sections a premium dining brand needs: an immersive homepage, an interactive menu page, a chef profile page, a brand story section, and a reservation booking flow. The architecture follows a modular Core/Shared/Features/Layout pattern. PrimeNG powers the UI component layer while Tailwind CSS handles responsive styling.",
      ar: "مطعم بيلا صفحة هبوط مطعم حديثة وعالية الأداء مبنية بـ Angular 19 (Standalone) وNgRx لإدارة الحالة العامة. يغطي الموقع جميع الأقسام الرئيسية التي تحتاجها علامة مطعم فاخرة: صفحة رئيسية غامرة، وصفحة قائمة تفاعلية، وصفحة ملف الطاهي، وقسم قصة العلامة، وتدفق حجز الطاولات.",
    },
    techStack: { frontend: ["Angular 19", "NgRx Store", "NgRx Effects", "PrimeNG", "Tailwind CSS", "Lucide Angular", "Axios"], backend: [], database: [], testing: [], devops: ["Vercel", "Docker", "GitHub Actions"] } satisfies TechStack,
    categories: ["FrontEnd"] as ProjectCategory[],
    context: "Personal" as ProjectContext,
    status: "Completed" as ProjectStatus,
    workType: "Initial" as ProjectWorkType,
    architecture: "Mvvm" as ArchitectureType,
    niche: "LandingPage" as ProjectNiche,
    subNiche: "Restaurant",
    year: "2026",
    phase: { en: "Production", ar: "إنتاج" },
    githubUrl: "https://github.com/Mostafa-SAID7/Bella",
    liveUrl: "https://bella-73.vercel.app/",
    image: "projects/bella/home.png",
    gallery: ["projects/bella/home.png", "projects/bella/menu.png", "projects/bella/chef.png", "projects/bella/story.png", "projects/bella/reservation.png"],
    featured: true, badge: "Latest", likes: 0, views: 0, comments: 0,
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
      en: "Under Armour E-Commerce is a full-stack, production-grade shopping platform built with Next.js 15 (App Router) and TypeScript. It brings Under Armour's signature athletic aesthetic to life with sketchy-border UI styling, a bold dark theme, and a category-driven product catalog spanning men's, women's, shoes, and sports gear. Features include a real-time shopping cart, wishlist, Stripe-powered secure checkout, user account management with order history and order tracking.",
      ar: "أندر آرمور للتجارة الإلكترونية منصة تسوق متكاملة بمستوى الإنتاج مبنية بـ Next.js 15 (App Router) وTypeScript. تُجسّد الجمالية الرياضية المميزة لأندر آرمور بتصميم حدود خشنة وثيم داكن جريء وكتالوج منتجات مصنف (رجال، نساء، أحذية، معدات رياضية).",
    },
    techStack: { frontend: ["Next.js 15", "React", "TypeScript", "Tailwind CSS 3.4", "Radix UI", "shadcn/ui", "Lucide React", "Embla Carousel"], backend: ["Stripe", "Next.js API Routes", "React Hook Form", "Zod"], database: [], testing: [], devops: ["Vercel", "Vercel Analytics", "GitHub Actions"] } satisfies TechStack,
    categories: ["FullStack"] as ProjectCategory[],
    context: "Personal" as ProjectContext,
    status: "Completed" as ProjectStatus,
    workType: "Initial" as ProjectWorkType,
    architecture: "Mvc" as ArchitectureType,
    niche: "ECommerce" as ProjectNiche,
    subNiche: "Sports",
    year: "2026",
    phase: { en: "Production", ar: "إنتاج" },
    githubUrl: "https://github.com/Mostafa-SAID7/UNDER-ARMOUR",
    liveUrl: "https://under-armour73.vercel.app/",
    image: "projects/under-armour/home.png",
    gallery: ["projects/under-armour/home.png", "projects/under-armour/men.png", "projects/under-armour/women.png", "projects/under-armour/shoes.png", "projects/under-armour/checkout.png", "projects/under-armour/account.png"],
    featured: true, badge: "Trending", likes: 0, views: 0, comments: 0,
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
      en: "ShofTV (شوف TV) is a full-featured streaming platform built with Next.js and TypeScript, designed to deliver a seamless live TV and on-demand viewing experience. The platform includes a rich channel browser, video player integration, user profile management, and a powerful admin dashboard for content moderation and analytics.",
      ar: "شوف TV منصة بث متكاملة مبنية بـ Next.js وTypeScript، مصممة لتقديم تجربة مشاهدة سلسة للتلفزيون المباشر والمحتوى عند الطلب. تتضمن المنصة متصفح قنوات غني ومشغل فيديو وإدارة ملفات المستخدمين ولوحة تحكم إدارية قوية.",
    },
    techStack: { frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"], backend: ["Next.js API Routes"], database: [], testing: [], devops: ["Vercel"] } satisfies TechStack,
    categories: ["FullStack"] as ProjectCategory[],
    context: "Personal" as ProjectContext,
    status: "Completed" as ProjectStatus,
    workType: "Initial" as ProjectWorkType,
    architecture: "Monolithic" as ArchitectureType,
    niche: "Streaming" as ProjectNiche,
    subNiche: "LiveTV",
    year: "2026",
    phase: { en: "Production", ar: "إنتاج" },
    githubUrl: "https://github.com/Mostafa-SAID7/ShofTV",
    liveUrl: "https://shof-tv.vercel.app/",
    image: "projects/shof-tv/home.png",
    gallery: ["projects/shof-tv/home.png", "projects/shof-tv/admin.png", "projects/shof-tv/profile.png"],
    featured: true, badge: "Latest", likes: 0, views: 0, comments: 0,
  },
];

export const ALL_TECH_TAGS = Array.from(
  new Set(PROJECTS.flatMap(p => [...p.techStack.frontend, ...p.techStack.backend, ...p.techStack.devops]))
).sort();

export type LocalizedString = { en: string; ar: string };

export const KEY_FEATURES: Record<string, LocalizedString[]> = {
  'e-inventory': [
    { en: 'Product CRUD with bulk CSV/Excel import-export', ar: 'إضافة وتعديل وحذف المنتجات مع استيراد وتصدير CSV/Excel بالجملة' },
    { en: 'Real-time stock level tracking across multiple warehouse locations', ar: 'تتبع مستويات المخزون في الوقت الفعلي عبر مستودعات متعددة' },
    { en: 'Low-stock alerts and complete audit trail of every transaction', ar: 'تنبيهات انخفاض المخزون وسجل تدقيق كامل لكل معاملة' },
    { en: 'Analytics module with revenue trends, charts and CSV/PDF export', ar: 'وحدة تحليلات مع اتجاهات الإيرادات ومخططات متنوعة وتصدير CSV/PDF' },
    { en: 'Role-based access control (Admin, Manager, Staff) with email invitation flow', ar: 'تحكم في الوصول بناءً على الأدوار مع دعوة بالبريد الإلكتروني' },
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
  default: [
    { en: 'Modern responsive UI', ar: 'واجهة مستخدم حديثة ومتجاوبة' },
    { en: 'TypeScript strict mode', ar: 'وضع TypeScript الصارم' },
    { en: 'CI/CD pipeline', ar: 'خط أنابيب CI/CD' },
  ],
};

export const CHANGELOG: Record<string, { version: string; date: string; changes: LocalizedString[] }[]> = {
  'e-inventory': [
    { version: 'v1.2.0', date: 'Jan 2025', changes: [{ en: 'Added CSV/PDF export for analytics reports', ar: 'إضافة تصدير CSV/PDF لتقارير التحليلات' }, { en: 'RTL layout and Arabic-Indic numerals support', ar: 'دعم تخطيط RTL والأرقام العربية الهندية' }] },
    { version: 'v1.1.0', date: 'Nov 2024', changes: [{ en: 'Role-based access control (Admin, Manager, Staff)', ar: 'تحكم في الوصول بناءً على الأدوار' }, { en: 'Bulk CSV/Excel import-export for products', ar: 'استيراد وتصدير CSV/Excel بالجملة للمنتجات' }] },
    { version: 'v1.0.0', date: 'Sep 2024', changes: [{ en: 'Initial release with product CRUD', ar: 'الإصدار الأولي مع إدارة المنتجات' }, { en: 'Real-time stock tracking across warehouses', ar: 'تتبع المخزون في الوقت الفعلي عبر المستودعات' }] },
  ],
  'clothing-shop': [
    { version: 'v1.2.0', date: 'Feb 2025', changes: [{ en: 'Statsig feature flags for A/B rollouts', ar: 'علامات ميزات Statsig لطرح A/B' }, { en: 'Product variants (sizes & colors)', ar: 'متغيرات المنتج (المقاسات والألوان)' }] },
    { version: 'v1.1.0', date: 'Dec 2024', changes: [{ en: 'Stripe checkout flow complete', ar: 'اكتمال تدفق الدفع بـ Stripe' }, { en: 'Wishlist system with localStorage persistence', ar: 'نظام قائمة الأمنيات مع استمرارية localStorage' }] },
    { version: 'v1.0.0', date: 'Oct 2024', changes: [{ en: 'Initial release with Next.js 15', ar: 'الإصدار الأولي بـ Next.js 15' }, { en: 'Product catalog with category filtering', ar: 'كتالوج منتجات مع تصفية الفئات' }] },
  ],
  'bella': [
    { version: 'v1.1.0', date: 'Mar 2026', changes: [{ en: 'Added reservation booking page with form validation', ar: 'إضافة صفحة حجز الطاولات مع التحقق من النموذج' }, { en: 'Docker deployment support added', ar: 'إضافة دعم نشر Docker' }] },
    { version: 'v1.0.0', date: 'Mar 2026', changes: [{ en: 'Initial release with Angular 19 Standalone', ar: 'الإصدار الأولي بـ Angular 19 المستقل' }, { en: 'NgRx Store & Effects integration', ar: 'تكامل NgRx Store & Effects' }] },
  ],
  'under-armour': [
    { version: 'v1.2.0', date: 'Mar 2026', changes: [{ en: 'Added account page with order history and tracking', ar: 'إضافة صفحة الحساب مع سجل الطلبات وتتبعها' }, { en: 'Vercel Analytics integration', ar: 'تكامل Vercel Analytics' }] },
    { version: 'v1.1.0', date: 'Mar 2026', changes: [{ en: 'Stripe checkout flow complete', ar: 'اكتمال تدفق الدفع بـ Stripe' }, { en: 'Wishlist and cart persistence', ar: 'استمرارية قائمة الأمنيات وعربة التسوق' }] },
    { version: 'v1.0.0', date: 'Mar 2026', changes: [{ en: 'Initial release with Next.js 15 App Router', ar: 'الإصدار الأولي بـ Next.js 15 App Router' }, { en: 'Product catalog with men, women, shoes categories', ar: 'كتالوج منتجات بفئات الرجال والنساء والأحذية' }] },
  ],
  'shof-tv': [
    { version: 'v1.1.0', date: 'Mar 2026', changes: [{ en: 'Admin dashboard with content analytics', ar: 'لوحة تحكم إدارية مع تحليلات المحتوى' }, { en: 'User profile and watch history', ar: 'ملف المستخدم وسجل المشاهدة' }] },
    { version: 'v1.0.0', date: 'Mar 2026', changes: [{ en: 'Initial release with live TV channel browser', ar: 'الإصدار الأولي مع متصفح القنوات التلفزيونية المباشرة' }, { en: 'Responsive video player', ar: 'مشغل فيديو متجاوب' }] },
  ],
  default: [
    { version: 'v1.0.0', date: 'Jan 2025', changes: [{ en: 'Initial stable release', ar: 'الإصدار المستقر الأولي' }, { en: 'Core functionality', ar: 'الوظائف الأساسية' }] },
  ],
};

export const UPDATES: Record<string, { date: string; title: LocalizedString; body: LocalizedString }[]> = {
  'e-inventory': [
    { date: 'Jan 2025', title: { en: 'RTL & Arabic support shipped', ar: 'شحن دعم RTL والعربية' }, body: { en: 'E-Inventory now fully supports Arabic with RTL layout, Arabic-Indic numerals, and persistent language preference.', ar: 'يدعم E-Inventory الآن العربية بالكامل مع تخطيط RTL والأرقام العربية الهندية وتفضيل لغة دائم.' } },
    { date: 'Nov 2024', title: { en: 'Analytics module launched', ar: 'إطلاق وحدة التحليلات' }, body: { en: 'The analytics module is live with revenue trends, product performance insights, and inventory utilization charts.', ar: 'وحدة التحليلات مباشرة مع اتجاهات الإيرادات ورؤى أداء المنتجات ومخططات استخدام المخزون.' } },
  ],
  'clothing-shop': [
    { date: 'Feb 2025', title: { en: 'Statsig feature flags integrated', ar: 'تكامل علامات ميزات Statsig' }, body: { en: 'Feature flags via Statsig are now live, enabling safe A/B rollouts for new features without redeployment.', ar: 'علامات الميزات عبر Statsig مباشرة الآن، مما يتيح طرح A/B آمن للميزات الجديدة دون إعادة النشر.' } },
    { date: 'Dec 2024', title: { en: 'Stripe checkout complete', ar: 'اكتمال الدفع بـ Stripe' }, body: { en: 'The full Stripe-powered checkout flow is live with order confirmation emails.', ar: 'تدفق الدفع الكامل المدعوم بـ Stripe مباشر مع رسائل تأكيد الطلب.' } },
  ],
  'bella': [
    { date: 'Mar 22, 2026', title: { en: 'Deployed to Vercel', ar: 'النشر على Vercel' }, body: { en: 'Bella Restaurant is now live at bella-73.vercel.app. The full Angular 19 build passed all Lighthouse checks.', ar: 'مطعم بيلا مباشر الآن على bella-73.vercel.app. اجتاز بناء Angular 19 الكامل جميع فحوصات Lighthouse.' } },
    { date: 'Mar 17, 2026', title: { en: 'Project launched on GitHub', ar: 'إطلاق المشروع على GitHub' }, body: { en: 'The repository is now public with full NgRx state management and modular architecture.', ar: 'المستودع عام الآن مع إدارة حالة NgRx كاملة وبنية معيارية.' } },
  ],
  'under-armour': [
    { date: 'Mar 22, 2026', title: { en: 'Live on Vercel', ar: 'مباشر على Vercel' }, body: { en: 'Under Armour e-commerce is now live at under-armour73.vercel.app. Stripe checkout, user accounts, and order tracking are all fully functional.', ar: 'تجارة أندر آرمور الإلكترونية مباشرة الآن على under-armour73.vercel.app.' } },
    { date: 'Mar 10, 2026', title: { en: 'Stripe integration complete', ar: 'اكتمال تكامل Stripe' }, body: { en: 'The full Stripe checkout flow is wired up — customers can complete purchases and track their orders.', ar: 'تدفق الدفع الكامل بـ Stripe مُوصَّل — يمكن للعملاء إتمام المشتريات وتتبع طلباتهم.' } },
  ],
  'shof-tv': [
    { date: 'Mar 22, 2026', title: { en: 'ShofTV is live', ar: 'شوف TV مباشر' }, body: { en: 'ShofTV is now deployed at shof-tv.vercel.app. The live TV browser, video player, and admin dashboard are all fully functional.', ar: 'شوف TV منشور الآن على shof-tv.vercel.app.' } },
    { date: 'Mar 15, 2026', title: { en: 'Admin dashboard shipped', ar: 'شحن لوحة التحكم الإدارية' }, body: { en: 'The admin panel is complete with content management, user moderation, and analytics.', ar: 'لوحة الإدارة مكتملة مع إدارة المحتوى وإشراف المستخدمين والتحليلات.' } },
  ],
  default: [
    { date: 'Jan 2025', title: { en: 'Project status update', ar: 'تحديث حالة المشروع' }, body: { en: 'Development is progressing well. Key milestones have been reached.', ar: 'التطوير يسير بشكل جيد. تم الوصول إلى معالم رئيسية.' } },
  ],
};

export const WIREFRAME_DATA: Record<string, { tools: string[]; pages: string[] }> = {
  'e-inventory':   { tools: ['Figma'],         pages: ['Dashboard', 'Products', 'Inventory', 'Analytics', 'Team', 'Settings'] },
  'clothing-shop': { tools: ['Figma'],         pages: ['Home', 'Listings', 'Detail', 'Cart', 'Checkout', 'Account'] },
  'bella':         { tools: ['Figma'],         pages: ['Home', 'Menu', 'Chef', 'Story', 'Reservation'] },
  'under-armour':  { tools: ['Figma'],         pages: ['Home', 'Men', 'Women', 'Shoes', 'Checkout', 'Account'] },
  'shof-tv':       { tools: ['Figma'],         pages: ['Home', 'Channel Browser', 'Video Player', 'Profile', 'Admin'] },
};

export function getOverviewData(slug: string) {
  const features  = KEY_FEATURES[slug]  ?? KEY_FEATURES['default'];
  const changelog = CHANGELOG[slug]     ?? CHANGELOG['default'];
  const updates   = UPDATES[slug]       ?? UPDATES['default'];
  return { features, changelog, updates };
}
