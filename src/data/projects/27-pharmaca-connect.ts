import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack,
} from '@/types/project';
import type { LocalizedString } from '@/data/projects';

const project = {
  id: 27,
  slug: "pharmaca-connect",
  title: { en: "Pharmaca Connect", ar: "تواصل فارماكا" },
  description: {
    en: "A comprehensive medical and pharmacy connection platform built to streamline interactions between patients and medical services.",
    ar: "منصة طبية وصيدلانية متكاملة مصممة لتسهيل التفاعل بين المرضى والخدمات الطبية بطريقة سلسة.",
  },
  longDescription: {
    en: "Pharmaca Connect is a modern health technology solution engineered to bridge the gap between pharmacies, healthcare professionals, and patients. Leveraging React and Tailwind CSS, the platform delivers a fast, responsive, and accessible interface. Patients can explore medical services, connect with local pharmacies, and manage their health profiles effectively. The project emphasizes user security and real-time interaction capabilities.",
    ar: "تواصل فارماكا (Pharmaca Connect) هو حل تكنولوجي صحي حديث مصمم لسد الفجوة بين الصيدليات والمتخصصين في الرعاية الصحية والمرضى. باستخدام React و Tailwind CSS، توفر المنصة واجهة سريعة الاستجابة ويسهل الوصول إليها. يمكن للمرضى استكشاف الخدمات الطبية، والتواصل مع الصيدليات المحلية، وإدارة ملفاتهم الصحية بفعالية. يركز المشروع بشكل أساسي على أمان المستخدم وقدرات التفاعل في الوقت الفعلي.",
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
  niche: "HealthCare" as ProjectNiche,
  subNiche: "Pharmacy",
  year: "2026",
  phase: { en: "Production", ar: "إنتاج" },
  githubUrl: "https://github.com/Mostafa-SAID7/pharmaca-connect",
  liveUrl: "https://pharmaca-connect.lovable.app", // Inferring from screenshot URLs
  image: "projects/pharmaca-connect/main.png",
  gallery: [
    "projects/pharmaca-connect/main.png",
    "projects/pharmaca-connect/1.png",
    "projects/pharmaca-connect/2.png",
    "projects/pharmaca-connect/3.png",
    "projects/pharmaca-connect/4.png",
    "projects/pharmaca-connect/5.png",
    "projects/pharmaca-connect/6.png",
  ],
  featured: false,
  badge: "Latest",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Streamlined search and connectivity with local medical services", ar: "بحث مبسط للتواصل مع الخدمات الطبية المحلية بسرعة" },
  { en: "Dedicated user profiles for both patients and healthcare providers", ar: "ملفات شخصية مخصصة لكل من المرضى ومقدمي الرعاية الصحية" },
  { en: "Responsive user interface combining modern accessibility standards", ar: "واجهة مستخدم متجاوبة تماماً تجمع بين معايير إمكانية الوصول الحديثة" },
  { en: "Secure medical interaction flow built on React and Vite architectures", ar: "تدفق تفاعل طبي آمن مبني على بنية React و Vite" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Mar 2026", title: { en: "Platform Launched", ar: "إطلاق المنصة" }, body: { en: "The Pharmaca Connect healthcare portal is officially live.", ar: "بدأ تشغيل بوابة الرعاية الصحية Pharmaca Connect رسمياً." } },
];

export const wireframe = { tools: [], pages: ["Home", "Pharmacies", "Services", "Contact", "Profile"] };

export default project;
