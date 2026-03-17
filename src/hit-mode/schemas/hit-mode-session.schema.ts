import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type HitModeSessionDocument = HitModeSession & Document;

@Schema({ timestamps: true })
export class HitModeSession {
  @Prop({ required: true })
  playerName: string;

  @Prop({ required: true })
  lightOutMode: string;

  @Prop()
  timeout?: number;

  @Prop()
  hitCount?: number;

  @Prop({ required: true })
  delayTime: number;

  @Prop({ required: true })
  durationMode: string;

  @Prop()
  durationTimeout?: number;

  @Prop()
  hitDuration?: number;

  @Prop({ required: true })
  totalTime: number;

  @Prop({ required: true })
  userHitCount: number;

  @Prop({ required: true })
  missCount: number;

  @Prop({ required: true })
  averageReactionTime: number;

  @Prop({ type: [Number], required: true })
  reactionTimes: number[];

  @Prop({ type: [Number], required: true })
  cycleTimes: number[];

  @Prop()
  hitPercentage?: number;

  @Prop({ required: true })
  sessionDate: Date;
}

export const HitModeSessionSchema = SchemaFactory.createForClass(HitModeSession);
