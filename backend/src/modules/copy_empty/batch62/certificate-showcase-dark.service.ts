export class CertificateShowcaseDarkService {
  public getDarkShowcaseProps() {
    return {
      containerClass: "rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 text-center text-zinc-200 backdrop-blur",
      ctaClass: "inline-flex items-center gap-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-semibold px-4 py-2.5 text-sm transition-colors",
      headline: "Showcase Your Verified Credentials"
    };
  }
}
