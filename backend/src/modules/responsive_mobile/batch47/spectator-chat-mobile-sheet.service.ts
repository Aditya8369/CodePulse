export interface SheetPlacementResult {
  placement: 'bottom-sheet' | 'side-drawer' | 'embedded-sidebar';
  maxHeight: string;
}

export class SpectatorChatMobileSheetService {
  public getSheetPlacement(viewportWidth: number): SheetPlacementResult {
    if (viewportWidth < 640) {
      return { placement: 'bottom-sheet', maxHeight: '75vh' };
    }
    if (viewportWidth < 1024) {
      return { placement: 'side-drawer', maxHeight: '100vh' };
    }
    return { placement: 'embedded-sidebar', maxHeight: '100%' };
  }
}
