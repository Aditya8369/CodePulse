export interface NavCurrentResult {
  isSemanticNav: boolean;
  hasAriaCurrentPage: boolean;
  isWcagCompliant: boolean;
}

export class NavCurrentWcagService {
  public validateNavigationItem(elementTag: string, ariaCurrent?: string): NavCurrentResult {
    const isSemanticNav = elementTag.toLowerCase() === "nav";
    const hasAriaCurrentPage = ariaCurrent === "page";
    return {
      isSemanticNav,
      hasAriaCurrentPage,
      isWcagCompliant: isSemanticNav && hasAriaCurrentPage
    };
  }
}
