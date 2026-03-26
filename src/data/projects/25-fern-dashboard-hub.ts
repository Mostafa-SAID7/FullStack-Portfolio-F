import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack,
} from '@/types/project';
import type { LocalizedString } from '@/data/projects';

const project = {
  id: 25,
  slug: "fern-dashboard-hub",
  title: { en: "Fern Dashboard Hub", ar: "منصة فيرن" },
  description: {
    en: "An administrative dashboard for educational management featuring analytics, course oversight, and student tracking.",
    ar: "لوحة تحكم إدارية للإدارة التعليمية تتميز بالتحليلات والإشراف على الدورات وتتبع الطلاب.",
  },
  longDescription: {
    en: "Fern Dashboard Hub is an intuitive educational dashboard designed for administrators and educators to oversee daily school operations effectively. It includes specialized modules for interactive analytics, comprehensive courses management, and individual student profiles. The platform enables staff to quickly track performance metrics, manage enrollment, and monitor academic progress—all from a sleek, responsive UI built with React, Recharts, and Tailwind CSS.",
    ar: "منصة فيرن (Fern Dashboard Hub) هي لوحة تحكم تعليمية بديهية للإدارة للإشراف على العمليات المدرسية بفعالية. تتضمن المنصة وحدات متخصصة للتحليلات وإدارة الدورات الشاملة وملفات الطلاب الفردية. بفضل بناء الواجهة باستخدام أحدث الأدوات مثل React و Recharts و Tailwind CSS ، تتيح المنصة للموظفين تتبع مقاييس التفاعل وإدارة التسجيل ومراقبة التقدم الأكاديمي بسهولة تامة.",
  },
  techStack: {
    frontend: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Recharts"],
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
  subNiche: "Dashboard",
  year: "2026",
  phase: { en: "Production", ar: "إنتاج" },
  githubUrl: "https://github.com/Mostafa-SAID7/fern-dashboard-hub",
  liveUrl: "https://fern-dashboard-hub.lovable.app", // Inferring from screenshot URLs
  image: "projects/fern-dashboard-hub/main.png",
  gallery: [
    "projects/fern-dashboard-hub/main.png",
    "projects/fern-dashboard-hub/analytics.png",
    "projects/fern-dashboard-hub/courses.png",
    "projects/fern-dashboard-hub/students.png",
  ],
  featured: false,
  badge: "Latest",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Detailed tracking of student profiles and academic activities", ar: "تتبع دقيق لملفات الطلاب والأنشطة الأكاديمية" },
  { en: "Comprehensive course management and schedule alignment", ar: "إدارة شاملة للدورات وجدولة المواعيد" },
  { en: "Interactive analytics dashboard with actionable statistics", ar: "لوحة تحليلات تفاعلية توفر إحصائيات قابلة للتنفيذ" },
  { en: "Responsive, modern user interface optimized for fast navigation", ar: "واجهة مستخدم عصرية متجاوبة محسنة لسرعة التصفح" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Mar 2026", title: { en: "Dashboard Live", ar: "لوحة التحكم قيد التشغيل" }, body: { en: "The educational management system is now live for administrators.", ar: "أصبح نظام الإدارة التعليمية الآن جاهزاً للمسؤولين." } },
];

export const wireframe = { tools: [], pages: ["Home", "Analytics", "Courses", "Students"] };

export default project;
