export interface MetricCardA11yResult {
  role: string;
  ariaLabel: string;
  title: string;
  value: string;
}

export class MetricGridA11yService {
  public getMetricCardA11y(title: string, value: string, trend: string): MetricCardA11yResult {
    return {
      role: 'group',
      ariaLabel: `${title}: ${value}, trend: ${trend}`,
      title,
      value
    };
  }
}
