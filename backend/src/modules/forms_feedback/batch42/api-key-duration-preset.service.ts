export interface PresetDurationResult {
  preset: '30d' | '90d' | '1y' | 'Never';
  expiresAt: string | null;
  validForDays: number | null;
}

export class ApiKeyDurationPresetService {
  public resolveDuration(
    preset: '30d' | '90d' | '1y' | 'Never',
    now: Date = new Date()
  ): PresetDurationResult {
    const d = new Date(now.getTime());

    if (preset === '30d') {
      d.setDate(d.getDate() + 30);
      return { preset, expiresAt: d.toISOString(), validForDays: 30 };
    }
    if (preset === '90d') {
      d.setDate(d.getDate() + 90);
      return { preset, expiresAt: d.toISOString(), validForDays: 90 };
    }
    if (preset === '1y') {
      d.setFullYear(d.getFullYear() + 1);
      return { preset, expiresAt: d.toISOString(), validForDays: 365 };
    }

    return { preset: 'Never', expiresAt: null, validForDays: null };
  }
}
