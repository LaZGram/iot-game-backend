import { Injectable } from '@nestjs/common';
import { PatternSessionRepository } from '../repositories/pattern-session.repository';
import { CreatePatternSessionDto } from '../dto/create-pattern-session.dto';
import { PatternSessionResponseDto } from '../dto/pattern-session-response.dto';

@Injectable()
export class PatternSessionService {
  constructor(
    private readonly patternSessionRepository: PatternSessionRepository,
  ) {}

  async createSession(
    createPatternSessionDto: CreatePatternSessionDto,
  ): Promise<PatternSessionResponseDto> {
    const session = await this.patternSessionRepository.create(
      createPatternSessionDto,
    );
    return this.mapToResponseDto(session);
  }

  async getAllSessions(): Promise<PatternSessionResponseDto[]> {
    const sessions = await this.patternSessionRepository.findAll();
    return sessions.map((session) => this.mapToResponseDto(session));
  }

  async getSessionById(id: string): Promise<PatternSessionResponseDto> {
    const session = await this.patternSessionRepository.findById(id);
    if (!session) {
      throw new Error('Pattern session not found');
    }
    return this.mapToResponseDto(session);
  }

  async getSessionsByGameMode(
    gameMode: string,
  ): Promise<PatternSessionResponseDto[]> {
    const sessions = await this.patternSessionRepository.findByGameMode(
      gameMode,
    );
    return sessions.map((session) => this.mapToResponseDto(session));
  }

  private mapToResponseDto(session: any): PatternSessionResponseDto {
    return {
      _id: session._id.toString(),
      playerName: session.playerName,
      sessionStartTime: session.sessionStartTime,
      sessionEndTime: session.sessionEndTime,
      totalTimeSpent: session.totalTimeSpent,
      levelStats: session.levelStats,
      gameMode: session.gameMode,
      finalLevel: session.finalLevel,
      createdAt: session.createdAt,
      updatedAt: session.updatedAt,
    };
  }
}
