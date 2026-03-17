import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ _id: false })
export class LevelStats {
  @Prop({ required: true })
  level: number;

  @Prop({ required: true })
  startTime: number;

  @Prop()
  endTime?: number;

  @Prop()
  timeSpent?: number; // in ms

  @Prop({ required: true, default: 0 })
  failureCount: number;

  @Prop({ required: true, default: false })
  completed: boolean;
}

export const LevelStatsSchema = SchemaFactory.createForClass(LevelStats);

@Schema({ timestamps: true })
export class PatternSession extends Document {
  @Prop({ required: true })
  playerName: string;

  @Prop({ required: true })
  sessionStartTime: number;

  @Prop()
  sessionEndTime?: number;

  @Prop()
  totalTimeSpent?: number;

  @Prop({ type: [LevelStatsSchema], required: true })
  levelStats: LevelStats[];

  @Prop({ required: true, enum: ['continue', 'restart'] })
  gameMode: 'continue' | 'restart';

  @Prop({ required: true })
  finalLevel: number;

  @Prop()
  createdAt?: Date;

  @Prop()
  updatedAt?: Date;
}

export const PatternSessionSchema = SchemaFactory.createForClass(PatternSession);
