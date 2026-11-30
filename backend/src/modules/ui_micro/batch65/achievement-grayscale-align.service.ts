export class AchievementGrayscaleAlignService {
  public getLockedCardProps() {
    return {
      cardClass: "relative overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-muted/40 grayscale contrast-75 opacity-75 select-none",
      padlockOverlayClass: "absolute inset-0 flex items-center justify-center bg-black/10 backdrop-blur-[1px]",
      padlockIconClass: "h-6 w-6 text-muted-foreground"
    };
  }
}
