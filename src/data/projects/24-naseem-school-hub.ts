import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack, LocalizedString
} from '@/types/project';

const project = {
  id: 24,
  slug: "naseem-school-hub",
  title: { en: "Naseem School Hub", ar: "منصة مدارس النسيم" },
  description: {
    en: "A comprehensive integrated educational platform for managing the complete school experience with student management, teacher management, courses, assignments, tests, reports, and communication tools.",
    ar: "منصة تعليمية متكاملة شاملة لإدارة التجربة المدرسية الكاملة مع إدارة الطلاب والمعلمين والدورات والواجبات والاختبارات والتقارير وأدوات الاتصال.",
  },
  longDescription: {
    en: "Naseem School Hub is a modern and advanced integrated educational platform designed to streamline the complete educational process. Built with React 18, TypeScript, and Vite, it provides comprehensive solutions for managing student and teacher interactions. The platform includes student management with registration, attendance tracking, grade recording, and academic progress monitoring; teacher management with course organization and performance evaluation; comprehensive course management with lessons, units, and educational resources; assignment and test creation with grading and performance tracking; detailed reports and statistics for academic progress analysis; and real-time communication tools including notifications and announcement boards. The platform features shadcn-ui components for modern UI, Tailwind CSS for responsive design, Supabase for database and authentication, React Hook Form for form management, Zod for data validation, and Recharts for data visualization. It's designed to enhance collaboration between students, teachers, and administration.",
    ar: "منصة مدارس النسيم (Naseem School Hub) هي منصة تعليمية متكاملة حديثة ومتقدمة مصممة لتبسيط العملية التعليمية الكاملة. مبنية على React 18 و TypeScript و Vite، توفر حلولاً شاملة لإدارة التفاعلات بين الطلاب والمعلمين. تتضمن المنصة إدارة الطلاب مع التسجيل وتتبع الحضور وتسجيل الدرجات ومراقبة التقدم الأكاديمي؛ وإدارة المعلمين مع تنظيم الدورات وتقييم الأداء؛ وإدارة شاملة للدورات مع الدروس والوحدات والموارد التعليمية؛ وإنشاء الواجبات والاختبارات مع التقييم وتتبع الأداء؛ وتقارير وإحصائيات مفصلة لتحليل التقدم الأكاديمي؛ وأدوات اتصال في الوقت الفعلي بما في ذلك الإخطارات ولوحات الإعلانات.",
  },
  techStack: {
    frontend: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "React Router", "React Hook Form", "Zod", "Recharts"],
    backend: ["Supabase"],
    database: ["Supabase"],
    testing: [],
    devops: ["TanStack Query"],
  } satisfies TechStack,
  categories: ["FrontEnd"] as ProjectCategory[],
  context: "Personal" as ProjectContext,
  status: "Completed" as ProjectStatus,
  workType: "Initial" as ProjectWorkType,
  architecture: "Layered" as ArchitectureType,
  niche: "Education" as ProjectNiche,
  subNiche: "Courses",
  year: "2024",
  githubUrl: "https://github.com/Mostafa-SAID7/Naseem-School-Hub",
  liveUrl: "https://naseem-school-hub.netlify.app/",
  image: "projects/naseem-school-hub/main.webp",
  gallery: [
    "projects/naseem-school-hub/main.webp",
    "projects/naseem-school-hub/about.webp",
    "projects/naseem-school-hub/auth.webp",
    "projects/naseem-school-hub/courses.webp",
    "projects/naseem-school-hub/teachers.webp",
  ],
  featured: true,
  badge: "Featured",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Comprehensive student management with registration, attendance, and grade tracking", ar: "إدارة شاملة للطلاب مع التسجيل وتتبع الحضور وتسجيل الدرجات" },
  { en: "Teacher management with course organization and performance evaluation", ar: "إدارة المعلمين مع تنظيم الدورات وتقييم الأداء" },
  { en: "Complete course management with lessons, units, and educational resources", ar: "إدارة شاملة للدورات مع الدروس والوحدات والموارد التعليمية" },
  { en: "Assignment and test creation with grading and performance tracking", ar: "إنشاء الواجبات والاختبارات مع التقييم وتتبع الأداء" },
  { en: "Detailed reports and statistics for academic progress analysis", ar: "تقارير وإحصائيات مفصلة لتحليل التقدم الأكاديمي" },
  { en: "Real-time communication with notifications and announcement boards", ar: "اتصال في الوقت الفعلي مع الإخطارات ولوحات الإعلانات" },
  { en: "Secure authentication with Supabase and role-based access control", ar: "مصادقة آمنة مع Supabase والتحكم في الوصول بناءً على الأدوار" },
  { en: "Modern UI with shadcn/ui components and fully responsive design", ar: "واجهة مستخدم حديثة مع مكونات shadcn/ui وتصميم متجاوب بالكامل" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [
  {
    version: "v1.0.0",
    date: "Mar 2026",
    changes: [
      { en: "Initial release of comprehensive educational platform", ar: "الإصدار الأولي لمنصة تعليمية شاملة" },
      { en: "Student management with attendance and grade tracking", ar: "إدارة الطلاب مع تتبع الحضور والدرجات" },
      { en: "Teacher management and course organization", ar: "إدارة المعلمين وتنظيم الدورات" },
      { en: "Assignment and test creation with grading system", ar: "إنشاء الواجبات والاختبارات مع نظام التقييم" },
      { en: "Academic reports and progress analytics", ar: "التقارير الأكاديمية وتحليلات التقدم" },
      { en: "Real-time communication and notifications", ar: "الاتصال في الوقت الفعلي والإخطارات" },
      { en: "Supabase integration for authentication and database", ar: "تكامل Supabase للمصادقة وقاعدة البيانات" }
    ]
  }
];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Mar 31, 2026", title: { en: "Comprehensive Educational Platform Launched", ar: "إطلاق منصة تعليمية شاملة" }, body: { en: "Naseem School Hub is now live with complete features for student management, teacher management, courses, assignments, tests, reports, and real-time communication. Built with modern tech stack for enhanced educational experience.", ar: "منصة مدارس النسيم مباشرة الآن مع ميزات كاملة لإدارة الطلاب والمعلمين والدورات والواجبات والاختبارات والتقارير والاتصال في الوقت الفعلي. مبنية بمجموعة تقنيات حديثة لتحسين التجربة التعليمية." } },
];

export const wireframe = { tools: ["Figma"], pages: ["Home", "Dashboard", "Student Management", "Teacher Management", "Courses", "Assignments", "Tests", "Reports", "Communication", "Attendance", "Grades", "Announcements"] };

export default project;
