export interface SliderResponsiveProps {
  "aria-valuenow": number;
  "aria-valuemin": number;
  "aria-valuemax": number;
  "aria-valuetext": string;
  thumbSizeClass: string;
}

export class SliderValuetextResponsiveService {
  public getResponsiveSliderProps(value: number): SliderResponsiveProps {
    return {
      "aria-valuenow": value,
      "aria-valuemin": 0,
      "aria-valuemax": 1000,
      "aria-valuetext": `$${value} stake`,
      thumbSizeClass: "h-6 w-6 sm:h-5 sm:w-5 touch-pan-x"
    };
  }
}
