export interface PasswordRefineMobileResult {
  matches: boolean;
  errorMessage?: string;
  errorBadgeClass: string;
  inlineFeedbackSpacing: string;
}

export class PasswordRefineMobileService {
  public validatePasswords(
    password: string,
    confirmation: string,
    viewportWidth: number
  ): PasswordRefineMobileResult {
    const matches = password === confirmation && password.length > 0;
    const isMobile = viewportWidth < 640;

    return {
      matches,
      errorMessage: matches ? undefined : 'Passwords do not match',
      errorBadgeClass: isMobile
        ? 'text-xs text-red-400 bg-red-950/60 p-2 rounded block mt-1'
        : 'text-xs text-red-500 inline-block mt-0.5',
      inlineFeedbackSpacing: isMobile ? 'mb-3' : 'mb-1'
    };
  }
}
