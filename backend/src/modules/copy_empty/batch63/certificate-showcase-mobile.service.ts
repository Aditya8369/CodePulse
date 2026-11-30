export class CertificateShowcaseMobileService {
  public getMobileShowcaseState() {
    return {
      containerClass: "px-4 py-8 text-center flex flex-col items-center justify-center gap-3 border rounded-xl bg-card",
      buttonClass: "w-full sm:w-auto min-h-[44px] flex items-center justify-center px-4 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm touch-manipulation",
      title: "No Certificates Earned Yet"
    };
  }
}
