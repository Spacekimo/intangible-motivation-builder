import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Timeline } from '../Timeline';
import { SimplifiedPlan } from '../SimplifiedPlan';
import { FinalGuidance } from '../FinalGuidance';
import { AppState } from '@/types';
import { exportRoadmap } from '@/lib/txtExport';
import { useTranslation } from '@/hooks/useTranslation';
import { legoBlocks } from '@/data/legoBlocks';
import { Sparkles, Trash2, Download, FileText, Calendar } from 'lucide-react';
import { StepProgressChips } from '@/components/StepProgressChips';

interface Step3RoadmapBuilderProps {
  employee: AppState['employee'];
  timeline: AppState['timeline'];
  updateTimeline: (timeline: Record<string, string | null>) => void;
  selectedBlocks: string[];
  onStepChange?: (step: number) => void;
}

export const Step3RoadmapBuilder: React.FC<Step3RoadmapBuilderProps> = ({
  employee,
  timeline,
  updateTimeline,
  selectedBlocks,
  onStepChange
}) => {
  const { t } = useTranslation();
  const [activeView, setActiveView] = useState<'simplified' | 'timeline'>('simplified');
  
  const handleExport = () => {
    exportRoadmap({
      employeeName: employee.name || 'Employee',
      selectedMotivationTypes: employee.motivationTypes,
      timeline
    });
  };

  const handlePrefill = () => {
    // Get recommended blocks EXCLUDING adaptation period
    const recommendedBlocks = legoBlocks.filter(block => 
      block.id !== 'adaptation' &&
      (employee.motivationTypes.length === 0 || 
      block.suitableFor.some(type => employee.motivationTypes.includes(type)) ||
      block.suitableFor.includes('all'))
    );

    // Fill every other week (weeks 1, 3, 5, 7, 9, 11) with activities
    const newTimeline: Record<string, string | null> = {};
    const weeksToFill = [
      'm1w1', 'm1w3', 'm2w1', 'm2w3', 'm3w1', 'm3w3'
    ];

    weeksToFill.forEach((weekKey, index) => {
      if (index < recommendedBlocks.length) {
        newTimeline[weekKey] = recommendedBlocks[index].id;
      }
    });

    // Now scan for delayed/longterm blocks and insert adaptation periods after them
    const allWeeks = [
      'm1w1', 'm1w2', 'm1w3', 'm1w4',
      'm2w1', 'm2w2', 'm2w3', 'm2w4',
      'm3w1', 'm3w2', 'm3w3', 'm3w4'
    ];

    allWeeks.forEach((weekKey, index) => {
      const blockId = newTimeline[weekKey];
      if (blockId) {
        const block = legoBlocks.find(b => b.id === blockId);
        // If this is a delayed or longterm block AND there's a next week available
        if (block && (block.effect === 'delayed' || block.effect === 'longterm')) {
          const nextWeekIndex = index + 1;
          if (nextWeekIndex < allWeeks.length) {
            const nextWeekKey = allWeeks[nextWeekIndex];
            // Only insert adaptation if the next week is empty
            if (!newTimeline[nextWeekKey]) {
              newTimeline[nextWeekKey] = 'adaptation';
            }
          }
        }
      }
    });

    // Keep existing structure with all 12 weeks
    const fullTimeline = {
      m1w1: null, m1w2: null, m1w3: null, m1w4: null,
      m2w1: null, m2w2: null, m2w3: null, m2w4: null,
      m3w1: null, m3w2: null, m3w3: null, m3w4: null,
      ...newTimeline
    };

    updateTimeline(fullTimeline);
  };

  const handleClear = () => {
    const emptyTimeline = {
      m1w1: null, m1w2: null, m1w3: null, m1w4: null,
      m2w1: null, m2w2: null, m2w3: null, m2w4: null,
      m3w1: null, m3w2: null, m3w3: null, m3w4: null
    };
    updateTimeline(emptyTimeline);
  };

  const timelineBlocks = Object.values(timeline).filter(block => block !== null);
  // 100% completion = 6 filled weeks (50% of 12 weeks)
  // This accounts for the need for adaptation periods after each activity
  const completionPercentage = Math.min(Math.round((timelineBlocks.length / 6) * 100), 100);

  return (
    <div className="space-y-6">
      {/* Step Progress */}
      <StepProgressChips 
        currentStep={3} 
        canProceedToStep2={true} 
        canProceedToStep3={true}
        onStepChange={onStepChange}
      />

      <Tabs value={activeView} onValueChange={(v) => setActiveView(v as any)} className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="simplified" className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            {t('step3.simplifiedView')}
          </TabsTrigger>
          <TabsTrigger value="timeline" className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            {t('step3.timelineView')}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="simplified" className="space-y-6">
          <SimplifiedPlan selectedMotivationTypes={employee.motivationTypes} />
          
          {/* Export Section */}
          <Card>
            <CardHeader>
              <CardTitle>{t('step3.exportTitle')}</CardTitle>
              <CardDescription>
                {t('step3.exportDescription')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <Button onClick={handleExport} className="flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  {t('step3.exportButton')}
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  {t('step3.exportChecklist')}
                </Button>
              </div>
            </CardContent>
          </Card>

          <FinalGuidance />
        </TabsContent>

        <TabsContent value="timeline" className="space-y-6">
          {/* Progress Overview */}
          <Card className="bg-card">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">
                    {employee.name ? t('step3.roadmapTitle', { name: employee.name }) : t('step3.roadmapTitleDefault')}
                  </CardTitle>
                  <CardDescription>
                    {t('step3.timelineDescription', { filled: timelineBlocks.length.toString() })}
                  </CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">
                    {completionPercentage}%
                  </div>
                  <div className="text-xs text-muted-foreground">{t('step3.completionLabel')}</div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="w-full bg-border rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-500"
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>
            </CardContent>
          </Card>

          {/* Timeline Management Buttons */}
          <Card>
            <CardHeader>
              <CardTitle>{t('step3.timelineTitle')}</CardTitle>
              <CardDescription>
                {t('step3.availableBlocksDescription')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                <Button 
                  onClick={handlePrefill}
                  variant="default"
                  className="flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  {t('step3.prefillTimeline')}
                </Button>
                <Button 
                  onClick={handleClear}
                  variant="outline"
                  disabled={timelineBlocks.length === 0}
                  className="flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  {t('step3.clearTimeline')}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Timeline */}
          <Timeline
            timeline={timeline}
            updateTimeline={updateTimeline}
            selectedMotivationTypes={employee.motivationTypes}
          />

          {/* Export Section */}
          <Card>
            <CardHeader>
              <CardTitle>{t('step3.exportTitle')}</CardTitle>
              <CardDescription>
                {t('step3.exportDescription')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                onClick={handleExport}
                disabled={timelineBlocks.length === 0}
              >
                {t('step3.exportButton')}
              </Button>
              {timelineBlocks.length === 0 && (
                <p className="text-sm text-muted-foreground mt-2">
                  {t('step3.exportDisabledMessage')}
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};