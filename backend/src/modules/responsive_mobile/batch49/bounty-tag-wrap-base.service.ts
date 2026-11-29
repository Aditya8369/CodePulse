export interface WrapConfigResult {
  className: string;
}

export class BountyTagWrapBaseService {
  public getWrappingConfig(): WrapConfigResult {
    return {
      className: 'flex flex-wrap items-center gap-1.5'
    };
  }
}
