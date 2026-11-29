export class SearchCatalogDebounceService {
  createDebouncer(delayMs: number = 300) {
    let timer: any = null;
    return {
      run: (fn: () => void) => {
        if (timer) clearTimeout(timer);
        timer = setTimeout(fn, delayMs);
      },
      clear: () => {
        if (timer) clearTimeout(timer);
      }
    };
  }
}
