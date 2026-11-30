export interface GuidelinesDarkThemeResult {
  hasHighContrastCodeBlocks: boolean;
  hasShadcnConventions: boolean;
  isValid: boolean;
}

export class GuidelinesDarkThemeService {
  public verifyGuidelinesDark(markdown: string): GuidelinesDarkThemeResult {
    const hasHighContrastCodeBlocks = markdown.includes('```typescript') || markdown.includes('```tsx');
    const hasShadcnConventions = markdown.includes('shadcn') && markdown.includes('TypeScript');
    return {
      hasHighContrastCodeBlocks,
      hasShadcnConventions,
      isValid: hasHighContrastCodeBlocks && hasShadcnConventions
    };
  }
}
