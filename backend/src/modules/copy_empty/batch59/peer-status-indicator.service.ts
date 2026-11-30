export type PeerStatus = "online" | "offline" | "busy" | "away";

export class PeerStatusIndicatorService {
  public getStatusProps(status: PeerStatus) {
    switch (status) {
      case "online":
        return { label: "Online", dotClass: "bg-emerald-500", pingClass: "animate-ping bg-emerald-400" };
      case "busy":
        return { label: "In Battle", dotClass: "bg-amber-500", pingClass: "" };
      case "away":
        return { label: "Idle", dotClass: "bg-yellow-400", pingClass: "" };
      case "offline":
      default:
        return { label: "Offline", dotClass: "bg-slate-400 dark:bg-zinc-600", pingClass: "" };
    }
  }
}
