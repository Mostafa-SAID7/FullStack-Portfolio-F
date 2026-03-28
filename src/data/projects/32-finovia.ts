import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack,
} from '@/types/project';
import type { LocalizedString } from '@/data/projects';

const project = {
  id: 32,
  slug: "finovia",
  title: { en: "Finovia Banking Platform", ar: "منصة فينوفيا المصرفية" },
  description: {
    en: "A state-of-the-art modern banking platform providing a truly engaging digital finance experience.",
    ar: "منصة مصرفية حديثة ومتطورة توفر تجربة تمويل رقمي جذابة حقًا.",
  },
  longDescription: {
    en: "Finovia is a state-of-the-art modern banking platform designed to provide a truly engaging digital finance experience. It blends robust security protocols and financial management tools with a delightfully smooth, intuitive aesthetic. Key capabilities include comprehensive dashboards, instant transfers, financial insights with visual breakdowns, and an overall flawless responsive experience across all devices.",
    ar: "فينوفيا هي منصة مصرفية حديثة ومتطورة مصممة لتوفير تجربة تمويل رقمي جذابة حقًا. تمزج بين بروتوكولات الأمان القوية وأدوات الإدارة المالية مع جماليات سلسة وبديهية. تشمل الإمكانات الرئيسية لوحات تحكم شاملة، تحويلات فورية، رؤى مالية مع تفاصيل مرئية، وتجربة متجاوبة خالية من العيوب على جميع الأجهزة.",
  },
  techStack: {
    frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    backend: [],
    database: [],
    testing: [],
    devops: ["Vercel", "GitHub Actions"],
  } satisfies TechStack,
  categories: ["FrontEnd"] as ProjectCategory[],
  context: "Personal" as ProjectContext,
  status: "Completed" as ProjectStatus,
  workType: "Initial" as ProjectWorkType,
  architecture: "SinglePage" as ArchitectureType,
  niche: "Finance" as ProjectNiche,
  subNiche: "Banking",
  year: "2024",
  phase: { en: "Production", ar: "إنتاج" },
  githubUrl: "https://github.com/Mostafa-SAID7/Finovia",
  liveUrl: "https://finovia73.vercel.app", 
  image: "projects/finovia/finovia.png",
  gallery: [
    "projects/finovia/home.png",
    "projects/finovia/accounts.png",
    "projects/finovia/business.png",
    "projects/finovia/about.png",
    "projects/finovia/contact.png"
  ],
  featured: true,
  badge: "Latest",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Comprehensive dashboards for accounts overview", ar: "لوحات تحكم شاملة لنظرة عامة على الحسابات" },
  { en: "Instant transfers and transaction management", ar: "تحويلات فورية وإدارة المعاملات" },
  { en: "Visual financial insights and spending habits", ar: "رؤى مالية مرئية وعادات الإنفاق" },
  { en: "Advanced security and authentication flows", ar: "أمان متقدم ومسارات مصادقة قوية" },
  { en: "Dark mode ready and fully responsive design", ar: "دعم الوضع الداكن وتصميم متجاوب بالكامل" }
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [
  {
    version: "v1.0.0",
    date: "Mar 2024",
    changes: [
      { en: "Initial release of Finovia banking platform", ar: "الإصدار الأولي لمنصة فينوفيا المصرفية" },
      { en: "Next.js App Router and React integration", ar: "دمج Next.js App Router و React" },
      { en: "Tailwind CSS styling and responsive layout", ar: "تنسيق Tailwind CSS وتخطيط متجاوب" },
      { en: "Implementation of Dashboards, Transfers, and Analytics features", ar: "تنفيذ ميزات لوحات التحكم، التحويلات، والتحليلات" }
    ]
  }
];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Mar 2024", title: { en: "Project Launch", ar: "إطلاق المشروع" }, body: { en: "Finovia platform officially launched.", ar: "تم إطلاق منصة فينوفيا رسمياً." } },
];

export const wireframe = { tools: [], pages: ["Home", "Dashboards", "Transactions", "About", "Contact"] };

export default project;
