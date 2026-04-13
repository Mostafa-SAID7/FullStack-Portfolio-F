import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack, LocalizedString
} from '@/types/project';

const project = {
  id: 15,
  slug: "bella",
  title: { en: "Bella Restaurant", ar: "مطعم بيلا" },
  description: {
    en: "A premium restaurant landing page built with Angular 19, featuring modern architecture, NgRx state management, comprehensive documentation, and multi-platform deployment.",
    ar: "صفحة هبوط مطعم فاخرة مبنية بـ Angular 19، تتضمن بنية حديثة وإدارة حالة NgRx وتوثيق شامل ونشر على منصات متعددة.",
  },
  longDescription: {
    en: "Bella Restaurant is a premium restaurant landing page built with Angular 19 (Standalone) and NgRx for global state management. The site features a modular Core/Shared/Features/Layout architecture that keeps business logic, reusable UI, and page-level components cleanly separated. Key sections include an immersive homepage, interactive menu with filtering and search, chef profiles with signature dishes, restaurant story section, and a complete reservation booking flow. The project includes comprehensive documentation covering setup, architecture, deployment, CI/CD pipelines, security policies, and contribution guidelines. PrimeNG powers the UI component layer while Tailwind CSS handles responsive styling. The application is deployed on Vercel with automated CI/CD via GitHub Actions, Docker support, and multi-platform deployment options (GitHub Pages, Netlify, AWS, Firebase).",
    ar: "مطعم بيلا صفحة هبوط مطعم فاخرة مبنية بـ Angular 19 (Standalone) وNgRx لإدارة الحالة العامة. يتضمن الموقع بنية معيارية Core/Shared/Features/Layout تحافظ على فصل منطق الأعمال والواجهة القابلة لإعادة الاستخدام ومكونات مستوى الصفحة. تشمل الأقسام الرئيسية صفحة رئيسية غامرة وقائمة تفاعلية مع التصفية والبحث وملفات الطهاة مع الأطباق الموقعة وقسم قصة المطعم وتدفق حجز الطاولات الكامل. يتضمن المشروع توثيقاً شاملاً يغطي الإعداد والبنية والنشر ومسارات CI/CD وسياسات الأمان وإرشادات المساهمة.",
  },
  techStack: {
    frontend: ["Angular 19", "NgRx Store", "NgRx Effects", "PrimeNG", "Tailwind CSS", "Lucide Angular", "Axios"],
    backend: [],
    database: [],
    testing: [],
    devops: ["Vercel", "Docker", "GitHub Actions"],
  } satisfies TechStack,
  categories: ["FrontEnd"] as ProjectCategory[],
  context: "Personal" as ProjectContext,
  status: "Completed" as ProjectStatus,
  workType: "Initial" as ProjectWorkType,
  architecture: "Mvvm" as ArchitectureType,
  niche: "LandingPage" as ProjectNiche,
  subNiche: "Restaurant",
  year: "2024",
  githubUrl: "https://github.com/Mostafa-SAID7/Bella",
  liveUrl: "https://bella-flax.vercel.app/",
  image: "projects/bella/home.webp",
  gallery: [
    "projects/bella/home.webp",
    "projects/bella/menu.webp",
    "projects/bella/chef.webp",
    "projects/bella/story.webp",
    "projects/bella/reservation.webp",
  ],
  featured: true,
  badge: "Trending",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Angular 19 Standalone architecture with modular Core/Shared/Features/Layout pattern", ar: "بنية Angular 19 المستقلة مع نمط Core/Shared/Features/Layout المعياري" },
  { en: "NgRx Store & Effects for predictable global state management", ar: "NgRx Store & Effects لإدارة حالة عامة قابلة للتنبؤ" },
  { en: "Interactive menu with filtering, search, and category-based dish showcase", ar: "قائمة تفاعلية مع التصفية والبحث وعرض الأطباق حسب الفئة" },
  { en: "Chef profiles with signature dishes and restaurant story section", ar: "ملفات الطهاة مع الأطباق الموقعة وقسم قصة المطعم" },
  { en: "Complete reservation booking flow with form validation and calendar", ar: "تدفق حجز الطاولات الكامل مع التحقق من النموذج والتقويم" },
  { en: "Comprehensive documentation covering setup, architecture, deployment, and CI/CD", ar: "توثيق شامل يغطي الإعداد والبنية والنشر و CI/CD" },
  { en: "Multi-platform deployment (Vercel, Netlify, GitHub Pages, AWS, Firebase, Docker)", ar: "نشر على منصات متعددة (Vercel و Netlify و GitHub Pages و AWS و Firebase و Docker)" },
  { en: "Automated CI/CD via GitHub Actions with security scanning and Lighthouse checks", ar: "CI/CD مؤتمتة عبر GitHub Actions مع فحص الأمان وفحوصات Lighthouse" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [
  { version: "v1.2.0", date: "Mar 2026", changes: [{ en: "Enhanced documentation with comprehensive guides for setup, architecture, and deployment", ar: "تحسين التوثيق مع أدلة شاملة للإعداد والبنية والنشر" }, { en: "Added multi-platform deployment support (AWS, Firebase, GitHub Pages)", ar: "إضافة دعم النشر على منصات متعددة (AWS و Firebase و GitHub Pages)" }, { en: "Implemented security scanning and CSP headers", ar: "تنفيذ فحص الأمان ورؤوس CSP" }] },
  { version: "v1.1.0", date: "Mar 2026", changes: [{ en: "Added reservation booking page with form validation and calendar", ar: "إضافة صفحة حجز الطاولات مع التحقق من النموذج والتقويم" }, { en: "Docker deployment support added", ar: "إضافة دعم نشر Docker" }, { en: "Enhanced menu with filtering and search functionality", ar: "تحسين القائمة مع وظائف التصفية والبحث" }] },
  { version: "v1.0.0", date: "Mar 2026", changes: [{ en: "Initial release with Angular 19 Standalone", ar: "الإصدار الأولي بـ Angular 19 المستقل" }, { en: "NgRx Store & Effects integration", ar: "تكامل NgRx Store & Effects" }, { en: "Core/Shared/Features/Layout modular architecture", ar: "بنية معيارية Core/Shared/Features/Layout" }] },
];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Mar 31, 2026", title: { en: "Documentation & Deployment Enhancements", ar: "تحسينات التوثيق والنشر" }, body: { en: "Added comprehensive documentation covering setup, architecture, deployment guides, CI/CD pipelines, security policies, and contribution guidelines. Multi-platform deployment now supported.", ar: "إضافة توثيق شامل يغطي الإعداد والبنية وأدلة النشر ومسارات CI/CD وسياسات الأمان وإرشادات المساهمة. النشر على منصات متعددة مدعوم الآن." } },
  { date: "Mar 22, 2026", title: { en: "Deployed to Vercel", ar: "النشر على Vercel" }, body: { en: "Bella Restaurant is now live at bella-flax.vercel.app. The full Angular 19 build passed all Lighthouse checks with enhanced menu and reservation features.", ar: "مطعم بيلا مباشر الآن على bella-flax.vercel.app. اجتاز بناء Angular 19 الكامل جميع فحوصات Lighthouse مع ميزات القائمة والحجز المحسّنة." } },
  { date: "Mar 17, 2026", title: { en: "Project launched on GitHub", ar: "إطلاق المشروع على GitHub" }, body: { en: "The repository is now public with full NgRx state management, modular architecture, and comprehensive documentation.", ar: "المستودع عام الآن مع إدارة حالة NgRx كاملة وبنية معيارية وتوثيق شامل." } },
];

export const wireframe = { tools: ["Figma"], pages: ["Home", "Menu", "Chef", "Story", "Reservation"] };

export default project;
