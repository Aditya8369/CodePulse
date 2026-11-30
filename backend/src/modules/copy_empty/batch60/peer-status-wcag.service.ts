export class PeerStatusWcagService {
  public getAccessibleStatus(status: "online" | "offline") {
    const isOnline = status === "online";
    return {
      "aria-label": isOnline ? "User is currently online" : "User is currently offline",
      role: "status",
      dotClass: isOnline ? "bg-emerald-600 dark:bg-emerald-500" : "bg-slate-500 dark:bg-zinc-400"
    };
  }
}
