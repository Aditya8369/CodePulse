export interface ChatA11yResult {
  role: string;
  ariaLabel: string;
  ariaExpanded: boolean;
}

export class SpectatorChatA11yService {
  public getBottomSheetA11yProps(isOpen: boolean): ChatA11yResult {
    return {
      role: 'region',
      ariaLabel: 'Spectator Chat',
      ariaExpanded: isOpen
    };
  }
}
