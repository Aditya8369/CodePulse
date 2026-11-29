export type SortDirection = 'asc' | 'desc';

export interface SortCriterion<T> {
  key: keyof T;
  direction: SortDirection;
}

export class MultiColumnSortService {
  sortItems<T>(items: T[], criteria: SortCriterion<T>[]): T[] {
    if (!Array.isArray(items) || items.length <= 1) return [...(items || [])];
    if (!criteria || criteria.length === 0) return [...items];

    return [...items].sort((a, b) => {
      for (const { key, direction } of criteria) {
        const valA = a[key];
        const valB = b[key];

        if (valA === valB) continue;
        if (valA === undefined || valA === null) return direction === 'asc' ? 1 : -1;
        if (valB === undefined || valB === null) return direction === 'asc' ? -1 : 1;

        let cmp = 0;
        if (typeof valA === 'number' && typeof valB === 'number') {
          cmp = valA - valB;
        } else {
          cmp = String(valA).localeCompare(String(valB));
        }

        if (cmp !== 0) {
          return direction === 'asc' ? cmp : -cmp;
        }
      }
      return 0;
    });
  }
}
