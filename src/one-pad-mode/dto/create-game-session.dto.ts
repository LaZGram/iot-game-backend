export class PressRecordDto {
  pressNumber: number;
  color: string;
  result: string;
  reactionTime: number;
  timestamp: number;
}

export class GameConfigDto {
  redProbability: number;
  redDisplayDuration: number;
  greenTimeout: number;
  enableGreenTimeout: boolean;
  sessionTimeLimit: number;
}

export class CreateGameSessionDto {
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
  pressRecords: PressRecordDto[];
  gameConfig: GameConfigDto;
}
