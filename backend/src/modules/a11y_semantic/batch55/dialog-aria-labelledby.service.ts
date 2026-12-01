export interface DialogSemanticProps {
  contentProps: {
    role: string;
    "aria-modal": boolean;
    "aria-labelledby": string;
    "aria-describedby"?: string;
  };
  titleProps: {
    id: string;
  };
}

export class DialogAriaLabelledbyService {
  public getDialogProps(dialogId: string, descriptionId?: string): DialogSemanticProps {
    const titleId = `${dialogId}-title`;
    return {
      contentProps: {
        role: "dialog",
        "aria-modal": true,
        "aria-labelledby": titleId,
        ...(descriptionId ? { "aria-describedby": descriptionId } : {})
      },
      titleProps: {
        id: titleId
      }
    };
  }
}
