import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { GameSession, GameSessionDocument } from '../schemas/game-session.schema';
import { CreateGameSessionDto } from '../dto/create-game-session.dto';

@Injectable()
export class GameSessionRepository {
  constructor(
    @InjectModel(GameSession.name)
    private gameSessionModel: Model<GameSessionDocument>,
  ) {}

  async create(createGameSessionDto: CreateGameSessionDto): Promise<GameSessionDocument> {
    const createdSession = new this.gameSessionModel(createGameSessionDto);
    return createdSession.save();
  }

  async findAll(): Promise<GameSessionDocument[]> {
    return this.gameSessionModel.find().exec();
  }

  async findById(id: string): Promise<GameSessionDocument> {
    return this.gameSessionModel.findById(id).exec();
  }

  async findByPadId(padId: number): Promise<GameSessionDocument[]> {
    return this.gameSessionModel.find({ padId }).exec();
  }
}
