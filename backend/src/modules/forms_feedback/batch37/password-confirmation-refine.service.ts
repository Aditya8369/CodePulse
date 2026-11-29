export class PasswordConfirmationRefineService {
  validatePasswords(password: string, confirmation: string): {
    isValid: boolean;
    error?: string;
  } {
    if (!password) {
      return { isValid: false, error: 'Password is required' };
    }
    if (password.length < 8) {
      return { isValid: false, error: 'Password must be at least 8 characters' };
    }
    if (password !== confirmation) {
      return { isValid: false, error: 'Passwords do not match' };
    }
    return { isValid: true };
  }
}
