export interface ComplexityScore {
  score: number; // 0 - 4
  label: string;
  hasMinLength: boolean;
  hasMixedCase: boolean;
  hasNumbers: boolean;
  hasSymbols: boolean;
}

export class PasswordComplexityMeterService {
  public evaluate(password: string): ComplexityScore {
    const hasMinLength = password.length >= 8;
    const hasMixedCase = /[a-z]/.test(password) && /[A-Z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSymbols = /[^A-Za-z0-9]/.test(password);

    let score = 0;
    if (hasMinLength) score++;
    if (hasMixedCase) score++;
    if (hasNumbers) score++;
    if (hasSymbols) score++;

    const labels = ['Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];

    return {
      score,
      label: labels[score],
      hasMinLength,
      hasMixedCase,
      hasNumbers,
      hasSymbols
    };
  }
}
