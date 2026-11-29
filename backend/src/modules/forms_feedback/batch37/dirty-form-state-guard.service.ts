export class DirtyFormStateGuardService {
  isFormDirty(initialValues: Record<string, unknown>, currentValues: Record<string, unknown>): boolean {
    const keys = new Set([...Object.keys(initialValues || {}), ...Object.keys(currentValues || {})]);
    for (const key of keys) {
      if (JSON.stringify(initialValues?.[key]) !== JSON.stringify(currentValues?.[key])) {
        return true;
      }
    }
    return false;
  }

  getNavigationWarning(isDirty: boolean): string | null {
    if (!isDirty) return null;
    return 'You have unsaved changes in this form. Are you sure you want to discard them?';
  }
}
