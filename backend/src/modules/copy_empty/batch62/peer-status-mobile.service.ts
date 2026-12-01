export class PeerStatusMobileService {
  public getMobileStatusPill(status: "online" | "offline") {
    return {
      pillClass: "inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-medium bg-muted touch-manipulation",
      dotClass: status === "online" ? "h-2.5 w-2.5 rounded-full bg-emerald-500" : "h-2.5 w-2.5 rounded-full bg-slate-400",
      label: status === "online" ? "Online" : "Offline"
    };
  }
}
