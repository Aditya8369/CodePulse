export interface GuidelinesA11yResult {
  hasFencedCodeLanguages: boolean;
}

export class GuidelinesA11yService {
  public verifyGuidelinesA11y(markdown: string): GuidelinesA11yResult {
    return {
      hasFencedCodeLanguages: markdown.includes('```typescript') || markdown.includes('```tsx')
    };
  }
}
