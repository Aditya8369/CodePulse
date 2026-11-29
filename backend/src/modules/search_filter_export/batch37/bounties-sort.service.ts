export class BountiesSortService {
  sortBounties<T extends { reward: number; created: number }>(items: T[], sortField: 'reward' | 'created', order: 'asc' | 'desc'): T[] {
    return [...items].sort((a, b) => {
      const diff = a[sortField] - b[sortField];
      return order === 'asc' ? diff : -diff;
    });
  }
}
