import React, { createContext, useState, useContext, useEffect } from 'react';

type Language = 'en' | 'ru' | 'es' | 'zh' | 'hi' | 'ja';

interface LocalizationContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  availableLanguages: Language[];
}

const LocalizationContext = createContext<LocalizationContextType | undefined>(undefined);

export const LocalizationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    // Try to get saved language from localStorage
    const saved = localStorage.getItem('app-language');
    if (saved && ['en', 'ru', 'es', 'zh', 'hi', 'ja'].includes(saved)) {
      return saved as Language;
    }
    
    // Enhanced browser language detection
    const availableLanguages: Language[] = ['en', 'ru', 'es', 'zh', 'hi', 'ja'];
    
    // Try all browser language preferences in order
    const browserLanguages = navigator.languages || [navigator.language];
    
    for (const locale of browserLanguages) {
      // Extract base language code (e.g., 'en' from 'en-US')
      const baseLang = locale.toLowerCase().split('-')[0];
      
      // Check for exact match
      if (availableLanguages.includes(baseLang as Language)) {
        return baseLang as Language;
      }
      
      // Handle special regional variants
      if (locale.toLowerCase().startsWith('zh-')) {
        return 'zh'; // Chinese (any variant)
      }
    }
    
    // Fallback to English if no match found
    return 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('app-language', lang);
  };

  const availableLanguages: Language[] = ['en', 'ru', 'es', 'zh', 'hi', 'ja'];

  return (
    <LocalizationContext.Provider value={{ language, setLanguage, availableLanguages }}>
      {children}
    </LocalizationContext.Provider>
  );
};

export const useLocalization = () => {
  const context = useContext(LocalizationContext);
  if (!context) {
    throw new Error('useLocalization must be used within LocalizationProvider');
  }
  return context;
};
