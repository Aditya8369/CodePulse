export interface LeaderboardRow {
  rank: number;
  username: string;
  score: number;
  solvedCount: number;
  tier: string;
}

export class LeaderboardCsvExportService {
  generateCsvContent(rows: LeaderboardRow[]): string {
    const headers = ['Rank', 'Username', 'Score', 'Solved Count', 'Tier'];
    const lines = [headers.join(',')];

    if (!Array.isArray(rows) || rows.length === 0) {
      return lines.join('\n');
    }

    for (const r of rows) {
      const escapedUser = this.escapeCsvValue(r.username);
      const escapedTier = this.escapeCsvValue(r.tier);
      lines.push([r.rank, escapedUser, r.score, r.solvedCount, escapedTier].join(','));
    }

    return lines.join('\n');
  }

  escapeCsvValue(val: unknown): string {
    if (val === null || val === undefined) return '""';
    const str = String(val);
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  }

  generateExportFilename(competitionId: string): string {
    const safeComp = (competitionId || 'leaderboard').replace(/[^a-zA-Z0-9_-]/g, '_');
    const date = new Date().toISOString().split('T')[0];
    return `${safeComp}_standings_${date}.csv`;
  }
}
