export class PaginationA11yService {
  getPageSizeSelectAttributes(currentSize: number, targetTableId: string) {
    return {
      'role': 'combobox',
      'aria-label': `Select number of items displayed per page. Currently ${currentSize} items.`,
      'aria-controls': targetTableId,
      'aria-expanded': false
    };
  }

  getPaginationNavAttributes(currentPage: number, totalPages: number) {
    return {
      'role': 'navigation',
      'aria-label': `Pagination navigation. Current page ${currentPage} of ${totalPages}.`
    };
  }
}
