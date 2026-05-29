import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { ExternalLink } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { legoBlocks } from '@/data/legoBlocks';
import { motivationTypes } from '@/data/motivationTypes';
import { useLegoBlockTranslation } from '@/hooks/useLegoBlockTranslation';
import { useMotivationTypeTranslation } from '@/hooks/useMotivationTypeTranslation';
import { useTranslation } from '@/hooks/useTranslation';

interface RecipeModalProps {
  isOpen: boolean;
  blockId: string | null;
  onClose: () => void;
}

export const RecipeModal: React.FC<RecipeModalProps> = ({ isOpen, blockId, onClose }) => {
  const block = blockId ? legoBlocks.find(b => b.id === blockId) : null;
  const { getTranslation: getBlockTranslation } = useLegoBlockTranslation();
  const { getTranslation: getTypeTranslation } = useMotivationTypeTranslation();
  const { t } = useTranslation();

  if (!block) return null;

  // Get translated content
  const blockName = getBlockTranslation(block.id, 'name') as string;
  const blockDescription = getBlockTranslation(block.id, 'description') as string;
  const blockEffect = getBlockTranslation('effects', block.effect) as string;
  const blockFrequency = getBlockTranslation(block.id, 'frequency') as string;
  const blockImplementation = getBlockTranslation(block.id, 'implementation') as string;
  
  // Get recipe translations
  const recipeGoal = getBlockTranslation(block.id, 'recipe.goal') as string;
  const recipePreparation = getBlockTranslation(block.id, 'recipe.preparation') as string[];
  const recipeAlgorithm = getBlockTranslation(block.id, 'recipe.algorithm') as string[];
  const recipeMistakes = getBlockTranslation(block.id, 'recipe.mistakes') as string[];
  const recipeResult = getBlockTranslation(block.id, 'recipe.result') as string;
  const recipeMeasurement = getBlockTranslation(block.id, 'recipe.measurement') as string[];
  const recipeReferences = getBlockTranslation(block.id, 'recipe.references') as any[];

  const getEffectColor = (effect: string) => {
    switch (effect) {
      case 'immediate':
        return 'bg-success text-white';
      case 'delayed':
        return 'bg-secondary text-secondary-foreground';
      case 'longterm':
        return 'bg-primary text-white';
      default:
        return 'bg-secondary';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between">
          <div className="flex-1">
              <DialogTitle className="text-xl">{blockName}</DialogTitle>
              <DialogDescription className="mt-1">
                {blockDescription}
              </DialogDescription>
            </div>
            <div className="flex items-center gap-1 ml-4">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className={`w-2.5 h-2.5 rounded-full ${
                    i < Math.floor(block.power / 2)
                      ? block.power >= 8 
                        ? 'bg-success' 
                        : block.power >= 6 
                        ? 'bg-accent' 
                        : 'bg-muted-foreground'
                      : 'bg-border'
                  }`}
                />
              ))}
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Block Overview */}
          <div className="flex flex-wrap gap-3">
            <Badge className={getEffectColor(block.effect)}>
              {t('recipeModal.effectLabel', { effect: blockEffect })}
            </Badge>
            <Badge variant="outline">
              {blockFrequency}
            </Badge>
            <Badge variant="outline">
              {blockImplementation}
            </Badge>
          </div>

          {/* Suitable For */}
          <div>
            <h4 className="font-semibold mb-2">{t('recipeModal.suitableFor')}</h4>
            <div className="flex flex-wrap gap-2">
              {block.suitableFor.map(typeId => {
                const type = motivationTypes.find(t => t.id === typeId);
                return type ? (
                  <Badge key={typeId} variant="secondary">
                    {getTypeTranslation(type.id, 'name') as string}
                  </Badge>
                ) : null;
              })}
            </div>
          </div>

          {/* Implementation Recipe */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">{t('recipeModal.implementationRecipe')}</h4>
            
            {/* Goal */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">{t('recipeModal.goal')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{recipeGoal}</p>
              </CardContent>
            </Card>

            {/* Preparation */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">{t('recipeModal.preparation')}</CardTitle>
                <CardDescription>{t('recipeModal.preparationDescription')}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {recipePreparation.map((step, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <span className="flex-shrink-0 w-5 h-5 bg-accent text-white rounded-full flex items-center justify-center text-xs">
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Algorithm */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">{t('recipeModal.implementation')}</CardTitle>
                <CardDescription>{t('recipeModal.implementationDescription')}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {recipeAlgorithm.map((step, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <span className="flex-shrink-0 w-5 h-5 bg-primary text-white rounded-full flex items-center justify-center text-xs">
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Common Mistakes */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">{t('recipeModal.mistakes')}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {recipeMistakes.map((mistake, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <span className="flex-shrink-0 w-5 h-5 bg-destructive text-white rounded-full flex items-center justify-center text-xs">
                        !
                      </span>
                      {mistake}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Expected Results */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">{t('recipeModal.expectedResults')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-success font-medium">{recipeResult}</p>
              </CardContent>
            </Card>

            {/* Measurement */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">{t('recipeModal.measurement')}</CardTitle>
                <CardDescription>{t('recipeModal.measurementDescription')}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-1">
                  {recipeMeasurement.map((metric, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <span className="flex-shrink-0 w-2 h-2 bg-accent rounded-full mt-2" />
                      {metric}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Research & References */}
            {recipeReferences && recipeReferences.length > 0 && (
              <Card className="border-accent/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">{t('recipeModal.references')}</CardTitle>
                  <CardDescription>{t('recipeModal.referencesDescription')}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recipeReferences.map((ref: any, index: number) => (
                      <div key={index} className="flex items-start gap-3 group">
                        <Badge 
                          variant={ref.type === 'limitation' ? 'destructive' : ref.type === 'research' ? 'default' : 'secondary'}
                          className="text-xs shrink-0 mt-0.5"
                        >
                          {ref.type === 'research' ? '📊' : ref.type === 'limitation' ? '⚠️' : '📖'}
                        </Badge>
                        <a 
                          href={ref.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-sm hover:text-accent transition-colors flex items-start gap-1.5 flex-1"
                        >
                          <span className="flex-1">{ref.title}</span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity mt-0.5" />
                        </a>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};