export class ApiKeysAdviceWcagService {
  public getAdviceProps(keysCount: number) {
    if (keysCount > 0) return null;
    return {
      role: "region" as const,
      "aria-label": "API Key Security Advice",
      headline: "Protect your infrastructure with scoped API credentials",
      subtext: "Never commit API keys directly into public repositories. Use environment variables and automated rotation.",
      cta: "Generate API Key"
    };
  }
}
