export interface MobilePhoneResult {
  formatted: string;
  pickerPresentation: 'bottom-sheet' | 'dropdown';
  inputHeightClass: string;
  isValid: boolean;
}

export class PhoneInputMobileViewportService {
  public formatMobilePhone(
    rawDigits: string,
    country: string = 'US',
    viewportWidth: number
  ): MobilePhoneResult {
    const digits = rawDigits.replace(/\D/g, '');
    const isMobile = viewportWidth < 640;
    const isValid = digits.length === 10;

    let formatted = '+1 ';
    if (digits.length <= 3) formatted += digits;
    else if (digits.length <= 6) formatted += `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    else formatted += `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;

    return {
      formatted: formatted.trim(),
      pickerPresentation: isMobile ? 'bottom-sheet' : 'dropdown',
      inputHeightClass: isMobile ? 'h-12 text-base' : 'h-10 text-sm',
      isValid
    };
  }
}
