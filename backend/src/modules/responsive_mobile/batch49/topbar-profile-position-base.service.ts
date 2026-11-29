export interface ProfilePositionBaseResult {
  classes: string;
}

export class TopbarProfilePositionBaseService {
  public resolveHeaderPosition(isMobile: boolean): ProfilePositionBaseResult {
    return {
      classes: isMobile ? 'fixed inset-x-2 top-16 z-50 p-2' : 'absolute right-0 top-full mt-2 w-56'
    };
  }
}
