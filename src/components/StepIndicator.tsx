import React from 'react';
import { cn } from '@/lib/utils';

interface StepIndicatorProps {
  currentStep: number;
}

const steps = [
  { number: 1, title: 'Employee & Motivation Types', description: 'Select employee and motivation preferences' },
  { number: 2, title: 'Blocks Library', description: 'Browse and explore motivation techniques' },
  { number: 3, title: 'Roadmap Builder', description: 'Create 12-week implementation timeline' }
];

export const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep }) => {
  return (
    <div className="max-w-4xl mx-auto mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-center flex-1">
            {/* Step Circle */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  'w-12 h-12 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300',
                  currentStep === step.number
                    ? 'bg-primary text-primary-foreground shadow-medium'
                    : currentStep > step.number
                    ? 'bg-success text-success-foreground'
                    : 'bg-secondary text-muted-foreground'
                )}
              >
                {currentStep > step.number ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                ) : (
                  step.number
                )}
              </div>
              
              {/* Step Content */}
              <div className="mt-3 text-center max-w-32">
                <div
                  className={cn(
                    'text-sm font-medium transition-colors',
                    currentStep === step.number
                      ? 'text-primary'
                      : currentStep > step.number
                      ? 'text-success'
                      : 'text-muted-foreground'
                  )}
                >
                  {step.title}
                </div>
                <div className="text-xs text-muted-foreground mt-1 hidden md:block">
                  {step.description}
                </div>
              </div>
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div
                className={cn(
                  'flex-1 h-0.5 mx-4 transition-colors',
                  currentStep > step.number
                    ? 'bg-success'
                    : 'bg-border'
                )}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};