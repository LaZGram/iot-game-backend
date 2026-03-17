import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { HitModeSession, HitModeSessionDocument } from '../schemas/hit-mode-session.schema';

@Injectable()
export class HitModeSessionRepository {
  constructor(
    @InjectModel(HitModeSession.name)
    private hitModeSessionModel: Model<HitModeSessionDocument>,
  ) {}

  async create(sessionData: Partial<HitModeSession>): Promise<HitModeSessionDocument> {
    const session = new this.hitModeSessionModel(sessionData);
    return session.save();
  }

  async findAll(): Promise<HitModeSessionDocument[]> {
    return this.hitModeSessionModel.find().sort({ createdAt: -1 }).exec();
  }

  async findById(id: string): Promise<HitModeSessionDocument | null> {
    return this.hitModeSessionModel.findById(id).exec();
  }

  async deleteById(id: string): Promise<HitModeSessionDocument | null> {
    return this.hitModeSessionModel.findByIdAndDelete(id).exec();
  }
}
