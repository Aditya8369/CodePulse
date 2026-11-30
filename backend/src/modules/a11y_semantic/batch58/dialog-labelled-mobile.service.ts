export interface DialogMobileProps {
  role: "dialog";
  "aria-modal": boolean;
  "aria-labelledby": string;
  className: string;
}

export class DialogLabelledMobileService {
  public getDialogProps(dialogId: string): DialogMobileProps {
    return {
      role: "dialog",
      "aria-modal": true,
      "aria-labelledby": `${dialogId}-title`,
      className: "fixed inset-x-0 bottom-0 z-50 rounded-t-xl bg-background p-6 shadow-lg sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-xl"
    };
  }
}
