export interface NavCommand {
  id: string;
  name: string;
  path: string;
}

export class PaletteNavigationService {
  private navs: NavCommand[] = [
    { id: 'dash', name: 'Dashboard', path: '/dashboard' },
    { id: 'repos', name: 'Repositories', path: '/repositories' },
    { id: 'bounties', name: 'Bounties', path: '/bounties' },
    { id: 'settings', name: 'Settings', path: '/settings' }
  ];

  filterCommands(query: string): NavCommand[] {
    if (!query || !query.trim()) return [...this.navs];
    const q = query.trim().toLowerCase();
    return this.navs.filter(n => n.name.toLowerCase().includes(q) || n.path.toLowerCase().includes(q));
  }
}
