import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PressRecordDocument = PressRecord & Document;

@Schema({ _id: false })
export class PressRecord {
  @Prop({ required: true })
  pressNumber: number;

  @Prop({ required: true, enum: ['red', 'green'] })
  color: string;

  @Prop({ required: true, enum: ['hit', 'miss'] })
  result: string;

  @Prop({ required: true })
  reactionTime: number;

  @Prop({ required: true })
  timestamp: number;
}

export const PressRecordSchema = SchemaFactory.createForClass(PressRecord);

export type GameSessionDocument = GameSession & Document;

@Schema({ timestamps: true })
export class GameSession {
  @Prop({ required: true })
  playerName: string;

  @Prop({ required: true })
  padId: number;

  @Prop({ required: true })
  hitCount: number;

  @Prop({ required: true })
  missCount: number;

  @Prop({ required: true })
  totalRounds: number;

  @Prop({ required: true })
  accuracy: number;

  @Prop({ required: true })
  sessionStartTime: number;

  @Prop({ required: true })
  sessionDuration: number;

  @Prop({ required: true })
  averageReactionTime: number;

  @Prop({ type: [Number], default: [] })
  pressTimes: number[];

  @Prop({ type: [PressRecordSchema], default: [] })
  pressRecords: PressRecord[];

  @Prop({ type: Object })
  gameConfig: {
    redProbability: number;
    redDisplayDuration: number;
    greenTimeout: number;
    enableGreenTimeout: boolean;
    sessionTimeLimit: number;
  };

  createdAt?: Date;
  updatedAt?: Date;
}

export const GameSessionSchema = SchemaFactory.createForClass(GameSession);
