export interface DiffModeResult {
  activeMode: 'split' | 'unified';
  wasOverridden: boolean;
  reason?: string;
}

export class ResponsiveDiffModeService {
  public resolveDiffMode(
    preferredMode: 'split' | 'unified',
    viewportWidth: number
  ): DiffModeResult {
    const isNarrowViewport = viewportWidth < 1024;

    if (preferredMode === 'split' && isNarrowViewport) {
      return {
        activeMode: 'unified',
        wasOverridden: true,
        reason: 'Viewport width below 1024px requires unified diff to prevent horizontal clipping'
      };
    }

    return {
      activeMode: preferredMode,
      wasOverridden: false
    };
  }
}
