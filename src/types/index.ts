export interface MotivationType {
  id: string;
  name: string;
  description: string;
  category: 'internal' | 'external';
  keywords: string[];
  detailedDescription: string;
  behaviorSigns: string[];
  examplePhrases: string[];
  motivators: string[];
  demotivators: string[];
  identificationHints: string[];
  theoreticalSource: string;
  hybridNotes?: string;
}

export interface Reference {
  title: string;
  url: string;
  type: 'research' | 'methodology' | 'case-study' | 'limitation';
}

export interface LegoBlock {
  id: string;
  name: string;
  description: string;
  suitableFor: string[];
  effect: 'immediate' | 'delayed' | 'longterm';
  frequency: string;
  implementation: string;
  power: number;
  recipe: {
    goal: string;
    preparation: string[];
    algorithm: string[];
    mistakes: string[];
    result: string;
    measurement: string[];
    references?: Reference[];
  };
}

export interface AppState {
  currentStep: number;
  employee: {
    name: string;
    motivationTypes: string[];
  };
  selectedBlocks: string[];
  timeline: Record<string, string | null>;
  ui: {
    showRecipeModal: boolean;
    selectedRecipe: string | null;
    dropdownOpen: string | null;
  };
}

export interface TimelineWeek {
  key: string;
  month: number;
  week: number;
  label: string;
}