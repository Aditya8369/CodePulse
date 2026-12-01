export class MentorshipInboxMobileService {
  public getMobileInboxProps() {
    return {
      containerClass: "px-4 py-8 text-center flex flex-col items-center justify-center gap-3",
      buttonClass: "w-full max-w-xs min-h-[44px] flex items-center justify-center rounded-lg bg-primary text-primary-foreground font-semibold text-sm touch-manipulation",
      headline: "No pending mentorship requests"
    };
  }
}
