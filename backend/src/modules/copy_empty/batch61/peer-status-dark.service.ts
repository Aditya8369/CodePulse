export class PeerStatusDarkService {
  public getStatusDark(status: "online" | "offline") {
    return {
      status,
      dotClass: status === "online"
        ? "bg-emerald-400 ring-2 ring-emerald-950"
        : "bg-zinc-500 ring-2 ring-zinc-900",
      labelClass: "text-xs font-medium text-zinc-300 dark:text-zinc-400"
    };
  }
}
