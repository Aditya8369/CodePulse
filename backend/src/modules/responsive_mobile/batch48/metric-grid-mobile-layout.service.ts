export interface GridColumnsResult {
  columns: number;
  gridClass: string;
}

export class MetricGridMobileLayoutService {
  public getColumnCount(viewportWidth: number): GridColumnsResult {
    if (viewportWidth < 640) {
      return { columns: 1, gridClass: 'grid-cols-1' };
    }
    if (viewportWidth < 1024) {
      return { columns: 2, gridClass: 'grid-cols-2' };
    }
    return { columns: 4, gridClass: 'grid-cols-4' };
  }
}
