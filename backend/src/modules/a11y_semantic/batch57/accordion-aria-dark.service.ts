export interface AccordionDarkProps {
  id: string;
  "aria-controls": string;
  "aria-expanded": boolean;
  darkClass: string;
}

export class AccordionAriaDarkService {
  public getAccordionDarkTriggerProps(panelId: string, expanded: boolean): AccordionDarkProps {
    return {
      id: `trigger-${panelId}`,
      "aria-controls": panelId,
      "aria-expanded": expanded,
      darkClass: "dark:text-zinc-100 dark:hover:bg-zinc-800/80 dark:focus:ring-zinc-400"
    };
  }
}
