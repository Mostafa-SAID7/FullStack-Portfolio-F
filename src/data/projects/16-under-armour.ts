import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack,
} from '@/types/project';
import type { LocalizedString } from '@/data/projects';

const project = {
  id: 16,
  slug: "under-armour",
  title: { en: "Under Armour", ar: "أندر آرمور" },
  description: {
    en: "A high-performance e-commerce platform built with Next.js 15 featuring Under Armour's bold athletic branding, product catalog, Stripe checkout, user accounts, and order tracking.",
    ar: "منصة تجارة إلكترونية عالية الأداء مبنية بـ Next.js 15 تتميز بهوية أندر آرمور الرياضية الجريئة وكتالوج المنتجات ودفع Stripe وحسابات المستخدمين وتتبع الطلبات.",
  },
  longDescription: {
    en: "Under Armour E-Commerce is a full-stack, production-grade shopping platform built with Next.js 15 (App Router) and TypeScript. It brings Under Armour's signature athletic aesthetic to life with sketchy-border UI styling, a bold dark theme, and a category-driven product catalog spanning men's, women's, shoes, and sports gear. Features include a real-time shopping cart, wishlist, Stripe-powered secure checkout, user account management with order history and order tracking, product image galleries, reviews, size selection, and toast notifications for all user actions. The app supports dark/light mode and is fully responsive across all devices.",
    ar: "أندر آرمور للتجارة الإلكترونية منصة تسوق متكاملة بمستوى الإنتاج مبنية بـ Next.js 15 (App Router) وTypeScript. تُجسّد الجمالية الرياضية المميزة لأندر آرمور بتصميم حدود خشنة وثيم داكن جريء وكتالوج منتجات مصنف (رجال، نساء، أحذية، معدات رياضية). تشمل الميزات عربة تسوق فورية وقائمة أمنيات ودفع آمن بـ Stripe وإدارة حسابات المستخدمين مع سجل الطلبات وتتبعها.",
  },
  techStack: {
    frontend: ["Next.js 15", "React", "TypeScript", "Tailwind CSS 3.4", "Radix UI", "shadcn/ui", "Lucide React", "Embla Carousel"],
    backend: ["Stripe", "Next.js API Routes", "React Hook Form", "Zod"],
    database: [],
    testing: [],
    devops: ["Vercel", "Vercel Analytics", "GitHub Actions"],
  } satisfies TechStack,
  categories: ["FullStack"] as ProjectCategory[],
  context: "Personal" as ProjectContext,
  status: "Completed" as ProjectStatus,
  workType: "Initial" as ProjectWorkType,
  architecture: "Mvc" as ArchitectureType,
  niche: "ECommerce" as ProjectNiche,
  subNiche: "Sports",
  year: "2026",
  phase: { en: "Production", ar: "إنتاج" },
  githubUrl: "https://github.com/Mostafa-SAID7/UNDER-ARMOUR",
  liveUrl: "https://under-armour73.vercel.app/",
  image: "projects/under-armour/home.png",
  gallery: [
    "projects/under-armour/home.png",
    "projects/under-armour/men.png",
    "projects/under-armour/women.png",
    "projects/under-armour/shoes.png",
    "projects/under-armour/checkout.png",
    "projects/under-armour/account.png",
  ],
  featured: true,
  badge: "Trending",
  likes: 0,
  views: 0,
  comments: 0,
};

export const features: LocalizedString[] = [
  { en: "Category-driven product catalog: men, women, shoes, and sports gear", ar: "كتالوج منتجات مصنف: رجال، نساء، أحذية، ومعدات رياضية" },
  { en: "Real-time shopping cart and wishlist with persistent state", ar: "عربة تسوق فورية وقائمة أمنيات مع حالة دائمة" },
  { en: "Stripe-powered secure checkout with order confirmation", ar: "دفع آمن مدعوم بـ Stripe مع تأكيد الطلب" },
  { en: "User accounts with order history and real-time order tracking", ar: "حسابات المستخدمين مع سجل الطلبات وتتبعها في الوقت الفعلي" },
  { en: "Bold athletic UI with signature sketchy-border styling and dark/light mode", ar: "واجهة رياضية جريئة بتصميم حدود خشنة مميز ووضع داكن/فاتح" },
];

export const changelog: { version: string; date: string; changes: LocalizedString[] }[] = [
  { version: "v1.2.0", date: "Mar 2026", changes: [{ en: "Added account page with order history and tracking", ar: "إضافة صفحة الحساب مع سجل الطلبات وتتبعها" }, { en: "Vercel Analytics integration", ar: "تكامل Vercel Analytics" }] },
  { version: "v1.1.0", date: "Mar 2026", changes: [{ en: "Stripe checkout flow complete", ar: "اكتمال تدفق الدفع بـ Stripe" }, { en: "Wishlist and cart persistence", ar: "استمرارية قائمة الأمنيات وعربة التسوق" }] },
  { version: "v1.0.0", date: "Mar 2026", changes: [{ en: "Initial release with Next.js 15 App Router", ar: "الإصدار الأولي بـ Next.js 15 App Router" }, { en: "Product catalog with men, women, shoes categories", ar: "كتالوج منتجات بفئات الرجال والنساء والأحذية" }] },
];

export const updates: { date: string; title: LocalizedString; body: LocalizedString }[] = [
  { date: "Mar 22, 2026", title: { en: "Live on Vercel", ar: "مباشر على Vercel" }, body: { en: "Under Armour e-commerce is now live at under-armour73.vercel.app. Stripe checkout, user accounts, and order tracking are all fully functional.", ar: "تجارة أندر آرمور الإلكترونية مباشرة الآن على under-armour73.vercel.app." } },
  { date: "Mar 10, 2026", title: { en: "Stripe integration complete", ar: "اكتمال تكامل Stripe" }, body: { en: "The full Stripe checkout flow is wired up — customers can complete purchases and track their orders.", ar: "تدفق الدفع الكامل بـ Stripe مُوصَّل — يمكن للعملاء إتمام المشتريات وتتبع طلباتهم." } },
];

export const wireframe = { tools: ["Figma"], pages: ["Home", "Men", "Women", "Shoes", "Checkout", "Account"] };

export default project;
