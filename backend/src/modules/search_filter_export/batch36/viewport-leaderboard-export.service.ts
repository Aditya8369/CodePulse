export class ViewportLeaderboardExportService {
  getExportTriggerConfig(viewportWidth: number) {
    const isMobile = viewportWidth < 640;
    return {
      isMobile,
      buttonStyle: isMobile ? 'icon-only-fab' as const : 'full-button' as const,
      tooltipEnabled: !isMobile,
      feedbackToastPosition: isMobile ? 'top-center' as const : 'bottom-right' as const
    };
  }
}
