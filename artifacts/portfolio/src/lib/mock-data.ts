export const PERSONAL_INFO = {
  name: "M.Said",
  titles: [
    "Full Stack Developer",
    "UI/UX Enthusiast",
    "Open Source Contributor",
    "Problem Solver"
  ],
  bio: "I build exceptional and accessible digital experiences for the web. Currently focused on building accessible, human-centered products.",
  shortBio: "Passionate about creating elegant solutions to complex problems.",
  email: "hello@alexdev.io",
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },
  stats: [
    { label: "Years Experience", value: 5 },
    { label: "Projects Completed", value: 42 },
    { label: "Code Commits", value: "1.3k" },
  ]
};

export const SKILLS = [
  { name: "ASP.NET", iconKey: "asp" },
  { name: "Angular", iconKey: "angular" },
  { name: "SQL", iconKey: "sql" },
  { name: "JavaScript", iconKey: "js" },
  { name: "HTML5", iconKey: "html" },
  { name: "CSS3", iconKey: "css" },
];

export const SERVICES = [
  {
    title: "Full Stack Development",
    description: "End-to-end application development using modern technologies and best practices.",
  },
  {
    title: "Cloud Architecture",
    description: "Designing scalable cloud solutions for enterprise applications.",
  },
  {
    title: "API Development",
    description: "Building robust and secure REST and GraphQL APIs.",
  },
  {
    title: "Database Design",
    description: "Optimized database schemas and query optimization for performance.",
  },
];

export const EDUCATION = [
  {
    id: 1,
    institution: "Tech University",
    degree: "Master of Science in Computer Science",
    year: "2019 - 2021",
    description: "Specialized in distributed systems and human-computer interaction. Graduated with Honors.",
    skills: ["Distributed Systems", "HCI", "Machine Learning Basic"],
    icon: "graduation-cap"
  },
  {
    id: 2,
    institution: "State College",
    degree: "Bachelor of Science in Software Engineering",
    year: "2015 - 2019",
    description: "Foundation in algorithms, data structures, and software design patterns. Led the university coding club.",
    skills: ["Algorithms", "Java", "C++", "Database Design"],
    icon: "book"
  },
  {
    id: 3,
    institution: "Frontend Masters",
    degree: "Advanced Web Development Bootcamp",
    year: "2018",
    description: "Intensive program focusing on modern JavaScript frameworks and responsive design.",
    skills: ["React", "CSS Grid", "Web Performance"],
    icon: "code"
  }
];

export const PROJECTS = [
  {
    id: 1,
    slug: "nexus-dashboard",
    title: "Nexus Dashboard",
    description: "A high-performance analytics dashboard for SaaS companies to track user engagement and revenue metrics in real-time.",
    longDescription: "Nexus Dashboard is a full-stack analytics platform designed to give SaaS teams real-time visibility into their most critical metrics. Built with React and TypeScript on the frontend and a Node.js API layer, it features live WebSocket data feeds, customizable widget layouts, and a powerful query builder. The dashboard handles millions of daily events and delivers sub-100ms query response times through intelligent caching and optimized PostgreSQL views.",
    tech: ["React", "TypeScript", "Tailwind", "Recharts"],
    categories: ["FullStack", "SaaS", "Personal Project"],
    status: "Completed",
    year: "2023-2024",
    phase: "Production",
    type: "OpenSource",
    githubUrl: "#",
    liveUrl: "#",
    image: "project-1.png",
    gallery: ["project-1.png", "project-2.png", "project-3.png"],
    featured: true,
    badge: "Trending",
    likes: 24,
    views: 187,
    comments: 8,
  },
  {
    id: 2,
    slug: "aura-ai-chat",
    title: "Aura AI Chat",
    description: "Intelligent conversational interface with context-awareness and seamless integration with multiple LLM providers.",
    longDescription: "Aura AI Chat is a next-generation conversational UI that brings together multiple large language model providers under a unified, beautifully designed interface. Users can switch between GPT-4, Claude, and Gemini mid-conversation while maintaining full context. The app supports streaming responses, conversation branching, custom system prompts, and persistent chat history backed by Prisma and PostgreSQL. Framer Motion powers smooth animations and transitions throughout.",
    tech: ["Next.js", "OpenAI", "Prisma", "Framer Motion"],
    categories: ["FullStack", "AI", "Personal Project"],
    status: "Completed",
    year: "2024",
    phase: "Production",
    type: "OpenSource",
    githubUrl: "#",
    liveUrl: "#",
    image: "project-2.png",
    gallery: ["project-2.png", "project-1.png", "project-3.png"],
    featured: true,
    badge: "Featured",
    likes: 51,
    views: 312,
    comments: 14,
  },
  {
    id: 3,
    slug: "flux-design-system",
    title: "Flux Design System",
    description: "A comprehensive, accessible component library built for modern React applications with full TypeScript support.",
    longDescription: "Flux is a production-ready design system featuring 60+ accessible components built on Radix UI primitives. Each component is fully typed, theme-aware (supporting light/dark/custom palettes), and tested across browsers. The Figma kit mirrors the code components 1:1, enabling seamless designer-developer handoff. Flux powers 3 internal products and is open-sourced under MIT.",
    tech: ["React", "TypeScript", "Storybook", "Radix UI"],
    categories: ["Frontend", "OpenSource", "Personal Project"],
    status: "In Progress",
    year: "2024",
    phase: "Beta",
    type: "OpenSource",
    githubUrl: "#",
    liveUrl: "#",
    image: "project-3.png",
    gallery: ["project-3.png", "project-1.png", "project-2.png"],
    featured: true,
    badge: "Latest",
    likes: 33,
    views: 220,
    comments: 7,
  },
  {
    id: 4,
    slug: "echo-cms",
    title: "Echo CMS",
    description: "A headless content management system with a visual block editor, real-time collaboration, and a flexible content API.",
    longDescription: "Echo CMS is a developer-first headless CMS that combines the flexibility of a structured content API with the ease of a visual block-based editor. Teams can collaborate in real-time on content using Yjs-powered CRDT sync. The content API supports REST and GraphQL with automatic schema generation from your content models. Plugins extend the editor with custom blocks and field types.",
    tech: ["Node.js", "GraphQL", "Yjs", "MongoDB"],
    categories: ["Backend", "SaaS"],
    status: "In Progress",
    year: "2023",
    phase: "Beta",
    type: "Commercial",
    githubUrl: "#",
    liveUrl: "#",
    image: "project-1.png",
    gallery: ["project-1.png"],
    featured: false,
    badge: null,
    likes: 11,
    views: 98,
    comments: 3,
  },
  {
    id: 5,
    slug: "orbit-tasks",
    title: "Orbit Tasks",
    description: "A minimalist, keyboard-first task manager inspired by GTD methodology with natural language date parsing.",
    longDescription: "Orbit Tasks is a distraction-free productivity app built around the Getting Things Done methodology. Tasks are captured with a lightning-fast command palette and scheduled using natural language (e.g. 'review report next Monday 9am'). Projects and areas give structure while a frictionless daily review keeps things moving. PWA support means it works offline and installs on any device.",
    tech: ["React", "Zustand", "Dexie.js", "PWA"],
    categories: ["Frontend", "Personal Project"],
    status: "Completed",
    year: "2022",
    phase: "Production",
    type: "OpenSource",
    githubUrl: "#",
    liveUrl: "#",
    image: "project-2.png",
    gallery: ["project-2.png"],
    featured: false,
    badge: null,
    likes: 19,
    views: 154,
    comments: 5,
  },
];

export const NOTIFICATIONS = [
  {
    id: 1,
    type: "like",
    message: "Someone liked your Nexus Dashboard project",
    time: "2m ago",
    read: false,
  },
  {
    id: 2,
    type: "message",
    message: "New contact form submission from Alex",
    time: "1h ago",
    read: false,
  },
  {
    id: 3,
    type: "star",
    message: "Flux Design System was starred on GitHub",
    time: "3h ago",
    read: false,
  },
  {
    id: 4,
    type: "view",
    message: "Your portfolio had 24 views today",
    time: "1d ago",
    read: true,
  },
  {
    id: 5,
    type: "info",
    message: "Your portfolio was visited 50 times today",
    time: "2d ago",
    read: true,
  },
];

export const EXPERIENCE = [
  {
    id: 1,
    title: "Full Stack Developer",
    company: "Community Cars | Erra Soft",
    tags: ["ERRA SOFT", "CAIRO"],
    period: "11/2025",
    isNew: true,
  },
  {
    id: 2,
    title: "Full Stack Developer",
    company: "Vengo Roll | WE3ds Company",
    tags: ["WE3DS", "TANTA"],
    period: "7/2024",
    isNew: false,
  },
  {
    id: 3,
    title: "Frontend Developer",
    company: "Freelance Projects",
    tags: ["REMOTE"],
    period: "1/2024",
    isNew: false,
  },
  {
    id: 4,
    title: "Junior .NET Developer",
    company: "Startup Hub | Cairo",
    tags: ["CAIRO"],
    period: "6/2023",
    isNew: false,
  },
];

export const REFERENCES = [
  {
    id: 1,
    name: "Ahmed Kamal",
    title: "CTO at Erra Soft",
    text: "M.Said is one of the most dedicated developers I've had the pleasure of working with. His ability to architect scalable solutions while maintaining clean, readable code is exceptional.",
    avatar: "AK",
  },
  {
    id: 2,
    name: "Omar Hassan",
    title: "Project Manager at WE3ds",
    text: "Working with Said was a fantastic experience. He delivered every milestone on time and consistently brought creative solutions to challenging problems.",
    avatar: "OH",
  },
  {
    id: 3,
    name: "Nada Mostafa",
    title: "Lead Designer at WE3ds",
    text: "Said has a rare talent for bridging the gap between design and engineering. He translated our Figma designs to pixel-perfect, animated components with zero back-and-forth.",
    avatar: "NM",
  },
  {
    id: 4,
    name: "Youssef Ibrahim",
    title: "Senior Engineer at Erra Soft",
    text: "Said's code reviews are thorough and constructive. He pushed the whole team to write better, more maintainable code and always led by example.",
    avatar: "YI",
  },
];

export const BRANDS = [
  { name: "Erra Soft", abbr: "ES" },
  { name: "WE3ds", abbr: "W3" },
  { name: "Community Cars", abbr: "CC" },
  { name: "Vengo Roll", abbr: "VR" },
  { name: "Angular", abbr: "NG" },
  { name: "Microsoft", abbr: "MS" },
  { name: "ASP.NET", abbr: "AN" },
  { name: "SQL Server", abbr: "SQ" },
];

export const ALL_TECH_TAGS = Array.from(
  new Set(PROJECTS.flatMap(p => p.tech))
).sort();

export const PROJECT_COMMENTS: Record<number, Array<{
  id: number;
  author: string;
  avatar: string;
  time: string;
  text: string;
  likes: number;
  replies: Array<{ id: number; author: string; avatar: string; time: string; text: string; likes: number }>;
}>> = {
  1: [
    {
      id: 1,
      author: "Alex Johnson",
      avatar: "AJ",
      time: "2 days ago",
      text: "This is an impressive project! The real-time data feeds are incredibly smooth. How did you handle the WebSocket reconnection logic?",
      likes: 12,
      replies: [
        { id: 11, author: "M.Said", avatar: "MS", time: "1 day ago", text: "Thanks! I used exponential backoff with a max retry of 5 attempts. If all fail, it falls back to polling every 30 seconds.", likes: 5 },
        { id: 12, author: "Sara Kim", avatar: "SK", time: "1 day ago", text: "That's a solid approach. Did you consider using a library like socket.io for that?", likes: 2 },
      ],
    },
    {
      id: 2,
      author: "David Chen",
      avatar: "DC",
      time: "5 days ago",
      text: "Love the UI! The customizable widget layouts remind me of Grafana but way cleaner. Is the drag-and-drop built from scratch?",
      likes: 8,
      replies: [
        { id: 21, author: "M.Said", avatar: "MS", time: "4 days ago", text: "I used react-grid-layout under the hood. It handles the drag/resize logic perfectly.", likes: 3 },
      ],
    },
    {
      id: 3,
      author: "Priya Sharma",
      avatar: "PS",
      time: "1 week ago",
      text: "Just starred the repo. The query builder is especially impressive — very intuitive for non-technical users.",
      likes: 15,
      replies: [],
    },
  ],
  2: [
    {
      id: 1,
      author: "Tom Baker",
      avatar: "TB",
      time: "3 days ago",
      text: "The multi-provider switching mid-conversation is a killer feature. Have you thought about adding Mistral or Llama support?",
      likes: 20,
      replies: [
        { id: 11, author: "M.Said", avatar: "MS", time: "2 days ago", text: "Yes! Mistral is on the roadmap. The abstraction layer makes it easy to add new providers.", likes: 7 },
      ],
    },
    {
      id: 2,
      author: "Emma Wilson",
      avatar: "EW",
      time: "1 week ago",
      text: "The streaming responses feel so natural. I'm curious about your approach to handling partial JSON from the stream.",
      likes: 9,
      replies: [],
    },
  ],
  3: [
    {
      id: 1,
      author: "James Lee",
      avatar: "JL",
      time: "1 day ago",
      text: "60+ components and all accessible? That's incredible work. Are you planning to publish this to npm?",
      likes: 18,
      replies: [
        { id: 11, author: "M.Said", avatar: "MS", time: "12 hours ago", text: "Working on it! The npm package is in progress, should be ready next month.", likes: 6 },
      ],
    },
  ],
};

export const BLOG_COMMENTS: Record<number, Array<{
  id: number; author: string; avatar: string; time: string; text: string;
  likes: number;
  replies: Array<{ id: number; author: string; avatar: string; time: string; text: string; likes: number }>;
}>> = {
  1: [
    {
      id: 1, author: "Alex Johnson", avatar: "AJ", time: "3 days ago",
      text: "Really well explained! The cva pattern for variants is something I've been looking for. Do you have a GitHub repo with examples?",
      likes: 11,
      replies: [
        { id: 11, author: "M.Said", avatar: "MS", time: "2 days ago", text: "Thanks! The full example is in the open-source UI kit repo — link is in the article footer.", likes: 4 },
      ],
    },
    {
      id: 2, author: "Sara Kim", avatar: "SK", time: "1 week ago",
      text: "The section on Radix UI primitives saved me hours of debugging focus traps. Bookmarked!",
      likes: 8, replies: [],
    },
  ],
  2: [
    {
      id: 1, author: "David Chen", avatar: "DC", time: "2 days ago",
      text: "The WAAPI + Framer Motion hybrid approach is exactly what I needed for our product's onboarding flow. Great insight!",
      likes: 14,
      replies: [
        { id: 11, author: "M.Said", avatar: "MS", time: "1 day ago", text: "Glad it helped! The key is to let Framer handle state-driven transitions and WAAPI for scroll-linked stuff.", likes: 6 },
      ],
    },
    {
      id: 2, author: "Priya Sharma", avatar: "PS", time: "4 days ago",
      text: "I never considered the compositor thread distinction before. This completely changed how I think about animation budgets.",
      likes: 9, replies: [],
    },
  ],
  3: [
    {
      id: 1, author: "Tom Baker", avatar: "TB", time: "5 days ago",
      text: "We migrated from Redux to Zustand + TanStack Query last quarter and it cut our bundle by 18kb. Couldn't agree more!",
      likes: 17,
      replies: [
        { id: 11, author: "M.Said", avatar: "MS", time: "4 days ago", text: "That's a fantastic result! 18kb is huge for mobile users. Did you notice a perf improvement too?", likes: 5 },
        { id: 12, author: "Tom Baker", avatar: "TB", time: "3 days ago", text: "Yes — TTI dropped by about 200ms on mid-range Android devices.", likes: 3 },
      ],
    },
  ],
  4: [
    {
      id: 1, author: "Emma Wilson", avatar: "EW", time: "1 day ago",
      text: "The Zod + inferred type pattern is exactly the kind of thing I wish I had learned 2 years ago. No more 'as unknown as MyType' hacks!",
      likes: 21,
      replies: [
        { id: 11, author: "M.Said", avatar: "MS", time: "20 hours ago", text: "Ha! We've all been there. Zod's z.infer<typeof schema> is genuinely transformative.", likes: 8 },
      ],
    },
  ],
  5: [
    {
      id: 1, author: "James Lee", avatar: "JL", time: "6 days ago",
      text: "The compiled queries tip is gold. I was running the same LINQ expression 500 times per request without knowing.",
      likes: 13, replies: [],
    },
  ],
  6: [
    {
      id: 1, author: "Alex Johnson", avatar: "AJ", time: "2 weeks ago",
      text: "Been following Angular Signals since the RFC stage. Your explanation of the compatibility layer is the clearest I've read.",
      likes: 19,
      replies: [
        { id: 11, author: "M.Said", avatar: "MS", time: "12 days ago", text: "Thanks! The migration guide in the Angular docs is also pretty solid now that the API is stable.", likes: 7 },
      ],
    },
  ],
  7: [
    {
      id: 1, author: "David Chen", avatar: "DC", time: "3 days ago",
      text: "The column-order rule for composite indexes tripped me up for months. This explanation finally clicked for me.",
      likes: 16, replies: [],
    },
  ],
  8: [
    {
      id: 1, author: "Priya Sharma", avatar: "PS", time: "1 week ago",
      text: "The blocking script approach in <head> is the only correct solution I've seen documented clearly. Most tutorials skip this detail!",
      likes: 24,
      replies: [
        { id: 11, author: "M.Said", avatar: "MS", time: "6 days ago", text: "Exactly — the 'async' attribute on that script breaks everything. It has to block.", likes: 9 },
      ],
    },
  ],
};

export const BLOG_POSTS = [
  {
    id: 1,
    title: "Building Resilient UI Components with React and Tailwind",
    excerpt: "Discover patterns for creating highly reusable and accessible components that scale across large applications.",
    content: "When building UI component libraries at scale, the two most common failure modes are tight coupling and inconsistent styling. React combined with Tailwind CSS offers a compelling answer to both.\n\nThe first principle is composability. A resilient component should do one thing well and expose a clean API surface. Instead of a mega-component that accepts 40 props, decompose into a hierarchy: a Card that wraps CardHeader, CardBody, and CardFooter. Each can be overridden independently.\n\nThe second principle is variant-driven design. Use class-variance-authority (cva) to encode your design decisions into typed variants. This makes it impossible to pass an invalid combination — TypeScript catches it at compile time rather than at runtime in production.\n\nFinally, accessibility cannot be bolted on later. Use Radix UI primitives as a foundation; they handle keyboard navigation, ARIA roles, and focus management so you can focus on visual styling.",
    date: "Oct 12, 2023",
    readTime: "5 min read",
    tags: ["React", "CSS"],
    author: "M.Said",
    source: "Dev.to",
    sourceUrl: "https://dev.to",
  },
  {
    id: 2,
    title: "The Future of Web Animation: Beyond CSS Transitions",
    excerpt: "Exploring the capabilities of Framer Motion and WAAPI to create fluid, physics-based interfaces that delight users.",
    content: "CSS transitions have served us well for a decade, but they have a hard ceiling. You cannot easily interrupt them mid-flight, orchestrate sequences across components, or apply physics-based easing.\n\nFramer Motion solves the orchestration problem with its AnimatePresence and variants API. You define a component's hidden, visible, and exit states declaratively, and the library figures out how to animate between them — even when components unmount from the DOM.\n\nThe Web Animations API (WAAPI) is the browser-native counterpart. It runs on the compositor thread, meaning animations won't be blocked by JavaScript work on the main thread. For performance-critical animations (scroll-linked, canvas-based), WAAPI is the right choice.\n\nThe best approach is hybrid: use Framer Motion for interactive UI choreography and WAAPI for high-frequency, performance-sensitive effects.",
    date: "Sep 28, 2023",
    readTime: "8 min read",
    tags: ["Animation", "UX"],
    author: "M.Said",
    source: "Medium",
    sourceUrl: "https://medium.com",
  },
  {
    id: 3,
    title: "State Management in 2024: Less is More",
    excerpt: "Why we are moving away from heavy global stores and embracing server state with tools like TanStack Query.",
    content: "The Redux era taught us a lot about predictability and debugging — but it also introduced an enormous amount of boilerplate for problems that didn't need global state at all.\n\nThe shift started when the community noticed that most 'state' is really just server data with a cache in front of it. TanStack Query (formerly React Query) crystallised this insight: it handles fetching, caching, background refetching, and stale-while-revalidate out of the box, removing the need for 80% of what people put in Redux.\n\nFor genuinely shared client state, Zustand provides a minimal, hook-based API with no boilerplate. A store is just a function that returns state and actions.\n\nThe rule of thumb for 2024: colocate state as close to where it is used as possible, lift only when necessary, and reach for a global store only for true cross-cutting concerns.",
    date: "Aug 15, 2023",
    readTime: "6 min read",
    tags: ["Architecture", "React"],
    author: "M.Said",
    source: "Dev.to",
    sourceUrl: "https://dev.to",
  },
  {
    id: 4,
    title: "Mastering TypeScript Generics for API Responses",
    excerpt: "Stop using 'any'. Learn how to strictly type your API layer to catch errors at compile time rather than runtime.",
    content: "The 'any' type is TypeScript's escape hatch, and every time you use it, you forfeit the compiler's ability to protect you. Nowhere is this more costly than at API boundaries, where the shape of data coming over the wire is unknowable at compile time — unless you are explicit about it.\n\nThe solution is a generic wrapper type. Define a Result<T> that wraps both success and error shapes. Every API call returns Result<T>, and your UI code is forced to handle both branches.\n\nPair this with Zod for runtime validation. Zod schemas can infer their TypeScript type automatically, giving you both compile-time safety and runtime validation from a single source of truth. When the API contract changes, update the Zod schema and TypeScript will show you every place in your codebase that breaks.",
    date: "Jul 02, 2023",
    readTime: "10 min read",
    tags: ["TypeScript", "API"],
    author: "M.Said",
    source: "Medium",
    sourceUrl: "https://medium.com",
  },
  {
    id: 5,
    title: "ASP.NET Core Performance Tuning: From 200ms to 20ms",
    excerpt: "A practical walkthrough of the profiling and optimisation techniques that cut our API response times by 90%.",
    content: "Performance problems in .NET APIs rarely come from the framework itself — they come from how you use it. Our journey from 200ms average response times to 20ms involved three main areas.\n\nFirst, N+1 queries. Using Entity Framework without explicit Include calls causes the ORM to issue a separate SELECT for every related entity. Switching to eager loading and compiled queries dropped our database round-trips from 47 to 3 per request.\n\nSecond, synchronous code on async paths. A single blocking .Result call can starve the thread pool under load. An end-to-end async audit found six offenders that were quietly causing thread starvation under concurrent traffic.\n\nThird, output caching. ASP.NET Core 7 introduced a first-class output cache middleware. For endpoints serving mostly-static data, caching the full response for 30 seconds eliminated the database entirely for 90% of reads.",
    date: "Jun 10, 2023",
    readTime: "9 min read",
    tags: ["ASP.NET", "Performance"],
    author: "M.Said",
    source: "Dev.to",
    sourceUrl: "https://dev.to",
  },
  {
    id: 6,
    title: "Angular Signals: The End of Zone.js?",
    excerpt: "How Angular's new reactive primitive changes change detection and what it means for your existing codebase.",
    content: "Zone.js has been Angular's secret engine for change detection since version 2 — and also its most misunderstood performance pitfall. Every asynchronous operation, however unrelated to the UI, triggered a full application check.\n\nSignals introduce a fine-grained reactivity model. A signal is a wrapper around a value that tracks who reads it. When the value changes, only the views that read that signal are re-evaluated. No zone patching, no full-tree traversal.\n\nFor new applications, the migration path is clear: replace BehaviorSubjects with signals, use computed() for derived state, and effect() for side effects. For existing codebases, Angular's compatibility layer lets you mix both models during a gradual migration — you don't need a big-bang rewrite.",
    date: "May 05, 2023",
    readTime: "7 min read",
    tags: ["Angular", "Architecture"],
    author: "M.Said",
    source: "Medium",
    sourceUrl: "https://medium.com",
  },
  {
    id: 7,
    title: "SQL Query Optimisation: Index Strategies That Actually Work",
    excerpt: "Moving beyond 'just add an index' to understand composite indexes, covering indexes, and when not to index.",
    content: "The most common piece of database advice is 'add an index to that column' — and it is often correct, but for the wrong reasons. Understanding why an index helps (or hurts) is what separates good from great SQL.\n\nA B-tree index makes equality and range lookups O(log n) instead of O(n). But the benefit evaporates if the query's selectivity is low (e.g. a boolean column) or if the table is so small that a sequential scan is faster anyway.\n\nComposite indexes are ordered: an index on (status, created_at) can satisfy queries filtering on status alone, or on both status and created_at — but NOT on created_at alone. The column order in a composite index must match the most common query patterns.\n\nCovering indexes take this further: include all columns the query needs in the index itself, so the database never touches the table at all. For read-heavy endpoints, a well-placed covering index can eliminate 100% of the I/O cost.",
    date: "Mar 22, 2023",
    readTime: "11 min read",
    tags: ["SQL", "Performance"],
    author: "M.Said",
    source: "Dev.to",
    sourceUrl: "https://dev.to",
  },
  {
    id: 8,
    title: "Designing Dark Mode Without the Flicker",
    excerpt: "The technical details behind a flicker-free, SSR-compatible dark mode implementation that respects system preference.",
    content: "Dark mode sounds simple until you hit the dreaded flash of incorrect theme (FOIT) — the split-second where the page renders in light mode before JavaScript kicks in and switches to dark. Users hate it.\n\nThe fix is a blocking script in the document <head> that reads localStorage and sets the correct class on <html> before any paint occurs. This script must be render-blocking — async or defer will not work here.\n\nFor CSS, use a single custom property (--background, --foreground, etc.) for every colour. The dark class on html overrides these properties. No duplication, no specificity battles, and the browser handles the transition automatically.\n\nFinally, respect the system preference with prefers-color-scheme while still allowing an explicit user override. A three-state toggle (light / dark / system) stored in localStorage is the gold standard.",
    date: "Feb 14, 2023",
    readTime: "6 min read",
    tags: ["CSS", "UX"],
    author: "M.Said",
    source: "Medium",
    sourceUrl: "https://medium.com",
  },
];
