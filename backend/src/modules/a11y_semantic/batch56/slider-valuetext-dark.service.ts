export interface SliderDarkProps {
  "aria-valuenow": number;
  "aria-valuetext": string;
  contrastBadge: string;
}

export class SliderValuetextDarkService {
  public getSliderDarkProps(amount: number): SliderDarkProps {
    return {
      "aria-valuenow": amount,
      "aria-valuetext": `$${amount.toFixed(2)} wager`,
      contrastBadge: "bg-zinc-800 text-zinc-100 border border-zinc-700 dark:border-zinc-600 font-mono"
    };
  }
}
