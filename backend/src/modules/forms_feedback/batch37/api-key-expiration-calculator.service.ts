export type ApiKeyDuration = '30d' | '90d' | '1y' | 'never';

export class ApiKeyExpirationCalculatorService {
  calculateExpirationDate(duration: ApiKeyDuration, baseDate: Date = new Date()): Date | null {
    if (duration === 'never') return null;

    const result = new Date(baseDate.getTime());
    switch (duration) {
      case '30d':
        result.setDate(result.getDate() + 30);
        break;
      case '90d':
        result.setDate(result.getDate() + 90);
        break;
      case '1y':
        result.setFullYear(result.getFullYear() + 1);
        break;
      default:
        return null;
    }
    return result;
  }
}
