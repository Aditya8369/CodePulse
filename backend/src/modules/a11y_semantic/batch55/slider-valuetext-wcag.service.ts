export interface SliderWcagValidation {
  hasAriaValueText: boolean;
  hasAriaRangeValues: boolean;
  isWcagCompliant: boolean;
}

export class SliderValuetextWcagService {
  public validateSliderAria(props: Record<string, any>): SliderWcagValidation {
    const hasAriaValueText = typeof props["aria-valuetext"] === "string" && props["aria-valuetext"].length > 0;
    const hasAriaRangeValues = typeof props["aria-valuenow"] === "number" && typeof props["aria-valuemin"] === "number" && typeof props["aria-valuemax"] === "number";
    return {
      hasAriaValueText,
      hasAriaRangeValues,
      isWcagCompliant: hasAriaValueText && hasAriaRangeValues
    };
  }
}
