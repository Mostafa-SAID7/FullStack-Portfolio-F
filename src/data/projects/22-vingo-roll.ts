import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack,
} from '@/types/project';
import type { LocalizedString } from '@/data/projects';

const project = {
  id: 22,
  slug: "vingo-roll",
  title: { en: "Vingo Roll", ar: "فينجو رول" },
  description: {
    en: "A premium curtains e-commerce platform offering advanced filtering, customizable dimensions, and a modern shopping experience.",
    ar: "منصة تجارة إلكترونية فاخرة للستائر تقدم خيارات تصفية متقدمة، وأبعاد قابلة للتخصيص، وتجربة تسوق حديثة.",
  },
  longDescription: {
    en: "Vingo Roll is a premium curtains e-commerce platform built with React 18, TypeScript, and Vite. It provides an intuitive and elegant shopping experience, allowing users to browse a catalog of over 16 premium products. The platform features advanced real-time filtering (by category, price range, and ratings), detailed product galleries with comprehensive size and color customization, and full cart functionality. It's designed specifically for seamless navigation with both list and grid views, smooth Tailwind CSS & Framer Motion animations, and a user profile system for wishlist and order tracking.",
    ar: "فينجو رول (Vingo Roll) هي منصة تجارة إلكترونية فاخرة للستائر مبنية على React 18 و TypeScript. توفر تجربة تسوق أنيقة وبديهية تتيح للمستخدمين تصفح كتالوج يضم أكثر من 16 منتجًا فاخرًا. تتميز المنصة بتصفية متقدمة في الوقت الفعلي ومعارض منتجات تفصيلية مع إمكانية تخصيص الحجم واللون بالكامل، بالإضافة إلى نظام إدارة عربة التسوق. تم تصميمها بتركيز على الواجهة المتجاوبة باستخدام تفاعلات Framer Motion الأنيقة.",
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
  status: "InProgress" as ProjectStatus,
  workType: "Initial" as ProjectWorkType,
  architecture: "Layered" as ArchitectureType,
  niche: "ECommerce" as ProjectNiche,
  subNiche: "Furniture",
  year: "2026",
  phase: { en: "Beta", ar: "تجريبي" },
  githubUrl: "https://github.com/Mostafa-SAID7/Vingo-Roll",
  liveUrl: "", // no live URL mentioned
  image: "projects/vingo-roll/main.png",
  gallery: [
    "projects/vingo-roll/main.png",
    "projects/vingo-roll/shop.png",
    "projects/vingo-roll/about.png",
    "projects/vingo-roll/inspiration.png",
    "projects/vingo-roll/cart.png",
    "projects/vingo-roll/profile.png",
  ],
  featured: false,
  badge: "In Progress",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Product catalog featuring 16+ premium curtain designs", ar: "كتالوج منتجات يضم أكثر من 16 تصميمًا مميزًا للستائر" },
  { en: "Advanced real-time search, sorting, and filtering capabilities", ar: "إمكانيات متقدمة للبحث والفرز والتصفية في الوقت الفعلي" },
  { en: "Detailed product customizer including size and visual color selection", ar: "تخصيص كامل للمنتج بما في ذلك إعدادات الحجم واختيار اللون بصريًا" },
  { en: "Comprehensive shopping cart and user wishlist management", ar: "إدارة شاملة لعربة التسوق وقائمة الرغبات الخاصة بالمستخدم" },
  { en: "Custom orders functionality to request tailored designs", ar: "ميزة الطلبات المخصصة لطلب تصميمات مخصصة الأبعاد" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Oct 2026", title: { en: "Project Development Started", ar: "بدء تطوير المشروع" }, body: { en: "Vingo-Roll is currently under active development.", ar: "فينجو رول حالياً قيد التطوير النشط." } },
];

export const wireframe = { tools: ["Figma"], pages: ["Home", "Products", "Product Details", "Cart", "Checkout", "About Us", "Contact"] };

export default project;
