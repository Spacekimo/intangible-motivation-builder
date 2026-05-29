import { useTranslation } from '@/hooks/useTranslation';
import { CheckCircle2, Circle, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StepProgressChipsProps {
  currentStep: number;
  canProceedToStep2?: boolean;
  canProceedToStep3?: boolean;
  onStepChange?: (step: number) => void;
}

export const StepProgressChips = ({ 
  currentStep,
  canProceedToStep2 = false,
  canProceedToStep3 = false,
  onStepChange
}: StepProgressChipsProps) => {
  const { t } = useTranslation();

  const isStepClickable = (stepNumber: number) => {
    // Can always go back to completed steps or current step
    if (stepNumber <= currentStep) return true;
    // Forward navigation requires permission
    if (stepNumber === 2) return canProceedToStep2;
    if (stepNumber === 3) return canProceedToStep3;
    return false;
  };

  const isStepCompleted = (stepNumber: number) => {
    return stepNumber < currentStep;
  };

  const steps = [
    { number: 1, label: t('hero.step1') },
    { number: 2, label: t('hero.step2') },
    { number: 3, label: t('hero.step3') }
  ];

  return (
    <div className="mb-8">
      <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
        {steps.map((step, index) => {
          const completed = isStepCompleted(step.number);
          const clickable = isStepClickable(step.number);
          const active = currentStep === step.number;

          return (
            <div key={step.number} className="flex items-center gap-2 md:gap-3">
              <button
                onClick={() => clickable && onStepChange?.(step.number)}
                disabled={!clickable}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-all shadow-sm",
                  "border-2",
                  active && "border-accent bg-accent/10 shadow-md",
                  !active && completed && "border-success/30 bg-success/5",
                  !active && !completed && !clickable && "border-border bg-muted/30 opacity-60",
                  !active && !completed && clickable && "border-border bg-background hover:border-accent/50 hover:bg-accent/5",
                  clickable && "cursor-pointer",
                  !clickable && "cursor-not-allowed"
                )}
              >
                <div className={cn(
                  "flex items-center justify-center w-7 h-7 rounded-full font-semibold text-sm transition-all",
                  completed && "bg-success text-white",
                  !completed && active && "bg-accent text-white",
                  !completed && !active && "bg-muted text-muted-foreground"
                )}>
                  {completed ? <CheckCircle2 className="w-4 h-4" /> : step.number}
                </div>
                <span className={cn(
                  "text-sm md:text-base font-medium whitespace-nowrap",
                  active && "text-accent",
                  completed && "text-success",
                  !active && !completed && "text-muted-foreground"
                )}>
                  {step.label}
                </span>
              </button>
              
              {index < steps.length - 1 && (
                <ArrowRight className={cn(
                  "w-5 h-5 hidden sm:block",
                  completed ? "text-success" : "text-muted-foreground/30"
                )} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};