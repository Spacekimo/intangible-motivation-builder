import { useTranslation } from './useTranslation';
import motivationTypesEN from '@/locales/data/motivationTypes.en.json';
import motivationTypesRU from '@/locales/data/motivationTypes.ru.json';
import motivationTypesES from '@/locales/data/motivationTypes.es.json';
import motivationTypesZH from '@/locales/data/motivationTypes.zh.json';
import motivationTypesHI from '@/locales/data/motivationTypes.hi.json';
import motivationTypesJA from '@/locales/data/motivationTypes.ja.json';

export const useMotivationTypeTranslation = () => {
  const { language } = useTranslation();

  const getTranslation = (
    typeId: string, 
    field: 'name' | 'description' | 'detailedDescription' | 'keywords' | 'behaviorSigns' | 'examplePhrases' | 'motivators' | 'demotivators' | 'theoreticalSource'
  ): string | string[] => {
    const translations: Record<string, any> = {
      en: motivationTypesEN,
      ru: motivationTypesRU,
      es: motivationTypesES,
      zh: motivationTypesZH,
      hi: motivationTypesHI,
      ja: motivationTypesJA
    };

    const typeTranslations = translations[language]?.[typeId];
    if (typeTranslations && typeTranslations[field]) {
      return typeTranslations[field];
    }

    // Fallback to English
    return motivationTypesEN[typeId as keyof typeof motivationTypesEN]?.[field] || '';
  };

  return { getTranslation };
};
