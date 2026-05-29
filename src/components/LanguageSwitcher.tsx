import React from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Globe } from 'lucide-react';
import { useLocalization } from '@/contexts/LocalizationContext';

const languageNames: Record<string, string> = {
  en: 'English',
  ru: 'Русский',
  es: 'Español',
  zh: '中文',
  hi: 'हिन्दी',
  ja: '日本語'
};

export const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage, availableLanguages } = useLocalization();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="default" className="gap-2 bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white font-medium shadow-md">
          <Globe className="w-5 h-5" />
          {languageNames[language]}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {availableLanguages.map((lang) => (
          <DropdownMenuItem
            key={lang}
            onClick={() => setLanguage(lang)}
            className={language === lang ? 'bg-accent' : ''}
          >
            {languageNames[lang]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
