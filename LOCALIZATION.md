# Localization Guide

This application supports multiple languages through a centralized translation system.

## Architecture

The localization system consists of:

1. **LocalizationContext** (`src/contexts/LocalizationContext.tsx`) - Provides language state across the app
2. **useTranslation hook** (`src/hooks/useTranslation.ts`) - Main hook for accessing translations
3. **Translation files** (`src/locales/*.json`) - JSON files containing all translatable strings
4. **Data translations** (`src/locales/data/*.json`) - Separate files for large data structures

## Current Languages

- English (en) - Complete ✅
- Russian (ru) - Fallback to English ⏳
- Spanish (es) - Fallback to English ⏳
- French (fr) - Fallback to English ⏳
- German (de) - Fallback to English ⏳

## Adding a New Language

### 1. Create Translation Files

Create the following files:

```
src/locales/[lang-code].json
src/locales/data/motivationTypes.[lang-code].json
src/locales/data/legoBlocks.[lang-code].json (optional)
```

### 2. Copy English Template

Use `src/locales/en.json` as your template and translate all values:

```json
{
  "app": {
    "title": "Your Translation",
    "subtitle": "Your Translation"
  },
  ...
}
```

### 3. Register Language

Add your language to:

**src/locales/index.ts**:
```typescript
import en from './en.json';
import ru from './ru.json'; // Your new language

const translations: Record<string, any> = {
  en,
  ru, // Add here
  ...
};
```

**src/contexts/LocalizationContext.tsx**:
```typescript
type Language = 'en' | 'ru' | ... // Add your language code
```

**src/components/LanguageSwitcher.tsx**:
```typescript
const languageNames: Record<string, string> = {
  en: 'English',
  ru: 'Русский', // Add your language name
  ...
};
```

## Using Translations in Components

### Basic Usage

```typescript
import { useTranslation } from '@/hooks/useTranslation';

const MyComponent = () => {
  const { t } = useTranslation();
  
  return <h1>{t('app.title')}</h1>;
};
```

### With Variables

```typescript
const message = t('step3.timelineDescription', { 
  filled: '5' 
});
// Result: "3-month implementation timeline • 5/12 weeks planned"
```

### Motivation Types

```typescript
import { useMotivationTypeTranslation } from '@/hooks/useMotivationTypeTranslation';

const { getTranslation } = useMotivationTypeTranslation();
const name = getTranslation('autonomy', 'name');
```

## Translation File Structure

### Main UI Translations (`src/locales/en.json`)

```json
{
  "app": {
    "title": "...",
    "subtitle": "..."
  },
  "navigation": {
    "back": "...",
    "next": "..."
  },
  "step1": { ... },
  "step2": { ... },
  "step3": { ... }
}
```

### Data Translations (`src/locales/data/motivationTypes.en.json`)

```json
{
  "autonomy": {
    "name": "...",
    "description": "...",
    "detailedDescription": "..."
  }
}
```

## Best Practices

1. **Keep keys consistent** - Don't change translation keys, only values
2. **Use variables** - For dynamic content, use `{variableName}` placeholders
3. **Test thoroughly** - Check layout with longer translations (German, Russian)
4. **Fallback to English** - If a translation is missing, English will be used
5. **Cultural sensitivity** - Adapt examples and idioms to target culture

## Language Detection

The app automatically:
1. Checks localStorage for saved language preference
2. Falls back to browser language
3. Defaults to English if no match

Users can manually switch languages using the language switcher in the top navigation.

## Export Functionality

The export system (`src/lib/txtExport.ts`) currently uses English. To add multi-language support:

1. Update `exportRoadmap` to accept language parameter
2. Use translation system within export function
3. Format dates according to locale

## Testing Translations

1. Switch language using the language switcher
2. Navigate through all steps
3. Check that all text updates correctly
4. Verify layout doesn't break with longer text
5. Test export functionality

## Contributing Translations

To contribute a new language translation:

1. Fork the repository
2. Create translation files for your language
3. Test thoroughly
4. Submit a pull request with:
   - Translation files
   - Updated configuration
   - Screenshots showing the translation in action

## Need Help?

- Check existing translations for examples
- Refer to the English version for context
- Contact the maintainer for clarification on unclear strings
