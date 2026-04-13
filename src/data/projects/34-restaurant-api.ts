import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack, LocalizedString
} from '@/types/project';

const project = {
  id: 34,
  slug: "restaurant-api",
  title: { en: "Restaurant API", ar: "واجهة المطعم البرمجية" },
  description: {
    en: "A premium, high-performance .NET 8 Web API for modern restaurant management featuring a stunning glassmorphism UI, robust clean architecture, and production-ready DevOps infrastructure.",
    ar: "واجهة برمجية .NET 8 متطورة وعالية الأداء لإدارة المطاعم الحديثة، تتميز بتصميم Glassmorphism مذهل وبنية برمجية نظيفة وبنية تحتية جاهزة للإنتاج.",
  },
  longDescription: {
    en: "The Restaurant API is a professional-grade backend solution developed as a technical showcase for Apptunix. Building on the foundations of .NET 8 and Clean Architecture, it implements the Repository and Unit of Work patterns to ensure maximum maintainability and scalability. The project features a unique 'Cinematic' Swagger UI with a glassmorphism theme, providing a premium experience for developers exploring the API. It includes a comprehensive feature set for menu management, order processing, and user administration, all backed by a robust security layer and fully containerized using Docker for seamless deployment.",
    ar: "تعد واجهة المطعم البرمجية حلاً برمجياً خلفياً بمستوى احترافي تم تطويره كمشروع فني لشركة Apptunix. بالاعتماد على أسس .NET 8 والبنية النظيفة (Clean Architecture)، يطبق المشروع أنماط المستودع (Repository) ووحدة العمل (Unit of Work) لضمان أقصى قدر من القابلية للصيانة والتوسع. يتميز المشروع بواجهة Swagger 'سينمائية' فريدة بتصميم Glassmorphism، مما يوفر تجربة متميزة للمطورين. يتضمن المشروع مجموعة ميزات شاملة لإدارة القائمة ومعالجة الطلبات وإدارة المستخدمين، مدعومة بطبقة أمان قوية ومجهزة بالكامل باستخدام Docker للنشر السلس.",
  },
  techStack: {
    frontend: ["HTML5", "CSS3", "JavaScript", "Swagger UI", "Cinematic Styling"],
    backend: [".NET 8", "C#", "Clean Architecture", "Repository Pattern", "Unit of Work", "AutoMapper", "Entity Framework Core", "FluentValidation"],
    database: ["SQL Server"],
    testing: ["xUnit", "Moq", "FluentAssertions"],
    devops: ["Docker", "Docker Compose", "GitHub Actions", "CI/CD", "monsterasp"],
  } satisfies TechStack,
  categories: ["BackEnd"] as ProjectCategory[],
  context: "Apptunix" as ProjectContext,
  status: "Completed" as ProjectStatus,
  workType: "Initial" as ProjectWorkType,
  architecture: "CleanArchitecture" as ArchitectureType,
  niche: "Food" as ProjectNiche,
  subNiche: "Restaurant",
  year: "2026",
  githubUrl: "https://github.com/Mostafa-SAID7/restaurant-app-api",
  liveUrl: "https://restaurant-app-api.runasp.net/Docs.html",
  image: "projects/restaurant-api/logo.webp",
  gallery: [
    "projects/restaurant-api/home.webp",
    "projects/restaurant-api/docs.webp",
    "projects/restaurant-api/swagger.webp",
    "projects/restaurant-api/404.webp",
    "projects/restaurant-api/logo.webp",
  ],
  featured: true,
  badge: "Premium",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Stunning Glassmorphism UI for API documentation and landing pages", ar: "واجهة Glassmorphism مذهلة لتوثيق الواجهة البرمجية وصفحات الهبوط" },
  { en: "Clean Architecture with Repository and Unit of Work patterns", ar: "بنية نظيفة (Clean Architecture) مع أنماط المستودع ووحدة العمل" },
  { en: "Robust security layer with API Key-based authentication", ar: "طبقة أمان قوية مع مصادقة تعتمد على مفاتيح الواجهة البرمجية (API Key)" },
  { en: "Full Menu, Order, and User management systems (CRUD)", ar: "أنظمة كاملة لإدارة القوائم والطلبات والمستخدمين (CRUD)" },
  { en: "Production-ready DevOps setup with Docker and GitHub Actions", ar: "إعداد DevOps جاهز للإنتاج باستخدام Docker و GitHub Actions" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [
  { version: "v1.1.0", date: "Mar 2026", changes: [{ en: "Implemented Cinematic Swagger UI branding", ar: "تنفيذ سمات Swagger السينمائية" }, { en: "Refined API documentation structure", ar: "تحسين هيكل توثيق الواجهة البرمجية" }] },
  { version: "v1.0.0", date: "Mar 2026", changes: [{ en: "Initial setup with .NET 8 and Clean Architecture", ar: "الإعداد الأولي باستخدام .NET 8 والبنية النظيفة" }, { en: "Core restaurant management services", ar: "خدمات إدارة المطاعم الأساسية" }] },
];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Mar 28, 2026", title: { en: "Documentation standard approved", ar: "اعتماد معايير التوثيق" }, body: { en: "The API documentation system reached professional standard and was approved for deployment.", ar: "وصل نظام توثيق الواجهة البرمجية إلى المعايير الاحترافية وتمت الموافقة على نشره." } },
];

export const wireframe = { tools: ["Visual Studio", "Docker"], pages: ["Home", "Docs", "Swagger", "Health Check"] };

export default project;
