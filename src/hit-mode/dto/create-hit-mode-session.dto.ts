import { IsString, IsNumber, IsOptional, IsArray, IsDateString } from 'class-validator';

export class CreateHitModeSessionDto {
  @IsString()
  playerName: string;

  @IsString()
  lightOutMode: string;

  @IsOptional()
  @IsNumber()
  timeout?: number;

  @IsOptional()
  @IsNumber()
  hitCount?: number;

  @IsNumber()
  delayTime: number;

  @IsString()
  durationMode: string;

  @IsOptional()
  @IsNumber()
  durationTimeout?: number;

  @IsOptional()
  @IsNumber()
  hitDuration?: number;

  @IsNumber()
  totalTime: number;

  @IsNumber()
  userHitCount: number;

  @IsNumber()
  missCount: number;

  @IsNumber()
  averageReactionTime: number;

  @IsArray()
  @IsNumber({}, { each: true })
  reactionTimes: number[];

  @IsArray()
  @IsNumber({}, { each: true })
  cycleTimes: number[];

  @IsOptional()
  @IsNumber()
  hitPercentage?: number;

  @IsDateString()
  sessionDate: string;
}
