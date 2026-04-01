import { EducationEntry } from './types';

export const UNIVERSITY: EducationEntry[] = [
  {
    id: 1,
    category: 'university',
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
    cvImage: '/education/university/hti-degree.webp',
  },
];
