export interface AccordionMobileProps {
  id: string;
  "aria-controls": string;
  "aria-expanded": boolean;
  className: string;
}

export class AccordionAriaMobileService {
  public getAccordionMobileTriggerProps(panelId: string, expanded: boolean): AccordionMobileProps {
    return {
      id: `accordion-trigger-${panelId}`,
      "aria-controls": panelId,
      "aria-expanded": expanded,
      className: "w-full py-3 px-4 min-h-[48px] flex items-center justify-between text-base font-medium transition-colors"
    };
  }
}
