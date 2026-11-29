export interface FilterState {
  language?: string | null;
  difficulty?: string | null;
  status?: string | null;
  tags?: string[];
  search?: string;
}

export class ActiveFiltersClearManager {
  private defaultState: FilterState = {
    language: null,
    difficulty: null,
    status: null,
    tags: [],
    search: ''
  };

  hasActiveFilters(filters: FilterState): boolean {
    if (!filters) return false;
    if (filters.language && filters.language !== this.defaultState.language) return true;
    if (filters.difficulty && filters.difficulty !== this.defaultState.difficulty) return true;
    if (filters.status && filters.status !== this.defaultState.status) return true;
    if (filters.search && filters.search.trim().length > 0) return true;
    if (Array.isArray(filters.tags) && filters.tags.length > 0) return true;
    return false;
  }

  clearAllFilters(): FilterState {
    return {
      language: null,
      difficulty: null,
      status: null,
      tags: [],
      search: ''
    };
  }

  filterDataset<T>(dataset: T[], filters: FilterState, predicate: (item: T, filters: FilterState) => boolean): T[] {
    if (!dataset || dataset.length === 0) return [];
    if (!this.hasActiveFilters(filters)) return [...dataset];
    return dataset.filter(item => predicate(item, filters));
  }
}
