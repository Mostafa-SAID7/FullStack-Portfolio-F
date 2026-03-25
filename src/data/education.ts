export type EducationCategory = 'university' | 'training' | 'certification' | 'achievement';

export const EDUCATION = [
  // ── UNIVERSITY ──────────────────────────────────────────────
  {
    id: 1,
    category: 'university' as EducationCategory,
    institution: { en: "Higher Technology Institutes (HTI)", ar: "المعاهد التكنولوجية العليا (HTI)" },
    degree: { en: "Bachelor's Degree — Computer Science", ar: "بكالوريوس علوم الحاسوب" },
    year: "2021",
    description: {
      en: "Focus on software engineering and web development. Relevant coursework: Software Engineering, Database Systems, Web Development, Algorithms & Data Structures.",
      ar: "تخصص في هندسة البرمجيات وتطوير الويب. المقررات: هندسة البرمجيات، قواعد البيانات، تطوير الويب، الخوارزميات وهياكل البيانات."
    },
    skills: {
      en: ["Software Engineering", "Database Systems", "Web Development", "Algorithms", "Data Structures"],
      ar: ["هندسة البرمجيات", "قواعد البيانات", "تطوير الويب", "الخوارزميات", "هياكل البيانات"]
    },
    icon: "graduation-cap",
    cvImage: '/education/university/hti-degree.jpg',
  },

  // ── CERTIFICATIONS ───────────────────────────────────────────
  {
    id: 2,
    category: 'certification' as EducationCategory,
    institution: { en: "Erra Soft", ar: "إيرا سوفت" },
    degree: { en: "Full Stack Developer Certificate", ar: "شهادة مطور ويب متكامل" },
    year: "2026",
    description: {
      en: "Full-stack development certificate covering Angular, ASP.NET Core, RESTful APIs, and cloud-ready architecture.",
      ar: "شهادة تطوير متكامل تغطي Angular وASP.NET Core وRESTful APIs والبنية السحابية."
    },
    skills: {
      en: ["Angular", "ASP.NET Core", "REST APIs", "Clean Architecture"],
      ar: ["Angular", "ASP.NET Core", "REST APIs", "البنية النظيفة"]
    },
    icon: "award",
    cvImage: '/education/certification/cert-erra-soft-fullstack.png',
  },
  {
    id: 3,
    category: 'certification' as EducationCategory,
    institution: { en: "M3aaraf", ar: "معارف" },
    degree: { en: "Angular Developer Certificate", ar: "شهادة مطور Angular" },
    year: "2022",
    description: {
      en: "Comprehensive Angular development certificate covering components, services, routing, RxJS, and state management.",
      ar: "شهادة تطوير Angular شاملة تغطي المكونات والخدمات والتوجيه وRxJS وإدارة الحالة."
    },
    skills: {
      en: ["Angular", "RxJS", "TypeScript", "State Management", "Routing"],
      ar: ["Angular", "RxJS", "TypeScript", "إدارة الحالة", "التوجيه"]
    },
    icon: "award",
    cvImage: '/education/certification/cert-angular-m3aaraf.jpg',
  },
  {
    id: 4,
    category: 'certification' as EducationCategory,
    institution: { en: "Senior Steps", ar: "Senior Steps" },
    degree: { en: "UI / Frontend Developer Certificate", ar: "شهادة مطور واجهة المستخدم" },
    year: "2021",
    description: {
      en: "Frontend development certificate covering HTML5, CSS3, JavaScript ES6+, responsive design, and modern UI frameworks.",
      ar: "شهادة تطوير الواجهة الأمامية تغطي HTML5 وCSS3 وJavaScript ES6+ والتصميم المتجاوب."
    },
    skills: {
      en: ["HTML5", "CSS3", "JavaScript ES6+", "Responsive Design", "React"],
      ar: ["HTML5", "CSS3", "JavaScript ES6+", "التصميم المتجاوب", "React"]
    },
    icon: "code",
    cvImage: '/education/certification/cert-senior-steps-ui.jpg',
  },
  {
    id: 5,
    category: 'certification' as EducationCategory,
    institution: { en: "IT Sharks", ar: "IT Sharks" },
    degree: { en: "React Developer Certificate", ar: "شهادة مطور React" },
    year: "2025",
    description: {
      en: "React development certificate covering hooks, context, performance optimization, and modern React patterns.",
      ar: "شهادة تطوير React تغطي الـ hooks والـ context وتحسين الأداء وأنماط React الحديثة."
    },
    skills: {
      en: ["React", "Hooks", "Context API", "Performance", "TypeScript"],
      ar: ["React", "Hooks", "Context API", "الأداء", "TypeScript"]
    },
    icon: "code",
    cvImage: '/education/certification/cert-it-sharks-react.png',
  },
  {
    id: 6,
    category: 'certification' as EducationCategory,
    institution: { en: "Tera Courses", ar: "Tera Courses" },
    degree: { en: "React Developer Certificate", ar: "شهادة مطور React" },
    year: "2025",
    description: {
      en: "Comprehensive React certificate covering component architecture, state management, and modern tooling.",
      ar: "شهادة React شاملة تغطي بنية المكونات وإدارة الحالة والأدوات الحديثة."
    },
    skills: {
      en: ["React", "Redux", "Vite", "Testing", "TypeScript"],
      ar: ["React", "Redux", "Vite", "الاختبار", "TypeScript"]
    },
    icon: "code",
    cvImage: '/education/certification/cert-teracourses-react.png',
  },
  {
    id: 7,
    category: 'certification' as EducationCategory,
    institution: { en: "freeCodeCamp", ar: "freeCodeCamp" },
    degree: { en: "JavaScript Algorithms & Data Structures", ar: "شهادة خوارزميات JavaScript وهياكل البيانات" },
    year: "2022",
    description: {
      en: "Certification covering JavaScript fundamentals, ES6+, algorithms, data structures, and functional programming.",
      ar: "شهادة تغطي أساسيات JavaScript وES6+ والخوارزميات وهياكل البيانات والبرمجة الوظيفية."
    },
    skills: {
      en: ["JavaScript", "ES6+", "Algorithms", "Data Structures", "Functional Programming"],
      ar: ["JavaScript", "ES6+", "الخوارزميات", "هياكل البيانات", "البرمجة الوظيفية"]
    },
    icon: "code",
    cvImage: '/education/certification/cert-freecodecamp-js.png',
  },
  {
    id: 8,
    category: 'certification' as EducationCategory,
    institution: { en: "TeraCourses", ar: "TeraCourses" },
    degree: { en: "AngularJS Framework", ar: "إطار عمل AngularJS" },
    year: "2023",
    description: {
      en: "Professional AngularJS Framework certification from TeraCourses.",
      ar: "شهادة إطار عمل AngularJS المهنية من TeraCourses."
    },
    skills: {
      en: ["AngularJS", "Frontend Development", "Web Development"],
      ar: ["AngularJS", "تطوير الواجهة الأمامية", "تطوير الويب"]
    },
    icon: "award",
    cvImage: '/education/certification/cert-teracourses-angularjs.png',
  },
  {
    id: 9,
    category: 'certification' as EducationCategory,
    institution: { en: "IT Sharks", ar: "IT Sharks" },
    degree: { en: "WordPress Administration", ar: "إدارة ووردبريس" },
    year: "2023",
    description: {
      en: "Professional WordPress Administration certification from IT Sharks.",
      ar: "شهادة إدارة ووردبريس المهنية من IT Sharks."
    },
    skills: {
      en: ["WordPress", "Administration", "CMS"],
      ar: ["ووردبريس", "الإدارة", "نظام إدارة المحتوى"]
    },
    icon: "award",
    cvImage: '/education/certification/cert-itsharks-wordpress-admin.png',
  },
  {
    id: 10,
    category: 'certification' as EducationCategory,
    institution: { en: "TeraCourses", ar: "TeraCourses" },
    degree: { en: "WordPress Development", ar: "تطوير ووردبريس" },
    year: "2022",
    description: {
      en: "Professional WordPress Development certification from TeraCourses.",
      ar: "شهادة تطوير ووردبريس المهنية من TeraCourses."
    },
    skills: {
      en: ["WordPress", "PHP", "CMS"],
      ar: ["ووردبريس", "PHP", "نظام إدارة المحتوى"]
    },
    icon: "award",
    cvImage: '/education/certification/cert-teracourses-wordpress-dev.png',
  },
  {
    id: 28,
    category: 'certification' as EducationCategory,
    institution: { en: "Mahara-Tech", ar: "مهارة تك" },
    degree: { en: "Introduction to mongoDB", ar: "مقدمة في MongoDB" },
    year: "2023",
    description: {
      en: "Completed Introduction to mongoDB course from Mahara-Tech (ITI Platform).",
      ar: "إتمام دورة مقدمة في MongoDB من مهارة تك (ITI)."
    },
    skills: {
      en: ["MongoDB", "NoSQL", "Database"],
      ar: ["MongoDB", "NoSQL", "قواعد البيانات"]
    },
    icon: "award",
    cvImage: '/education/certification/cert-maharatech-mongodb.jpg',
  },
  {
    id: 29,
    category: 'certification' as EducationCategory,
    institution: { en: "Mahara-Tech", ar: "مهارة تك" },
    degree: { en: "Building Web Applications using PHP & MYSQL", ar: "بناء تطبيقات الويب باستخدام PHP و MYSQL" },
    year: "2023",
    description: {
      en: "Completed Building Web Applications using PHP & MYSQL from Mahara-Tech (ITI Platform).",
      ar: "إتمام دورة بناء تطبيقات الويب باستخدام PHP و MYSQL من مهارة تك (ITI)."
    },
    skills: {
      en: ["PHP", "MYSQL", "Web Development"],
      ar: ["PHP", "MYSQL", "تطوير الويب"]
    },
    icon: "award",
    cvImage: '/education/certification/cert-maharatech-php-mysql.jpg',
  },
  {
    id: 30,
    category: 'certification' as EducationCategory,
    institution: { en: "Edraak", ar: "إدراك" },
    degree: { en: "Programming in C Sharp (C#)", ar: "البرمجة بلغة C#" },
    year: "2022",
    description: {
      en: "Completed Level Completion Certificate for Programming in C Sharp from Edraak platform.",
      ar: "إتمام دورة البرمجة بلغة C Sharp من منصة إدراك."
    },
    skills: {
      en: ["C#", ".NET", "Programming"],
      ar: ["C#", ".NET", "البرمجة"]
    },
    icon: "award",
    cvImage: '/education/certification/cert-edraak-csharp.jpg',
  },

  // ── TRAINING ─────────────────────────────────────────────────
  {
    id: 11,
    category: 'training' as EducationCategory,
    institution: { en: "Erra Soft", ar: "إيرا سوفت" },
    degree: { en: "Full Stack Training — Asp&Angular", ar: "تدريب Full Stack — Asp&Angular" },
    year: "2026",
    description: {
      en: "Hands-on training building a social platform for car enthusiasts with Angular, ASP.NET Core, and Google Maps integration.",
      ar: "تدريب عملي على بناء منصة اجتماعية لعشاق السيارات باستخدام Angular وASP.NET Core وتكامل Google Maps."
    },
    skills: {
      en: ["Angular", "ASP.NET Core", "Google Maps API", "SignalR", "SQL Server"],
      ar: ["Angular", "ASP.NET Core", "Google Maps API", "SignalR", "SQL Server"]
    },
    icon: "book",
    cvImage: '/education/training/erra-soft-training.jpg',
  },
  {
    id: 12,
    category: 'training' as EducationCategory,
    institution: { en: "KorsatCode", ar: "KorsatCode" },
    degree: { en: "Full Stack Training — Cs50 Programming", ar: "تدريب Full Stack — Cs50 Programming" },
    year: "2024",
    description: {
      en: "Hands-on training building a full e-commerce platform with vendor management, product catalog, and payment integration.",
      ar: "تدريب عملي على بناء منصة تجارة إلكترونية متكاملة مع إدارة البائعين وكتالوج المنتجات وتكامل الدفع."
    },
    skills: {
      en: ["Angular", "ASP.NET Core", "SQL Server", "REST APIs", "E-commerce"],
      ar: ["Angular", "ASP.NET Core", "SQL Server", "REST APIs", "التجارة الإلكترونية"]
    },
    icon: "book",
    cvImage: '/education/training/korsat-code-training.jpg',
  },
  {
    id: 13,
    category: 'training' as EducationCategory,
    institution: { en: "Senior Steps", ar: "Senior Steps" },
    degree: { en: "Senior Steps Training Program", ar: "برنامج تدريب Senior Steps" },
    year: "2021",
    description: {
      en: "Intensive training program at Senior Steps covering frontend development, UI/UX principles, and modern JavaScript frameworks.",
      ar: "برنامج تدريب مكثف في Senior Steps يغطي تطوير الواجهة الأمامية ومبادئ UI/UX وأطر JavaScript الحديثة."
    },
    skills: {
      en: ["HTML5", "CSS3", "JavaScript", "React", "UI/UX"],
      ar: ["HTML5", "CSS3", "JavaScript", "React", "UI/UX"]
    },
    icon: "book",
    cvImage: '/education/training/senior-steps-training.jpg',
  },
  {
    id: 14,
    category: 'training' as EducationCategory,
    institution: { en: "Great Learning", ar: "Great Learning" },
    degree: { en: "Frontend Development Training", ar: "تدريب تطوير الواجهة الأمامية" },
    year: "2025",
    description: {
      en: "Structured frontend development training covering modern HTML, CSS, JavaScript, and responsive design principles.",
      ar: "تدريب منظم في تطوير الواجهة الأمامية يغطي HTML وCSS وJavaScript الحديثة ومبادئ التصميم المتجاوب."
    },
    skills: {
      en: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Bootstrap"],
      ar: ["HTML5", "CSS3", "JavaScript", "التصميم المتجاوب", "Bootstrap"]
    },
    icon: "book",
    cvImage: '/education/training/great-learning-fd.png',
  },
  {
    id: 15,
    category: 'training' as EducationCategory,
    institution: { en: "Tera Courses", ar: "Tera Courses" },
    degree: { en: "MERN Stack Development", ar: "تطوير MERN Stack" },
    year: "2025",
    description: {
      en: "Professional development training in software engineering practices.",
      ar: "تدريب في ممارسات هندسة البرمجيات."
    },
    skills: {
      en: ["MongoDB", "Express.js", "React", "Node.js", "REST APIs"],
      ar: ["MongoDB", "Express.js", "React", "Node.js", "REST APIs"]
    },
    icon: "book",
    cvImage: '/education/training/training-r32315.png',
  },

  // ── ACHIEVEMENTS ─────────────────────────────────────────────
  {
    id: 16,
    category: 'achievement' as EducationCategory,
    institution: { en: "Community Cars | Erra Soft", ar: "Community Cars | إيرا سوفت" },
    degree: { en: "Google Maps Route Optimization — 40% Efficiency Gain", ar: "تحسين مسار Google Maps — زيادة كفاءة 40%" },
    year: "2025",
    description: {
      en: "Integrated Google Maps API for route optimization, reducing trip planning time by 40% and increasing daily active users by 15%.",
      ar: "دمج Google Maps API لتحسين المسار، مما قلل وقت تخطيط الرحلات بنسبة 40% وزاد المستخدمين النشطين يومياً بنسبة 15%."
    },
    skills: {
      en: ["Google Maps API", "Route Optimization", "Angular", "ASP.NET Core", "SignalR"],
      ar: ["Google Maps API", "تحسين المسار", "Angular", "ASP.NET Core", "SignalR"]
    },
    icon: "trophy",
    cvImage: '/education/achievement/achievement-12.jpg',
  },
  {
    id: 17,
    category: 'achievement' as EducationCategory,
    institution: { en: "Edraak", ar: "إدراك" },
    degree: { en: "Edraak Course Certificate", ar: "شهادة دورة إدراك" },
    year: "2022",
    description: {
      en: "Completed a professional development course on the Edraak platform.",
      ar: "أتمام دورة تطوير مهني على منصة إدراك."
    },
    skills: {
      en: ["Professional Development", "Online Learning"],
      ar: ["التطوير المهني", "التعلم الإلكتروني"]
    },
    icon: "trophy",
    cvImage: '/education/achievement/achievement-edraak.jpg',
  },
  {
    id: 18,
    category: 'achievement' as EducationCategory,
    institution: { en: "HackerRank", ar: "HackerRank" },
    degree: { en: "Problem Solving Certificate — Basic", ar: "شهادة حل المشكلات — أساسي" },
    year: "2022",
    description: {
      en: "Earned HackerRank Problem Solving Basic certification demonstrating algorithmic thinking and coding skills.",
      ar: "حصل على شهادة HackerRank الأساسية في حل المشكلات مما يُثبت مهارات التفكير الخوارزمي والبرمجة."
    },
    skills: {
      en: ["Problem Solving", "Algorithms", "Data Structures", "Python", "JavaScript"],
      ar: ["حل المشكلات", "الخوارزميات", "هياكل البيانات", "Python", "JavaScript"]
    },
    icon: "trophy",
    cvImage: '/education/achievement/achievement-problem-solving.jpg',
  },
  {
    id: 19,
    category: 'achievement' as EducationCategory,
    institution: { en: "Mahara-Tech", ar: "مهارة تك" },
    degree: { en: "OWASP Top 10 (Web) 2021", ar: "أهم 10 مخاطر أمنية للويب (OWASP) 2021" },
    year: "2023",
    description: {
      en: "Completed OWASP Top 10 (Web) 2021 certification from Mahara-Tech (ITI Platform).",
      ar: "إتمام شهادة أهم 10 مخاطر أمنية للويب (OWASP) من مهارة تك (ITI)."
    },
    skills: {
      en: ["Web Security", "OWASP Top 10", "Cybersecurity"],
      ar: ["أمن الويب", "أهم 10 مخاطر OWASP", "الأمن السيبراني"]
    },
    icon: "trophy",
    cvImage: '/education/achievement/achievement-maharatech-owasp.jpg',
  },
  {
    id: 20,
    category: 'achievement' as EducationCategory,
    institution: { en: "Microsoft", ar: "مايكروسوفت" },
    degree: { en: "Implement Azure App Service web apps", ar: "تنفيذ تطبيقات الويب في Azure App Service" },
    year: "2023",
    description: {
      en: "Completed Implement Azure App Service web apps certification from Microsoft.",
      ar: "إتمام شهادة تنفيذ تطبيقات الويب في Azure App Service من مايكروسوفت."
    },
    skills: {
      en: ["Azure", "Cloud Development", "Web Apps"],
      ar: ["Azure", "تطوير سحابي", "تطبيقات الويب"]
    },
    icon: "trophy",
    cvImage: '/education/achievement/achievement-microsoft-azure.jpg',
  },
  {
    id: 21,
    category: 'achievement' as EducationCategory,
    institution: { en: "TeraCourses", ar: "TeraCourses" },
    degree: { en: "git Version Control", ar: "نظام التحكم في الإصدارات Git" },
    year: "2022",
    description: {
      en: "Professional git Version Control achievement from TeraCourses.",
      ar: "إنجاز نظام التحكم في الإصدارات Git من TeraCourses."
    },
    skills: {
      en: ["Git", "Version Control", "Collaboration"],
      ar: ["Git", "التحكم في الإصدارات", "التعاون"]
    },
    icon: "trophy",
    cvImage: '/education/achievement/achievement-teracourses-git.png',
  },
  {
    id: 22,
    category: 'achievement' as EducationCategory,
    institution: { en: "IT Sharks", ar: "IT Sharks" },
    degree: { en: "Docker", ar: "Docker" },
    year: "2022",
    description: {
      en: "Docker containerization achievement from IT Sharks.",
      ar: "إنجاز تقنية Docker من IT Sharks."
    },
    skills: {
      en: ["Docker", "Containerization", "DevOps"],
      ar: ["Docker", "الحاويات", "DevOps"]
    },
    icon: "trophy",
    cvImage: '/education/achievement/achievement-itsharks-docker.png',
  },
  {
    id: 23,
    category: 'achievement' as EducationCategory,
    institution: { en: "IT Sharks", ar: "IT Sharks" },
    degree: { en: "Kubernetes", ar: "Kubernetes" },
    year: "2022",
    description: {
      en: "Kubernetes orchestration achievement from IT Sharks.",
      ar: "إنجاز نظام Kubernetes من IT Sharks."
    },
    skills: {
      en: ["Kubernetes", "Orchestration", "DevOps"],
      ar: ["Kubernetes", "تنسيق الحاويات", "DevOps"]
    },
    icon: "trophy",
    cvImage: '/education/achievement/achievement-itsharks-kubernetes.png',
  },
  {
    id: 24,
    category: 'achievement' as EducationCategory,
    institution: { en: "IT Sharks", ar: "IT Sharks" },
    degree: { en: "Terraform", ar: "Terraform" },
    year: "2022",
    description: {
      en: "Infrastructure as Code achievement with Terraform from IT Sharks.",
      ar: "إنجاز البنية التحتية كبرمجيات باستخدام Terraform من IT Sharks."
    },
    skills: {
      en: ["Terraform", "IaC", "DevOps"],
      ar: ["Terraform", "IaC", "DevOps"]
    },
    icon: "trophy",
    cvImage: '/education/achievement/achievement-itsharks-terraform.png',
  },
  {
    id: 25,
    category: 'achievement' as EducationCategory,
    institution: { en: "LeetCode", ar: "LeetCode" },
    degree: { en: "Architecture Builder Badge", ar: "شارة بناة هندسة النظم" },
    year: "2023",
    description: {
      en: "Earned the Architecture Builder Badge from LeetCode for building robust systems.",
      ar: "حصل على شارة بناة هندسة النظم من LeetCode لبناء أنظمة قوية."
    },
    skills: {
      en: ["Architecture", "System Design", "Problem Solving"],
      ar: ["هندسة النظم", "تصميم الأنظمة", "حل المشكلات"]
    },
    icon: "trophy",
    cvImage: '/education/achievement/achievement-leetcode-architecture.png',
  },
  {
    id: 26,
    category: 'achievement' as EducationCategory,
    institution: { en: "LeetCode", ar: "LeetCode" },
    degree: { en: "Data Navigator Badge", ar: "شارة التنقل في البيانات" },
    year: "2023",
    description: {
      en: "Earned the Data Navigator Badge from LeetCode for mastering data queries.",
      ar: "حصل على شارة التنقل في البيانات من LeetCode لإتقان استعلامات البيانات."
    },
    skills: {
      en: ["Data Query", "Databases", "Problem Solving"],
      ar: ["استعلام البيانات", "قواعد البيانات", "حل المشكلات"]
    },
    icon: "trophy",
    cvImage: '/education/achievement/achievement-leetcode-data.png',
  },
  {
    id: 27,
    category: 'achievement' as EducationCategory,
    institution: { en: "Mahara-Tech", ar: "مهارة تك" },
    degree: { en: "The Principles of Writing Clean Code", ar: "مبادئ كتابة الكود النظيف" },
    year: "2023",
    description: {
      en: "Completed The Principles of Writing Clean Code course from Mahara-Tech (ITI Platform).",
      ar: "إتمام دورة مبادئ كتابة الكود النظيف من مهارة تك (ITI)."
    },
    skills: {
      en: ["Clean Code", "Best Practices", "Software Quality"],
      ar: ["الكود النظيف", "أفضل الممارسات", "جودة البرمجيات"]
    },
    icon: "trophy",
    cvImage: '/education/achievement/achievement-maharatech-clean-code.jpg',
  },
];
