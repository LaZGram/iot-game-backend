import { LevelStatsDto } from './create-pattern-session.dto';

export class PatternSessionResponseDto {
  _id: string;
  playerName: string;
  sessionStartTime: number;
  sessionEndTime?: number;
  totalTimeSpent?: number;
  levelStats: LevelStatsDto[];
  gameMode: 'continue' | 'restart';
  finalLevel: number;
  createdAt: Date;
  updatedAt: Date;
}
