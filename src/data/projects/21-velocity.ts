import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack,
} from '@/types/project';
import type { LocalizedString } from '@/data/projects';

const project = {
  id: 21,
  slug: "velocity",
  title: { en: "Velocity", ar: "فيلوسيتي" },
  description: {
    en: "A premium sportswear e-commerce platform featuring an interactive shopping experience, advanced filtering, and a sleek dark/light mode UI.",
    ar: "منصة تجارة إلكترونية فاخرة للملابس الرياضية تتميز بتجربة تسوق تفاعلية وتصفية متقدمة لواجهة مستخدم أنيقة تدعم الوضع الداكن.",
  },
  longDescription: {
    en: "VELOCITY is a premium sportswear e-commerce platform offering a curated selection of over 30 diverse products, including footwear, apparel, and accessories. Engineered for champions, the application provides a highly responsive shopping journey enhanced by advanced filtering (search, category, price range, and sort) and detailed product galleries with size selection. It features a robust global state management system using the React Context API to handle full cart operations and checkout flows. The interface delivers a modern aesthetic with seamless dark/light mode switching, custom Tailwind animations, skeleton loaders, and engaging empty states.",
    ar: "فيلوسيتي (VELOCITY) هي منصة تجارة إلكترونية فاخرة للملابس الرياضية تعرض تشكيلة من أفضل المنتجات. صُممت المنصة لتوفير تجربة تسوق عالية الاستجابة معززة بنظام تصفية متقدم (بحث، فئات، نطاق سعري، وفرز) ومعارض صور مفصلة. تتميز بنظام إدارة حالة قوي يعتمد على React Context API للتعامل مع عمليات عربة التسوق. تقدم واجهة المستخدم مظهرًا عصريًا مع تبديل سلس بين الوضعين الداكن والفاتح، ورسوم متحركة مخصصة باستخدام Tailwind.",
  },
  techStack: {
    frontend: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "React Router", "Lucide React"],
    backend: ["Express (Optional)"], // keeping this empty or optional as per readme
    database: [],
    testing: [],
    devops: ["Netlify"],
  } satisfies TechStack,
  categories: ["FrontEnd"] as ProjectCategory[],
  context: "Personal" as ProjectContext,
  status: "Completed" as ProjectStatus,
  workType: "Initial" as ProjectWorkType,
  architecture: "Layered" as ArchitectureType,
  niche: "E-Commerce" as ProjectNiche,
  subNiche: "Sports Apparel",
  year: "2026",
  phase: { en: "Production", ar: "إنتاج" },
  githubUrl: "https://github.com/Mostafa-SAID7/VELOCITY",
  liveUrl: "https://velocity73.netlify.app",
  image: "projects/velocity/main.png",
  gallery: [
    "projects/velocity/main.png",
    "projects/velocity/products.png",
    "projects/velocity/product-detail.png",
    "projects/velocity/reviews.png",
    "projects/velocity/story.png",
    "projects/velocity/success.png",
  ],
  featured: true,
  badge: "Latest",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Interactive product catalog with advanced filtering and search", ar: "كتالوج منتجات تفاعلي مع تصفية وبحث متقدمين" },
  { en: "Comprehensive product pages with galleries and size selection", ar: "صفحات منتجات شاملة تعرض معارض صور واختيارات المقاسات" },
  { en: "Full cart management and demo checkout flow via Context API", ar: "إدارة كاملة لعربة التسوق ومحاكاة عملية الدفع" },
  { en: "Sleek Dark/Light mode UI with custom Tailwind animations", ar: "واجهة مستخدم أنيقة تدعم الوضع الداكن والفاتح مع حركات Tailwind" },
  { en: "Robust application routing and scalable architecture", ar: "توجيه تطبيقات قوي وبنية برمجية قابلة للتوسع" },
  { en: "Professional skeleton loaders instead of traditional spinners", ar: "مؤشرات تحميل هيكلية احترافية والمزيد من تفاعلات الواجهة" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [
  { version: "v1.0.0", date: "Feb 2026", changes: [{ en: "Initial launch with full catalog and cart", ar: "الإطلاق الأولي مع كتالوج المنتجات وعربة التسوق" }, { en: "Added dark mode and advanced filtering", ar: "إضافة الوضع الداكن والتصفية المتقدمة" }] },
];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Feb 2026", title: { en: "Velocity is Live!", ar: "تم إطلاق فيلوسيتي!" }, body: { en: "The premium sportswear platform has officially launched.", ar: "بدأ تشغيل المنصة الفاخرة للملابس الرياضية رسميًا." } },
];

export const wireframe = { tools: ["Figma"], pages: ["Home", "Products", "Product Details", "Story", "Reviews", "Cart", "Checkout"] };

export default project;
