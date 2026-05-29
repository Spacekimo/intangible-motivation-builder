import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { legoBlocks } from '@/data/legoBlocks';
import { motivationTypes } from '@/data/motivationTypes';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/hooks/useTranslation';
import { useLegoBlockTranslation } from '@/hooks/useLegoBlockTranslation';
interface TimelineProps {
  timeline: Record<string, string | null>;
  updateTimeline: (timeline: Record<string, string | null>) => void;
  selectedMotivationTypes: string[];
}

// Generate 12 weeks across 3 months
const generateWeeks = () => {
  const weeks = [];
  for (let month = 1; month <= 3; month++) {
    for (let week = 1; week <= 4; week++) {
      weeks.push({
        key: `m${month}w${week}`,
        month,
        week,
        label: `Month ${month}, Week ${week}`
      });
    }
  }
  return weeks;
};
const weeks = generateWeeks();
export const Timeline: React.FC<TimelineProps> = ({
  timeline,
  updateTimeline,
  selectedMotivationTypes
}) => {
  const {
    t
  } = useTranslation();
  const { getTranslation } = useLegoBlockTranslation();
  const [showBlockSelector, setShowBlockSelector] = useState<string | null>(null);

  // Sort all blocks: recommended (compatible) first, then others
  const sortedBlocks = [...legoBlocks].sort((a, b) => {
    const aIsCompatible = selectedMotivationTypes.length === 0 || a.suitableFor.some(type => selectedMotivationTypes.includes(type));
    const bIsCompatible = selectedMotivationTypes.length === 0 || b.suitableFor.some(type => selectedMotivationTypes.includes(type));
    if (aIsCompatible && !bIsCompatible) return -1;
    if (!aIsCompatible && bIsCompatible) return 1;
    return 0;
  });
  const isBlockRecommended = (blockId: string) => {
    const block = legoBlocks.find(b => b.id === blockId);
    return block && (selectedMotivationTypes.length === 0 || block.suitableFor.some(type => selectedMotivationTypes.includes(type)));
  };
  const removeBlock = (weekKey: string) => {
    const newTimeline = {
      ...timeline,
      [weekKey]: null
    };
    updateTimeline(newTimeline);
  };
  const selectBlock = (weekKey: string, blockId: string) => {
    const newTimeline = {
      ...timeline,
      [weekKey]: blockId
    };
    updateTimeline(newTimeline);
    setShowBlockSelector(null);
  };
  const WeekSlot = ({
    week
  }: {
    week: typeof weeks[0];
  }) => {
    const blockId = timeline[week.key];
    const block = blockId ? legoBlocks.find(b => b.id === blockId) : null;
    return <div className="min-h-32 border-2 border-dashed border-border rounded-lg transition-colors">
        {block ? <div className="p-3 h-full">
            <div className="bg-card border border-border rounded-lg p-3 h-full flex flex-col">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-medium text-sm leading-tight">{getTranslation(block.id, 'name')}</h4>
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hover:bg-destructive hover:text-white" onClick={() => removeBlock(week.key)}>
                  ×
                </Button>
              </div>
              <p className="text-xs text-muted-foreground flex-1">
                {getTranslation(block.id, 'description')}
              </p>
              <div className="mt-2">
                <Badge variant="secondary" className={cn('text-xs', block.effect === 'immediate' && 'bg-success text-white', block.effect === 'delayed' && 'bg-secondary text-secondary-foreground', block.effect === 'longterm' && 'bg-primary text-white')}>
                  {t(`effects.${block.effect}`)}
                </Badge>
              </div>
            </div>
          </div> : <div className="p-3 h-full flex items-center justify-center">
            <Button variant="ghost" className="text-muted-foreground hover:text-primary text-sm" onClick={() => setShowBlockSelector(week.key)}>
              {t('step3.addBlock')}
            </Button>
          </div>}
      </div>;
  };
  return <div className="space-y-6">
      {/* Available Blocks */}
      

      {/* Timeline Grid */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">{t('step3.timelineTitle')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {[1, 2, 3].map(month => <div key={month}>
                <h3 className="font-semibold text-lg mb-3 text-primary">
                  {t('step3.month', {
                number: month.toString()
              })}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {weeks.filter(week => week.month === month).map(week => <div key={week.key}>
                        <div className="text-sm font-medium mb-2 text-center">
                          {t('step3.week', {
                    number: week.week.toString()
                  })}
                        </div>
                        <WeekSlot week={week} />
                      </div>)}
                </div>
              </div>)}
          </div>
        </CardContent>
      </Card>

      {/* Block Selector Modal */}
      {showBlockSelector && <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-lg p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto mx-4">
            <h3 className="font-semibold text-lg mb-4">
              {t('step3.selectBlockFor', {
            label: weeks.find(w => w.key === showBlockSelector)?.label || ''
          })}
            </h3>
            <div className="grid gap-3">
              {sortedBlocks.map(block => {
            const isRecommended = isBlockRecommended(block.id);
            return <div key={block.id} className={cn("p-3 border rounded-lg hover:bg-accent/10 cursor-pointer", isRecommended ? "border-accent/50 bg-accent/5" : "border-border")} onClick={() => selectBlock(showBlockSelector, block.id)}>
                    <div className="flex items-start justify-between mb-1">
                      <h4 className="font-medium">{getTranslation(block.id, 'name')}</h4>
                      <Badge variant="secondary" className={cn('text-xs', block.effect === 'immediate' && 'bg-success text-white', block.effect === 'delayed' && 'bg-secondary text-secondary-foreground', block.effect === 'longterm' && 'bg-primary text-white')}>
                        {t(`effects.${block.effect}`)}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{getTranslation(block.id, 'description')}</p>
                  </div>;
          })}
            </div>
            <div className="flex justify-end mt-6">
              <Button variant="outline" onClick={() => setShowBlockSelector(null)}>
                {t('step3.cancel')}
              </Button>
            </div>
          </div>
        </div>}
    </div>;
};