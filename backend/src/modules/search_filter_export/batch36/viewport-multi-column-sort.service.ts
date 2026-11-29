export class ViewportMultiColumnSortService {
  getSortingInteractionModel(viewportWidth: number) {
    const isMobile = viewportWidth < 640;
    return {
      isMobile,
      interactionMode: isMobile ? 'sort-bottom-sheet' as const : 'inline-header-clicks' as const,
      maxSortDimensionsMobile: 2,
      displayPriorityBadge: true
    };
  }
}
