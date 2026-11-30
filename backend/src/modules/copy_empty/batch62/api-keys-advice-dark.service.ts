export class ApiKeysAdviceDarkService {
  public getDarkAdvice(keysCount: number) {
    if (keysCount > 0) return null;
    return {
      title: "No Active API Keys Configured",
      className: "rounded-xl border border-zinc-800 bg-zinc-900/70 p-5 text-zinc-100 backdrop-blur",
      buttonClass: "bg-zinc-100 text-zinc-900 hover:bg-zinc-200 font-semibold px-4 py-2 rounded-lg text-sm transition-colors",
      description: "Generate fine-grained API tokens to authenticate automated CI workflows without exposing personal credentials."
    };
  }
}
