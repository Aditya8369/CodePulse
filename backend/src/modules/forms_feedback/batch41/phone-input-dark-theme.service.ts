export interface PhoneStyleResult {
  formattedNumber: string;
  countryCode: string;
  isValid: boolean;
  borderClass: string;
  focusClass: string;
  isHighContrast: boolean;
}

export class PhoneInputDarkThemeService {
  private countryRules: Record<string, { dialCode: string; length: number }> = {
    US: { dialCode: '+1', length: 10 },
    UK: { dialCode: '+44', length: 10 },
    IN: { dialCode: '+91', length: 10 },
    DE: { dialCode: '+49', length: 11 }
  };

  public formatAndStyle(
    rawDigits: string,
    country: string = 'US',
    isDarkTheme: boolean = true,
    isHighContrast: boolean = false
  ): PhoneStyleResult {
    const cleanDigits = rawDigits.replace(/\D/g, '');
    const rule = this.countryRules[country] || { dialCode: '+1', length: 10 };
    const isValid = cleanDigits.length === rule.length;

    let formattedNumber = rule.dialCode + ' ';
    if (cleanDigits.length <= 3) {
      formattedNumber += cleanDigits;
    } else if (cleanDigits.length <= 6) {
      formattedNumber += `(${cleanDigits.slice(0, 3)}) ${cleanDigits.slice(3)}`;
    } else {
      formattedNumber += `(${cleanDigits.slice(0, 3)}) ${cleanDigits.slice(3, 6)}-${cleanDigits.slice(6, rule.length)}`;
    }

    let borderClass = isDarkTheme ? 'border-zinc-700' : 'border-zinc-300';
    let focusClass = isDarkTheme ? 'focus:ring-zinc-400' : 'focus:ring-zinc-600';

    if (isHighContrast) {
      borderClass = isValid ? 'border-white' : 'border-red-400';
      focusClass = 'focus:ring-2 focus:ring-yellow-300';
    } else if (!isValid && cleanDigits.length > 0) {
      borderClass = isDarkTheme ? 'border-red-500' : 'border-red-600';
    }

    return {
      formattedNumber: formattedNumber.trim(),
      countryCode: country,
      isValid,
      borderClass,
      focusClass,
      isHighContrast
    };
  }
}
