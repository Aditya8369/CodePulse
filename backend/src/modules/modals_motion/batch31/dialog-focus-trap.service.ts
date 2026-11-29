export class DialogFocusTrapService {
  getNextFocusIndex(
    currentIndex: number,
    totalElements: number,
    shiftKey: boolean
  ): number {
    if (totalElements <= 0) return -1;
    if (shiftKey) {
      return (currentIndex - 1 + totalElements) % totalElements;
    }
    return (currentIndex + 1) % totalElements;
  }

  findFocusableSelector(): string {
    return 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
  }

  createFocusSession(triggerElementId: string) {
    let activeTrapId: string | null = null;
    return {
      activate: (dialogId: string) => {
        activeTrapId = dialogId;
        return { activeTrapId, initialFocusTarget: 0 };
      },
      deactivate: () => {
        const restoreTarget = triggerElementId;
        activeTrapId = null;
        return { restoredElementId: restoreTarget };
      }
    };
  }
}
