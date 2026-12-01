export class ApiKeysAdviceMobileService {
  public getMobileAdvice(keysCount: number) {
    if (keysCount > 0) return null;
    return {
      headline: "No API Keys Configured",
      containerClass: "p-4 rounded-xl border bg-card text-card-foreground flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between shadow-sm",
      buttonClass: "w-full sm:w-auto min-h-[44px] flex items-center justify-center px-4 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm touch-manipulation",
      advice: "Generate scoped API keys to automate deployment checks securely."
    };
  }
}
