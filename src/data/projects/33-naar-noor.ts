import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack,
} from '@/types/project';
import type { LocalizedString } from '@/data/projects';

const project = {
  id: 33,
  slug: "naar-noor",
  title: { en: "Naar & Noor", ar: "نار ونور" },
  description: {
    en: "A premium Himalayan restaurant website with modern design and a seamless user experience.",
    ar: "موقع إلكتروني فاخر لمطعم هيمالايا يتميز بتصميم عصري وتجربة مستخدم سلسة.",
  },
  longDescription: {
    en: "Naar & Noor is a modern, responsive restaurant website built with Angular 17 standalone components. It showcases authentic Himalayan cuisine with a focus on user experience, performance, and SEO optimization. Key features include an immersive video hero section, an interactive 3D background powered by Spline, custom dropdowns, an SEO-optimized blog section, and a fully interactive menu designed with Tailwind CSS.",
    ar: "نار ونور هو موقع إلكتروني حديث ومتجاوب لمطعم تم بناؤه باستخدام مكونات مستقلة في Angular 17. يعرض المأكولات الهيمالايا الأصيلة مع التركيز على تجربة المستخدم وجودة الأداء وتحسين محركات البحث. تشمل الميزات الرئيسية قسماً غامراً لعرض الفيديو، وخلفية ثلاثية الأبعاد تفاعلية، وقائمة طعام متجاوبة مصممة باستخدام Tailwind CSS.",
  },
  techStack: {
    frontend: ["Angular", "TypeScript", "Tailwind CSS", "Spline", "Iconify"],
    backend: [],
    database: [],
    testing: [],
    devops: ["GitHub Actions", "Docker", "Nginx"],
  } satisfies TechStack,
  categories: ["FrontEnd"] as ProjectCategory[],
  context: "Personal" as ProjectContext,
  status: "Completed" as ProjectStatus,
  workType: "Initial" as ProjectWorkType,
  architecture: "SinglePage" as ArchitectureType,
  niche: "FoodAndBeverage" as ProjectNiche,
  subNiche: "Restaurant",
  year: "2024",
  phase: { en: "Production", ar: "إنتاج" },
  githubUrl: "https://github.com/Mostafa-SAID7/Naar-Noor",
  liveUrl: "https://www.naarnooor.com", 
  image: "projects/naar-noor/screenshot-01.png",
  gallery: [
    "projects/naar-noor/screenshot-02.png",
    "projects/naar-noor/screenshot-03.png",
    "projects/naar-noor/screenshot-04.png",
    "projects/naar-noor/screenshot-05.png"
  ],
  featured: true,
  badge: "Featured",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Immersive video hero section with animated background", ar: "قسم فيديو غامر مع خلفية متحركة تفاعلية" },
  { en: "Custom reservation calendar and interactive menus", ar: "تقويم حجز مخصص وقوائم طعام تفاعلية" },
  { en: "Chef profiles and responsive customer review carousel", ar: "ملفات شخصية للطهاة وعرض لآراء العملاء بشكل متجاوب" },
  { en: "Highly optimized for SEO with complete meta tags and structured data", ar: "محسّن بدرجة عالية لمحركات البحث باستخدام علامات الميتا والبيانات المهيكلة" },
  { en: "PWA readiness with standalone Angular 17 components", ar: "جاهزية تطبيق الويب التقدمي (PWA) باستخدام مكونات Angular 17 المستقلة" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [
  {
    version: "v1.0.0",
    date: "Jan 2024",
    changes: [
      { en: "Initial setup of Naar & Noor with Angular 17", ar: "الإعداد الأولي لموقع نار ونور باستخدام Angular 17" },
      { en: "Implemented Tailwind CSS styling and Spline 3D animations", ar: "تنفيذ تصميم Tailwind CSS والرسوم المتحركة ثلاثية الأبعاد عبر Spline" },
      { en: "Added CI/CD pipelines and Docker containerization", ar: "إضافة مسارات CI/CD والنشر باستخدام Docker" }
    ]
  }
];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Jan 2024", title: { en: "Project Launch", ar: "إطلاق المشروع" }, body: { en: "Naar & Noor website officially launched.", ar: "تم إطلاق موقع نار ونور رسمياً." } },
];

export const wireframe = { tools: [], pages: ["Home", "Menu", "Chefs", "Blog", "Contact", "Reservation"] };

export default project;
