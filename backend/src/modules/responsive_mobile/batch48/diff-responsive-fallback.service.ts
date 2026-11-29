export interface DiffModeSelection {
  mode: 'unified' | 'split';
  isFallback: boolean;
}

export class DiffResponsiveFallbackService {
  public getEffectiveDiffMode(preferred: 'unified' | 'split', viewportWidth: number): DiffModeSelection {
    if (viewportWidth < 1024 && preferred === 'split') {
      return { mode: 'unified', isFallback: true };
    }
    return { mode: preferred, isFallback: false };
  }
}
