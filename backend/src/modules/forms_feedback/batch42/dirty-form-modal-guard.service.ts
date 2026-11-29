export interface FormGuardResult {
  canNavigate: boolean;
  promptModal: boolean;
  pendingRoute: string | null;
}

export class DirtyFormModalGuardService {
  public evaluateNavigation(
    isDirty: boolean,
    targetRoute: string
  ): FormGuardResult {
    if (!isDirty) {
      return {
        canNavigate: true,
        promptModal: false,
        pendingRoute: null
      };
    }

    return {
      canNavigate: false,
      promptModal: true,
      pendingRoute: targetRoute
    };
  }
}
