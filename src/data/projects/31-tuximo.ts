import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack, ProjectPhase
} from '@/types/project';
import type { LocalizedString } from '@/data/projects';

const project = {
  id: 31,
  slug: "tuximo",
  title: { en: "TUXIMO Travel Booking", ar: "توكسيمو لحجوزات السفر" },
  description: {
    en: "A modern, feature-rich travel booking platform that makes planning your next adventure effortless with flights, hotels, and car rentals.",
    ar: "منصة حجوزات سفر حديثة ومتكاملة تجعل التخطيط لمغامرتك التالية سهلاً مع حجوزات الطيران والفنادق وتأجير السيارات.",
  },
  longDescription: {
    en: "TUXIMO is a premium travel booking platform designed to make travel planning simple and enjoyable. Whether you're booking a flight, reserving a hotel, or renting a car, TUXIMO provides an intuitive interface with powerful features. Built with React 18, TypeScript, and Vite for optimal performance, ensuring a fully responsive, accessible, and fast experience across all devices.",
    ar: "توكسيمو هي منصة متميزة لحجوزات السفر مصممة لجعل التخطيط للسفر بسيطاً وممتعاً. سواء كنت تحجز رحلة طيران أو فندق أو تستأجر سيارة، تقدم توكسيمو واجهة بديهية مع ميزات قوية. مبنية باستخدام React 18 و TypeScript و Vite لأداء مثالي، مما يضمن تجربة سريعة ومتجاوبة بالكامل على جميع الأجهزة.",
  },
  techStack: {
    frontend: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Radix UI", "React Hook Form", "Zod", "Lucide"],
    backend: [],
    database: [],
    testing: [],
    devops: ["Vercel", "GitHub Actions", "CI/CD"],
  } satisfies TechStack,
  categories: ["FrontEnd"] as ProjectCategory[],
  context: "Personal" as ProjectContext,
  status: "Completed" as ProjectStatus,
  workType: "Initial" as ProjectWorkType,
  architecture: "ClientServer" as ArchitectureType,
  niche: "Travel" as ProjectNiche,
  subNiche: "Booking",
  year: "2024",
  phase: "Production" as ProjectPhase,
  githubUrl: "https://github.com/Mostafa-SAID7/TUXIMO",
  liveUrl: "https://tuximo73.vercel.app", 
  image: "projects/tuximo/home.png",
  gallery: [
    "projects/tuximo/home.png",
    "projects/tuximo/search.png"
  ],
  featured: true,
  badge: "Latest",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Flight search and booking with advanced filters", ar: "البحث عن رحلات الطيران والحجز مع فلاتر متقدمة" },
  { en: "Hotel reservation and car rental management", ar: "إدارة حجوزات الفنادق وتأجير السيارات" },
  { en: "WCAG accessible components and UI with smooth animations", ar: "واجهة مستخدم متوافقة مع إمكانية الوصول مع رسوم متحركة سلسة" },
  { en: "Light and dark theme support via Tailwind CSS", ar: "دعم الوضعين الفاتح والداكن عبر Tailwind CSS" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [
  {
    version: "v1.0.0",
    date: "2024",
    changes: [
      { en: "Initial release of TUXIMO travel platform", ar: "الإصدار الأولي لمنصة سفر توكسيمو" },
      { en: "Integration of React, shadcn/ui, and Tailwind CSS", ar: "دمج React و shadcn/ui و Tailwind CSS" }
    ]
  }
];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "2024", title: { en: "TUXIMO Launched", ar: "إطلاق توكسيمو" }, body: { en: "The TUXIMO travel booking platform is now live.", ar: "منصة توكسيمو لحجوزات السفر متاحة الآن." } },
];

export const wireframe = { tools: [], pages: ["Home", "Flights", "Hotels", "Cars", "Destinations"] };

export default project;
