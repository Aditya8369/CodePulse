export interface AccordionTriggerProps {
  id: string;
  "aria-controls": string;
  "aria-expanded": boolean;
  className: string;
}

export class AccordionAriaService {
  public getTriggerProps(panelId: string, isExpanded: boolean): AccordionTriggerProps {
    return {
      id: `trigger-${panelId}`,
      "aria-controls": panelId,
      "aria-expanded": isExpanded,
      className: "flex w-full items-center justify-between py-4 text-sm font-medium transition-all hover:underline"
    };
  }
}
