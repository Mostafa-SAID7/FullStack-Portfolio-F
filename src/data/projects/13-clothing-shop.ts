import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack,
} from '@/types/project';
import type { LocalizedString } from '@/data/projects';

const project = {
  id: 13,
  slug: "clothing-shop",
  title: { en: "Clothing Shop", ar: "متجر الملابس" },
  description: {
    en: "A production-ready e-commerce platform for a clothing brand with smart product catalog, Stripe checkout, wishlist, and real-time search.",
    ar: "منصة تجارة إلكترونية جاهزة للإنتاج لعلامة ملابس مع كتالوج منتجات ذكي ودفع Stripe وقائمة أمنيات وبحث فوري.",
  },
  longDescription: {
    en: "Clothing Shop (Style Haven) is a production-grade e-commerce web application built with Next.js 15 and React 18. It features a smart product catalog with category filtering and real-time search, a persistent shopping cart using localStorage, a wishlist system, product variants (sizes & colors), and a full Stripe-powered checkout flow with order confirmation. Feature flags are managed via Statsig for safe A/B rollouts. The codebase is fully typed in TypeScript 5.8 and styled with Tailwind CSS and shadcn/ui components, with Dockerfile and CI/CD configs included for deployment.",
    ar: "متجر الملابس (Style Haven) تطبيق ويب للتجارة الإلكترونية بمستوى الإنتاج مبني بـ Next.js 15 وReact 18. يتميز بكتالوج منتجات ذكي مع تصفية الفئات والبحث الفوري، وعربة تسوق دائمة باستخدام localStorage، ونظام قائمة أمنيات، ومتغيرات المنتج (المقاسات والألوان)، وتدفق دفع كامل مدعوم بـ Stripe مع تأكيد الطلب.",
  },
  techStack: {
    frontend: ["Next.js 15", "React 18", "TypeScript 5.8", "Tailwind CSS", "shadcn/ui", "Radix UI"],
    backend: ["Stripe Checkout", "Stripe API"],
    database: [],
    testing: [],
    devops: ["Netlify", "Docker"],
  } satisfies TechStack,
  categories: ["FullStack"] as ProjectCategory[],
  context: "Personal" as ProjectContext,
  status: "Completed" as ProjectStatus,
  workType: "Initial" as ProjectWorkType,
  architecture: "Mvc" as ArchitectureType,
  niche: "ECommerce" as ProjectNiche,
  subNiche: "Fashion",
  year: "2025",
  phase: { en: "Production", ar: "إنتاج" },
  githubUrl: "https://github.com/Mostafa-SAID7/clothing-shop",
  liveUrl: "https://meerkat-clothing.netlify.app/",
  image: "projects/clothing-shop/main.png",
  gallery: [
    "projects/clothing-shop/main.png",
    "projects/clothing-shop/products.png",
    "projects/clothing-shop/cart.png",
    "projects/clothing-shop/checkout.png",
    "projects/clothing-shop/product-detail.png",
  ],
  featured: true,
  badge: "Featured",
  likes: 2,
  views: 45,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Smart product catalog with category filtering and real-time search", ar: "كتالوج منتجات ذكي مع تصفية الفئات والبحث الفوري" },
  { en: "Persistent shopping cart and wishlist using localStorage", ar: "عربة تسوق دائمة وقائمة أمنيات باستخدام localStorage" },
  { en: "Product variants (sizes & colors) with detailed product pages", ar: "متغيرات المنتج (المقاسات والألوان) مع صفحات منتج تفصيلية" },
  { en: "Full Stripe-powered checkout flow with order confirmation", ar: "تدفق دفع كامل مدعوم بـ Stripe مع تأكيد الطلب" },
  { en: "Feature flags via Statsig for safe A/B rollouts", ar: "علامات الميزات عبر Statsig لطرح A/B آمن" },
  { en: "Dockerfile and CI/CD configs included for deployment", ar: "Dockerfile وإعدادات CI/CD مضمنة للنشر" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [
  { version: "v1.2.0", date: "Feb 2025", changes: [{ en: "Statsig feature flags for A/B rollouts", ar: "علامات ميزات Statsig لطرح A/B" }, { en: "Product variants (sizes & colors)", ar: "متغيرات المنتج (المقاسات والألوان)" }] },
  { version: "v1.1.0", date: "Dec 2024", changes: [{ en: "Stripe checkout flow complete", ar: "اكتمال تدفق الدفع بـ Stripe" }, { en: "Wishlist system with localStorage persistence", ar: "نظام قائمة الأمنيات مع استمرارية localStorage" }] },
  { version: "v1.0.0", date: "Oct 2024", changes: [{ en: "Initial release with Next.js 15", ar: "الإصدار الأولي بـ Next.js 15" }, { en: "Product catalog with category filtering", ar: "كتالوج منتجات مع تصفية الفئات" }] },
];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Feb 2025", title: { en: "Statsig feature flags integrated", ar: "تكامل علامات ميزات Statsig" }, body: { en: "Feature flags via Statsig are now live, enabling safe A/B rollouts for new features without redeployment.", ar: "علامات الميزات عبر Statsig مباشرة الآن، مما يتيح طرح A/B آمن للميزات الجديدة دون إعادة النشر." } },
  { date: "Dec 2024", title: { en: "Stripe checkout complete", ar: "اكتمال الدفع بـ Stripe" }, body: { en: "The full Stripe-powered checkout flow is live with order confirmation emails.", ar: "تدفق الدفع الكامل المدعوم بـ Stripe مباشر مع رسائل تأكيد الطلب." } },
];

export const wireframe = { tools: ["Figma"], pages: ["Home", "Listings", "Detail", "Cart", "Checkout", "Account"] };

export default project;
