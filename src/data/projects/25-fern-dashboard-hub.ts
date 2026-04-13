import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack, LocalizedString
} from '@/types/project';

const project = {
  id: 25,
  slug: "fern-dashboard-hub",
  title: { en: "Dashboard Hub", ar: "منصة لوحة التحكم" },
  description: {
    en: "A comprehensive advanced dashboard management platform with real-time data visualization, analytics, reporting capabilities, and multi-user collaboration features.",
    ar: "منصة إدارة لوحة تحكم شاملة ومتقدمة مع تصور بيانات في الوقت الفعلي وقدرات التحليلات والتقارير وميزات التعاون متعدد المستخدمين.",
  },
  longDescription: {
    en: "Dashboard Hub is a modern and powerful dashboard management platform designed for creating, managing, and monitoring dashboards with real-time data visualization and analytics. Built with React 18, TypeScript, and Vite, it provides comprehensive solutions for data-driven decision making. The platform includes dashboard creation and management with customizable layouts, widget arrangement, and real-time data updates; interactive data visualization with multiple chart types (line, bar, pie, area) and customizable visualizations; comprehensive analytics with KPIs, trend analysis, data filtering, and custom metrics; user management with authentication, role-based access control, and team management; responsive design optimized for mobile, tablet, and desktop; theme support with light/dark modes and custom color schemes; and dashboard sharing and collaboration features. Built by We3DS, it features shadcn-ui components, Tailwind CSS styling, Recharts for data visualization, React Hook Form for form management, Zod for validation, and TanStack Query for data synchronization.",
    ar: "منصة لوحة التحكم (Dashboard Hub) هي منصة إدارة لوحة تحكم حديثة وقوية مصممة لإنشاء وإدارة ومراقبة لوحات التحكم مع تصور البيانات في الوقت الفعلي والتحليلات. مبنية على React 18 و TypeScript و Vite، توفر حلولاً شاملة لاتخاذ القرارات المستندة إلى البيانات. تتضمن المنصة إنشاء وإدارة لوحات التحكم مع تخطيطات قابلة للتخصيص وترتيب الأدوات وتحديثات البيانات في الوقت الفعلي؛ وتصور بيانات تفاعلي مع أنواع رسوم بيانية متعددة (خطي وشريطي وفطيرة ومساحة) وتصورات قابلة للتخصيص؛ وتحليلات شاملة مع مؤشرات الأداء الرئيسية وتحليل الاتجاهات وتصفية البيانات والمقاييس المخصصة؛ وإدارة المستخدمين مع المصادقة والتحكم في الوصول بناءً على الأدوار وإدارة الفريق؛ وتصميم متجاوب محسّن للهاتف المحمول والجهاز اللوحي وسطح المكتب؛ ودعم المظهر مع أوضاع فاتحة/داكنة وأنظمة ألوان مخصصة؛ وميزات مشاركة لوحات التحكم والتعاون.",
  },
  techStack: {
    frontend: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "React Router", "React Hook Form", "Zod", "Recharts"],
    backend: [],
    database: [],
    testing: [],
    devops: ["TanStack Query"],
  } satisfies TechStack,
  categories: ["FrontEnd"] as ProjectCategory[],
  context: "We3ds" as ProjectContext,
  status: "Completed" as ProjectStatus,
  workType: "Initial" as ProjectWorkType,
  architecture: "Layered" as ArchitectureType,
  niche: "Tools" as ProjectNiche,
  subNiche: "Dashboard",
  year: "2024",
  githubUrl: "https://github.com/Mostafa-SAID7/Dashboard-hub",
  liveUrl: "https://dashboard-hub33.netlify.app",
  image: "projects/fern-dashboard-hub/main.webp",
  gallery: [
    "projects/fern-dashboard-hub/main.webp",
    "projects/fern-dashboard-hub/analytics.webp",
    "projects/fern-dashboard-hub/courses.webp",
    "projects/fern-dashboard-hub/students.webp",
  ],
  featured: true,
  badge: "Featured",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Create and manage multiple dashboards with customizable layouts", ar: "إنشاء وإدارة لوحات تحكم متعددة مع تخطيطات قابلة للتخصيص" },
  { en: "Interactive data visualization with multiple chart types (line, bar, pie, area)", ar: "تصور بيانات تفاعلي مع أنواع رسوم بيانية متعددة (خطي وشريطي وفطيرة ومساحة)" },
  { en: "Real-time data updates and customizable widget arrangement", ar: "تحديثات البيانات في الوقت الفعلي وترتيب الأدوات القابل للتخصيص" },
  { en: "Comprehensive analytics with KPIs, trend analysis, and custom metrics", ar: "تحليلات شاملة مع مؤشرات الأداء الرئيسية وتحليل الاتجاهات والمقاييس المخصصة" },
  { en: "User authentication with role-based access control and team management", ar: "مصادقة المستخدمين مع التحكم في الوصول بناءً على الأدوار وإدارة الفريق" },
  { en: "Responsive design optimized for mobile, tablet, and desktop devices", ar: "تصميم متجاوب محسّن للهاتف المحمول والجهاز اللوحي وأجهزة سطح المكتب" },
  { en: "Theme support with light/dark modes and custom color schemes", ar: "دعم المظهر مع أوضاع فاتحة/داكنة وأنظمة ألوان مخصصة" },
  { en: "Dashboard sharing and collaboration features with activity logging", ar: "ميزات مشاركة لوحات التحكم والتعاون مع تسجيل الأنشطة" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [
  {
    version: "v1.0.0",
    date: "Mar 2026",
    changes: [
      { en: "Initial release of comprehensive dashboard management platform", ar: "الإصدار الأولي لمنصة إدارة لوحة التحكم الشاملة" },
      { en: "Dashboard creation and management with customizable layouts", ar: "إنشاء وإدارة لوحات التحكم مع تخطيطات قابلة للتخصيص" },
      { en: "Interactive data visualization with multiple chart types", ar: "تصور بيانات تفاعلي مع أنواع رسوم بيانية متعددة" },
      { en: "Real-time data updates and widget management", ar: "تحديثات البيانات في الوقت الفعلي وإدارة الأدوات" },
      { en: "Comprehensive analytics with KPIs and trend analysis", ar: "تحليلات شاملة مع مؤشرات الأداء الرئيسية وتحليل الاتجاهات" },
      { en: "User management with role-based access control", ar: "إدارة المستخدمين مع التحكم في الوصول بناءً على الأدوار" },
      { en: "Theme support with light/dark modes", ar: "دعم المظهر مع أوضاع فاتحة/داكنة" },
      { en: "Dashboard sharing and collaboration features", ar: "ميزات مشاركة لوحات التحكم والتعاون" }
    ]
  }
];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Mar 31, 2026", title: { en: "Advanced Dashboard Platform Launched", ar: "إطلاق منصة لوحة التحكم المتقدمة" }, body: { en: "Dashboard Hub is now live with comprehensive features for creating, managing, and monitoring dashboards with real-time data visualization and analytics. Built by We3DS with modern tech stack for enterprise-grade performance.", ar: "منصة لوحة التحكم مباشرة الآن مع ميزات شاملة لإنشاء وإدارة ومراقبة لوحات التحكم مع تصور البيانات والتحليلات في الوقت الفعلي. مبنية بواسطة We3DS بمجموعة تقنيات حديثة لأداء على مستوى المؤسسات." } },
];

export const wireframe = { tools: ["Figma"], pages: ["Dashboard", "Create Dashboard", "Analytics", "Charts", "KPIs", "User Management", "Roles", "Team", "Settings", "Theme", "Reports", "Collaboration"] };

export default project;
