import { useLocalization } from '@/contexts/LocalizationContext';
import legoBlocksEn from '@/locales/data/legoBlocks.en.json';
import legoBlocksRu from '@/locales/data/legoBlocks.ru.json';
import legoBlocksEs from '@/locales/data/legoBlocks.es.json';
import legoBlocksZh from '@/locales/data/legoBlocks.zh.json';
import legoBlocksHi from '@/locales/data/legoBlocks.hi.json';
import legoBlocksJa from '@/locales/data/legoBlocks.ja.json';

const legoBlocksTranslations: Record<string, any> = {
  en: legoBlocksEn,
  ru: legoBlocksRu,
  es: legoBlocksEs,
  zh: legoBlocksZh,
  hi: legoBlocksHi,
  ja: legoBlocksJa,
};

export const useLegoBlockTranslation = () => {
  const { language } = useLocalization();

  const getTranslation = (
    blockId: string,
    field: string
  ): string | string[] => {
    const translations = legoBlocksTranslations[language] || legoBlocksTranslations['en'];
    
    // Handle special cases like 'effects' or 'viewRecipe'
    if (blockId === 'effects' || blockId === 'viewRecipe') {
      return translations[blockId]?.[field] || translations[blockId] || '';
    }
    
    const block = translations[blockId];
    if (!block) return '';
    
    // Handle nested recipe fields
    if (field.startsWith('recipe.')) {
      const recipeField = field.split('.')[1];
      
      // SPECIAL CASE: Merge English and Russian references for Russian language
      if (recipeField === 'references') {
        const enBlock = legoBlocksTranslations['en'][blockId];
        const enReferences = enBlock?.recipe?.references || [];
        
        // If language is Russian, merge EN and RU references
        if (language === 'ru') {
          const ruBlock = legoBlocksTranslations['ru'][blockId];
          const ruReferences = ruBlock?.recipe?.references || [];
          return [...enReferences, ...ruReferences];
        }
        
        return enReferences;
      }
      
      const recipeValue = block.recipe?.[recipeField];
      
      // Return empty array for array fields if missing
      if (!recipeValue && ['preparation', 'algorithm', 'mistakes', 'measurement'].includes(recipeField)) {
        return [];
      }
      
      return recipeValue || '';
    }
    
    return block[field] || '';
  };

  return { getTranslation, language };
};
