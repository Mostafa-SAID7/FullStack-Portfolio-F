import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack,
} from '@/types/project';
import type { LocalizedString } from '@/data/projects';

const project = {
  id: 17,
  slug: "shof-tv",
  title: { en: "ShofTV", ar: "شوف TV" },
  description: {
    en: "A modern Arabic streaming platform for live TV channels and on-demand video content, featuring user profiles, an admin dashboard, and a clean responsive UI.",
    ar: "منصة بث عربية حديثة للقنوات التلفزيونية المباشرة والمحتوى المرئي عند الطلب، تتضمن ملفات المستخدمين ولوحة تحكم إدارية وواجهة متجاوبة أنيقة.",
  },
  longDescription: {
    en: "ShofTV (شوف TV) is a full-featured streaming platform built with Next.js and TypeScript, designed to deliver a seamless live TV and on-demand viewing experience. The platform includes a rich channel browser, video player integration, user profile management, and a powerful admin dashboard for content moderation and analytics. The UI is fully responsive with a dark-first aesthetic optimized for media consumption. Deployed on Vercel with edge-optimized delivery for low-latency streaming.",
    ar: "شوف TV منصة بث متكاملة مبنية بـ Next.js وTypeScript، مصممة لتقديم تجربة مشاهدة سلسة للتلفزيون المباشر والمحتوى عند الطلب. تتضمن المنصة متصفح قنوات غني ومشغل فيديو وإدارة ملفات المستخدمين ولوحة تحكم إدارية قوية لإدارة المحتوى والتحليلات.",
  },
  techStack: {
    frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    backend: ["Next.js API Routes"],
    database: [],
    testing: [],
    devops: ["Vercel"],
  } satisfies TechStack,
  categories: ["FullStack"] as ProjectCategory[],
  context: "Personal" as ProjectContext,
  status: "In Progress" as ProjectStatus,
  workType: "Initial" as ProjectWorkType,
  architecture: "Monolithic" as ArchitectureType,
  niche: "Streaming" as ProjectNiche,
  subNiche: "LiveTV",
  year: "2026",
  phase: { en: "Development", ar: "تطوير" },
  githubUrl: "https://github.com/Mostafa-SAID7/ShofTV",
  liveUrl: "https://shof-tv.vercel.app/",
  image: "projects/shof-tv/home.png",
  gallery: [
    "projects/shof-tv/home.png",
    "projects/shof-tv/admin.png",
    "projects/shof-tv/profile.png",
  ],
  featured: true,
  badge: "Latest",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Live TV channel browser with category filtering", ar: "متصفح قنوات تلفزيونية مباشرة مع تصفية الفئات" },
  { en: "On-demand video player with responsive controls", ar: "مشغل فيديو عند الطلب مع أدوات تحكم متجاوبة" },
  { en: "User profile management with watch history", ar: "إدارة ملف المستخدم مع سجل المشاهدة" },
  { en: "Admin dashboard for content moderation and analytics", ar: "لوحة تحكم إدارية لإدارة المحتوى والتحليلات" },
  { en: "Dark-first UI optimized for media consumption on all screen sizes", ar: "واجهة داكنة أولاً محسّنة لاستهلاك الوسائط على جميع أحجام الشاشات" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [
  { version: "v1.1.0", date: "Mar 2026", changes: [{ en: "Admin dashboard with content analytics", ar: "لوحة تحكم إدارية مع تحليلات المحتوى" }, { en: "User profile and watch history", ar: "ملف المستخدم وسجل المشاهدة" }] },
  { version: "v1.0.0", date: "Mar 2026", changes: [{ en: "Initial release with live TV channel browser", ar: "الإصدار الأولي مع متصفح القنوات التلفزيونية المباشرة" }, { en: "Responsive video player", ar: "مشغل فيديو متجاوب" }] },
];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Mar 22, 2026", title: { en: "ShofTV is live", ar: "شوف TV مباشر" }, body: { en: "ShofTV is now deployed at shof-tv.vercel.app. The live TV browser, video player, and admin dashboard are all fully functional.", ar: "شوف TV منشور الآن على shof-tv.vercel.app." } },
  { date: "Mar 15, 2026", title: { en: "Admin dashboard shipped", ar: "شحن لوحة التحكم الإدارية" }, body: { en: "The admin panel is complete with content management, user moderation, and analytics.", ar: "لوحة الإدارة مكتملة مع إدارة المحتوى وإشراف المستخدمين والتحليلات." } },
];

export const wireframe = { tools: ["Figma"], pages: ["Home", "Channel Browser", "Video Player", "Profile", "Admin"] };

export default project;
