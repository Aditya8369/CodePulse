export class ApiKeysAdviceBaseService {
  public getAdvice(keysCount: number) {
    if (keysCount > 0) return null;
    return {
      headline: "Security Recommendation: Scoped API Access",
      body: "Create dedicated tokens with least-privilege scopes for external integrations.",
      action: "CREATE_API_KEY"
    };
  }
}
