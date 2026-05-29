import { useTranslation } from '@/hooks/useTranslation';
import { Users, UserCheck, BookOpen, Target, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export const FinalGuidance = () => {
  const { t } = useTranslation();

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="w-5 h-5" />
          {t('guidance.title')}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <Tabs defaultValue="manager" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="manager" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              {t('guidance.forManager')}
            </TabsTrigger>
            <TabsTrigger value="hr" className="flex items-center gap-2">
              <UserCheck className="w-4 h-4" />
              {t('guidance.forHR')}
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="manager" className="space-y-3 mt-4">
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>{t('guidance.manager1')}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>{t('guidance.manager2')}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>{t('guidance.manager3')}</span>
              </li>
            </ul>
          </TabsContent>
          
          <TabsContent value="hr" className="space-y-3 mt-4">
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>{t('guidance.hr1')}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>{t('guidance.hr2')}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>{t('guidance.hr3')}</span>
              </li>
            </ul>
          </TabsContent>
        </Tabs>

        <div className="border-t pt-4">
          <h4 className="font-semibold flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4" />
            {t('guidance.nextStepsTitle')}
          </h4>
          <ol className="space-y-2 list-decimal list-inside">
            <li>{t('guidance.nextStep1')}</li>
            <li>{t('guidance.nextStep2')}</li>
            <li>{t('guidance.nextStep3')}</li>
            <li>{t('guidance.nextStep4')}</li>
          </ol>
        </div>

        <div className="border-t pt-4">
          <h4 className="font-semibold flex items-center gap-2 mb-3">
            <BookOpen className="w-4 h-4" />
            {t('guidance.resourcesTitle')}
          </h4>
          <div className="space-y-2">
            <a href="#" className="flex items-center gap-2 text-primary hover:underline">
              📖 {t('guidance.resource1')}
            </a>
            <a href="#" className="flex items-center gap-2 text-primary hover:underline">
              🎯 {t('guidance.resource2')}
            </a>
            <a href="#" className="flex items-center gap-2 text-primary hover:underline">
              📊 {t('guidance.resource3')}
            </a>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
