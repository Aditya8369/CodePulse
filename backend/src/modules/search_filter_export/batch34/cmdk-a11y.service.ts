export class CmdkA11yService {
  getPaletteModalAttributes(isOpen: boolean) {
    return {
      'role': 'dialog',
      'aria-modal': true,
      'aria-label': 'Command palette search',
      'aria-hidden': !isOpen
    };
  }

  getEmptySearchAnnouncement(query: string): string {
    return `No commands found matching "${query}". Try a different search.`;
  }
}
