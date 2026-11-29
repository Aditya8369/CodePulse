export interface PasswordMatchResult {
  matches: boolean;
  error?: string;
}

export class PasswordRefineValidatorService {
  public validateMatch(
    password: string,
    confirmation: string
  ): PasswordMatchResult {
    const p1 = password.trim();
    const p2 = confirmation.trim();

    if (!p1 || !p2) {
      return { matches: false, error: 'Both password fields are required' };
    }

    if (p1 !== p2) {
      return { matches: false, error: 'Passwords do not match' };
    }

    return { matches: true };
  }
}
