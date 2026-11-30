export interface DialogDarkProps {
  content: {
    role: string;
    "aria-modal": boolean;
    "aria-labelledby": string;
    className: string;
  };
  title: {
    id: string;
    className: string;
  };
}

export class DialogLabelledDarkService {
  public getDialogDarkProps(id: string): DialogDarkProps {
    const titleId = `dialog-title-${id}`;
    return {
      content: {
        role: "dialog",
        "aria-modal": true,
        "aria-labelledby": titleId,
        className: "dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-100 border shadow-2xl"
      },
      title: {
        id: titleId,
        className: "text-lg font-semibold dark:text-zinc-50"
      }
    };
  }
}
