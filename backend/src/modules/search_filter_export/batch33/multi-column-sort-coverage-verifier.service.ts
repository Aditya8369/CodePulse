export class MultiColumnSortCoverageVerifierService {
  verifySortedOrder<T>(items: T[], key: keyof T, direction: 'asc' | 'desc'): boolean {
    if (items.length <= 1) return true;
    for (let i = 0; i < items.length - 1; i++) {
      const a = items[i][key];
      const b = items[i + 1][key];
      if (a === b) continue;
      if (direction === 'asc') {
        if (a > b) return false;
      } else {
        if (a < b) return false;
      }
    }
    return true;
  }
}
