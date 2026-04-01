import { EducationEntry } from './types';

export const CERTIFICATIONS: EducationEntry[] = [
  {
    id: 3,
    category: 'certification',
    institution: { en: "M3aaraf", ar: "معارف" },
    degree: { en: "React Dashboard Development", ar: "تطوير لوحات تحكم React" },
    year: "2024",
    description: {
      en: "Certification for developing interactive dashboards using React and modern frontend libraries.",
      ar: "شهادة لتطوير لوحات تحكم تفاعلية باستخدام React ومكتبات الواجهة الأمامية الحديثة."
    },
    skills: {
      en: ["React", "Dashboard", "UI Components", "State Management"],
      ar: ["React", "لوحات التحكم", "مكونات UI", "إدارة الحالة"]
    },
    icon: "award",
    cvImage: '/education/certification/cert-maaref-react.webp',
  },
  {
    id: 4,
    category: 'certification',
    institution: { en: "Senior Steps", ar: "Senior Steps" },
    degree: { en: "UI - FrontEnd Development Diploma", ar: "دبلوم تطوير واجهة المستخدم والواجهة الأمامية" },
    year: "2020",
    description: {
      en: "Comprehensive diploma from Senior Steps IT Training Center covering UI and Frontend development.",
      ar: "دبلوم شامل من مركز Senior Steps للتدريب يغطي تطوير واجهة المستخدم والواجهة الأمامية."
    },
    skills: {
      en: ["UI Design", "Frontend Development", "HTML5", "CSS3", "JavaScript"],
      ar: ["تصميم UI", "تطوير الواجهة الأمامية", "HTML5", "CSS3", "JavaScript"]
    },
    icon: "code",
    cvImage: '/education/certification/cert-senior-steps-ui.webp',
  },
  {
    id: 5,
    category: 'certification',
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
    cvImage: '/education/certification/cert-it-sharks-react.webp',
  },
  {
    id: 6,
    category: 'certification',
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
    cvImage: '/education/certification/cert-teracourses-react.webp',
  },
  {
    id: 7,
    category: 'certification',
    institution: { en: "Codecademy", ar: "Codecademy" },
    degree: { en: "Learn Java Course", ar: "دورة تعلم Java" },
    year: "2024",
    description: {
      en: "Successfully completed the Learn Java course, covering syntax, objects, and core concepts of the Java programming language.",
      ar: "إتمام دورة تعلم Java، التي تغطي القواعد والكائنات والمفاهيم الأساسية للغة البرمجة Java."
    },
    skills: {
      en: ["Java", "OOP", "Programming Principles", "Syntax"],
      ar: ["Java", "البرمجة كائنية التوجه", "مبادئ البرمجة", "البناء اللغوي"]
    },
    icon: "code",
    cvImage: '/education/certification/cert-codecademy-java.webp',
  },
  {
    id: 8,
    category: 'certification',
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
    cvImage: '/education/certification/cert-teracourses-angularjs.webp',
  },
  {
    id: 9,
    category: 'certification',
    institution: { en: "IT Sharks", ar: "IT Sharks" },
    degree: { en: "WordPress Administration", ar: "إدارة ووردبريس" },
    year: "2025",
    description: {
      en: "Professional WordPress Administration certification from IT Sharks.",
      ar: "شهادة إدارة ووردبريس المهنية من IT Sharks."
    },
    skills: {
      en: ["WordPress", "Administration", "CMS"],
      ar: ["ووردبريس", "الإدارة", "نظام إدارة المحتوى"]
    },
    icon: "award",
    cvImage: '/education/certification/cert-itsharks-wordpress-admin.webp',
  },
  {
    id: 10,
    category: 'certification',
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
    cvImage: '/education/certification/cert-teracourses-wordpress-dev.webp',
  },
  {
    id: 31,
    category: 'certification',
    institution: { en: "Manara", ar: "منارة" },
    degree: { en: "AWS-01 Cloud Computing Fundamentals", ar: "أساسيات الحوسبة السحابية AWS-01" },
    year: "2024",
    description: {
      en: "Introduction to cloud computing fundamentals and concepts using Amazon Web Services (AWS).",
      ar: "مقدمة في أساسيات ومفاهيم الحوسبة السحابية باستخدام خدمات أمازون ويب (AWS)."
    },
    skills: {
      en: ["AWS", "Cloud Computing", "Fundamentals"],
      ar: ["AWS", "الحوسبة السحابية", "الأساسيات"]
    },
    icon: "award",
    cvImage: '/education/certification/cert-manara-aws.webp',
  },
  {
    id: 28,
    category: 'certification',
    institution: { en: "Mahara-Tech", ar: "مهارة تك" },
    degree: { en: "Introduction to mongoDB", ar: "مقدمة في MongoDB" },
    year: "2024",
    description: {
      en: "Completed Introduction to mongoDB course from Mahara-Tech (ITI Platform).",
      ar: "إتمام دورة مقدمة في MongoDB من مهارة تك (ITI)."
    },
    skills: {
      en: ["MongoDB", "NoSQL", "Database"],
      ar: ["MongoDB", "NoSQL", "قواعد البيانات"]
    },
    icon: "award",
    cvImage: '/education/certification/cert-maharatech-mongodb.webp',
  },
  {
    id: 29,
    category: 'certification',
    institution: { en: "Mahara-Tech", ar: "مهارة تك" },
    degree: { en: "Building Web Applications using PHP & MYSQL", ar: "بناء تطبيقات الويب باستخدام PHP و MYSQL" },
    year: "2024",
    description: {
      en: "Completed Building Web Applications using PHP & MYSQL from Mahara-Tech (ITI Platform).",
      ar: "إتمام دورة بناء تطبيقات الويب باستخدام PHP و MYSQL من مهارة تك (ITI)."
    },
    skills: {
      en: ["PHP", "MYSQL", "Web Development"],
      ar: ["PHP", "MYSQL", "تطوير الويب"]
    },
    icon: "award",
    cvImage: '/education/certification/cert-maharatech-php-mysql.webp',
  },
  {
    id: 30,
    category: 'certification',
    institution: { en: "Edraak", ar: "إدراك" },
    degree: { en: "Programming in C Sharp (C#)", ar: "البرمجة بلغة C#" },
    year: "2025",
    description: {
      en: "Completed Level Completion Certificate for Programming in C Sharp from Edraak platform.",
      ar: "إتمام دورة البرمجة بلغة C Sharp من منصة إدراك."
    },
    skills: {
      en: ["C#", ".NET", "Programming"],
      ar: ["C#", ".NET", "البرمجة"]
    },
    icon: "award",
    cvImage: '/education/certification/cert-edraak-csharp.webp',
  },
];
