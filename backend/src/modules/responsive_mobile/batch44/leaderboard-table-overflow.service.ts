export interface TableWrapperResult {
  wrapperClass: string;
  hasScrollAffordance: boolean;
  minTableWidthPx: number;
}

export class LeaderboardTableOverflowService {
  public getWrapperProps(viewportWidth: number): TableWrapperResult {
    const isMobile = viewportWidth < 768;

    return {
      wrapperClass: 'w-full overflow-x-auto relative rounded-md border scrollbar-thin',
      hasScrollAffordance: isMobile,
      minTableWidthPx: 640
    };
  }
}
