import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack, LocalizedString
} from '@/types/project';

const project = {
  id: 22,
  slug: "vingo-roll",
  title: { en: "Vingo Roll", ar: "فينجو رول" },
  description: {
    en: "A comprehensive e-commerce platform specializing in premium curtains, blinds, and window treatments with advanced search, filtering, and product customization.",
    ar: "منصة تجارة إلكترونية شاملة متخصصة في الستائر والعمائر والمعالجات النافذة الفاخرة مع بحث متقدم وتصفية وتخصيص المنتجات.",
  },
  longDescription: {
    en: "Vingo Roll is a comprehensive e-commerce platform specializing in premium curtains, blinds, and window treatments. Built with React 18, TypeScript, and Vite, it offers a seamless shopping experience with advanced features. The platform includes a full product catalog with 16+ premium items, real-time search and filtering by category, price range, and ratings, detailed product galleries with image navigation, size and color selection with visual previews, and complete shopping cart functionality. Additional features include wishlist management, user profiles for order tracking, custom design requests, design inspiration gallery, and business pages (About, Services, Contact, FAQ). The platform is fully responsive, WCAG accessible, and features smooth animations with Framer Motion and modern UI with Tailwind CSS.",
    ar: "فينجو رول (Vingo Roll) هي منصة تجارة إلكترونية شاملة متخصصة في الستائر والعمائر والمعالجات النافذة الفاخرة. مبنية على React 18 و TypeScript و Vite، توفر تجربة تسوق سلسة مع ميزات متقدمة. تتضمن المنصة كتالوج منتجات كامل مع أكثر من 16 منتجًا فاخرًا، بحث وتصفية في الوقت الفعلي حسب الفئة ونطاق السعر والتقييمات، معارض منتجات تفصيلية مع ملاحة الصور، واختيار الحجم واللون مع معاينات بصرية، وإدارة عربة التسوق الكاملة. تشمل الميزات الإضافية إدارة قائمة الرغبات وملفات المستخدم لتتبع الطلبات وطلبات التصميم المخصصة ومعرض الإلهام التصميمي وصفحات الأعمال (حول، الخدمات، الاتصال، الأسئلة الشائعة).",
  },
  techStack: {
    frontend: ["React 18", "TypeScript", "Vite", "React Router DOM", "Tailwind CSS", "Framer Motion", "Lucide React"],
    backend: [],
    database: [],
    testing: [],
    devops: [],
  } satisfies TechStack,
  categories: ["FrontEnd"] as ProjectCategory[],
  context: "We3ds" as ProjectContext,
  status: "Completed" as ProjectStatus,
  workType: "Initial" as ProjectWorkType,
  architecture: "Layered" as ArchitectureType,
  niche: "ECommerce" as ProjectNiche,
  subNiche: "Furniture",
  year: "2024",
  githubUrl: "https://github.com/Mostafa-SAID7/Vingo-Roll",
  liveUrl: "https://vingo-roll.netlify.app/",
  image: "projects/vingo-roll/main.webp",
  gallery: [
    "projects/vingo-roll/main.webp",
    "projects/vingo-roll/shop.webp",
    "projects/vingo-roll/about.webp",
    "projects/vingo-roll/inspiration.webp",
    "projects/vingo-roll/cart.webp",
    "projects/vingo-roll/profile.webp",
  ],
  featured: true,
  badge: "Featured",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Full e-commerce experience with complete shopping flow from browsing to checkout", ar: "تجربة تجارة إلكترونية كاملة مع تدفق تسوق شامل من التصفح إلى الدفع" },
  { en: "Product catalog with 16+ premium curtain, blind, and window treatment products", ar: "كتالوج منتجات يضم أكثر من 16 منتجًا فاخرًا من الستائر والعمائر والمعالجات النافذة" },
  { en: "Advanced search and filtering by category, price range, and customer ratings", ar: "بحث متقدم وتصفية حسب الفئة ونطاق السعر وتقييمات العملاء" },
  { en: "Detailed product pages with image galleries, size and color selection with visual previews", ar: "صفحات منتجات تفصيلية مع معارض صور واختيار الحجم واللون مع معاينات بصرية" },
  { en: "View modes toggle between grid and list views with smooth pagination", ar: "أوضاع عرض قابلة للتبديل بين عرض الشبكة والقائمة مع ترقيم سلس" },
  { en: "Wishlist management and shopping cart with full order tracking", ar: "إدارة قائمة الرغبات وعربة التسوق مع تتبع الطلبات الكامل" },
  { en: "Custom design requests and design inspiration gallery", ar: "طلبات التصميم المخصصة ومعرض الإلهام التصميمي" },
  { en: "Business pages including About, Services, Contact, and comprehensive FAQ", ar: "صفحات الأعمال بما في ذلك حول، الخدمات، الاتصال، والأسئلة الشائعة الشاملة" },
  { en: "Fully responsive design optimized for desktop, tablet, and mobile devices", ar: "تصميم متجاوب بالكامل محسّن لأجهزة سطح المكتب والأجهزة اللوحية والهواتف الذكية" },
  { en: "WCAG accessible with modern UI/UX and smooth Framer Motion animations", ar: "يمكن الوصول إليه وفقًا لمعايير WCAG مع واجهة مستخدم حديثة ورسوم متحركة Framer Motion سلسة" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [
  {
    version: "v1.0.0",
    date: "Mar 2026",
    changes: [
      { en: "Initial release of Vingo Roll e-commerce platform", ar: "الإصدار الأولي لمنصة فينجو رول للتجارة الإلكترونية" },
      { en: "Complete product catalog with 16+ premium curtain and window treatment products", ar: "كتالوج منتجات كامل مع أكثر من 16 منتجًا فاخرًا من الستائر والمعالجات النافذة" },
      { en: "Advanced search, filtering, and sorting functionality", ar: "وظائف بحث وتصفية وفرز متقدمة" },
      { en: "Full shopping cart and wishlist management system", ar: "نظام إدارة عربة التسوق وقائمة الرغبات الكامل" },
      { en: "Custom design requests and design inspiration gallery", ar: "طلبات التصميم المخصصة ومعرض الإلهام التصميمي" },
      { en: "Comprehensive business pages and FAQ section", ar: "صفحات أعمال شاملة وقسم الأسئلة الشائعة" },
      { en: "Fully responsive design with WCAG accessibility compliance", ar: "تصميم متجاوب بالكامل مع الامتثال لمعايير WCAG للوصول" }
    ]
  }
];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Mar 31, 2026", title: { en: "Project Completed", ar: "اكتمال المشروع" }, body: { en: "Vingo Roll e-commerce platform is now complete with full feature set including advanced search, filtering, custom design requests, and comprehensive business pages.", ar: "منصة فينجو رول للتجارة الإلكترونية مكتملة الآن مع مجموعة ميزات كاملة تشمل البحث المتقدم والتصفية وطلبات التصميم المخصصة وصفحات الأعمال الشاملة." } },
  { date: "Oct 2024", title: { en: "Project Development Started", ar: "بدء تطوير المشروع" }, body: { en: "Vingo Roll development initiated with React 18, TypeScript, and Vite for a modern e-commerce platform.", ar: "بدء تطوير فينجو رول باستخدام React 18 و TypeScript و Vite لمنصة تجارة إلكترونية حديثة." } },
];

export const wireframe = { tools: ["Figma"], pages: ["Home", "Shop", "Product Details", "Cart", "Checkout", "About", "Services", "Contact", "FAQ", "Inspiration", "Custom Design", "Profile", "Wishlist"] };

export default project;
