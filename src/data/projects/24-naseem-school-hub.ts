import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack,
} from '@/types/project';
import type { LocalizedString } from '@/data/projects';

const project = {
  id: 24,
  slug: "naseem-school-hub",
  title: { en: "Naseem School Hub", ar: "منصة مدارس النسيم" },
  description: {
    en: "An interactive educational platform designed to digitalize the school experience with courses, teacher profiles, and user authentication.",
    ar: "منصة تعليمية تفاعلية مصممة لرقمنة التجربة المدرسية مع توفير الدورات التعليمية وملفات المعلمين ومصادقة المستخدمين.",
  },
  longDescription: {
    en: "Naseem School Hub is a comprehensive digital education portal that streamlines the interactions among students, teachers, and administration. The application features user authentication, a structured courses browsing layout, individual teacher profiles, and general informational pages like 'About Us'. Developed with modern React tooling, it ensures a responsive design across all devices and an intuitive user interface.",
    ar: "منصة مدارس النسيم (Naseem School Hub) هي بوابة تعليمية رقمية شاملة تسهل التفاعلات بين الطلاب والمعلمين والإدارة. توفر المنصة مصادقة المستخدمين، وتخطيطاً هيكلياً لتصفح الدورات التدريبية، وملفات تعريف فردية للمعلمين، وصفحات إعلامية عامة مثل 'من نحن'. بفضل تطويرها بأحدث أدوات React، توفر المنصة تصميماً متجاوباً على جميع الأجهزة وواجهة مستخدم بديهية.",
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
  niche: "Education" as ProjectNiche,
  subNiche: "Courses",
  year: "2026",
  phase: { en: "Production", ar: "إنتاج" },
  githubUrl: "https://github.com/Mostafa-SAID7/naseem-school-hub",
  liveUrl: "https://naseem-school-hub.lovable.app", // Inferring from screenshot URLs
  image: "projects/naseem-school-hub/main.png",
  gallery: [
    "projects/naseem-school-hub/main.png",
    "projects/naseem-school-hub/about.png",
    "projects/naseem-school-hub/auth.png",
    "projects/naseem-school-hub/courses.png",
    "projects/naseem-school-hub/teachers.png",
  ],
  featured: false,
  badge: "Latest",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Comprehensive course catalog and browsing", ar: "كتالوج شامل للدورات التدريبية مع سهولة التصفح" },
  { en: "Detailed teacher profiles and directory", ar: "ملفات شخصية ودليل تفصيلي للمعلمين" },
  { en: "Secure user authentication system", ar: "نظام مصادقة آمن للمستخدمين" },
  { en: "Fully responsive modern user interface", ar: "واجهة مستخدم حديثة ومتجاوبة بالكامل" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Mar 2026", title: { en: "Platform Launched", ar: "إطلاق المنصة" }, body: { en: "Naseem School Hub platform is now accessible to the public.", ar: "منصة مدارس النسيم متاحة الآن للجمهور." } },
];

export const wireframe = { tools: [], pages: ["Home", "About", "Auth", "Courses", "Teachers"] };

export default project;
