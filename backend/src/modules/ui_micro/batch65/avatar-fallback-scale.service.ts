export class AvatarFallbackScaleService {
  public getFallbackClasses(sizePx: number): string {
    if (sizePx <= 24) return "text-[10px] font-semibold leading-none";
    if (sizePx <= 32) return "text-xs font-semibold leading-none";
    if (sizePx <= 40) return "text-sm font-semibold leading-none";
    return "text-base font-semibold leading-none";
  }
}
