export class FilterCoverageVerifierService {
  verifyFilterResetIntegrity(initialFilters: Record<string, unknown>, resetFilters: Record<string, unknown>): {
    isPristine: boolean;
    unclearedKeys: string[];
  } {
    const unclearedKeys: string[] = [];
    for (const key of Object.keys(initialFilters)) {
      const val = resetFilters[key];
      if (val !== null && val !== undefined && val !== '' && !(Array.isArray(val) && val.length === 0)) {
        unclearedKeys.push(key);
      }
    }
    return {
      isPristine: unclearedKeys.length === 0,
      unclearedKeys
    };
  }
}
