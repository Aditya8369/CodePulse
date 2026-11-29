export interface TableOverflowA11yProps {
  role: string;
  tabIndex: number;
  ariaLabel: string;
  keyboardScrollable: boolean;
}

export class TableOverflowA11yService {
  public getScrollContainerA11yProps(): TableOverflowA11yProps {
    return {
      role: 'region',
      tabIndex: 0,
      ariaLabel: 'Leaderboard ranking table scroll container',
      keyboardScrollable: true
    };
  }
}
