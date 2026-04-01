import { EducationEntry } from './types';

export const TRAINING: EducationEntry[] = [
  {
    id: 11,
    category: 'training',
    institution: { en: "EraaSoft", ar: "إيرا سوفت" },
    degree: { en: "Full Stack Developer Certificate", ar: "شهادة مطور Full Stack" },
    year: "2026",
    description: {
      en: "Professional certification from EraaSoft Academy for successful completion of Back-end .Net development, covering Angular, ASP.NET Core, RESTful APIs, and cloud-ready architecture.",
      ar: "شهادة مهنية من أكاديمية إيرا سوفت لإتمام تطوير الخلفية باستخدام .Net بنجاح، تغطي Angular و ASP.NET Core و RESTful APIs والبنية التحتية السحابية."
    },
    skills: {
      en: ["Angular", "ASP.NET Core", "SQL Server", "Architecture", "RESTful APIs"],
      ar: ["Angular", "ASP.NET Core", "SQL Server", "البنية الأساسية", "واجهات RESTful"]
    },
    icon: "book",
    cvImage: '/education/training/erra-soft-training.webp',
  },
  {
    id: 12,
    category: 'training',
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
    cvImage: '/education/training/korsat-code-training.webp',
  },
  {
    id: 13,
    category: 'training',
    institution: { en: "Senior Steps", ar: "Senior Steps" },
    degree: { en: "Senior Steps Training Program", ar: "برنامج تدريب Senior Steps" },
    year: "2020",
    description: {
      en: "Intensive training program at Senior Steps covering frontend development, UI/UX principles, and modern JavaScript frameworks.",
      ar: "برنامج تدريب مكثف في Senior Steps يغطي تطوير الواجهة الأمامية ومبادئ UI/UX وأطر JavaScript الحديثة."
    },
    skills: {
      en: ["HTML5", "CSS3", "JavaScript", "React", "UI/UX"],
      ar: ["HTML5", "CSS3", "JavaScript", "React", "UI/UX"]
    },
    icon: "book",
    cvImage: '/education/certification/cert-senior-steps-ui.webp',
  },
  {
    id: 14,
    category: 'training',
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
    cvImage: '/education/training/great-learning-fd.webp',
  },
  {
    id: 15,
    category: 'training',
    institution: { en: "TeraCourses", ar: "Tera Courses" },
    degree: { en: "MEAN Stack Development", ar: "تطوير MEAN Stack" },
    year: "2025",
    description: {
      en: "Professional development training in software engineering focusing on the MEAN stack.",
      ar: "تدريب في ممارسات هندسة البرمجيات مع التركيز على MEAN stack."
    },
    skills: {
      en: ["MongoDB", "Express.js", "Angular", "Node.js", "REST APIs"],
      ar: ["MongoDB", "Express.js", "Angular", "Node.js", "REST APIs"]
    },
    icon: "book",
    cvImage: '/education/certification/cert-teracourses-mean-stack.webp',
  },
];
