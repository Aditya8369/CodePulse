export class CsvExportA11yService {
  getExportButtonAttributes(isExporting: boolean) {
    return {
      'role': 'button',
      'aria-label': isExporting ? 'Exporting competition standings to CSV, please wait' : 'Export competition standings to CSV',
      'aria-busy': isExporting,
      'aria-disabled': isExporting,
      'tabIndex': isExporting ? -1 : 0
    };
  }

  getDownloadCompleteAnnouncement(filename: string, rowCount: number): string {
    return `CSV export complete. ${rowCount} rows downloaded as ${filename}.`;
  }
}
