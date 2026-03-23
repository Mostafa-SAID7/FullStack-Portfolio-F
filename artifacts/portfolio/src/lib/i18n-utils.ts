import { Language } from '@/translations';

export type LocalizedContent<T = string> = {
  en: T;
  ar: T;
} | T;

export function getLocalizedContent<T = string>(
  content: LocalizedContent<T>,
  lang: Language
): T {
  if (typeof content === 'object' && content !== null && 'en' in content && 'ar' in content) {
    return content[lang];
  }
  return content as T;
}

export function isRTL(lang: Language): boolean {
  return lang === 'ar';
}

export function getDirection(lang: Language): 'ltr' | 'rtl' {
  return isRTL(lang) ? 'rtl' : 'ltr';
}

export function getTextAlign(lang: Language): 'left' | 'right' {
  return isRTL(lang) ? 'right' : 'left';
}

export function getMarginStart(lang: Language): 'ml' | 'mr' {
  return isRTL(lang) ? 'mr' : 'ml';
}

export function getMarginEnd(lang: Language): 'ml' | 'mr' {
  return isRTL(lang) ? 'ml' : 'mr';
}

export function getPaddingStart(lang: Language): 'pl' | 'pr' {
  return isRTL(lang) ? 'pr' : 'pl';
}

export function getPaddingEnd(lang: Language): 'pl' | 'pr' {
  return isRTL(lang) ? 'pl' : 'pr';
}

export function getFlexDirection(lang: Language, reverse?: boolean): string {
  const base = reverse ? 'flex-row-reverse' : 'flex-row';
  return isRTL(lang) && !reverse ? 'flex-row-reverse' : base;
}