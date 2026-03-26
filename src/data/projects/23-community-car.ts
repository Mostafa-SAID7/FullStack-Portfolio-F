import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack,
} from '@/types/project';
import type { LocalizedString } from '@/data/projects';

const project = {
  id: 23,
  slug: "community-car",
  title: { en: "Community Car", ar: "مجتمع السيارات" },
  description: {
    en: "A comprehensive ASP.NET Core MVC application for automotive community engagement, featuring Q&A forums, social networking, and administrative dashboards.",
    ar: "تطبيق ويب متكامل باستخدام ASP.NET Core لتعزيز التفاعل والنشاط في مجتمع السيارات، ومليء بمنتديات الأسئلة والأجوبة، والشبكات الاجتماعية، ولوحات التحكم الإدارية.",
  },
  longDescription: {
    en: "Community Car is a full-featured web application built with ASP.NET Core MVC, Entity Framework Core, and SQL Server using Clean Architecture principles. It aims to foster a dedicated automotive community through interactive Q&A forums with voting and bookmarking, a complete social networking system with friend requests, and comprehensive content management for articles and events. The platform is fully localized in English and Arabic and features an extensive admin dashboard with KPI tracking, role-based access control, and detailed analytics. The frontend is fully responsive, leveraging Bootstrap 5.",
    ar: "مجتمع السيارات (Community Car) هو تطبيق ويب غني بالميزات تم بناؤه باستخدام ASP.NET Core MVC و Entity Framework Core و SQL Server باستخدام مبادئ البنية النظيفة (Clean Architecture). يهدف إلى تعزيز مجتمع سيارات مخصص من خلال منتديات تفاعلية للأسئلة والأجوبة مع ميزات التصويت، ونظام شبكات اجتماعية كامل مع طلبات الصداقة، وإدارة محتوى شاملة للمقالات والفعاليات. المنصة مترجمة بالكامل باللغتين الإنجليزية والعربية وتتميز بلوحة تحكم إدارية واسعة النطاق لمتابعة الأداء، مع واجهة مستخدم متجاوبة تعتمد على Bootstrap 5.",
  },
  techStack: {
    frontend: ["Bootstrap 5", "HTML5", "CSS3", "JavaScript"],
    backend: ["ASP.NET Core MVC", "Entity Framework Core", "SQL Server", "ASP.NET Core Identity"],
    database: ["SQL Server"],
    testing: [],
    devops: [],
  } satisfies TechStack,
  categories: ["FullStack"] as ProjectCategory[],
  context: "ErraSoft" as ProjectContext,
  status: "Completed" as ProjectStatus, // Status wasn't explicitly provided, wait user said "status is in progress"! Just like last one!
  workType: "Initial" as ProjectWorkType,
  architecture: "CleanArchitecture" as ArchitectureType,
  niche: "Social" as ProjectNiche,
  subNiche: "Community",
  year: "2026",
  phase: { en: "Development", ar: "قيد التطوير" },
  githubUrl: "https://github.com/Mostafa-SAID7/Community-Car",
  liveUrl: "", // No live URL mentioned for this
  image: "projects/community-car/main.png",
  gallery: [],
  featured: false,
  badge: "In Progress",
  likes: 0,
  views: 0,
  comments: 0,
};

// overriding it here just to be sure
project.status = "InProgress" as ProjectStatus;

export const features: LocalizedString[] = [
  { en: "Interactive Q&A system with voting, reactions, and bookmarks", ar: "نظام تفاعلي للأسئلة والأجوبة مع ميزات التصويت والتفاعلات" },
  { en: "Fully-fledged social networking combining friend requests and user connections", ar: "شبكات اجتماعية متكاملة تجمع بين طلبات الصداقة والاتصالات بين المستخدمين" },
  { en: "Comprehensive Admin Dashboard with KPI tracking and analytics", ar: "لوحة تحكم إدارية شاملة مع تتبع لمؤشرات الأداء الرئيسية والتحليلات" },
  { en: "Role-Based Access Control and detailed system audit logs", ar: "التحكم في الوصول بناءً على الأدوار وسجلات تدقيق النظام المفصلة" },
  { en: "Bilingual platform support (English and Arabic localization)", ar: "دعم لمنصة ثنائية اللغة (الإنجليزية والعربية)" },
  { en: "Built on Clean Architecture using ASP.NET Core MVC and EF Core", ar: "مبني على البنية النظيفة باستخدام ASP.NET Core MVC و EF Core" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Mar 2026", title: { en: "Community Car Under Active Development", ar: "مجتمع السيارات قيد التطوير النشط" }, body: { en: "Project development has begun and core community features are being finalized.", ar: "بدأ تطوير المشروع ويتم الانتهاء من ميزات المجتمع الأساسية." } },
];

export const wireframe = { tools: [], pages: ["Home", "Q&A Forums", "Dashboard", "Profile", "Network", "Events"] };

export default project;
