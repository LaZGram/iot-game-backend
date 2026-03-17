import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ _id: false })
export class LevelPattern {
  @Prop({ required: true })
  level: number;

  @Prop({ type: [Number], required: true })
  pattern: number[];

  @Prop({ required: true })
  description: string;
}

const LevelPatternSchema = SchemaFactory.createForClass(LevelPattern);

@Schema({ _id: false })
export class PatternSettings {
  @Prop({ required: true })
  initialSequenceLength: number;

  @Prop({ required: true })
  maxSequenceLength: number;

  @Prop({ required: true })
  stepTimingMs: number;

  @Prop({ required: true })
  showPatternDurationMs: number;

  @Prop({ required: true })
  inputTimeoutMs: number;
}

const PatternSettingsSchema = SchemaFactory.createForClass(PatternSettings);

@Schema({ _id: false })
export class GameSettings {
  @Prop({ required: true })
  soundEnabled: boolean;

  @Prop({ required: true })
  vibrationEnabled: boolean;

  @Prop({ required: true })
  repeatCount: number;
}

const GameSettingsSchema = SchemaFactory.createForClass(GameSettings);

@Schema({ _id: false })
export class Metadata {
  @Prop({ required: true })
  version: string;

  @Prop({ required: true })
  createdDate: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  author: string;
}

const MetadataSchema = SchemaFactory.createForClass(Metadata);

@Schema({ timestamps: true })
export class PatternTemplate extends Document {
  @Prop({ required: true, unique: true })
  templateId: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  mode: string;

  @Prop({ required: true })
  padIncrementPerLevel: number;

  @Prop({ required: true, enum: ['continue', 'restart'] })
  mistakeBehavior: string;

  @Prop({ type: [LevelPatternSchema], required: true })
  levelPatterns: LevelPattern[];

  @Prop({ type: PatternSettingsSchema, required: true })
  patternSettings: PatternSettings;

  @Prop({ type: GameSettingsSchema, required: true })
  gameSettings: GameSettings;

  @Prop({ type: MetadataSchema, required: true })
  metadata: Metadata;
}

export const PatternTemplateSchema =
  SchemaFactory.createForClass(PatternTemplate);
