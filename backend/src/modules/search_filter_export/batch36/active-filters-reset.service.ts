export class ActiveFiltersResetService {
  computeFilterStatus(activeFilters: Record<string, unknown>, defaultFilters: Record<string, unknown>) {
    const modifiedKeys: string[] = [];
    for (const key of Object.keys(defaultFilters)) {
      if (JSON.stringify(activeFilters[key]) !== JSON.stringify(defaultFilters[key])) {
        modifiedKeys.push(key);
      }
    }
    return {
      canClear: modifiedKeys.length > 0,
      activeCount: modifiedKeys.length,
      modifiedKeys
    };
  }

  resetFilters(defaultFilters: Record<string, unknown>) {
    return { ...defaultFilters };
  }
}
