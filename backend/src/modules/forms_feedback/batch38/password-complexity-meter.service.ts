export class PasswordComplexityMeterService {
  calculateScore(password: string): {
    score: number; // 0 to 4
    label: 'Weak' | 'Fair' | 'Good' | 'Strong';
    color: string;
  } {
    if (!password) return { score: 0, label: 'Weak', color: '#ef4444' };

    let score = 0;
    if (password.length >= 8) score++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;

    switch (score) {
      case 4:
        return { score: 4, label: 'Strong', color: '#10b981' };
      case 3:
        return { score: 3, label: 'Good', color: '#3b82f6' };
      case 2:
        return { score: 2, label: 'Fair', color: '#f59e0b' };
      default:
        return { score: Math.min(score, 1), label: 'Weak', color: '#ef4444' };
    }
  }
}
