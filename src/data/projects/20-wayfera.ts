import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack,
} from '@/types/project';
import type { LocalizedString } from '@/data/projects';

const project = {
  id: 20,
  slug: "wayfera",
  title: { en: "Wayfera", ar: "ويفيرا" },
  description: {
    en: "A modern, highly optimized travel agency platform featuring multi-language support, comprehensive booking wizard, and stunning glassmorphic UI.",
    ar: "منصة وكالة سفر حديثة ومحسنة للغاية تتميز بدعم متعدد اللغات ومعالج حجز شامل وواجهة مستخدم ذات تصميم زجاجي مذهل.",
  },
  longDescription: {
    en: "Wayfera is a cutting-edge travel agency platform built on Next.js 14 App Router, taking advantage of React Server Components and advanced SEO optimization techniques. It supports full internationalization across 4 languages (English, Arabic, French, Spanish) including automatic Right-to-Left (RTL) layout adjustment. The UI features smooth 60fps Framer Motion animations, dark/light mode, and accessibility-compliant components from shadcn/ui. Core features include a comprehensive destination catalog, a multi-step booking wizard, detailed service packages, and advanced state management for persistent user selections.",
    ar: "ويفيرا (Wayfera) هي منصة وكالة سفر متطورة مبنية على Next.js 14 App Router، مستفيدة من React Server Components وتقنيات تحسين محركات البحث المتقدمة (SEO). تدعم التدويل الكامل عبر 4 لغات (الإنجليزية، العربية، الفرنسية، الإسبانية) بما في ذلك الضبط التلقائي لتخطيط اليمين إلى اليسار (RTL). تتميز واجهة المستخدم بحركات سلسة بمعدل 60 إطارًا في الثانية باستخدام Framer Motion، الوضع الداكن/الفاتح، ومكونات متوافقة مع إمكانية الوصول من shadcn/ui. تشمل الميزات الأساسية دليلاً شاملاً للوجهات، معالج حجز متعدد الخطوات، باقات خدمات مفصلة، وإدارة حالة متقدمة لاحتفاظ باختيارات المستخدم.",
  },
  techStack: {
    frontend: ["Next.js 14", "React 18", "TypeScript", "Tailwind CSS 3.4", "shadcn/ui", "Framer Motion", "next-intl", "Zod"],
    backend: [],
    database: [],
    testing: [],
    devops: ["Netlify", "Vercel"],
  } satisfies TechStack,
  categories: ["FrontEnd"] as ProjectCategory[],
  context: "Personal" as ProjectContext,
  status: "Completed" as ProjectStatus,
  workType: "Initial" as ProjectWorkType,
  architecture: "Layered" as ArchitectureType,
  niche: "Travel" as ProjectNiche,
  subNiche: "Booking Platform",
  year: "2026",
  phase: { en: "Production", ar: "إنتاج" },
  githubUrl: "https://github.com/Mostafa-SAID7/Wayfera",
  liveUrl: "https://wayfera.netlify.app", // standard Netlify URL assumption or Vercel
  image: "projects/wayfera/main.png",
  gallery: [
    "projects/wayfera/main.png",
    "projects/wayfera/destinations.png",
    "projects/wayfera/services.png",
    "projects/wayfera/about.png",
    "projects/wayfera/contact.png",
  ],
  featured: true,
  badge: "Latest",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "4 Languages (EN, AR, FR, ES) with automatic RTL layout support", ar: "أربع لغات (الإنجليزية، العربية، الفرنسية، الإسبانية) مع دعم تلقائي لتخطيط RTL" },
  { en: "Multi-step booking wizard for a streamlined user experience", ar: "معالج حجز متعدد الخطوات لتجربة مستخدم مبسطة" },
  { en: "High performance with Next.js Image optimization and component-level code splitting", ar: "أداء عالٍ مع تحسين الصور في Next.js وتقسيم الكود على مستوى المكونات" },
  { en: "Comprehensive SEO optimization via JSON-LD, Dynamic Sitemaps, and Open Graph", ar: "تحسين كامل لمحركات البحث عبر JSON-LD وخرائط الموقع الديناميكية وOpen Graph" },
  { en: "Robust form validation via React Hook Form and Zod", ar: "التحقق من صحة النماذج بقوة عبر React Hook Form و Zod" },
  { en: "Glassmorphic UI design with 60fps Framer Motion animations and dark mode", ar: "تصميم واجهة مستخدم زجاجي مع حركات 60fps Framer Motion والوضع الداكن" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [
  { version: "v1.0.0", date: "Feb 2026", changes: [{ en: "Initial release with internationalization and booking wizard", ar: "الإصدار الأولي مع دعم التدويل ومعالج الحجز" }, { en: "Performance optimizations and SEO enhancements", ar: "تحسينات الأداء وتعزيزات محركات البحث" }] },
];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Feb 2026", title: { en: "Wayfera Goes Live!", ar: "انطلاق ويفيرا!" }, body: { en: "The highly optimized travel agency platform is now live and fully multi-lingual.", ar: "منصة وكالة السفر المحسنة بالكامل متعددة اللغات أصبحت الآن مباشرة." } },
];

export const wireframe = { tools: ["Figma"], pages: ["Home", "Destinations", "Services", "About", "Contact", "Booking Wizard"] };

export default project;
