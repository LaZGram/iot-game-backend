import { Injectable } from '@nestjs/common';
import { GameSessionRepository } from '../repositories/game-session.repository';
import { CreateGameSessionDto } from '../dto/create-game-session.dto';
import { GameSessionResponseDto } from '../dto/game-session-response.dto';
import { GameSessionDocument } from '../schemas/game-session.schema';

@Injectable()
export class GameSessionService {
  constructor(private readonly gameSessionRepository: GameSessionRepository) {}

  async createSession(createGameSessionDto: CreateGameSessionDto): Promise<GameSessionResponseDto> {
    const session = await this.gameSessionRepository.create(createGameSessionDto);
    return this.mapToResponseDto(session);
  }

  async getAllSessions(): Promise<GameSessionResponseDto[]> {
    const sessions = await this.gameSessionRepository.findAll();
    return sessions.map(session => this.mapToResponseDto(session));
  }

  async getSessionById(id: string): Promise<GameSessionResponseDto> {
    const session = await this.gameSessionRepository.findById(id);
    if (!session) {
      throw new Error('Session not found');
    }
    return this.mapToResponseDto(session);
  }

  async getSessionsByPadId(padId: number): Promise<GameSessionResponseDto[]> {
    const sessions = await this.gameSessionRepository.findByPadId(padId);
    return sessions.map(session => this.mapToResponseDto(session));
  }

  private mapToResponseDto(session: GameSessionDocument): GameSessionResponseDto {
    return {
      id: session._id.toString(),
      playerName: session.playerName,
      padId: session.padId,
      hitCount: session.hitCount,
      missCount: session.missCount,
      totalRounds: session.totalRounds,
      accuracy: session.accuracy,
      sessionStartTime: session.sessionStartTime,
      sessionDuration: session.sessionDuration,
      averageReactionTime: session.averageReactionTime,
      pressTimes: session.pressTimes,
      pressRecords: session.pressRecords,
      gameConfig: session.gameConfig,
      createdAt: session.createdAt,
      updatedAt: session.updatedAt,
    };
  }
}
