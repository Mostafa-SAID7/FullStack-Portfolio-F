import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack, LocalizedString
} from '@/types/project';

const project = {
  id: 27,
  slug: "pharmaca-connect",
  title: { en: "Pharmaca Connect", ar: "تواصل فارماكا" },
  description: {
    en: "An AI-powered pharmacy management platform with intelligent content generation, healthcare compliance checking, staff management, and comprehensive analytics.",
    ar: "منصة إدارة صيدلانية مدعومة بالذكاء الاصطناعي مع توليد محتوى ذكي والتحقق من الامتثال الصحي وإدارة الموظفين والتحليلات الشاملة.",
  },
  longDescription: {
    en: "Pharmaca Connect is a modern and powerful AI-powered pharmacy management platform designed to streamline pharmacy operations and enhance healthcare delivery. Built with React 18, TypeScript, and Vite, it provides an enterprise-ready solution combining intelligent content generation, compliance verification, staff management, and advanced analytics. The platform includes comprehensive pharmacy management with profile management, staff management, operating hours configuration, and contact information; AI-powered content generation with intelligent content creation, healthcare compliance checking, content scheduling, and multi-channel publishing; robust compliance and security features including HIPAA compliance checking, data encryption, secure authentication, and audit logging; advanced analytics and reporting with performance metrics, engagement analytics, compliance reports, and custom report generation; and complete user management with role-based access control, user permissions, team management, and activity tracking. The platform emphasizes healthcare compliance, data security, and operational efficiency.",
    ar: "منصة إدارة الصيدلة (Pharmaca Connect) هي منصة إدارة صيدلانية حديثة وقوية مدعومة بالذكاء الاصطناعي مصممة لتبسيط عمليات الصيدلة وتحسين تقديم الرعاية الصحية. مبنية على React 18 و TypeScript و Vite، توفر حلاً جاهزاً للمؤسسات يجمع بين توليد المحتوى الذكي والتحقق من الامتثال وإدارة الموظفين والتحليلات المتقدمة. تتضمن المنصة إدارة صيدلانية شاملة مع إدارة الملفات الشخصية وإدارة الموظفين وتكوين ساعات العمل وإدارة معلومات الاتصال؛ وتوليد محتوى مدعوم بالذكاء الاصطناعي مع إنشاء محتوى ذكي والتحقق من الامتثال الصحي وجدولة المحتوى والنشر على قنوات متعددة؛ وميزات الامتثال والأمان القوية بما في ذلك التحقق من الامتثال لـ HIPAA وتشفير البيانات والمصادقة الآمنة وتسجيل التدقيق؛ والتحليلات والتقارير المتقدمة مع مقاييس الأداء وتحليلات المشاركة وتقارير الامتثال وإنشاء التقارير المخصصة؛ وإدارة المستخدمين الكاملة مع التحكم في الوصول بناءً على الأدوار وأذونات المستخدمين وإدارة الفريق وتتبع الأنشطة.",
  },
  techStack: {
    frontend: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "React Router", "React Hook Form", "Zod", "Recharts"],
    backend: [],
    database: [],
    testing: [],
    devops: ["TanStack Query"],
  } satisfies TechStack,
  categories: ["FrontEnd"] as ProjectCategory[],
  context: "Personal" as ProjectContext,
  status: "Completed" as ProjectStatus,
  workType: "Initial" as ProjectWorkType,
  architecture: "Layered" as ArchitectureType,
  niche: "HealthCare" as ProjectNiche,
  subNiche: "Pharmacy",
  year: "2024",
  githubUrl: "https://github.com/Mostafa-SAID7/Pharmaca-Connect",
  liveUrl: "https://pharmaca-connect.netlify.app",
  image: "projects/pharmaca-connect/main.webp",
  gallery: [
    "projects/pharmaca-connect/main.webp",
    "projects/pharmaca-connect/1.webp",
    "projects/pharmaca-connect/2.webp",
    "projects/pharmaca-connect/3.webp",
    "projects/pharmaca-connect/4.webp",
    "projects/pharmaca-connect/5.webp",
    "projects/pharmaca-connect/6.webp",
  ],
  featured: true,
  badge: "Featured",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Comprehensive pharmacy management with profile and staff management", ar: "إدارة صيدلانية شاملة مع إدارة الملفات الشخصية والموظفين" },
  { en: "AI-powered intelligent content generation with healthcare compliance checking", ar: "توليد محتوى ذكي مدعوم بالذكاء الاصطناعي مع التحقق من الامتثال الصحي" },
  { en: "Content scheduling and multi-channel publishing capabilities", ar: "جدولة المحتوى وقدرات النشر على قنوات متعددة" },
  { en: "HIPAA compliance checking and healthcare compliance verification", ar: "التحقق من الامتثال لـ HIPAA والتحقق من الامتثال الصحي" },
  { en: "Secure authentication with data encryption and audit logging", ar: "مصادقة آمنة مع تشفير البيانات وتسجيل التدقيق" },
  { en: "Advanced analytics with performance metrics and engagement tracking", ar: "تحليلات متقدمة مع مقاييس الأداء وتتبع المشاركة" },
  { en: "Role-based access control with user permissions and team management", ar: "التحكم في الوصول بناءً على الأدوار مع أذونات المستخدمين وإدارة الفريق" },
  { en: "Custom report generation and compliance reporting capabilities", ar: "إنشاء تقارير مخصصة وقدرات إعداد تقارير الامتثال" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [
  {
    version: "v1.0.0",
    date: "Mar 2026",
    changes: [
      { en: "Initial release of AI-powered pharmacy management platform", ar: "الإصدار الأولي لمنصة إدارة الصيدلة المدعومة بالذكاء الاصطناعي" },
      { en: "Pharmacy management with profile and staff management", ar: "إدارة الصيدلة مع إدارة الملفات الشخصية والموظفين" },
      { en: "AI-powered content generation with compliance checking", ar: "توليد محتوى مدعوم بالذكاء الاصطناعي مع التحقق من الامتثال" },
      { en: "HIPAA compliance and healthcare security features", ar: "ميزات الامتثال لـ HIPAA والأمان الصحي" },
      { en: "Advanced analytics and custom reporting", ar: "التحليلات المتقدمة والتقارير المخصصة" },
      { en: "Role-based access control and user management", ar: "التحكم في الوصول بناءً على الأدوار وإدارة المستخدمين" },
      { en: "Multi-channel content publishing capabilities", ar: "قدرات نشر المحتوى على قنوات متعددة" }
    ]
  }
];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Mar 31, 2026", title: { en: "AI-Powered Pharmacy Platform Launched", ar: "إطلاق منصة الصيدلة المدعومة بالذكاء الاصطناعي" }, body: { en: "Pharmaca Connect is now live with AI-powered content generation, healthcare compliance checking, and comprehensive pharmacy management. Enterprise-ready solution for modern pharmacy operations.", ar: "منصة Pharmaca Connect مباشرة الآن مع توليد محتوى مدعوم بالذكاء الاصطناعي والتحقق من الامتثال الصحي وإدارة الصيدلة الشاملة. حل جاهز للمؤسسات لعمليات الصيدلة الحديثة." } },
];

export const wireframe = { tools: ["Figma"], pages: ["Dashboard", "Pharmacy Management", "Staff Management", "Content Generation", "Compliance Checking", "Analytics", "Reports", "User Management", "Roles", "Permissions", "Activity Logs", "Settings"] };

export default project;
