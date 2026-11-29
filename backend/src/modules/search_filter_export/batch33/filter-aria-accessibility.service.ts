export class FilterAriaAccessibilityService {
  getClearButtonAriaAttributes(activeFilterCount: number) {
    const hasActive = activeFilterCount > 0;
    return {
      'role': 'button',
      'aria-label': hasActive ? `Clear all ${activeFilterCount} active filters` : 'No filters applied',
      'aria-disabled': !hasActive,
      'tabIndex': hasActive ? 0 : -1,
      'aria-live': 'polite' as const
    };
  }

  getFilterStatusAnnouncement(activeFilterCount: number): string {
    if (activeFilterCount === 0) return 'All filters have been reset. Showing all items.';
    return `${activeFilterCount} filter${activeFilterCount > 1 ? 's' : ''} applied.`;
  }
}
