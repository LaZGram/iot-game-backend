import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PatternSession } from '../schemas/pattern-session.schema';
import { CreatePatternSessionDto } from '../dto/create-pattern-session.dto';

@Injectable()
export class PatternSessionRepository {
  constructor(
    @InjectModel(PatternSession.name)
    private patternSessionModel: Model<PatternSession>,
  ) {}

  async create(
    createPatternSessionDto: CreatePatternSessionDto,
  ): Promise<PatternSession> {
    const createdSession = new this.patternSessionModel(
      createPatternSessionDto,
    );
    return createdSession.save();
  }

  async findAll(): Promise<PatternSession[]> {
    return this.patternSessionModel.find().sort({ createdAt: -1 }).exec();
  }

  async findById(id: string): Promise<PatternSession> {
    return this.patternSessionModel.findById(id).exec();
  }

  async findByGameMode(gameMode: string): Promise<PatternSession[]> {
    return this.patternSessionModel
      .find({ gameMode })
      .sort({ createdAt: -1 })
      .exec();
  }
}
