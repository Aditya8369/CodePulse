export class CmdkCoverageVerifierService {
  verifyActionRegistry(commandIds: string[], requiredCategories: string[]): {
    hasAllCategories: boolean;
    registeredCount: number;
    missingCategories: string[];
  } {
    const categoriesFound = new Set<string>();
    commandIds.forEach(id => {
      if (id.startsWith('nav-')) categoriesFound.add('NAVIGATION');
      if (id.startsWith('theme-')) categoriesFound.add('THEME');
      if (id.startsWith('action-')) categoriesFound.add('ACTION');
    });

    const missing = requiredCategories.filter(rc => !categoriesFound.has(rc));
    return {
      hasAllCategories: missing.length === 0,
      registeredCount: commandIds.length,
      missingCategories: missing
    };
  }
}
