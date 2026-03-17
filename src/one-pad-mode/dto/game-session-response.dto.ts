export class GameSessionResponseDto {
  id: string;
  playerName: string;
  padId: number;
  hitCount: number;
  missCount: number;
  totalRounds: number;
  accuracy: number;
  sessionStartTime: number;
  sessionDuration: number;
  averageReactionTime: number;
  pressTimes: number[];
  pressRecords: {
    pressNumber: number;
    color: string;
    result: string;
    reactionTime: number;
    timestamp: number;
  }[];
  gameConfig: {
    redProbability: number;
    redDisplayDuration: number;
    greenTimeout: number;
    enableGreenTimeout: boolean;
    sessionTimeLimit: number;
  };
  createdAt: Date;
  updatedAt: Date;
}
