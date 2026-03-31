import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack, LocalizedString
} from '@/types/project';

const project = {
  id: 33,
  slug: "naar-noor",
  title: { en: "Naar & Noor", ar: "نار ونور" },
  description: {
    en: "A modern, high-performance restaurant website showcasing authentic Himalayan cuisine with bilingual SEO support and PWA capabilities.",
    ar: "موقع إلكتروني حديث وعالي الأداء لمطعم يعرض المأكولات الهيمالايا الأصيلة مع دعم SEO ثنائي اللغة وقدرات تطبيق الويب التقدمي.",
  },
  longDescription: {
    en: "Naar & Noor is a modern, high-performance restaurant website built with Angular 17 standalone components and optimized for the Egyptian market. It showcases authentic Himalayan cuisine with a focus on user experience, performance, and SEO optimization. Features include lightning-fast performance (2.3MB assets), fully responsive design, dark theme with elegant animations, bilingual SEO support (English/Arabic), PWA capabilities with offline support, and WCAG accessibility compliance. The site achieves 90+ Lighthouse performance scores and includes custom interactive components, dynamic menu display, chef profiles, customer reviews, and location information.",
    ar: "نار ونور هو موقع إلكتروني حديث وعالي الأداء لمطعم تم بناؤه باستخدام مكونات مستقلة في Angular 17 ومحسّن للسوق المصري. يعرض المأكولات الهيمالايا الأصيلة مع التركيز على تجربة المستخدم وجودة الأداء وتحسين محركات البحث. تشمل الميزات أداء سريع جداً (2.3 ميجابايت من الأصول)، تصميم متجاوب بالكامل، مظهر داكن مع رسوم متحركة أنيقة، دعم SEO ثنائي اللغة (الإنجليزية/العربية)، قدرات تطبيق الويب التقدمي مع دعم العمل بدون اتصال، والامتثال لمعايير WCAG للوصول. يحقق الموقع درجات Lighthouse بأكثر من 90 ويتضمن مكونات تفاعلية مخصصة وعرض قائمة ديناميكي وملفات شخصية للطهاة وآراء العملاء ومعلومات الموقع.",
  },
  techStack: {
    frontend: ["Angular", "TypeScript", "Tailwind CSS", "Spline", "Iconify"],
    backend: [],
    database: [],
    testing: [],
    devops: ["GitHub Actions", "Docker", "Nginx"],
  } satisfies TechStack,
  categories: ["FrontEnd"] as ProjectCategory[],
  context: "Personal" as ProjectContext,
  status: "Completed" as ProjectStatus,
  workType: "Initial" as ProjectWorkType,
  architecture: "SinglePage" as ArchitectureType,
  niche: "FoodAndBeverage" as ProjectNiche,
  subNiche: "Restaurant",
  year: "2024",
  githubUrl: "https://github.com/Mostafa-SAID7/Naar-Noor",
  liveUrl: "https://naar-noor.vercel.app", 
  image: "projects/naar-noor/screenshot-01.png",
  gallery: [
    "projects/naar-noor/screenshot-02.png",
    "projects/naar-noor/screenshot-03.png",
    "projects/naar-noor/screenshot-04.png",
    "projects/naar-noor/screenshot-05.png"
  ],
  featured: true,
  badge: "Featured",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Lightning fast performance with optimized bundle size (2.3MB assets)", ar: "أداء سريع جداً مع حجم حزمة محسّن (2.3 ميجابايت من الأصول)" },
  { en: "Fully responsive design with seamless experience across all devices", ar: "تصميم متجاوب بالكامل مع تجربة سلسة على جميع الأجهزة" },
  { en: "Dark theme with elegant animations and custom interactive components", ar: "مظهر داكن مع رسوم متحركة أنيقة ومكونات تفاعلية مخصصة" },
  { en: "Bilingual SEO optimization (English/Arabic) with Schema.org structured data", ar: "تحسين SEO ثنائي اللغة (الإنجليزية/العربية) مع بيانات Schema.org المهيكلة" },
  { en: "PWA ready with offline capabilities and WCAG accessibility compliance", ar: "جاهزية تطبيق الويب التقدمي مع قدرات العمل بدون اتصال والامتثال لمعايير WCAG" },
  { en: "Interactive reservation system, dynamic menu display, and chef profiles", ar: "نظام حجز تفاعلي وعرض قائمة ديناميكي وملفات شخصية للطهاة" },
  { en: "Automated CI/CD pipelines with GitHub Actions and multi-platform deployment", ar: "مسارات CI/CD مؤتمتة مع GitHub Actions والنشر على منصات متعددة" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [
  {
    version: "v2.0.0",
    date: "Mar 2026",
    changes: [
      { en: "Enhanced performance optimization achieving 90+ Lighthouse scores", ar: "تحسين تحسين الأداء لتحقيق درجات Lighthouse بأكثر من 90" },
      { en: "Expanded bilingual SEO support with Egyptian market optimization", ar: "توسيع دعم SEO ثنائي اللغة مع تحسين السوق المصري" },
      { en: "Added comprehensive GitHub Actions CI/CD workflows and automation", ar: "إضافة مسارات CI/CD شاملة لـ GitHub Actions والأتمتة" },
      { en: "Implemented multi-platform deployment (Vercel, Netlify, AWS, GitHub Pages)", ar: "تنفيذ النشر على منصات متعددة (Vercel و Netlify و AWS و GitHub Pages)" },
      { en: "Enhanced accessibility with WCAG compliance and keyboard navigation", ar: "تحسين الوصول مع الامتثال لمعايير WCAG والملاحة عبر لوحة المفاتيح" }
    ]
  },
  {
    version: "v1.0.0",
    date: "Jan 2024",
    changes: [
      { en: "Initial setup of Naar & Noor with Angular 17 standalone components", ar: "الإعداد الأولي لموقع نار ونور باستخدام مكونات Angular 17 المستقلة" },
      { en: "Implemented Tailwind CSS styling with dark theme and animations", ar: "تنفيذ تصميم Tailwind CSS مع مظهر داكن ورسوم متحركة" },
      { en: "Added SEO optimization and PWA capabilities", ar: "إضافة تحسين محركات البحث وقدرات تطبيق الويب التقدمي" }
    ]
  }
];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Mar 2026", title: { en: "Major Performance Update", ar: "تحديث الأداء الرئيسي" }, body: { en: "Achieved 90+ Lighthouse performance scores with optimized bundle size (2.3MB). Enhanced bilingual SEO and multi-platform deployment.", ar: "تحقيق درجات Lighthouse بأكثر من 90 مع حجم حزمة محسّن (2.3 ميجابايت). تحسين SEO ثنائي اللغة والنشر على منصات متعددة." } },
  { date: "Jan 2024", title: { en: "Project Launch", ar: "إطلاق المشروع" }, body: { en: "Naar & Noor website officially launched with Angular 17 and modern design.", ar: "تم إطلاق موقع نار ونور رسمياً باستخدام Angular 17 والتصميم الحديث." } },
];

export const wireframe = { tools: [], pages: ["Home", "Menu", "Chefs", "Blog", "Contact", "Reservation"] };

export default project;
