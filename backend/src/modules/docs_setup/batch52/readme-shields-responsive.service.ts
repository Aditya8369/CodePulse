export interface ShieldsResponsiveResult {
  isInlineBadgeRow: boolean;
  hasBadges: boolean;
  isValid: boolean;
}

export class ReadmeShieldsResponsiveService {
  public verifyShieldsResponsive(markdown: string): ShieldsResponsiveResult {
    const hasBadges = markdown.includes("img.shields.io");
    const isInlineBadgeRow = markdown.includes("<p align=\"center\">") || markdown.includes("badge");
    return {
      isInlineBadgeRow,
      hasBadges,
      isValid: isInlineBadgeRow && hasBadges
    };
  }
}
