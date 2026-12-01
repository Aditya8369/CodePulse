export class ChallengeCountdownPulseService {
  public getBadgeProps(minutesRemaining: number) {
    const isExpiring = minutesRemaining > 0 && minutesRemaining <= 60;
    return {
      className: isExpiring
        ? "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/30 animate-pulse"
        : "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground",
      isExpiring
    };
  }
}
