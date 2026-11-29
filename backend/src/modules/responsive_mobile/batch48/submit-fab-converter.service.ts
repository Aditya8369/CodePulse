export interface FabConverterResult {
  type: 'floating-action-button' | 'standard-button';
  iconOnly: boolean;
}

export class SubmitFabConverterService {
  public getButtonType(viewportWidth: number): FabConverterResult {
    const isMobile = viewportWidth < 640;
    return {
      type: isMobile ? 'floating-action-button' : 'standard-button',
      iconOnly: isMobile
    };
  }
}
