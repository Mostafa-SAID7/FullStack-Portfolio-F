export type EducationCategory = 'university' | 'training' | 'certification' | 'achievement';

export interface EducationEntry {
  id: number;
  category: EducationCategory;
  institution: { en: string; ar: string };
  degree: { en: string; ar: string };
  year: string;
  description: { en: string; ar: string };
  skills: { en: string[]; ar: string[] };
  icon: string;
  cvImage: string;
}
