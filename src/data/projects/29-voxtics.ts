import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack,
} from '@/types/project';
import type { LocalizedString } from '@/data/projects';

const project = {
  id: 29,
  slug: "voxtics",
  title: { en: "VoxTics Cinema Booking System", ar: "نظام حجز سينما فوكستيكس" },
  description: {
    en: "A comprehensive cinema booking system built with ASP.NET Core MVC featuring interactive seat selection and an administrative dashboard.",
    ar: "نظام شامل لحجز تذاكر السينما مبني باستخدام ASP.NET Core MVC يتميز باختيار المقاعد التفاعلي ولوحة تحكم إدارية.",
  },
  longDescription: {
    en: "VoxTics is a complete movie theater management solution developed using ASP.NET Core 9.0 MVC and Entity Framework Core. The platform boasts an intuitive customer-facing portal designed with the custom Apple Keyboard+ Design System and Tailwind CSS. Users can seamlessly browse current movies, select interactive seats in real-time, and process secure payments via Stripe. Administrators maintain complete control over cinemas, showtimes, user management, and detailed analytics through the comprehensive administrative interface.",
    ar: "فوكستيكس (VoxTics) هو حل متكامل لإدارة دور السينما تم تطويره باستخدام ASP.NET Core MVC و Entity Framework Core. تتميز المنصة ببوابة تفاعلية للعملاء مصممة باستخدام نظام تصميم (Apple Keyboard+) المخصص و Tailwind CSS. يمكن للمستخدمين تصفح الأفلام الحالية بسلاسة، واختيار المقاعد التفاعلية في الوقت الفعلي، ومعالجة المدفوعات الآمنة عبر Stripe. يحتفظ المسؤولون بالسيطرة الكاملة على دور السينما ومواعيد العرض وإدارة المستخدمين والتحليلات التفصيلية من خلال واجهة إدارية شاملة.",
  },
  techStack: {
    frontend: ["Tailwind CSS", "HTML5", "CSS3", "JavaScript"], // Using Razor views but these are standard
    backend: ["ASP.NET Core MVC", "Entity Framework Core", "SQL Server", "ASP.NET Core Identity"],
    database: ["SQL Server"],
    testing: [],
    devops: [],
  } satisfies TechStack,
  categories: ["FullStack"] as ProjectCategory[],
  context: "Personal" as ProjectContext,
  status: "Completed" as ProjectStatus,
  workType: "Initial" as ProjectWorkType,
  architecture: "MVC" as ArchitectureType,
  niche: "Tools" as ProjectNiche, // Maybe eCommerce or Booking
  subNiche: "Booking",
  year: "2026",
  phase: { en: "Production", ar: "إنتاج" },
  githubUrl: "https://github.com/Mostafa-SAID7/VoxTics",
  liveUrl: "", 
  image: "projects/voxtics/main.png",
  gallery: [],
  featured: true,
  badge: "Latest",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Interactive real-time seat selection mechanism", ar: "آلية اختيار المقاعد التفاعلية في الوقت الفعلي" },
  { en: "Secure ticket purchasing via Stripe payment gateway", ar: "شراء التذاكر الآمن عبر بوابة الدفع Stripe" },
  { en: "Custom Apple-inspired UI Design System integration", ar: "دمج نظام تصميم واجهة مستخدم مخصص مستوحى من Apple" },
  { en: "Comprehensive admin portal for managing cinemas and showtimes", ar: "بوابة إدارة شاملة لإدارة دور السينما ومواعيد العرض" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Mar 2026", title: { en: "VoxTics v1.0 Release", ar: "إصدار فوكستيكس v1.0" }, body: { en: "The VoxTics Cinema Booking platform is publicly released.", ar: "تم إصدار منصة حجز سينما فوكستيكس للجمهور." } },
];

export const wireframe = { tools: [], pages: ["Home", "Movies", "Cinemas", "Seat Booking", "Payment", "Admin Dashboard"] };

export default project;
