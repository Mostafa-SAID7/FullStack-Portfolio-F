import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack,
} from '@/types/project';
import type { LocalizedString } from '@/data/projects';

const project = {
  id: 18,
  slug: "dr-medicare",
  title: { en: "Dr. MediCare", ar: "دكتور ميديكير" },
  description: {
    en: "A modern healthcare platform connecting patients with healthcare professionals, featuring online booking, telemedicine, patient portal, and analytics dashboard.",
    ar: "منصة رعاية صحية حديثة تربط المرضى بمتخصصي الرعاية الصحية، مع حجز عبر الإنترنت والطب عن بعد وبوابة المرضى ولوحة التحليلات.",
  },
  longDescription: {
    en: "Dr. MediCare is a comprehensive healthcare platform built with Next.js 15 and React 19 that connects patients with healthcare professionals. The platform offers seamless appointment booking 24/7, doctor discovery with advanced filtering by specialty, location, and rating, telemedicine capabilities for virtual consultations, a patient portal for managing appointments and medical records, real-time notifications, and secure payment processing. For healthcare providers, it includes appointment management, patient records access, analytics dashboard with appointment metrics, and schedule management. The platform is HIPAA-compliant with encrypted data handling, WCAG 2.1 accessible, mobile-first responsive design, and SEO optimized with server-side rendering.",
    ar: "دكتور ميديكير منصة رعاية صحية شاملة مبنية بـ Next.js 15 وReact 19 تربط المرضى بمتخصصي الرعاية الصحية. توفر المنصة حجز مواعيد سلس على مدار الساعة واكتشاف الأطباء مع تصفية متقدمة حسب التخصص والموقع والتقييم وقدرات الطب عن بعد للاستشارات الافتراضية.",
  },
  techStack: {
    frontend: ["Next.js 15", "React 19", "TypeScript 5", "Tailwind CSS 3.4", "Radix UI", "shadcn/ui", "Lucide React", "Framer Motion", "React Hook Form", "Zod", "date-fns", "React Day Picker", "Sonner"],
    backend: ["Next.js API Routes"],
    database: [],
    testing: [],
    devops: ["Vercel", "ESLint", "Prettier"],
  } satisfies TechStack,
  categories: ["FullStack"] as ProjectCategory[],
  context: "Personal" as ProjectContext,
  status: "Completed" as ProjectStatus,
  workType: "Initial" as ProjectWorkType,
  architecture: "Monolithic" as ArchitectureType,
  niche: "Healthcare" as ProjectNiche,
  subNiche: "Telemedicine",
  year: "2025",
  phase: { en: "Production", ar: "إنتاج" },
  githubUrl: "https://github.com/Mostafa-SAID7/Dr-MediCare",
  liveUrl: "https://dr-medicare.vercel.app",
  image: "projects/dr-medicare/home.png",
  gallery: [
    "projects/dr-medicare/home.png",
    "projects/dr-medicare/doctors.png",
    "projects/dr-medicare/booking.png",
    "projects/dr-medicare/dashboard.png",
    "projects/dr-medicare/profile.png",
  ],
  featured: false,
  badge: "Featured",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Online booking system for scheduling appointments 24/7", ar: "نظام حجز عبر الإنترنت لجدولة المواعيد على مدار الساعة" },
  { en: "Doctor discovery with advanced filtering by specialty, location, and rating", ar: "اكتشاف الأطباء مع تصفية متقدمة حسب التخصص والموقع والتقييم" },
  { en: "Telemedicine capabilities for virtual consultations", ar: "قدرات الطب عن بعد للاستشارات الافتراضية" },
  { en: "Patient portal for managing appointments and medical records", ar: "بوابة المرضى لإدارة المواعيد والسجلات الطبية" },
  { en: "Analytics dashboard for healthcare providers with appointment metrics", ar: "لوحة تحليلات لمقدمي الرعاية الصحية مع مقاييس المواعيد" },
  { en: "HIPAA-compliant data handling with encryption and WCAG 2.1 accessibility", ar: "معالجة بيانات متوافقة مع HIPAA مع التشفير وإمكانية الوصول WCAG 2.1" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [
  { version: "v1.2.0", date: "Feb 2025", changes: [{ en: "Added analytics dashboard for providers", ar: "إضافة لوحة تحليلات لمقدمي الخدمة" }, { en: "Telemedicine video consultation feature", ar: "ميزة استشارة الفيديو عن بعد" }] },
  { version: "v1.1.0", date: "Jan 2025", changes: [{ en: "Patient portal with medical records", ar: "بوابة المرضى مع السجلات الطبية" }, { en: "Real-time appointment notifications", ar: "إشعارات المواعيد في الوقت الفعلي" }] },
  { version: "v1.0.0", date: "Dec 2024", changes: [{ en: "Initial release with online booking", ar: "الإصدار الأولي مع الحجز عبر الإنترنت" }, { en: "Doctor discovery and filtering", ar: "اكتشاف الأطباء والتصفية" }] },
];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Feb 2025", title: { en: "Telemedicine launched", ar: "إطلاق الطب عن بعد" }, body: { en: "Virtual consultations are now available with video calling integration.", ar: "الاستشارات الافتراضية متاحة الآن مع تكامل مكالمات الفيديو." } },
  { date: "Jan 2025", title: { en: "Patient portal released", ar: "إصدار بوابة المرضى" }, body: { en: "Patients can now manage their appointments and access medical records online.", ar: "يمكن للمرضى الآن إدارة مواعيدهم والوصول إلى السجلات الطبية عبر الإنترنت." } },
];

export const wireframe = { tools: ["Figma"], pages: ["Home", "Doctors", "Booking", "Dashboard", "Profile", "Appointments"] };

export default project;
