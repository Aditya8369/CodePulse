export interface AccordionTriggerProps {
  id: string;
  "aria-controls": string;
  "aria-expanded": boolean;
}

export class AccordionAriaControlsService {
  public getTriggerProps(itemKey: string, isExpanded: boolean): AccordionTriggerProps {
    return {
      id: `accordion-trigger-${itemKey}`,
      "aria-controls": `accordion-panel-${itemKey}`,
      "aria-expanded": isExpanded
    };
  }
}
