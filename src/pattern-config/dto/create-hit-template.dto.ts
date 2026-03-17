import { IsString, IsObject, ValidateNested, IsOptional, IsNumber, IsArray } from 'class-validator';
import { Type } from 'class-transformer';

class MetadataDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsString()
  created_at: string;

  @IsString()
  created_by: string;
}

class LightOutDto {
  @IsString()
  mode: string;

  @IsOptional()
  @IsNumber()
  hitCount?: number;

  @IsOptional()
  @IsNumber()
  timeout?: number;
}

class RandomRangeDto {
  @IsNumber()
  min: number;

  @IsNumber()
  max: number;
}

class LightDelayDto {
  @IsString()
  mode: string;

  @IsOptional()
  @IsNumber()
  delayTime?: number;

  @IsOptional()
  @ValidateNested()
  @Type(() => RandomRangeDto)
  randomRange?: RandomRangeDto;
}

class TimeoutDurationDto {
  @IsNumber()
  minutes: number;

  @IsNumber()
  seconds: number;
}

class DurationDto {
  @IsString()
  mode: string;

  @IsOptional()
  @IsNumber()
  hitCount?: number;

  @IsOptional()
  @ValidateNested()
  @Type(() => TimeoutDurationDto)
  timeoutDuration?: TimeoutDurationDto;
}

class RoundPadDto {
  @IsNumber()
  round: number;

  @IsNumber()
  pad: number;
}

class ConfigurationDto {
  @ValidateNested()
  @Type(() => LightOutDto)
  lightOut: LightOutDto;

  @ValidateNested()
  @Type(() => LightDelayDto)
  lightDelay: LightDelayDto;

  @ValidateNested()
  @Type(() => DurationDto)
  duration: DurationDto;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => RoundPadDto)
  roundPads?: RoundPadDto[];
}

export class CreateHitTemplateDto {
  @IsString()
  version: string;

  @IsString()
  type: string;

  @ValidateNested()
  @Type(() => MetadataDto)
  metadata: MetadataDto;

  @ValidateNested()
  @Type(() => ConfigurationDto)
  configuration: ConfigurationDto;
}
