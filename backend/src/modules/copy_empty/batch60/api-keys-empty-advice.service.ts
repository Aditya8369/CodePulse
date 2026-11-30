export interface ApiKeysEmptyAdvice {
  title: string;
  description: string;
  actionText: string;
  actionUrl: string;
}

export class ApiKeysEmptyAdviceService {
  public getAdvice(keysCount: number): ApiKeysEmptyAdvice | null {
    if (keysCount > 0) return null;
    return {
      title: "No Active API Keys Configured",
      description: "API keys allow external CLI tooling and automated CI bots to interact with CodePulse safely. Generate your first key with fine-grained scopes.",
      actionText: "Generate API Key",
      actionUrl: "/settings/api-keys/new"
    };
  }
}
