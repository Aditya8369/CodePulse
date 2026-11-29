export class SearchDropdownAriaService {
  getComboboxAttributes(isOpen: boolean, activeDescendantId?: string) {
    return {
      'role': 'combobox',
      'aria-expanded': isOpen,
      'aria-haspopup': 'listbox' as const,
      'aria-autocomplete': 'list' as const,
      'aria-activedescendant': activeDescendantId || undefined
    };
  }

  getOptionAttributes(id: string, index: number, total: number, isSelected: boolean) {
    return {
      'id': id,
      'role': 'option',
      'aria-selected': isSelected,
      'aria-posinset': index + 1,
      'aria-setsize': total
    };
  }
}
