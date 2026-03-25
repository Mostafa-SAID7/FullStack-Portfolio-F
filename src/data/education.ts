import { EducationCategory, EducationEntry } from './education/types';
import { UNIVERSITY } from './education/university';
import { CERTIFICATIONS } from './education/certification';
import { TRAINING } from './education/training';
import { ACHIEVEMENTS } from './education/achievement';

export type { EducationCategory, EducationEntry };

export const EDUCATION: EducationEntry[] = [
  ...UNIVERSITY,
  ...CERTIFICATIONS,
  ...TRAINING,
  ...ACHIEVEMENTS,
];
