export interface SheetLifecycleResult {
  supportedBreakpoints: number[];
  canDismissOnBackdrop: boolean;
}

export class SpectatorChatCoverageVerifierService {
  public verifySheetLifecycle(): SheetLifecycleResult {
    return {
      supportedBreakpoints: [375, 414, 768, 1024],
      canDismissOnBackdrop: true
    };
  }
}
