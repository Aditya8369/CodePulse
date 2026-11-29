export interface TagWrapMobileResult {
  flexWrap: boolean;
  gapClass: string;
  estimatedRows: number;
}

export class BountyTagWrapMobileService {
  public resolveTagWrapping(tagCount: number, viewportWidth: number): TagWrapMobileResult {
    const isMobile = viewportWidth < 640;
    const itemsPerRow = isMobile ? 2 : 5;
    return {
      flexWrap: true,
      gapClass: 'gap-1.5',
      estimatedRows: Math.ceil(tagCount / itemsPerRow)
    };
  }
}
