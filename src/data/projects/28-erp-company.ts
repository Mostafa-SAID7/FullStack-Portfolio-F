import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack,
} from '@/types/project';
import type { LocalizedString } from '@/data/projects';

const project = {
  id: 28,
  slug: "erp-company",
  title: { en: "ERP Company (Titan Flow Desk)", ar: "نظام إدارة موارد المؤسسات" },
  description: {
    en: "An Enterprise Resource Planning dashboard featuring modules for HR, Finance, and Inventory management.",
    ar: "لوحة تحكم لتخطيط موارد المؤسسات تتميز بوحدات لإدارة الموارد البشرية والتمويل والمخزون.",
  },
  longDescription: {
    en: "The ERP Company platform (Titan Flow Desk) is a dynamic administrative application designed to centralize core corporate operations. Built using modern React techniques, it provides seamlessly integrated modules for tracking financial accounts, managing employee HR data, and maintaining strict control over business inventory. The interface emphasizes usability and high-level tracking capabilities, ensuring businesses can optimize their internal workflows.",
    ar: "منصة تخطيط موارد المؤسسات (Titan Flow Desk) هي تطبيق إداري ديناميكي مصمم لمركزية العمليات الأساسية للشركات. بفضل تصميمه باستخدام أحدث تقنيات React، يوفر وحدات متكاملة بسلاسة لتتبع الحسابات المالية وإدارة بيانات الموارد البشرية للموظفين والحفاظ على رقابة صارمة على مخزون الأعمال. تركز واجهة المستخدم على سهولة الاستخدام وقدرات التتبع عالية المستوى، مما يضمن للشركات تحسين سير العمل الداخلي.",
  },
  techStack: {
    frontend: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "React Router"],
    backend: [],
    database: [],
    testing: [],
    devops: ["Lovable"],
  } satisfies TechStack,
  categories: ["FrontEnd"] as ProjectCategory[],
  context: "Personal" as ProjectContext,
  status: "Completed" as ProjectStatus,
  workType: "Initial" as ProjectWorkType,
  architecture: "Layered" as ArchitectureType,
  niche: "Tools" as ProjectNiche,
  subNiche: "ERP",
  year: "2026",
  phase: { en: "Production", ar: "إنتاج" },
  githubUrl: "https://github.com/Mostafa-SAID7/ERP-Company",
  liveUrl: "https://titan-flow-desk.lovable.app", // Inferring from screenshot URLs
  image: "projects/erp-company/main.png",
  gallery: [
    "projects/erp-company/main.png",
    "projects/erp-company/finance.png",
    "projects/erp-company/hr.png",
    "projects/erp-company/inventory.png",
  ],
  featured: false,
  badge: "Latest",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Centralized unified dashboard for cross-departmental operations", ar: "لوحة تحكم موحدة مركزية لعمليات جميع الأقسام" },
  { en: "Comprehensive Human Resources management and employee tracking", ar: "إدارة شاملة للموارد البشرية وتتبع الموظفين" },
  { en: "Detailed Financial Accounts module with secure data processing", ar: "وحدة حسابات مالية مفصلة مع معالجة بيانات آمنة" },
  { en: "Real-time robust inventory and stock items management", ar: "إدارة قوية للمخزون وعناصر المخزن في الوقت الفعلي" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Mar 2026", title: { en: "ERP Platform Launched", ar: "إطلاق منصة ERP" }, body: { en: "The powerful Titan Flow Desk ERP platform is now fully deployed.", ar: "تم نشر منصة Titan Flow Desk ERP القوية بالكامل." } },
];

export const wireframe = { tools: [], pages: ["Overview", "Finance Accounts", "HR Employees", "Inventory Items"] };

export default project;
