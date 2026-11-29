export class MultiColumnSortA11yService {
  getHeaderSortAttributes(columnName: string, direction: 'asc' | 'desc' | null, sortPriority?: number) {
    const ariaSort = direction === 'asc' ? 'ascending' : direction === 'desc' ? 'descending' : 'none';
    const priorityLabel = typeof sortPriority === 'number' && sortPriority > 0 ? ` (sort priority ${sortPriority})` : '';

    return {
      'role': 'columnheader',
      'aria-sort': ariaSort as 'ascending' | 'descending' | 'none',
      'aria-label': `${columnName}, ${ariaSort}${priorityLabel}. Click to sort.`,
      'tabIndex': 0
    };
  }
}
