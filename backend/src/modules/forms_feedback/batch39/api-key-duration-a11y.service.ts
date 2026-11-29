export class ApiKeyDurationA11yService {
  getDropdownAriaAttributes(isOpen: boolean, selectedDuration: string) {
    return {
      'role': 'combobox',
      'aria-expanded': isOpen,
      'aria-haspopup': 'listbox' as const,
      'aria-label': `API key expiration period. Currently ${selectedDuration}.`
    };
  }
}
