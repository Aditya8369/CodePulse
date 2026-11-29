export class AccessibleUrlStateAnnouncerService {
  generateRouteStateAnnouncement(query: string, filterCount: number, page: number): string {
    const parts: string[] = [];
    if (query && query.trim()) {
      parts.push(`Search results for "${query.trim()}"`);
    } else {
      parts.push('Showing all repositories');
    }
    if (filterCount > 0) {
      parts.push(`with ${filterCount} filter${filterCount > 1 ? 's' : ''} applied`);
    }
    if (page > 1) {
      parts.push(`on page ${page}`);
    }
    return parts.join(', ') + '.';
  }
}
