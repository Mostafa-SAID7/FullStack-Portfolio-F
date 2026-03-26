import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack,
} from '@/types/project';
import type { LocalizedString } from '@/data/projects';

const project = {
  id: 15,
  slug: "bella",
  title: { en: "Bella Restaurant", ar: "مطعم بيلا" },
  description: {
    en: "A premium restaurant landing page built with Angular 19, featuring menu showcase, chef profiles, reservation booking, and a restaurant story — powered by NgRx state management.",
    ar: "صفحة هبوط مطعم فاخرة مبنية بـ Angular 19، تتضمن عرض القائمة وملفات الطهاة وحجز الطاولات وقصة المطعم — مدعومة بإدارة حالة NgRx.",
  },
  longDescription: {
    en: "Bella Restaurant is a modern, high-performance restaurant landing page built with Angular 19 (Standalone) and NgRx for global state management. The site covers all the key sections a premium dining brand needs: an immersive homepage, an interactive menu page, a chef profile page, a brand story section, and a reservation booking flow. The architecture follows a modular Core/Shared/Features/Layout pattern that keeps business logic, reusable UI, and page-level components cleanly separated. PrimeNG powers the UI component layer while Tailwind CSS handles responsive styling. The project is deployed on Vercel with automated CI/CD via GitHub Actions and Dockerfile support.",
    ar: "مطعم بيلا صفحة هبوط مطعم حديثة وعالية الأداء مبنية بـ Angular 19 (Standalone) وNgRx لإدارة الحالة العامة. يغطي الموقع جميع الأقسام الرئيسية التي تحتاجها علامة مطعم فاخرة: صفحة رئيسية غامرة، وصفحة قائمة تفاعلية، وصفحة ملف الطاهي، وقسم قصة العلامة، وتدفق حجز الطاولات.",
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
  year: "2026",
  phase: { en: "Production", ar: "إنتاج" },
  githubUrl: "https://github.com/Mostafa-SAID7/Bella",
  liveUrl: "https://bella-73.vercel.app/",
  image: "projects/bella/home.png",
  gallery: [
    "projects/bella/home.png",
    "projects/bella/menu.png",
    "projects/bella/chef.png",
    "projects/bella/story.png",
    "projects/bella/reservation.png",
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
  { en: "Interactive menu page with category-based dish showcase", ar: "صفحة قائمة تفاعلية مع عرض الأطباق حسب الفئة" },
  { en: "Online reservation booking flow with form validation", ar: "تدفق حجز الطاولات عبر الإنترنت مع التحقق من النموذج" },
  { en: "CI/CD via GitHub Actions with Docker and Lighthouse performance checks", ar: "CI/CD عبر GitHub Actions مع Docker وفحوصات أداء Lighthouse" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [
  { version: "v1.1.0", date: "Mar 2026", changes: [{ en: "Added reservation booking page with form validation", ar: "إضافة صفحة حجز الطاولات مع التحقق من النموذج" }, { en: "Docker deployment support added", ar: "إضافة دعم نشر Docker" }] },
  { version: "v1.0.0", date: "Mar 2026", changes: [{ en: "Initial release with Angular 19 Standalone", ar: "الإصدار الأولي بـ Angular 19 المستقل" }, { en: "NgRx Store & Effects integration", ar: "تكامل NgRx Store & Effects" }] },
];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Mar 22, 2026", title: { en: "Deployed to Vercel", ar: "النشر على Vercel" }, body: { en: "Bella Restaurant is now live at bella-73.vercel.app. The full Angular 19 build passed all Lighthouse checks.", ar: "مطعم بيلا مباشر الآن على bella-73.vercel.app. اجتاز بناء Angular 19 الكامل جميع فحوصات Lighthouse." } },
  { date: "Mar 17, 2026", title: { en: "Project launched on GitHub", ar: "إطلاق المشروع على GitHub" }, body: { en: "The repository is now public with full NgRx state management and modular architecture.", ar: "المستودع عام الآن مع إدارة حالة NgRx كاملة وبنية معيارية." } },
];

export const wireframe = { tools: ["Figma"], pages: ["Home", "Menu", "Chef", "Story", "Reservation"] };

export default project;
