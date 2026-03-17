import { IsString, IsNumber, IsArray, IsObject, IsEnum, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class LevelPatternDto {
  @IsNumber()
  level: number;

  @IsArray()
  @IsNumber({}, { each: true })
  pattern: number[];

  @IsString()
  description: string;
}

export class PatternSettingsDto {
  @IsNumber()
  initialSequenceLength: number;

  @IsNumber()
  maxSequenceLength: number;

  @IsNumber()
  stepTimingMs: number;

  @IsNumber()
  showPatternDurationMs: number;

  @IsNumber()
  inputTimeoutMs: number;
}

export class GameSettingsDto {
  @IsString()
  soundEnabled: boolean;

  @IsString()
  vibrationEnabled: boolean;

  @IsNumber()
  repeatCount: number;
}

export class MetadataDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsString()
  author: string;

  @IsString()
  version: string;

  @IsString()
  createdDate: string;
}

export class CreatePatternTemplateDto {
  @IsString()
  mode: string;

  @IsNumber()
  padIncrementPerLevel: number;

  @IsEnum(['continue', 'restart'])
  mistakeBehavior: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => LevelPatternDto)
  levelPatterns: LevelPatternDto[];

  @IsObject()
  @ValidateNested()
  @Type(() => PatternSettingsDto)
  patternSettings: PatternSettingsDto;

  @IsObject()
  @ValidateNested()
  @Type(() => GameSettingsDto)
  gameSettings: GameSettingsDto;

  @IsObject()
  @ValidateNested()
  @Type(() => MetadataDto)
  metadata: MetadataDto;
}
