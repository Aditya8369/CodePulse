export interface DiffViewResult {
  activeView: 'unified' | 'split';
}

export class DiffViewSelectorService {
  public selectDiffView(isMobile: boolean): DiffViewResult {
    return {
      activeView: isMobile ? 'unified' : 'split'
    };
  }
}
