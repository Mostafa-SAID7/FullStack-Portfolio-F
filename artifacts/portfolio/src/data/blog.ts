import { LocalizedContent } from '@/lib/i18n-utils';
import { NAME } from './personal';

export const BLOG_POSTS = [
  {
    id: 1,
    title: {
      en: "Building Resilient UI Components with React and Tailwind",
      ar: "بناء مكونات واجهة مستخدم مرنة باستخدام React و Tailwind"
    } as LocalizedContent<string>,
    excerpt: {
      en: "Discover patterns for creating highly reusable and accessible components that scale across large applications.",
      ar: "اكتشف أنماط إنشاء مكونات قابلة لإعادة الاستخدام ومتاحة للجميع تتوسع عبر التطبيقات الكبيرة."
    } as LocalizedContent<string>,
    content: {
      en: "When building UI component libraries at scale, the two most common failure modes are tight coupling and inconsistent styling. React combined with Tailwind CSS offers a compelling answer to both.\n\nThe first principle is composability. A resilient component should do one thing well and expose a clean API surface. Instead of a mega-component that accepts 40 props, decompose into a hierarchy: a Card that wraps CardHeader, CardBody, and CardFooter. Each can be overridden independently.\n\nThe second principle is variant-driven design. Use class-variance-authority (cva) to encode your design decisions into typed variants. This makes it impossible to pass an invalid combination — TypeScript catches it at compile time rather than at runtime in production.\n\nFinally, accessibility cannot be bolted on later. Use Radix UI primitives as a foundation; they handle keyboard navigation, ARIA roles, and focus management so you can focus on visual styling.",
      ar: "عند بناء مكتبات مكونات واجهة المستخدم على نطاق واسع، فإن أكثر أنماط الفشل شيوعاً هما الاقتران المحكم والتصميم غير المتسق. React مع Tailwind CSS يقدم إجابة مقنعة لكليهما.\n\nالمبدأ الأول هو القابلية للتركيب. يجب أن يقوم المكون المرن بشيء واحد بشكل جيد ويعرض سطح API نظيف. بدلاً من مكون ضخم يقبل 40 خاصية، قم بالتفكيك إلى تسلسل هرمي: Card يلف CardHeader و CardBody و CardFooter. يمكن تجاوز كل منها بشكل مستقل.\n\nالمبدأ الثاني هو التصميم المدفوع بالمتغيرات. استخدم class-variance-authority (cva) لترميز قرارات التصميم الخاصة بك في متغيرات مكتوبة. هذا يجعل من المستحيل تمرير مجموعة غير صالحة — TypeScript يلتقطها في وقت التجميع بدلاً من وقت التشغيل في الإنتاج.\n\nأخيراً، لا يمكن إضافة إمكانية الوصول لاحقاً. استخدم Radix UI primitives كأساس؛ فهي تتعامل مع التنقل بلوحة المفاتيح وأدوار ARIA وإدارة التركيز حتى تتمكن من التركيز على التصميم المرئي."
    } as LocalizedContent<string>,
    date: "Oct 12, 2023",
    readTime: "5 min read",
    tags: ["React", "CSS"],
    author: NAME,
    source: "Dev.to",
    sourceUrl: "https://dev.to",
  },
  {
    id: 2,
    title: {
      en: "The Future of Web Animation: Beyond CSS Transitions",
      ar: "مستقبل الرسوم المتحركة للويب: ما وراء انتقالات CSS"
    } as LocalizedContent<string>,
    excerpt: {
      en: "Exploring the capabilities of Framer Motion and WAAPI to create fluid, physics-based interfaces that delight users.",
      ar: "استكشاف قدرات Framer Motion و WAAPI لإنشاء واجهات سلسة قائمة على الفيزياء تسعد المستخدمين."
    } as LocalizedContent<string>,
    content: {
      en: "CSS transitions have served us well for a decade, but they have a hard ceiling. You cannot easily interrupt them mid-flight, orchestrate sequences across components, or apply physics-based easing.\n\nFramer Motion solves the orchestration problem with its AnimatePresence and variants API. You define a component's hidden, visible, and exit states declaratively, and the library figures out how to animate between them — even when components unmount from the DOM.\n\nThe Web Animations API (WAAPI) is the browser-native counterpart. It runs on the compositor thread, meaning animations won't be blocked by JavaScript work on the main thread. For performance-critical animations (scroll-linked, canvas-based), WAAPI is the right choice.\n\nThe best approach is hybrid: use Framer Motion for interactive UI choreography and WAAPI for high-frequency, performance-sensitive effects.",
      ar: "لقد خدمتنا انتقالات CSS جيداً لعقد من الزمن، لكن لها سقف صلب. لا يمكنك مقاطعتها بسهولة في منتصف الطريق، أو تنسيق التسلسلات عبر المكونات، أو تطبيق التخفيف القائم على الفيزياء.\n\nFramer Motion يحل مشكلة التنسيق مع AnimatePresence و variants API. تحدد حالات المكون المخفية والمرئية والخروج بشكل تصريحي، وتكتشف المكتبة كيفية الحركة بينها — حتى عندما تفصل المكونات من DOM.\n\nWeb Animations API (WAAPI) هو النظير الأصلي للمتصفح. يعمل على خيط المركب، مما يعني أن الرسوم المتحركة لن تكون محجوبة بواسطة عمل JavaScript على الخيط الرئيسي. للرسوم المتحركة الحرجة للأداء (مرتبطة بالتمرير، قائمة على canvas)، WAAPI هو الخيار الصحيح.\n\nأفضل نهج هو الهجين: استخدم Framer Motion لتصميم الرقص التفاعلي لواجهة المستخدم و WAAPI للتأثيرات عالية التردد والحساسة للأداء."
    } as LocalizedContent<string>,
    date: "Sep 28, 2023",
    readTime: "8 min read",
    tags: ["Animation", "UX"],
    author: NAME,
    source: "Medium",
    sourceUrl: "https://medium.com",
  },
  {
    id: 3,
    title: {
      en: "State Management in 2024: Less is More",
      ar: "إدارة الحالة في 2024: الأقل هو الأكثر"
    } as LocalizedContent<string>,
    excerpt: {
      en: "Why we are moving away from heavy global stores and embracing server state with tools like TanStack Query.",
      ar: "لماذا نبتعد عن المخازن العامة الثقيلة ونتبنى حالة الخادم بأدوات مثل TanStack Query."
    } as LocalizedContent<string>,
    content: {
      en: "The Redux era taught us a lot about predictability and debugging — but it also introduced an enormous amount of boilerplate for problems that didn't need global state at all.\n\nThe shift started when the community noticed that most 'state' is really just server data with a cache in front of it. TanStack Query (formerly React Query) crystallised this insight: it handles fetching, caching, background refetching, and stale-while-revalidate out of the box, removing the need for 80% of what people put in Redux.\n\nFor genuinely shared client state, Zustand provides a minimal, hook-based API with no boilerplate. A store is just a function that returns state and actions.\n\nThe rule of thumb for 2024: colocate state as close to where it is used as possible, lift only when necessary, and reach for a global store only for true cross-cutting concerns.",
      ar: "علمتنا حقبة Redux الكثير عن القابلية للتنبؤ والتصحيح — لكنها أدخلت أيضاً كمية هائلة من الكود النمطي للمشاكل التي لم تحتج إلى حالة عامة على الإطلاق.\n\nبدأ التحول عندما لاحظ المجتمع أن معظم 'الحالة' هي في الواقع مجرد بيانات خادم مع ذاكرة تخزين مؤقت أمامها. TanStack Query (سابقاً React Query) بلور هذه الرؤية: يتعامل مع الجلب والتخزين المؤقت وإعادة الجلب في الخلفية و stale-while-revalidate خارج الصندوق، مما يزيل الحاجة لـ 80% مما يضعه الناس في Redux.\n\nللحالة المشتركة الحقيقية للعميل، يوفر Zustand API بسيط قائم على الخطافات بدون كود نمطي. المتجر هو مجرد دالة تُرجع الحالة والإجراءات.\n\nقاعدة الإبهام لعام 2024: ضع الحالة قريباً من حيث تُستخدم قدر الإمكان، ارفع فقط عند الضرورة، واستخدم متجر عام فقط للاهتمامات الشاملة الحقيقية."
    } as LocalizedContent<string>,
    date: "Aug 15, 2023",
    readTime: "6 min read",
    tags: ["Architecture", "React"],
    author: NAME,
    source: "Dev.to",
    sourceUrl: "https://dev.to",
  },
  {
    id: 4,
    title: {
      en: "Mastering TypeScript Generics for API Responses",
      ar: "إتقان TypeScript Generics لاستجابات API"
    } as LocalizedContent<string>,
    excerpt: {
      en: "Stop using 'any'. Learn how to strictly type your API layer to catch errors at compile time rather than runtime.",
      ar: "توقف عن استخدام 'any'. تعلم كيفية كتابة طبقة API بدقة لالتقاط الأخطاء في وقت التجميع بدلاً من وقت التشغيل."
    } as LocalizedContent<string>,
    content: {
      en: "The 'any' type is TypeScript's escape hatch, and every time you use it, you forfeit the compiler's ability to protect you. Nowhere is this more costly than at API boundaries, where the shape of data coming over the wire is unknowable at compile time — unless you are explicit about it.\n\nThe solution is a generic wrapper type. Define a Result<T> that wraps both success and error shapes. Every API call returns Result<T>, and your UI code is forced to handle both branches.\n\nPair this with Zod for runtime validation. Zod schemas can infer their TypeScript type automatically, giving you both compile-time safety and runtime validation from a single source of truth. When the API contract changes, update the Zod schema and TypeScript will show you every place in your codebase that breaks.",
      ar: "نوع 'any' هو مخرج الطوارئ في TypeScript، وفي كل مرة تستخدمه، تتنازل عن قدرة المترجم على حمايتك. لا يوجد مكان أكثر تكلفة من حدود API، حيث شكل البيانات القادمة عبر السلك غير معروف في وقت التجميع — إلا إذا كنت صريحاً حول ذلك.\n\nالحل هو نوع مُغلف عام. حدد Result<T> يُغلف أشكال النجاح والخطأ. كل استدعاء API يُرجع Result<T>، وكود واجهة المستخدم مجبر على التعامل مع كلا الفرعين.\n\nاقرن هذا مع Zod للتحقق في وقت التشغيل. مخططات Zod يمكنها استنتاج نوع TypeScript تلقائياً، مما يمنحك أماناً في وقت التجميع والتحقق في وقت التشغيل من مصدر حقيقة واحد. عندما يتغير عقد API، حدث مخطط Zod وسيُظهر لك TypeScript كل مكان في قاعدة الكود ينكسر."
    } as LocalizedContent<string>,
    date: "Jul 02, 2023",
    readTime: "10 min read",
    tags: ["TypeScript", "API"],
    author: NAME,
    source: "Medium",
    sourceUrl: "https://medium.com",
  },
  {
    id: 5,
    title: {
      en: "ASP.NET Core Performance Tuning: From 200ms to 20ms",
      ar: "ضبط أداء ASP.NET Core: من 200ms إلى 20ms"
    } as LocalizedContent<string>,
    excerpt: {
      en: "A practical walkthrough of the profiling and optimisation techniques that cut our API response times by 90%.",
      ar: "دليل عملي لتقنيات التحليل والتحسين التي قللت أوقات استجابة API بنسبة 90%."
    } as LocalizedContent<string>,
    content: {
      en: "Performance problems in .NET APIs rarely come from the framework itself — they come from how you use it. Our journey from 200ms average response times to 20ms involved three main areas.\n\nFirst, N+1 queries. Using Entity Framework without explicit Include calls causes the ORM to issue a separate SELECT for every related entity. Switching to eager loading and compiled queries dropped our database round-trips from 47 to 3 per request.\n\nSecond, synchronous code on async paths. A single blocking .Result call can starve the thread pool under load. An end-to-end async audit found six offenders that were quietly causing thread starvation under concurrent traffic.\n\nThird, output caching. ASP.NET Core 7 introduced a first-class output cache middleware. For endpoints serving mostly-static data, caching the full response for 30 seconds eliminated the database entirely for 90% of reads.",
      ar: "مشاكل الأداء في .NET APIs نادراً ما تأتي من الإطار نفسه — تأتي من كيفية استخدامك له. رحلتنا من متوسط أوقات الاستجابة 200ms إلى 20ms شملت ثلاث مناطق رئيسية.\n\nأولاً، استعلامات N+1. استخدام Entity Framework بدون استدعاءات Include صريحة يجعل ORM يصدر SELECT منفصل لكل كيان مرتبط. التبديل إلى التحميل المتحمس والاستعلامات المترجمة قلل رحلات قاعدة البيانات من 47 إلى 3 لكل طلب.\n\nثانياً، الكود المتزامن على مسارات غير متزامنة. استدعاء .Result واحد مانع يمكن أن يجوع مجموعة الخيوط تحت الحمل. مراجعة غير متزامنة شاملة وجدت ستة مخالفين كانوا يسببون بهدوء جوع الخيوط تحت حركة المرور المتزامنة.\n\nثالثاً، تخزين الإخراج المؤقت. ASP.NET Core 7 قدم middleware تخزين إخراج مؤقت من الدرجة الأولى. للنقاط النهائية التي تخدم بيانات ثابتة في الغالب، تخزين الاستجابة الكاملة لـ 30 ثانية ألغى قاعدة البيانات تماماً لـ 90% من القراءات."
    } as LocalizedContent<string>,
    date: "Jun 10, 2023",
    readTime: "9 min read",
    tags: ["ASP.NET", "Performance"],
    author: NAME,
    source: "Dev.to",
    sourceUrl: "https://dev.to",
  },
  {
    id: 6,
    title: {
      en: "Angular Signals: The End of Zone.js?",
      ar: "Angular Signals: نهاية Zone.js؟"
    } as LocalizedContent<string>,
    excerpt: {
      en: "How Angular's new reactive primitive changes change detection and what it means for your existing codebase.",
      ar: "كيف تغير بدائية Angular التفاعلية الجديدة اكتشاف التغيير وما يعنيه ذلك لقاعدة الكود الموجودة."
    } as LocalizedContent<string>,
    content: {
      en: "Zone.js has been Angular's secret engine for change detection since version 2 — and also its most misunderstood performance pitfall. Every asynchronous operation, however unrelated to the UI, triggered a full application check.\n\nSignals introduce a fine-grained reactivity model. A signal is a wrapper around a value that tracks who reads it. When the value changes, only the views that read that signal are re-evaluated. No zone patching, no full-tree traversal.\n\nFor new applications, the migration path is clear: replace BehaviorSubjects with signals, use computed() for derived state, and effect() for side effects. For existing codebases, Angular's compatibility layer lets you mix both models during a gradual migration — you don't need a big-bang rewrite.",
      ar: "Zone.js كان محرك Angular السري لاكتشاف التغيير منذ الإصدار 2 — وأيضاً أكثر مزالق الأداء سوء فهماً. كل عملية غير متزامنة، مهما كانت غير مرتبطة بواجهة المستخدم، أثارت فحص تطبيق كامل.\n\nSignals تقدم نموذج تفاعلية دقيق الحبيبات. الإشارة هي مُغلف حول قيمة يتتبع من يقرأها. عندما تتغير القيمة، فقط العروض التي تقرأ تلك الإشارة يُعاد تقييمها. لا ترقيع منطقة، لا اجتياز شجرة كامل.\n\nللتطبيقات الجديدة، مسار الهجرة واضح: استبدل BehaviorSubjects بالإشارات، استخدم computed() للحالة المشتقة، و effect() للتأثيرات الجانبية. لقواعد الكود الموجودة، طبقة التوافق في Angular تتيح لك خلط كلا النموذجين أثناء هجرة تدريجية — لا تحتاج إعادة كتابة انفجار كبير."
    } as LocalizedContent<string>,
    date: "May 05, 2023",
    readTime: "7 min read",
    tags: ["Angular", "Architecture"],
    author: NAME,
    source: "Medium",
    sourceUrl: "https://medium.com",
  },
  {
    id: 7,
    title: {
      en: "SQL Query Optimisation: Index Strategies That Actually Work",
      ar: "تحسين استعلامات SQL: استراتيجيات الفهرسة التي تعمل فعلاً"
    } as LocalizedContent<string>,
    excerpt: {
      en: "Moving beyond 'just add an index' to understand composite indexes, covering indexes, and when not to index.",
      ar: "تجاوز 'فقط أضف فهرس' لفهم الفهارس المركبة والفهارس المغطية ومتى لا تفهرس."
    } as LocalizedContent<string>,
    content: {
      en: "The most common piece of database advice is 'add an index to that column' — and it is often correct, but for the wrong reasons. Understanding why an index helps (or hurts) is what separates good from great SQL.\n\nA B-tree index makes equality and range lookups O(log n) instead of O(n). But the benefit evaporates if the query's selectivity is low (e.g. a boolean column) or if the table is so small that a sequential scan is faster anyway.\n\nComposite indexes are ordered: an index on (status, created_at) can satisfy queries filtering on status alone, or on both status and created_at — but NOT on created_at alone. The column order in a composite index must match the most common query patterns.\n\nCovering indexes take this further: include all columns the query needs in the index itself, so the database never touches the table at all. For read-heavy endpoints, a well-placed covering index can eliminate 100% of the I/O cost.",
      ar: "أكثر نصائح قاعدة البيانات شيوعاً هي 'أضف فهرس لذلك العمود' — وغالباً ما تكون صحيحة، لكن لأسباب خاطئة. فهم لماذا يساعد الفهرس (أو يضر) هو ما يفصل SQL الجيد عن العظيم.\n\nفهرس B-tree يجعل البحث بالمساواة والنطاق O(log n) بدلاً من O(n). لكن الفائدة تتبخر إذا كانت انتقائية الاستعلام منخفضة (مثل عمود منطقي) أو إذا كان الجدول صغيراً جداً بحيث يكون المسح المتسلسل أسرع على أي حال.\n\nالفهارس المركبة مرتبة: فهرس على (status, created_at) يمكن أن يلبي الاستعلامات التي تصفي على status وحده، أو على كل من status و created_at — لكن ليس على created_at وحده. ترتيب الأعمدة في فهرس مركب يجب أن يطابق أنماط الاستعلام الأكثر شيوعاً.\n\nالفهارس المغطية تأخذ هذا أبعد: تشمل كل الأعمدة التي يحتاجها الاستعلام في الفهرس نفسه، لذا قاعدة البيانات لا تلمس الجدول على الإطلاق. للنقاط النهائية كثيفة القراءة، فهرس مغطي موضوع جيداً يمكن أن يلغي 100% من تكلفة I/O."
    } as LocalizedContent<string>,
    date: "Mar 22, 2023",
    readTime: "11 min read",
    tags: ["SQL", "Performance"],
    author: NAME,
    source: "Dev.to",
    sourceUrl: "https://dev.to",
  },
  {
    id: 8,
    title: {
      en: "Designing Dark Mode Without the Flicker",
      ar: "تصميم الوضع المظلم بدون الوميض"
    } as LocalizedContent<string>,
    excerpt: {
      en: "The technical details behind a flicker-free, SSR-compatible dark mode implementation that respects system preference.",
      ar: "التفاصيل التقنية وراء تنفيذ الوضع المظلم الخالي من الوميض والمتوافق مع SSR الذي يحترم تفضيل النظام."
    } as LocalizedContent<string>,
    content: {
      en: "Dark mode sounds simple until you hit the dreaded flash of incorrect theme (FOIT) — the split-second where the page renders in light mode before JavaScript kicks in and switches to dark. Users hate it.\n\nThe fix is a blocking script in the document <head> that reads localStorage and sets the correct class on <html> before any paint occurs. This script must be render-blocking — async or defer will not work here.\n\nFor CSS, use a single custom property (--background, --foreground, etc.) for every colour. The dark class on html overrides these properties. No duplication, no specificity battles, and the browser handles the transition automatically.\n\nFinally, respect the system preference with prefers-color-scheme while still allowing an explicit user override. A three-state toggle (light / dark / system) stored in localStorage is the gold standard.",
      ar: "الوضع المظلم يبدو بسيطاً حتى تصطدم بوميض الموضوع الخاطئ المرعب (FOIT) — الجزء من الثانية حيث تُعرض الصفحة في الوضع الفاتح قبل أن تبدأ JavaScript وتتبديل إلى المظلم. المستخدمون يكرهونه.\n\nالإصلاح هو نص مانع في <head> الوثيقة يقرأ localStorage ويضع الفئة الصحيحة على <html> قبل حدوث أي رسم. هذا النص يجب أن يكون مانع للعرض — async أو defer لن يعمل هنا.\n\nلـ CSS، استخدم خاصية مخصصة واحدة (--background, --foreground, إلخ) لكل لون. فئة dark على html تتجاوز هذه الخصائص. لا تكرار، لا معارك خصوصية، والمتصفح يتعامل مع الانتقال تلقائياً.\n\nأخيراً، احترم تفضيل النظام مع prefers-color-scheme بينما لا تزال تسمح بتجاوز صريح للمستخدم. مفتاح ثلاثي الحالات (فاتح / مظلم / نظام) مخزن في localStorage هو المعيار الذهبي."
    } as LocalizedContent<string>,
    date: "Feb 14, 2023",
    readTime: "6 min read",
    tags: ["CSS", "UX"],
    author: NAME,
    source: "Medium",
    sourceUrl: "https://medium.com",
  },
];
