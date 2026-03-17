export class LevelStatsDto {
  level: number;
  startTime: number;
  endTime?: number;
  timeSpent?: number;
  failureCount: number;
  completed: boolean;
}

export class CreatePatternSessionDto {
  playerName: string;
  sessionStartTime: number;
  sessionEndTime?: number;
  totalTimeSpent?: number;
  levelStats: LevelStatsDto[];
  gameMode: 'continue' | 'restart';
  finalLevel: number;
}
