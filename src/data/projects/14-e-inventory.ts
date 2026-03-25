import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack,
} from '@/types/project';
import type { LocalizedString } from '@/data/projects';

const project = {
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
  techStack: {
    frontend: ["React 18", "TypeScript 5", "Vite 5", "Tailwind CSS 3", "shadcn/ui"],
    backend: [],
    database: [],
    testing: [],
    devops: ["Vercel"],
  } satisfies TechStack,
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
  gallery: [
    "projects/e-inventory/main.png",
    "projects/e-inventory/products.png",
    "projects/e-inventory/inventory.png",
    "projects/e-inventory/analytics.png",
    "projects/e-inventory/team.png",
    "projects/e-inventory/system.png",
  ],
  featured: true,
  badge: "Latest",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Product CRUD with bulk CSV/Excel import-export", ar: "إضافة وتعديل وحذف المنتجات مع استيراد وتصدير CSV/Excel بالجملة" },
  { en: "Real-time stock level tracking across multiple warehouse locations", ar: "تتبع مستويات المخزون في الوقت الفعلي عبر مستودعات متعددة" },
  { en: "Low-stock alerts and complete audit trail of every transaction", ar: "تنبيهات انخفاض المخزون وسجل تدقيق كامل لكل معاملة" },
  { en: "Analytics module with revenue trends, charts and CSV/PDF export", ar: "وحدة تحليلات مع اتجاهات الإيرادات ومخططات متنوعة وتصدير CSV/PDF" },
  { en: "Role-based access control (Admin, Manager, Staff) with email invitation flow", ar: "تحكم في الوصول بناءً على الأدوار مع دعوة بالبريد الإلكتروني" },
  { en: "Full RTL layout with Arabic-Indic numerals and persistent language preference", ar: "تخطيط RTL كامل مع أرقام عربية هندية وتفضيل لغة دائم" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [
  { version: "v1.2.0", date: "Jan 2025", changes: [{ en: "Added CSV/PDF export for analytics reports", ar: "إضافة تصدير CSV/PDF لتقارير التحليلات" }, { en: "RTL layout and Arabic-Indic numerals support", ar: "دعم تخطيط RTL والأرقام العربية الهندية" }] },
  { version: "v1.1.0", date: "Nov 2024", changes: [{ en: "Role-based access control (Admin, Manager, Staff)", ar: "تحكم في الوصول بناءً على الأدوار" }, { en: "Bulk CSV/Excel import-export for products", ar: "استيراد وتصدير CSV/Excel بالجملة للمنتجات" }] },
  { version: "v1.0.0", date: "Sep 2024", changes: [{ en: "Initial release with product CRUD", ar: "الإصدار الأولي مع إدارة المنتجات" }, { en: "Real-time stock tracking across warehouses", ar: "تتبع المخزون في الوقت الفعلي عبر المستودعات" }] },
];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Jan 2025", title: { en: "RTL & Arabic support shipped", ar: "شحن دعم RTL والعربية" }, body: { en: "E-Inventory now fully supports Arabic with RTL layout, Arabic-Indic numerals, and persistent language preference.", ar: "يدعم E-Inventory الآن العربية بالكامل مع تخطيط RTL والأرقام العربية الهندية وتفضيل لغة دائم." } },
  { date: "Nov 2024", title: { en: "Analytics module launched", ar: "إطلاق وحدة التحليلات" }, body: { en: "The analytics module is live with revenue trends, product performance insights, and inventory utilization charts.", ar: "وحدة التحليلات مباشرة مع اتجاهات الإيرادات ورؤى أداء المنتجات ومخططات استخدام المخزون." } },
];

export const wireframe = { tools: ["Figma"], pages: ["Dashboard", "Products", "Inventory", "Analytics", "Team", "Settings"] };

export default project;
