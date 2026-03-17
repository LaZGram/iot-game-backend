export class HitModeSessionResponseDto {
  _id: string;
  playerName: string;
  lightOutMode: string;
  timeout?: number;
  hitCount?: number;
  delayTime: number;
  durationMode: string;
  durationTimeout?: number;
  hitDuration?: number;
  totalTime: number;
  userHitCount: number;
  missCount: number;
  averageReactionTime: number;
  reactionTimes: number[];
  cycleTimes: number[];
  hitPercentage?: number;
  sessionDate: Date;
  createdAt: Date;
  updatedAt: Date;
}
