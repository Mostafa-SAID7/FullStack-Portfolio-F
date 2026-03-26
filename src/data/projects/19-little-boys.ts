import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack,
} from '@/types/project';
import type { LocalizedString } from '@/data/projects';

const project = {
  id: 19,
  slug: "little-boys",
  title: { en: "Little Boys", ar: "ليتل بويز" },
  description: {
    en: "A comprehensive e-commerce platform dedicated to children's products with advanced search, cart functionality, and responsive user profiles.",
    ar: "منصة تجارة إلكترونية شاملة مخصصة لمنتجات الأطفال، مع بحث متقدم وعربة تسوق وملفات تعريف شخصية متجاوبة.",
  },
  longDescription: {
    en: "Little Boys is a modern e-commerce platform that delivers a complete shopping experience. Built using React 18, TypeScript, Vite, and Tailwind CSS along with shadcn/ui components, it provides advanced search and filtering features. The app integrates user functionalities including full cart and wishlist management, product reviews, ratings, and an optimized dark/light theme switch. It also features a built-in blog with pagination and user profile capabilities.",
    ar: "ليتل بويز (Little Boys) هي منصة تجارة إلكترونية حديثة توفر تجربة تسوق متكاملة. تم إعدادها باستخدام React 18 و TypeScript و Vite و Tailwind CSS بالإضافة إلى مكونات shadcn/ui. يقدم تطبيق الموقع ميزات متقدمة للبحث والتصفية. يعتمد التطبيق على ميزات متميزة تشمل إدارة عربة التسوق وقائمة الرغبات وتقييمات المنتجات والتبديل الأمثل بين الوضع الفاتح والداكن، كما يحتوي على مدونة مدمجة مع ترقيم الصفحات وإمكانيات للملف الشخصي للمستخدم.",
  },
  techStack: {
    frontend: ["React 18", "TypeScript 5", "Vite 5", "Tailwind CSS 3", "shadcn/ui", "React Router", "Tanstack Query"],
    backend: [],
    database: [],
    testing: [],
    devops: ["Vercel"],
  } satisfies TechStack,
  categories: ["FrontEnd"] as ProjectCategory[],
  context: "Personal" as ProjectContext,
  status: "Completed" as ProjectStatus,
  workType: "Initial" as ProjectWorkType,
  architecture: "Layered" as ArchitectureType,
  niche: "E-Commerce" as ProjectNiche,
  subNiche: "Children Products",
  year: "2025",
  phase: { en: "Production", ar: "إنتاج" },
  githubUrl: "https://github.com/Mostafa-SAID7/little-boys",
  liveUrl: "https://little-boys.vercel.app",
  image: "projects/little-boys/main.png",
  gallery: [
    "projects/little-boys/main.png",
    "projects/little-boys/products.png",
    "projects/little-boys/about.png",
    "projects/little-boys/profile.png",
    "projects/little-boys/blog.png",
    "projects/little-boys/contact.png",
  ],
  featured: true,
  badge: "Latest",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Full e-commerce functionality with cart and wishlist", ar: "وظائف تجارة إلكترونية كاملة مع عربة تسوق وقائمة الرغبات" },
  { en: "Advanced search, filter, and sort capabilities", ar: "إمكانيات بحث متقدمة وتصفية وفرز للمنتجات" },
  { en: "Fully responsive design with dark/light theme support", ar: "تصميم متجاوب بالكامل مع دعم الوضع الداكن والفاتح" },
  { en: "Integrated blog with pagination and filtering", ar: "مدونة مدمجة مع ترقيم الصفحات وتصفية المقالات" },
  { en: "User profile management and order tracking", ar: "إدارة الملف الشخصي للمستخدم وتتبع الطلبات" },
  { en: "Product reviews and ratings", ar: "إمكانية تقييم ومراجعة المنتجات" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [
  { version: "v1.0.0", date: "Jan 2025", changes: [{ en: "Initial release with full shop dynamics", ar: "الإصدار الأولي بمزايا التسوق الكاملة" }, { en: "Responsive cart layout and advanced filtering", ar: "إطار متجاوب لعربة التسوق ومزايا الفرز المُتقدم" }] },
];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Jan 2025", title: { en: "Little Boys Launched!", ar: "إطلاق ليتل بويز!" }, body: { en: "The e-commerce platform is now fully deployed and functional.", ar: "أصبحت منصة التجارة الإلكترونية منشورة وتعمل بالكامل الآن." } },
];

export const wireframe = { tools: ["Figma"], pages: ["Home", "Products", "Profile", "Blog", "Cart", "Checkout"] };

export default project;
