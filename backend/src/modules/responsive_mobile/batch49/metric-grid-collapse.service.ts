export interface MetricGridClasses {
  gridClass: string;
}

export class MetricGridCollapseService {
  public getResponsiveClasses(): MetricGridClasses {
    return {
      gridClass: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'
    };
  }
}
