export interface PhoneFormatResult {
  formattedNumber: string;
  isValid: boolean;
  country: string;
}

export class PhoneFormatService {
  public formatNumber(rawDigits: string, country: string = 'US'): PhoneFormatResult {
    const digits = rawDigits.replace(/\D/g, '');
    const isValid = digits.length === 10;

    let formattedNumber = digits;
    if (country === 'US') {
      if (digits.length <= 3) formattedNumber = digits;
      else if (digits.length <= 6) formattedNumber = `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
      else formattedNumber = `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
    }

    return {
      formattedNumber,
      isValid,
      country
    };
  }
}
