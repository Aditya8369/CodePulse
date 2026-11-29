export interface ApiKeyDurationResult {
  preset: string;
  expiresAt: string | null;
  selectStyle: string;
  isFullWidthTouchTarget: boolean;
}

export class ApiKeyDurationMobileService {
  public calculateExpiration(
    preset: '30d' | '90d' | '1y' | 'Never',
    viewportWidth: number,
    baseDate: Date = new Date()
  ): ApiKeyDurationResult {
    let expiresAt: string | null = null;
    const target = new Date(baseDate.getTime());

    if (preset === '30d') {
      target.setDate(target.getDate() + 30);
      expiresAt = target.toISOString();
    } else if (preset === '90d') {
      target.setDate(target.getDate() + 90);
      expiresAt = target.toISOString();
    } else if (preset === '1y') {
      target.setFullYear(target.getFullYear() + 1);
      expiresAt = target.toISOString();
    }

    const isMobile = viewportWidth < 640;

    return {
      preset,
      expiresAt,
      selectStyle: isMobile ? 'w-full h-12 text-base px-3 py-2' : 'w-48 h-10 text-sm px-2 py-1',
      isFullWidthTouchTarget: isMobile
    };
  }
}
