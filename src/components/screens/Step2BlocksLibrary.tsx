import React, { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Mail } from 'lucide-react';
import { legoBlocks } from '@/data/legoBlocks';
import { motivationTypes } from '@/data/motivationTypes';
import { AppState } from '@/types';
import { cn } from '@/lib/utils';
import { RecipeModal } from '../RecipeModal';
import { useTranslation } from '@/hooks/useTranslation';
import { useMotivationTypeTranslation } from '@/hooks/useMotivationTypeTranslation';
import { useLegoBlockTranslation } from '@/hooks/useLegoBlockTranslation';
import { StepProgressChips } from '@/components/StepProgressChips';

interface Step2BlocksLibraryProps {
  selectedMotivationTypes: string[];
  selectedBlocks: string[];
  updateSelectedBlocks: (blocks: string[]) => void;
  ui: AppState['ui'];
  updateUI: (ui: Partial<AppState['ui']>) => void;
  onStepChange?: (step: number) => void;
}

export const Step2BlocksLibrary: React.FC<Step2BlocksLibraryProps> = ({
  selectedMotivationTypes,
  selectedBlocks,
  updateSelectedBlocks,
  ui,
  updateUI,
  onStepChange
}) => {
  const { t } = useTranslation();
  const { getTranslation } = useMotivationTypeTranslation();
  const { getTranslation: getBlockTranslation } = useLegoBlockTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBySelected, setFilterBySelected] = useState(false);

  const filteredBlocks = useMemo(() => {
    // Exclude the adaptation block from the library
    let blocks = legoBlocks.filter(block => block.id !== 'adaptation');

    // Filter by search term
    if (searchTerm) {
      blocks = blocks.filter(block =>
        block.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        block.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by selected motivation types
    if (filterBySelected && selectedMotivationTypes.length > 0) {
      blocks = blocks.filter(block =>
        block.suitableFor.some(type => selectedMotivationTypes.includes(type))
      );
    }

    return blocks;
  }, [searchTerm, filterBySelected, selectedMotivationTypes]);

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

  const getEffectLabel = (effect: string) => {
    return getBlockTranslation('effects', effect as any) as string || effect;
  };

  const getPowerColor = (power: number) => {
    if (power >= 8) return 'text-success';
    if (power >= 6) return 'text-accent';
    return 'text-muted-foreground';
  };

  const toggleBlockSelection = (blockId: string) => {
    if (selectedBlocks.includes(blockId)) {
      updateSelectedBlocks(selectedBlocks.filter(id => id !== blockId));
    } else {
      updateSelectedBlocks([...selectedBlocks, blockId]);
    }
  };

  const LegoBlockCard = ({ block }: { block: typeof legoBlocks[0] }) => {
    const isCompatible = block.suitableFor.some(type => 
      selectedMotivationTypes.includes(type)
    );
    const isSelected = selectedBlocks.includes(block.id);

    return (
      <Card className={cn(
        'transition-all duration-300 hover:shadow-medium',
        isCompatible ? 'ring-1 ring-accent/30 bg-accent/5' : '',
        isSelected ? 'ring-2 ring-primary bg-primary/5' : ''
      )}>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2 flex-1">
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => toggleBlockSelection(block.id)}
                className="w-4 h-4 rounded border-border cursor-pointer"
              />
              <CardTitle className="text-lg leading-tight">{getBlockTranslation(block.id, 'name')}</CardTitle>
            </div>
            <div className="flex items-center gap-1 ml-2">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    'w-2 h-2 rounded-full',
                    i < Math.floor(block.power / 2)
                      ? getPowerColor(block.power).replace('text-', 'bg-')
                      : 'bg-border'
                  )}
                />
              ))}
            </div>
          </div>
          <CardDescription className="text-sm">
            {getBlockTranslation(block.id, 'description')}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <Badge className={getEffectColor(block.effect)}>
              {getEffectLabel(block.effect)}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {getBlockTranslation(block.id, 'frequency')}
            </Badge>
          </div>

          <div>
            <Label className="text-xs text-muted-foreground">Suitable for:</Label>
            <div className="flex flex-wrap gap-1 mt-1">
              {block.suitableFor.map(typeId => {
                const type = motivationTypes.find(t => t.id === typeId);
                const isSelected = selectedMotivationTypes.includes(typeId);
                return type ? (
                  <Badge 
                    key={typeId} 
                    variant={isSelected ? "default" : "secondary"}
                    className={cn(
                      'text-xs',
                      isSelected ? 'bg-accent text-white' : ''
                    )}
                  >
                    {getTranslation(type.id, 'name')}
                  </Badge>
                ) : null;
              })}
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => updateUI({ 
              showRecipeModal: true, 
              selectedRecipe: block.id 
            })}
          >
            {t('step2.viewRecipe')}
          </Button>
        </CardContent>
      </Card>
    );
  };

  const MissingPracticeCard = () => {
    const handleEmailClick = () => {
      const subject = encodeURIComponent('Missing Practice Suggestion - Motivation Constructor');
      const body = encodeURIComponent(
        'Hello Marat,\n\n' +
        'I would like to suggest a new motivation practice for the Constructor:\n\n' +
        'Practice name: \n' +
        'Description: \n' +
        'Why it would be useful: \n\n' +
        'Best regards'
      );
      window.location.href = `mailto:marat.kee@outlook.com?subject=${subject}&body=${body}`;
    };

    return (
      <Card className="transition-all duration-300 hover:shadow-medium border-2 border-dashed border-accent/50 bg-accent/5">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-accent" />
            <CardTitle className="text-lg leading-tight">
              {t('step2.missingPracticeTitle')}
            </CardTitle>
          </div>
          <CardDescription className="text-sm">
            {t('step2.missingPracticeDescription')}
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <Button
            variant="default"
            className="w-full bg-accent hover:bg-accent/90"
            onClick={handleEmailClick}
          >
            <Mail className="h-4 w-4 mr-2" />
            {t('step2.suggestPractice')}
          </Button>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      {/* Step Progress */}
      <StepProgressChips 
        currentStep={2} 
        canProceedToStep2={true} 
        canProceedToStep3={true}
        onStepChange={onStepChange}
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Label htmlFor="search" className="text-sm font-medium">
            {t('step2.search')}
          </Label>
          <Input
            id="search"
            placeholder="Search by name or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="mt-1"
          />
        </div>
        
        {selectedMotivationTypes.length > 0 && (
          <div className="flex items-end">
            <Button
              variant={filterBySelected ? "default" : "outline"}
              onClick={() => setFilterBySelected(!filterBySelected)}
              className={cn(
                filterBySelected && 'bg-accent hover:bg-accent/90'
              )}
            >
              {t('step2.filterCompatible')}
            </Button>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="text-sm text-muted-foreground">
        {t('step2.blocksFound', { count: filteredBlocks.length.toString() })}
        {selectedMotivationTypes.length > 0 && (
          <span className="ml-2">
            • {filteredBlocks.filter(block => 
              block.suitableFor.some(type => selectedMotivationTypes.includes(type))
            ).length} compatible with your selection
          </span>
        )}
      </div>

      {/* Blocks Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredBlocks.map(block => (
          <LegoBlockCard key={block.id} block={block} />
        ))}
        
        {/* Missing Practice Card - only show when not searching */}
        {!searchTerm && (
          <MissingPracticeCard />
        )}
      </div>

      {/* No Results */}
      {filteredBlocks.length === 0 && (
        <div className="text-center py-12">
          <div className="text-muted-foreground mb-2">No blocks found</div>
          <Button
            variant="outline"
            onClick={() => {
              setSearchTerm('');
              setFilterBySelected(false);
            }}
          >
            Clear Filters
          </Button>
        </div>
      )}

      {/* Recipe Modal */}
      <RecipeModal
        isOpen={ui.showRecipeModal}
        blockId={ui.selectedRecipe}
        onClose={() => updateUI({ showRecipeModal: false, selectedRecipe: null })}
      />
    </div>
  );
};