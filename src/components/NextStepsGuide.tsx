import { useTranslation } from '@/hooks/useTranslation';
import { CheckCircle2, Lightbulb } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface NextStepsGuideProps {
  step: 1 | 2;
}

export const NextStepsGuide = ({ step }: NextStepsGuideProps) => {
  const { t } = useTranslation();

  if (step === 1) {
    return (
      <Alert className="mt-6 border-success bg-success/10">
        <CheckCircle2 className="h-5 w-5 text-success" />
        <AlertDescription className="space-y-3">
          <div>
            <h4 className="font-semibold text-base mb-2">{t('guide.step1Complete')}</h4>
            <p className="text-sm">{t('guide.step1Next')}</p>
          </div>
          <div className="flex items-start gap-2 bg-accent/10 p-3 rounded-md">
            <Lightbulb className="h-4 w-4 mt-0.5 text-accent flex-shrink-0" />
            <p className="text-sm">
              <strong>{t('guide.tip')}:</strong> {t('guide.step1Tip')}
            </p>
          </div>
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <Alert className="mt-6 border-success bg-success/10">
      <CheckCircle2 className="h-5 w-5 text-success" />
      <AlertDescription className="space-y-3">
        <div>
          <h4 className="font-semibold text-base mb-2">{t('guide.step2Complete')}</h4>
          <p className="text-sm">{t('guide.step2Next')}</p>
        </div>
        <div className="flex items-start gap-2 bg-accent/10 p-3 rounded-md">
          <Lightbulb className="h-4 w-4 mt-0.5 text-accent flex-shrink-0" />
          <p className="text-sm">
            <strong>{t('guide.tip')}:</strong> {t('guide.step2Tip')}
          </p>
        </div>
      </AlertDescription>
    </Alert>
  );
};
