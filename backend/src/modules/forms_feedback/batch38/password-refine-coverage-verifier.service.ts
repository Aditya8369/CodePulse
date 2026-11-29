export class PasswordRefineCoverageVerifierService {
  verifyEqualityStrict(pw1: string, pw2: string): boolean {
    return typeof pw1 === 'string' && typeof pw2 === 'string' && pw1.length >= 8 && pw1 === pw2;
  }
}
