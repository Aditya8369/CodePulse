export class DialogLabelledService {
  public getDialogProps(dialogName: string) {
    return {
      role: "dialog",
      "aria-modal": true,
      "aria-labelledby": `${dialogName}-dialog-title`,
      "aria-describedby": `${dialogName}-dialog-description`
    };
  }
}
