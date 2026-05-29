import { useTranslation } from '@/hooks/useTranslation';
import { useLegoBlockTranslation } from '@/hooks/useLegoBlockTranslation';
import { legoBlocks } from '@/data/legoBlocks';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface SimplifiedPlanProps {
  selectedMotivationTypes: string[];
}

export const SimplifiedPlan = ({ selectedMotivationTypes }: SimplifiedPlanProps) => {
  const { t } = useTranslation();
  const { getTranslation } = useLegoBlockTranslation();
  const [showMore, setShowMore] = useState(false);

  // Calculate top practices based on motivation types and power score
  const scoredBlocks = legoBlocks.map(block => {
    const matchScore = block.suitableFor.filter(type => 
      selectedMotivationTypes.includes(type)
    ).length;
    const effectBonus = block.effect === 'immediate' ? 2 : block.effect === 'delayed' ? 1 : 0;
    const totalScore = (matchScore * 10) + block.power + effectBonus;
    return { ...block, score: totalScore };
  });

  const sortedBlocks = scoredBlocks.sort((a, b) => b.score - a.score);
  const topPractices = sortedBlocks.slice(0, 3);
  const additionalPractices = sortedBlocks.slice(3, 10);

  const getPriorityColor = (index: number) => {
    if (index === 0) return 'bg-red-500 hover:bg-red-600';
    if (index === 1) return 'bg-orange-500 hover:bg-orange-600';
    return 'bg-yellow-500 hover:bg-yellow-600';
  };

  const getPriorityBorder = (index: number) => {
    if (index === 0) return 'border-red-500';
    if (index === 1) return 'border-orange-500';
    return 'border-yellow-500';
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl md:text-3xl font-bold">{t('simplifiedPlan.title')}</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          {t('simplifiedPlan.description')}
        </p>
      </div>

      <div className="space-y-4">
        {topPractices.map((block, index) => (
          <Card key={block.id} className={`border-2 ${getPriorityBorder(index)}`}>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge className={getPriorityColor(index)}>
                      {t('simplifiedPlan.top')}-{index + 1}
                    </Badge>
                    <Badge variant="outline">
                      {getTranslation('effects', block.effect as string) as string}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl">
                    {getTranslation(block.id, 'name') as string}
                  </CardTitle>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                {getTranslation(block.id, 'description') as string}
              </p>
              
              <div className="bg-accent/10 p-4 rounded-lg space-y-2">
                <h4 className="font-semibold">{t('simplifiedPlan.whatToDo')}:</h4>
                <p className="text-sm">
                  {getTranslation(block.id, 'implementation') as string}
                </p>
              </div>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span>
                  {t('simplifiedPlan.frequency')}: {getTranslation(block.id, 'frequency') as string}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {additionalPractices.length > 0 && (
        <div className="space-y-4">
          <Button
            variant="outline"
            className="w-full"
            onClick={() => setShowMore(!showMore)}
          >
            {showMore ? (
              <>
                <ChevronUp className="w-4 h-4 mr-2" />
                {t('simplifiedPlan.hideAdditional')}
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4 mr-2" />
                {t('simplifiedPlan.showAdditional')} ({additionalPractices.length})
              </>
            )}
          </Button>

          {showMore && (
            <div className="grid gap-4">
              {additionalPractices.map(block => (
                <Card key={block.id}>
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {getTranslation(block.id, 'name') as string}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      {getTranslation(block.id, 'description') as string}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>{getTranslation(block.id, 'frequency') as string}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
