export class OverlayEscapeRegistryService {
  private stack: string[] = [];

  pushOverlay(overlayId: string): void {
    if (!overlayId || this.stack.includes(overlayId)) return;
    this.stack.push(overlayId);
  }

  popTopmost(): string | undefined {
    return this.stack.pop();
  }

  removeOverlay(overlayId: string): boolean {
    const idx = this.stack.indexOf(overlayId);
    if (idx === -1) return false;
    this.stack.splice(idx, 1);
    return true;
  }

  handleEscapeKey(): { handled: boolean; dismissedId?: string } {
    if (this.stack.length === 0) {
      return { handled: false };
    }
    const dismissedId = this.stack.pop();
    return { handled: true, dismissedId };
  }

  getActiveStackDepth(): number {
    return this.stack.length;
  }
}
