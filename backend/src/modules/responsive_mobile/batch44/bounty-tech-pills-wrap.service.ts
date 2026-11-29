export interface TechPillLayout {
  containerClass: string;
  visibleTags: string[];
  hiddenCount: number;
}

export class BountyTechPillsWrapService {
  public getContainerLayout(
    tags: string[],
    viewportWidth: number
  ): TechPillLayout {
    const isMobile = viewportWidth < 640;
    const maxVisible = isMobile ? 3 : 6;

    const visibleTags = tags.slice(0, maxVisible);
    const hiddenCount = Math.max(0, tags.length - maxVisible);

    return {
      containerClass: 'flex flex-wrap items-center gap-1.5 overflow-hidden',
      visibleTags,
      hiddenCount
    };
  }
}
