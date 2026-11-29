export interface SubmitButtonState {
  isDisabled: boolean;
  showSpinner: boolean;
  spinnerColor: string;
  buttonClass: string;
  cursor: string;
}

export class SubmitButtonDarkThemeService {
  public getButtonState(
    isSubmitting: boolean,
    isDarkTheme: boolean = true,
    isHighContrast: boolean = false
  ): SubmitButtonState {
    if (!isSubmitting) {
      const buttonClass = isHighContrast
        ? 'bg-yellow-400 text-black border-2 border-white hover:bg-yellow-300'
        : isDarkTheme
        ? 'bg-zinc-100 text-zinc-900 hover:bg-zinc-200'
        : 'bg-zinc-900 text-white hover:bg-zinc-800';

      return {
        isDisabled: false,
        showSpinner: false,
        spinnerColor: 'transparent',
        buttonClass,
        cursor: 'cursor-pointer'
      };
    }

    const buttonClass = isHighContrast
      ? 'bg-zinc-900 text-zinc-400 border-2 border-zinc-600 opacity-80'
      : isDarkTheme
      ? 'bg-zinc-800 text-zinc-500 opacity-70'
      : 'bg-zinc-200 text-zinc-400 opacity-70';

    return {
      isDisabled: true,
      showSpinner: true,
      spinnerColor: isHighContrast ? '#ffffff' : isDarkTheme ? '#a1a1aa' : '#71717a',
      buttonClass,
      cursor: 'cursor-not-allowed'
    };
  }
}
