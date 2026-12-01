export class ZeroSearchMobileService {
  public getMobileSearchProps(query: string) {
    return {
      tagClass: "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-secondary text-secondary-foreground max-w-full truncate",
      clearButtonClass: "min-h-[32px] min-w-[32px] flex items-center justify-center rounded-full hover:bg-black/10 touch-manipulation",
      query
    };
  }
}
