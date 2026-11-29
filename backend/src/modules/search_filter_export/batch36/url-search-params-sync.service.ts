export class UrlSearchParamsSyncService {
  parseQueryString(queryString: string): Record<string, string> {
    const clean = (queryString || '').replace(/^\?/, '');
    const params = new URLSearchParams(clean);
    const result: Record<string, string> = {};
    params.forEach((val, key) => {
      result[key] = val;
    });
    return result;
  }

  buildQueryString(params: Record<string, string | number | undefined | null>): string {
    const usp = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined && v !== null && v !== '') {
        usp.set(k, String(v));
      }
    }
    const q = usp.toString();
    return q ? `?${q}` : '';
  }
}
