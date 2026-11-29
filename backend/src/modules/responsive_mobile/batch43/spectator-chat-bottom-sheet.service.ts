export interface ChatLayoutResult {
  containerType: 'sliding-bottom-sheet' | 'side-panel';
  isOpen: boolean;
  panelClasses: string;
  maxHeightClass: string;
}

export class SpectatorChatBottomSheetService {
  public resolveChatLayout(
    viewportWidth: number,
    isOpen: boolean = true
  ): ChatLayoutResult {
    const isSmallScreen = viewportWidth < 768;

    if (!isSmallScreen) {
      return {
        containerType: 'side-panel',
        isOpen,
        panelClasses: 'w-80 border-l border-border h-full flex flex-col',
        maxHeightClass: 'h-full'
      };
    }

    return {
      containerType: 'sliding-bottom-sheet',
      isOpen,
      panelClasses: isOpen
        ? 'fixed inset-x-0 bottom-0 z-50 rounded-t-2xl border-t bg-background shadow-2xl transition-transform duration-300 transform translate-y-0'
        : 'fixed inset-x-0 bottom-0 z-50 rounded-t-2xl border-t bg-background shadow-2xl transition-transform duration-300 transform translate-y-full',
      maxHeightClass: 'max-h-[75vh]'
    };
  }
}
