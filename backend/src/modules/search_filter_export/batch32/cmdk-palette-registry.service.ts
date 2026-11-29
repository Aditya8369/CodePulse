export interface PaletteCommand {
  id: string;
  label: string;
  category: 'NAVIGATION' | 'THEME' | 'ACTION';
  shortcut?: string;
  handler: () => void | string;
}

export class CmdkPaletteRegistry {
  private commands = new Map<string, PaletteCommand>();

  registerCommand(cmd: PaletteCommand): void {
    if (!cmd || !cmd.id) return;
    this.commands.set(cmd.id, cmd);
  }

  registerDefaultCommands(onNavigate: (route: string) => void, onThemeChange: (theme: string) => void): void {
    this.registerCommand({
      id: 'nav-dashboard',
      label: 'Go to Dashboard',
      category: 'NAVIGATION',
      shortcut: 'G D',
      handler: () => onNavigate('/dashboard')
    });
    this.registerCommand({
      id: 'nav-repositories',
      label: 'Go to Repositories',
      category: 'NAVIGATION',
      shortcut: 'G R',
      handler: () => onNavigate('/repositories')
    });
    this.registerCommand({
      id: 'theme-light',
      label: 'Switch to Light Theme',
      category: 'THEME',
      handler: () => onThemeChange('light')
    });
    this.registerCommand({
      id: 'theme-dark',
      label: 'Switch to Dark Theme',
      category: 'THEME',
      handler: () => onThemeChange('dark')
    });
  }

  searchCommands(query: string): PaletteCommand[] {
    if (!query || !query.trim()) return Array.from(this.commands.values());
    const q = query.trim().toLowerCase();
    return Array.from(this.commands.values()).filter(c =>
      c.label.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)
    );
  }

  execute(commandId: string): boolean {
    const cmd = this.commands.get(commandId);
    if (!cmd) return false;
    cmd.handler();
    return true;
  }
}
