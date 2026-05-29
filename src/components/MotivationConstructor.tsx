import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Step1EmployeeSelection } from './screens/Step1EmployeeSelection';
import { Step2BlocksLibrary } from './screens/Step2BlocksLibrary';
import { Step3RoadmapBuilder } from './screens/Step3RoadmapBuilder';
import { HeroSection } from './HeroSection';
import { NextStepsGuide } from './NextStepsGuide';
import { AppState } from '@/types';
import { useTranslation } from '@/hooks/useTranslation';
import { toast } from 'sonner';
import { legoBlocks } from '@/data/legoBlocks';

const STORAGE_KEY = 'motivation-constructor-state';

export const MotivationConstructor: React.FC = () => {
  const { t } = useTranslation();
  
  // Initialize state from localStorage if available
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...parsed,
          ui: {
            showRecipeModal: false,
            selectedRecipe: null,
            dropdownOpen: null
          }
        };
      }
    } catch (error) {
      console.error('Failed to load saved state:', error);
    }
    
    return {
      currentStep: 1,
      employee: {
        name: '',
        motivationTypes: []
      },
      selectedBlocks: [],
      timeline: {},
      ui: {
        showRecipeModal: false,
        selectedRecipe: null,
        dropdownOpen: null
      }
    };
  });

  // Save state to localStorage whenever it changes
  useEffect(() => {
    try {
      const stateToSave = {
        currentStep: state.currentStep,
        employee: state.employee,
        selectedBlocks: state.selectedBlocks,
        timeline: state.timeline
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
    } catch (error) {
      console.error('Failed to save state:', error);
    }
  }, [state.currentStep, state.employee, state.selectedBlocks, state.timeline]);

  // Show restore banner if there's saved progress
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.currentStep > 1 || parsed.employee.motivationTypes.length > 0) {
          toast.success(t('progress.restored'), {
            duration: 5000
          });
        }
      }
    } catch (error) {
      // Ignore
    }
  }, []);

  const updateState = (updates: Partial<AppState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  const updateEmployee = (employee: Partial<AppState['employee']>) => {
    setState(prev => ({
      ...prev,
      employee: { ...prev.employee, ...employee }
    }));
  };

  const updateTimeline = (timeline: Record<string, string | null>) => {
    setState(prev => ({ ...prev, timeline }));
  };

  const updateUI = (ui: Partial<AppState['ui']>) => {
    setState(prev => ({
      ...prev,
      ui: { ...prev.ui, ...ui }
    }));
  };

  const updateSelectedBlocks = (blocks: string[]) => {
    setState(prev => ({ ...prev, selectedBlocks: blocks }));
  };

  const prefillTimeline = () => {
    const newTimeline: Record<string, string | null> = {};
    const weeks = [];
    
    // Generate week keys
    for (let month = 1; month <= 3; month++) {
      for (let week = 1; week <= 4; week++) {
        weeks.push(`m${month}w${week}`);
      }
    }
    
    let weekIndex = 0;
    state.selectedBlocks.forEach((blockId, index) => {
      if (weekIndex >= weeks.length) return;
      
      const block = legoBlocks.find((b: any) => b.id === blockId);
      if (!block) return;
      
      // Add the block
      newTimeline[weeks[weekIndex]] = blockId;
      weekIndex++;
      
      // Add adaptation period after delayed or longterm blocks
      if ((block.effect === 'delayed' || block.effect === 'longterm') && weekIndex < weeks.length) {
        newTimeline[weeks[weekIndex]] = 'adaptation';
        weekIndex++;
      }
    });
    
    updateTimeline(newTimeline);
  };

  const canProceedToStep2 = true; // Allow free navigation between all steps
  const canProceedToStep3 = true; // Allow free navigation between all steps

  const goToStep = (step: number) => {
    updateState({ currentStep: step });
  };

  const nextStep = () => {
    if (state.currentStep < 3) {
      // Prefill timeline when moving from step 2 to step 3
      if (state.currentStep === 2 && state.selectedBlocks.length > 0) {
        prefillTimeline();
      }
      updateState({ currentStep: state.currentStep + 1 });
    }
  };

  const prevStep = () => {
    if (state.currentStep > 1) {
      updateState({ currentStep: state.currentStep - 1 });
    }
  };

  const renderCurrentStep = () => {
    switch (state.currentStep) {
      case 1:
        return (
          <>
            <Step1EmployeeSelection
              employee={state.employee}
              updateEmployee={updateEmployee}
              onStepChange={goToStep}
            />
            {state.employee.motivationTypes.length > 0 && (
              <NextStepsGuide step={1} />
            )}
          </>
        );
      case 2:
        return (
          <>
            <Step2BlocksLibrary
              selectedMotivationTypes={state.employee.motivationTypes}
              selectedBlocks={state.selectedBlocks}
              updateSelectedBlocks={updateSelectedBlocks}
              ui={state.ui}
              updateUI={updateUI}
              onStepChange={goToStep}
            />
            {state.selectedBlocks.length > 0 && (
              <NextStepsGuide step={2} />
            )}
          </>
        );
      case 3:
        return (
          <Step3RoadmapBuilder
            employee={state.employee}
            timeline={state.timeline}
            updateTimeline={updateTimeline}
            selectedBlocks={state.selectedBlocks}
            onStepChange={goToStep}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <HeroSection />

      <div className="container mx-auto py-8 px-4">
        {/* Main Content */}
        <Card className="max-w-6xl mx-auto shadow-large">
          <CardContent className="p-6 md:p-8">
            {renderCurrentStep()}
          </CardContent>
        </Card>

        {/* Bottom Navigation */}
        <div className="flex justify-between items-center max-w-6xl mx-auto mt-6">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={state.currentStep === 1}
            className="min-w-24"
          >
            {t('navigation.back')}
          </Button>
          
          <div className="text-sm text-muted-foreground">
            {t('app.stepIndicator', { current: state.currentStep.toString(), total: '3' })}
          </div>

          <Button
            onClick={nextStep}
            disabled={state.currentStep === 3}
            className="min-w-24"
          >
            {state.currentStep === 3 ? t('navigation.complete') : t('navigation.next')}
          </Button>
        </div>
      </div>
    </div>
  );
};