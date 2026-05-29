import { useTranslation } from '@/hooks/useTranslation';
import { Users, Award, Lightbulb } from 'lucide-react';
import { LanguageSwitcher } from './LanguageSwitcher';
import { AboutDialog } from '@/components/AboutDialog';
import { BuyMeCoffeeButton } from '@/components/BuyMeCoffeeButton';
import { ResearchDialog } from '@/components/ResearchDialog';

export const HeroSection = () => {
  const { t } = useTranslation();

  return (
    <section className="w-full bg-primary text-primary-foreground py-12 px-4 md:py-16">
      <div className="container mx-auto max-w-6xl">
        {/* Top Action Buttons */}
        <div className="flex justify-end items-center gap-3 mb-6">
          <LanguageSwitcher />
          <AboutDialog />
          <BuyMeCoffeeButton />
        </div>
        
        <div className="text-center space-y-6">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            {t('hero.title')}
          </h1>
          
          <p className="text-lg md:text-xl opacity-95 max-w-3xl mx-auto leading-relaxed">
            {t('hero.description')}
          </p>
          
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 pt-4">
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm md:text-base">
              <Users className="w-4 h-4" />
              <span>{t('hero.benefit1')}</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm md:text-base">
              <Award className="w-4 h-4" />
              <span>{t('hero.benefit2')}</span>
            </div>
            <ResearchDialog>
              <button className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm md:text-base hover:bg-white/30 transition-colors cursor-pointer">
                <Lightbulb className="w-4 h-4" />
                <span>{t('hero.benefit3')}</span>
              </button>
            </ResearchDialog>
          </div>
        </div>
      </div>
    </section>
  );
};
