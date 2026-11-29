export class InternationalPhoneFormatterService {
  formatPhoneNumber(countryCode: string, rawDigits: string): {
    formatted: string;
    e164: string;
    isValid: boolean;
  } {
    const cleanDigits = (rawDigits || '').replace(/\D/g, '');
    const cleanCountry = (countryCode || '+1').replace(/[^\d+]/g, '');

    if (cleanDigits.length < 10) {
      return { formatted: rawDigits, e164: `${cleanCountry}${cleanDigits}`, isValid: false };
    }

    const area = cleanDigits.slice(0, 3);
    const mid = cleanDigits.slice(3, 6);
    const last = cleanDigits.slice(6, 10);
    const formatted = `${cleanCountry} (${area}) ${mid}-${last}`;
    const e164 = `${cleanCountry}${cleanDigits}`;

    return { formatted, e164, isValid: true };
  }
}
