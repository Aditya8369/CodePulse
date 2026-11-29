export class AccessibleHighlightFormatterService {
  formatAccessibleHighlight(segments: Array<{ text: string; isMatch: boolean }>): string {
    return segments
      .map(s => {
        if (s.isMatch) {
          return `<mark class="highlight-match" aria-label="matching text">${s.text}</mark>`;
        }
        return s.text;
      })
      .join('');
  }

  calculateContrastRatio(luminance1: number, luminance2: number): number {
    const l1 = Math.max(luminance1, luminance2);
    const l2 = Math.min(luminance1, luminance2);
    const ratio = (l1 + 0.05) / (l2 + 0.05);
    return Math.round(ratio * 10) / 10;
  }
}
