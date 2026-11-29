export class ViewportHighlightRendererService {
  getResponsiveHighlightStyles(viewportWidth: number) {
    const isMobile = viewportWidth < 640;
    return {
      wordBreak: 'break-word',
      overflowWrap: 'anywhere' as const,
      fontSize: isMobile ? '0.875rem' : '1rem',
      lineHeight: isMobile ? '1.4' : '1.5',
      maxDisplayChars: isMobile ? 60 : 120
    };
  }

  truncateWithHighlight(text: string, maxChars: number): string {
    if (!text || text.length <= maxChars) return text || '';
    return text.slice(0, maxChars) + '...';
  }
}
