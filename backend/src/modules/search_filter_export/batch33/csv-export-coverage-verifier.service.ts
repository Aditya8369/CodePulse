export class CsvExportCoverageVerifierService {
  verifyCsvRowCount(csvString: string, expectedDataRows: number): boolean {
    if (!csvString) return expectedDataRows === 0;
    const lines = csvString.trim().split('\n').filter(Boolean);
    if (lines.length === 0) return expectedDataRows === 0;
    const dataLines = lines.length - 1; // Subtract header
    return dataLines === expectedDataRows;
  }

  verifyRfc4180Escaping(cellValue: string, escapedCell: string): boolean {
    if (cellValue.includes(',') || cellValue.includes('"')) {
      return escapedCell.startsWith('"') && escapedCell.endsWith('"');
    }
    return true;
  }
}
