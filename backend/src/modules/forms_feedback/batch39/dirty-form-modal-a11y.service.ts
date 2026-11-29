export class DirtyFormModalA11yService {
  getModalAriaAttributes(isOpen: boolean) {
    return {
      'role': 'alertdialog',
      'aria-modal': true,
      'aria-labelledby': 'unsaved-changes-title',
      'aria-describedby': 'unsaved-changes-desc',
      'aria-hidden': !isOpen
    };
  }
}
