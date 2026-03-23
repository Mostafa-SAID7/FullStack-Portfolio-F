import { useLang } from '@/App';
import { getTranslation, t, Language } from '@/translations';
import { getLocalizedContent, isRTL, getDirection, getTextAlign, LocalizedContent } from '@/lib/i18n-utils';

export const useTranslation = () => {
  const { lang } = useLang();
  
  const translations = getTranslation(lang as Language);
  
  const translate = (key: string): string => {
    return t(lang as Language, key);
  };

  const getLocalized = <T = string>(content: LocalizedContent<T>): T => {
    return getLocalizedContent(content, lang as Language);
  };
  
  return {
    t: translate,
    translations,
    lang: lang as Language,
    getLocalized,
    isRTL: isRTL(lang as Language),
    direction: getDirection(lang as Language),
    textAlign: getTextAlign(lang as Language),
  };
};