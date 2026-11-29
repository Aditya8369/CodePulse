export class SocialUrlCoverageVerifierService {
  verifyHttpsProtocolStrict(url: string): boolean {
    try {
      const u = new URL(url);
      return u.protocol === 'https:';
    } catch {
      return false;
    }
  }
}
