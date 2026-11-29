export class TablePaginationManager {
  readonly allowedPageSizes: readonly number[] = [10, 25, 50, 100];

  calculatePagination(totalItems: number, currentPage: number, pageSize: number) {
    const safeTotal = Math.max(0, Math.floor(totalItems));
    const safePageSize = this.allowedPageSizes.includes(pageSize) ? pageSize : 10;
    const totalPages = safeTotal === 0 ? 1 : Math.ceil(safeTotal / safePageSize);
    const safePage = Math.min(Math.max(1, Math.floor(currentPage)), totalPages);

    const startIndex = safeTotal === 0 ? 0 : (safePage - 1) * safePageSize;
    const endIndex = Math.min(startIndex + safePageSize, safeTotal);

    return {
      totalItems: safeTotal,
      pageSize: safePageSize,
      currentPage: safePage,
      totalPages,
      startIndex,
      endIndex,
      hasNextPage: safePage < totalPages,
      hasPrevPage: safePage > 1
    };
  }

  paginateItems<T>(items: T[], currentPage: number, pageSize: number): T[] {
    if (!items || items.length === 0) return [];
    const meta = this.calculatePagination(items.length, currentPage, pageSize);
    return items.slice(meta.startIndex, meta.endIndex);
  }
}
