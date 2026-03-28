import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack,
} from '@/types/project';
import type { LocalizedString } from '@/data/projects';

const project = {
  id: 30,
  slug: "bunzo",
  title: { en: "Bunzo Egyptian Burgers", ar: "بانزو لبرجر الشارع المصري" },
  description: {
    en: "Egypt's premier modern burger restaurant that celebrates the rich culinary heritage of Egyptian street food.",
    ar: "مطعم برجر حديث رائد في مصر يحتفي بالتراث الطهي الغني لطعام الشارع المصري.",
  },
  longDescription: {
    en: "Bunzo is a modern web application for an Egyptian burger restaurant. It blends traditional spices and cooking techniques passed down through generations with contemporary presentation. The platform features an interactive menu, cultural storytelling for each dish, and a fully responsive design built with React and Tailwind CSS. It highlights the Egyptian identity with vibrant animations and an interactive showcase of Egyptian food culture.",
    ar: "بانزو هو تطبيق ويب حديث لمطعم برجر مصري. يمزج بين التوابل التقليدية وتقنيات الطبخ الموروثة عبر الأجيال مع التقديم المعاصر. تتميز المنصة بقائمة طعام تفاعلية، ورواية القصص الثقافية لكل طبق، وتصميم متجاوب بالكامل مبني باستخدام React و Tailwind CSS. يسلط الضوء على الهوية المصرية مع رسوم متحركة نابضة بالحياة وعرض تفاعلي لثقافة الطعام المصري.",
  },
  techStack: {
    frontend: ["React", "Vite", "Tailwind CSS", "Draft.js", "Swiper", "AOS"],
    backend: ["Python"],
    database: [],
    testing: [],
    devops: ["Vercel", "Docker", "GitHub Actions", "CI/CD", "Nginx"],
  } satisfies TechStack,
  categories: ["FrontEnd"] as ProjectCategory[],
  context: "Personal" as ProjectContext,
  status: "Completed" as ProjectStatus,
  workType: "Initial" as ProjectWorkType,
  architecture: "ClientServer" as ArchitectureType,
  niche: "FoodAndBeverage" as ProjectNiche,
  subNiche: "Restaurant",
  year: "2024",
  phase: { en: "Production", ar: "إنتاج" },
  githubUrl: "https://github.com/Mostafa-SAID7/Bunzo",
  liveUrl: "https://bunzo-vert.vercel.app", 
  image: "projects/bunzo/home.png",
  gallery: [
    "projects/bunzo/burgers.png",
    "projects/bunzo/blog.png",
    "projects/bunzo/contact.png"
  ],
  featured: true,
  badge: "Latest",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Interactive menu with signature Egyptian burgers", ar: "قائمة تفاعلية مع برجر مصري مميز" },
  { en: "Immersive animations showcasing Egyptian culture", ar: "رسوم متحركة غامرة تعرض الثقافة المصرية" },
  { en: "Cultural storytelling for each dish", ar: "سرد قصصي ثقافي لكل طبق" },
  { en: "Mobile-optimized for on-the-go ordering", ar: "محسّن للهواتف للطلب أثناء التنقل" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [
  {
    version: "v1.0.0",
    date: "Mar 2024",
    changes: [
      { en: "Initial release of Bunzo Egyptian Burgers website", ar: "الإصدار الأولي لموقع مطعم بانزو لبرجر الشارع المصري" },
      { en: "Interactive menu and cultural storytelling integration", ar: "دمج قائمة تفاعلية وسرد القصص الثقافي" },
      { en: "Responsive design implementation with Tailwind CSS", ar: "تنفيذ تصميم متجاوب مع Tailwind CSS" },
      { en: "Docker and CI/CD pipelines setup via GitHub Actions", ar: "إعداد Docker وخطوط CI/CD عبر GitHub Actions" }
    ]
  }
];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Mar 2024", title: { en: "Project Launch", ar: "إطلاق المشروع" }, body: { en: "Bunzo website officially launched.", ar: "تم إطلاق موقع بانزو رسمياً." } },
];

export const wireframe = { tools: [], pages: ["Home", "Menu", "Burgers", "Stories", "Contact"] };

export default project;
