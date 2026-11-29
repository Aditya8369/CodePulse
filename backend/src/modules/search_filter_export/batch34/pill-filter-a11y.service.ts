export class PillFilterA11yService {
  getPillCheckboxAttributes(label: string, isSelected: boolean) {
    return {
      'role': 'checkbox',
      'aria-checked': isSelected,
      'aria-label': `Filter by ${label}`,
      'tabIndex': 0
    };
  }

  getPillGroupAttributes(groupName: string) {
    return {
      'role': 'group',
      'aria-label': `${groupName} filters`
    };
  }
}
