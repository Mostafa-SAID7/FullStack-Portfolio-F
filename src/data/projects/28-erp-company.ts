import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack, LocalizedString
} from '@/types/project';

const project = {
  id: 28,
  slug: "erp-company",
  title: { en: "ERP Company (Titan Flow Desk)", ar: "نظام إدارة موارد المؤسسات" },
  description: {
    en: "A comprehensive Enterprise Resource Planning (ERP) system with integrated modules for Finance, Inventory, HR, Sales, Purchasing, and Administration.",
    ar: "نظام شامل لتخطيط موارد المؤسسات (ERP) مع وحدات متكاملة للتمويل والمخزون والموارد البشرية والمبيعات والشراء والإدارة.",
  },
  longDescription: {
    en: "The ERP Company system (Titan Flow Desk) is a comprehensive Enterprise Resource Planning platform designed to streamline and centralize core business operations. Built with modern web technologies including React 18, TypeScript, and Vite, it provides seamlessly integrated modules for managing finance, inventory, human resources, sales, purchasing, and administration. The system features a unified dashboard for cross-departmental operations, comprehensive HR management with employee tracking and payroll processing, detailed financial accounting with chart of accounts and audit logs, robust inventory management with warehouse tracking and low stock alerts, customer and vendor management, and complete administration controls for users, roles, and company settings. The interface emphasizes usability and high-level tracking capabilities with shadcn-ui components, Tailwind CSS styling, and Recharts for data visualization, ensuring businesses can optimize their internal workflows and improve operational efficiency.",
    ar: "نظام تخطيط موارد المؤسسات (Titan Flow Desk) هو منصة شاملة لتخطيط موارد المؤسسات مصممة لتبسيط ومركزية العمليات الأساسية للأعمال. مبنية بتقنيات ويب حديثة بما في ذلك React 18 و TypeScript و Vite، توفر وحدات متكاملة بسلاسة لإدارة التمويل والمخزون والموارد البشرية والمبيعات والشراء والإدارة. يتميز النظام بلوحة تحكم موحدة لعمليات جميع الأقسام وإدارة شاملة للموارد البشرية مع تتبع الموظفين ومعالجة الرواتب والمحاسبة المالية المفصلة مع جدول الحسابات وسجلات التدقيق وإدارة قوية للمخزون مع تتبع المستودعات وتنبيهات المخزون المنخفض وإدارة العملاء والموردين وعناصر التحكم الإدارية الكاملة للمستخدمين والأدوار وإعدادات الشركة.",
  },
  techStack: {
    frontend: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "React Router", "React Hook Form", "Zod", "Recharts", "Lucide React", "TanStack Query"],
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
  niche: "Tools" as ProjectNiche,
  subNiche: "ERP",
  year: "2024",
  githubUrl: "https://github.com/Mostafa-SAID7/ERP-Company",
  liveUrl: "https://erp-company.netlify.app/",
  image: "projects/erp-company/main.webp",
  gallery: [
    "projects/erp-company/main.webp",
    "projects/erp-company/finance.webp",
    "projects/erp-company/hr.webp",
    "projects/erp-company/inventory.webp",
  ],
  featured: true,
  badge: "Featured",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Unified centralized dashboard for cross-departmental operations and real-time monitoring", ar: "لوحة تحكم موحدة مركزية لعمليات جميع الأقسام والمراقبة في الوقت الفعلي" },
  { en: "Finance module with Chart of Accounts, Journal Entries, General Ledger, Trial Balance, and Audit Logs", ar: "وحدة التمويل مع جدول الحسابات وقيود اليوميات والدفتر العام وميزان المراجعة وسجلات التدقيق" },
  { en: "Comprehensive Inventory management with warehouse tracking, stock movements, and low stock alerts", ar: "إدارة شاملة للمخزون مع تتبع المستودعات وحركات المخزون وتنبيهات المخزون المنخفض" },
  { en: "Human Resources module with employee management, departments, leave management, and payroll processing", ar: "وحدة الموارد البشرية مع إدارة الموظفين والأقسام وإدارة الإجازات ومعالجة الرواتب" },
  { en: "Sales & Purchasing with customer management, sales orders, invoice generation, and vendor management", ar: "المبيعات والشراء مع إدارة العملاء وأوامر المبيعات وإنشاء الفواتير وإدارة الموردين" },
  { en: "Administration module with user and role management, company settings, localization, and tax configuration", ar: "وحدة الإدارة مع إدارة المستخدمين والأدوار وإعدادات الشركة والتوطين وتكوين الضرائب" },
  { en: "Modern UI with shadcn/ui components, Tailwind CSS styling, and Recharts data visualization", ar: "واجهة مستخدم حديثة مع مكونات shadcn/ui وتصميم Tailwind CSS وتصور بيانات Recharts" },
  { en: "Type-safe development with TypeScript, React Hook Form validation, and Zod schema validation", ar: "تطوير آمن من حيث النوع مع TypeScript والتحقق من نماذج React Hook Form والتحقق من مخطط Zod" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [
  {
    version: "v1.0.0",
    date: "Mar 2026",
    changes: [
      { en: "Initial release of comprehensive ERP system with all core modules", ar: "الإصدار الأولي لنظام ERP شامل مع جميع الوحدات الأساسية" },
      { en: "Finance module with complete accounting features and audit logs", ar: "وحدة التمويل مع ميزات المحاسبة الكاملة وسجلات التدقيق" },
      { en: "Inventory management with warehouse tracking and stock alerts", ar: "إدارة المخزون مع تتبع المستودعات وتنبيهات المخزون" },
      { en: "HR module with employee management and payroll processing", ar: "وحدة الموارد البشرية مع إدارة الموظفين ومعالجة الرواتب" },
      { en: "Sales & Purchasing modules with customer and vendor management", ar: "وحدات المبيعات والشراء مع إدارة العملاء والموردين" },
      { en: "Administration controls with user roles and company settings", ar: "عناصر التحكم الإدارية مع أدوار المستخدمين وإعدادات الشركة" },
      { en: "Modern tech stack with React 18, TypeScript, and shadcn/ui", ar: "مجموعة تقنيات حديثة مع React 18 و TypeScript و shadcn/ui" }
    ]
  }
];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Mar 31, 2026", title: { en: "Comprehensive ERP System Launched", ar: "إطلاق نظام ERP شامل" }, body: { en: "Titan Flow Desk ERP platform is now fully deployed with all modules including Finance, Inventory, HR, Sales, Purchasing, and Administration. Built with modern tech stack for enterprise-grade performance.", ar: "تم نشر منصة Titan Flow Desk ERP بالكامل مع جميع الوحدات بما في ذلك التمويل والمخزون والموارد البشرية والمبيعات والشراء والإدارة. مبنية بمجموعة تقنيات حديثة لأداء على مستوى المؤسسات." } },
];

export const wireframe = { tools: ["Figma"], pages: ["Dashboard", "Finance", "Inventory", "HR", "Sales", "Purchasing", "Administration", "Chart of Accounts", "Journal Entries", "General Ledger", "Employee Management", "Payroll", "Warehouse", "Stock Movements"] };

export default project;
