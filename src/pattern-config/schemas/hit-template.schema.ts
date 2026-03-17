import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type HitTemplateDocument = HitTemplate & Document;

@Schema({ timestamps: true })
export class HitTemplate {
  @Prop({ required: true })
  version: string;

  @Prop({ required: true })
  type: string;

  @Prop({ type: Object, required: true })
  metadata: {
    name: string;
    description: string;
    created_at: string;
    created_by: string;
  };

  @Prop({ type: Object, required: true })
  configuration: {
    lightOut: {
      mode: string;
      hitCount?: number;
      timeout?: number;
    };
    lightDelay: {
      mode: string;
      delayTime?: number;
      randomRange?: {
        min: number;
        max: number;
      };
    };
    duration: {
      mode: string;
      hitCount?: number;
      timeoutDuration?: {
        minutes: number;
        seconds: number;
      };
    };
    roundPads?: Array<{
      round: number;
      pad: number;
    }>;
  };
}

export const HitTemplateSchema = SchemaFactory.createForClass(HitTemplate);
