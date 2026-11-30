export class ButtonCursorWcagService {
  public getButtonAria(isDisabled: boolean) {
    return {
      "aria-disabled": isDisabled,
      className: isDisabled ? "cursor-not-allowed opacity-50 select-none" : "cursor-pointer"
    };
  }
}
