export class LeaderboardCsvService {
  generateCsv(data: Array<{ rank: number; user: string; points: number }>): string {
    const header = 'Rank,User,Points';
    const rows = data.map(d => `${d.rank},"${d.user.replace(/"/g, '""')}",${d.points}`);
    return [header, ...rows].join('\n');
  }
}
