export interface FabPlacement {
  isFab: boolean;
  placementClass: string;
}

export class SubmitFabMobileLayoutService {
  public getFabResponsivePlacement(viewportWidth: number): FabPlacement {
    const isMobile = viewportWidth < 640;
    return {
      isFab: isMobile,
      placementClass: isMobile ? 'fixed bottom-6 right-6 z-50' : 'relative inline-flex'
    };
  }
}
