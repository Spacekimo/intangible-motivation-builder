import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { motivationTypes } from '@/data/motivationTypes';
import { AppState } from '@/types';
import { cn } from '@/lib/utils';
import { HelpCircle } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { useMotivationTypeTranslation } from '@/hooks/useMotivationTypeTranslation';
import { StepProgressChips } from '@/components/StepProgressChips';
interface Step1EmployeeSelectionProps {
  employee: AppState['employee'];
  updateEmployee: (employee: Partial<AppState['employee']>) => void;
  onStepChange?: (step: number) => void;
}
export const Step1EmployeeSelection: React.FC<Step1EmployeeSelectionProps> = ({
  employee,
  updateEmployee,
  onStepChange
}) => {
  const { t } = useTranslation();
  const { getTranslation } = useMotivationTypeTranslation();
  const internalTypes = motivationTypes.filter(type => type.category === 'internal');
  const externalTypes = motivationTypes.filter(type => type.category === 'external');
  const toggleMotivationType = (typeId: string) => {
    const isSelected = employee.motivationTypes.includes(typeId);
    const newTypes = isSelected ? employee.motivationTypes.filter(id => id !== typeId) : [...employee.motivationTypes, typeId];
    updateEmployee({
      motivationTypes: newTypes
    });
  };
  const MotivationTypeCard = ({
    type
  }: {
    type: typeof motivationTypes[0];
  }) => {
    const isSelected = employee.motivationTypes.includes(type.id);
    return <Card className={cn('cursor-pointer transition-all duration-300 hover:shadow-medium', isSelected ? 'ring-2 ring-accent bg-accent/5 shadow-medium' : 'hover:bg-secondary/50')} onClick={() => toggleMotivationType(type.id)}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CardTitle className="text-lg">{getTranslation(type.id, 'name')}</CardTitle>
              <Dialog>
                <DialogTrigger asChild onClick={(e) => e.stopPropagation()}>
                  <button className="inline-flex">
                    <HelpCircle className="w-4 h-4 text-muted-foreground hover:text-primary cursor-pointer" />
                  </button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="text-xl">{getTranslation(type.id, 'name')}</DialogTitle>
                    <DialogDescription className="text-base">
                      {getTranslation(type.id, 'description')}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-5 pt-2">
                    {/* Detailed Description */}
                    <div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {getTranslation(type.id, 'detailedDescription')}
                      </p>
                    </div>

                    {/* Behavior Signs */}
                    <div>
                      <h4 className="font-semibold mb-3 text-sm">{t('step1.behaviorSigns')}</h4>
                      <ul className="space-y-2">
                        {(getTranslation(type.id, 'behaviorSigns') as string[]).map((sign, index) => (
                          <li key={index} className="flex gap-2 text-sm">
                            <span className="text-primary mt-1">•</span>
                            <span>{sign}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Example Phrases */}
                    <div>
                      <h4 className="font-semibold mb-3 text-sm">{t('step1.examplePhrases')}</h4>
                      <div className="space-y-2">
                        {(getTranslation(type.id, 'examplePhrases') as string[]).map((phrase, index) => (
                          <div key={index} className="bg-muted/50 p-3 rounded-md text-sm italic">
                            "{phrase}"
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Motivators */}
                    <div>
                      <h4 className="font-semibold mb-3 text-sm text-success">{t('step1.motivators')}</h4>
                      <div className="grid gap-2">
                        {(getTranslation(type.id, 'motivators') as string[]).map((motivator, index) => (
                          <div key={index} className="flex gap-2 items-start text-sm">
                            <span className="text-success">+</span>
                            <span>{motivator}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Demotivators */}
                    <div>
                      <h4 className="font-semibold mb-3 text-sm text-destructive">{t('step1.demotivators')}</h4>
                      <div className="grid gap-2">
                        {(getTranslation(type.id, 'demotivators') as string[]).map((demotivator, index) => (
                          <div key={index} className="flex gap-2 items-start text-sm">
                            <span className="text-destructive">−</span>
                            <span>{demotivator}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Theoretical Source */}
                    <div className="pt-3 border-t">
                      <p className="text-xs text-muted-foreground">
                        <span className="font-medium">{t('step1.theoreticalSource')}:</span> {getTranslation(type.id, 'theoreticalSource')}
                      </p>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
            {isSelected && <div className="w-5 h-5 rounded-full bg-accent flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>}
          </div>
          <CardDescription className="text-sm">
            {getTranslation(type.id, 'description')}
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex flex-wrap gap-1">
            {(getTranslation(type.id, 'keywords') as string[]).slice(0, 3).map((keyword: string, index: number) => <Badge key={index} variant="secondary" className="text-xs">
                {keyword}
              </Badge>)}
          </div>
        </CardContent>
      </Card>;
  };
  return <div className="space-y-8">
      {/* Step Progress */}
      <StepProgressChips 
        currentStep={1} 
        canProceedToStep2={true} 
        canProceedToStep3={true}
        onStepChange={onStepChange}
      />

      {/* Employee Information */}
      <Card className="bg-card/50 border-border/50">
        <CardContent className="pt-6">
          <div className="max-w-md">
            <Label htmlFor="employee-name" className="text-sm font-medium">
              {t('step1.employeeName')}
            </Label>
            <Input id="employee-name" placeholder={t('step1.employeeNamePlaceholder')} value={employee.name} onChange={e => updateEmployee({
            name: e.target.value
          })} className="mt-1" />
          </div>
        </CardContent>
      </Card>

      {/* Motivation Types Selection */}
      <div className="space-y-8">
        <div>
          <h3 className="text-xl font-semibold mb-2">{t('step1.motivationTypesTitle')}</h3>
          <p className="text-muted-foreground">
            {t('step1.motivationTypesDescription')}
          </p>
        </div>

        {/* Internal Motivation Row */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <h4 className="text-lg font-semibold">{t('step1.internalMotivation')}</h4>
            <Badge className="bg-primary text-primary-foreground">
              {t('step1.selfDriven')}
            </Badge>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {internalTypes.map(type => <MotivationTypeCard key={type.id} type={type} />)}
          </div>
        </div>

        {/* External Motivation Row */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <h4 className="text-lg font-semibold">{t('step1.externalMotivation')}</h4>
            <Badge className="bg-accent text-accent-foreground">
              {t('step1.environmentDriven')}
            </Badge>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {externalTypes.map(type => <MotivationTypeCard key={type.id} type={type} />)}
          </div>
        </div>
      </div>

      {/* Selection Summary */}
      {employee.motivationTypes.length > 0 && <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
          <h4 className="font-medium mb-2">{t('step1.selectedTypes')}:</h4>
          <div className="flex flex-wrap gap-2">
            {employee.motivationTypes.map(typeId => {
          const type = motivationTypes.find(t => t.id === typeId);
          return type ? <Badge key={typeId} className="bg-accent text-white">
                  {getTranslation(type.id, 'name')}
                </Badge> : null;
        })}
          </div>
        </div>}
    </div>;
};