export class BountyDifficultyGlowService {
  public getDifficultyPillProps(difficulty: "easy" | "medium" | "hard") {
    if (difficulty === "hard") {
      return {
        label: "Hard",
        className: "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-500/15 text-rose-500 border border-rose-500/40 shadow-[0_0_12px_rgba(244,63,94,0.3)]"
      };
    }
    if (difficulty === "medium") {
      return {
        label: "Medium",
        className: "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-500 border border-amber-500/30"
      };
    }
    return {
      label: "Easy",
      className: "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/15 text-emerald-500 border border-emerald-500/30"
    };
  }
}
