export interface GridConfigResult {
  gridClass: string;
  columnsOnMobile: number;
  columnsOnTablet: number;
  columnsOnDesktop: number;
}

export class MetricCardsResponsiveGridService {
  public getGridClass(): GridConfigResult {
    return {
      gridClass: 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4',
      columnsOnMobile: 1,
      columnsOnTablet: 2,
      columnsOnDesktop: 4
    };
  }
}
