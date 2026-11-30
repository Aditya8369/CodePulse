export class PeerStatusBaseService {
  public getStatusDescriptor(isOnline: boolean) {
    return {
      label: isOnline ? "Active Now" : "Offline",
      dotClass: isOnline ? "bg-emerald-500" : "bg-slate-400"
    };
  }
}
