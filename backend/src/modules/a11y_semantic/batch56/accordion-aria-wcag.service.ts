export interface AccordionWcagProps {
  id: string;
  "aria-controls": string;
  "aria-expanded": boolean;
  isCompliant: boolean;
}

export class AccordionAriaWcagService {
  public getWcagTriggerProps(panelId: string, expanded: boolean): AccordionWcagProps {
    const triggerId = `trigger-${panelId}`;
    return {
      id: triggerId,
      "aria-controls": panelId,
      "aria-expanded": expanded,
      isCompliant: panelId.length > 0
    };
  }
}
