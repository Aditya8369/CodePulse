export interface PasswordComplexity {
  score: number; // 0 to 4
  level: 'Very Weak' | 'Weak' | 'Medium' | 'Strong' | 'Very Strong';
  meterColor: string;
  meterBorder: string;
  feedback: string;
}

export class PasswordMeterDarkThemeService {
  public evaluateComplexity(
    password: string,
    isDarkTheme: boolean = true,
    isHighContrast: boolean = false
  ): PasswordComplexity {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    const levels: PasswordComplexity['level'][] = [
      'Very Weak',
      'Weak',
      'Medium',
      'Strong',
      'Very Strong'
    ];
    const level = levels[score];

    let meterColor = '#ef4444';
    let meterBorder = '#b91c1c';

    if (score === 1) {
      meterColor = isHighContrast ? '#f87171' : '#f97316';
      meterBorder = isHighContrast ? '#ffffff' : '#c2410c';
    } else if (score === 2) {
      meterColor = isHighContrast ? '#fde047' : '#eab308';
      meterBorder = isHighContrast ? '#ffffff' : '#a16207';
    } else if (score === 3) {
      meterColor = isHighContrast ? '#86efac' : '#22c55e';
      meterBorder = isHighContrast ? '#ffffff' : '#15803d';
    } else if (score === 4) {
      meterColor = isHighContrast ? '#4ade80' : '#10b981';
      meterBorder = isHighContrast ? '#ffffff' : '#047857';
    } else {
      meterColor = isHighContrast ? '#ff4d4f' : '#ef4444';
      meterBorder = isHighContrast ? '#ffffff' : '#991b1b';
    }

    return {
      score,
      level,
      meterColor,
      meterBorder,
      feedback: score >= 3 ? 'Password complexity meets requirements' : 'Use uppercase, numbers, and symbols'
    };
  }
}
