import { Injectable, NotFoundException } from '@nestjs/common';
import { HitModeSessionRepository } from '../repositories/hit-mode-session.repository';
import { CreateHitModeSessionDto } from '../dto/create-hit-mode-session.dto';
import { HitModeSessionResponseDto } from '../dto/hit-mode-session-response.dto';

@Injectable()
export class HitModeSessionService {
  constructor(
    private readonly hitModeSessionRepository: HitModeSessionRepository,
  ) {}

  async createSession(
    createSessionDto: CreateHitModeSessionDto,
  ): Promise<HitModeSessionResponseDto> {
    console.log('📥 Received session data:', JSON.stringify(createSessionDto, null, 2));
    
    const sessionData = {
      ...createSessionDto,
      sessionDate: new Date(createSessionDto.sessionDate),
    };
    
    console.log('💾 Saving to database:', JSON.stringify(sessionData, null, 2));

    const session = await this.hitModeSessionRepository.create(sessionData);
    console.log('✅ Saved session:', JSON.stringify(session, null, 2));
    
    return this.mapToResponseDto(session);
  }

  async getAllSessions(): Promise<HitModeSessionResponseDto[]> {
    const sessions = await this.hitModeSessionRepository.findAll();
    return sessions.map((session) => this.mapToResponseDto(session));
  }

  async getSessionById(id: string): Promise<HitModeSessionResponseDto> {
    const session = await this.hitModeSessionRepository.findById(id);
    if (!session) {
      throw new NotFoundException(`Hit Mode session with ID ${id} not found`);
    }
    return this.mapToResponseDto(session);
  }

  async deleteSession(id: string): Promise<void> {
    const session = await this.hitModeSessionRepository.deleteById(id);
    if (!session) {
      throw new NotFoundException(`Hit Mode session with ID ${id} not found`);
    }
  }

  private mapToResponseDto(session: any): HitModeSessionResponseDto {
    return {
      _id: session._id.toString(),
      playerName: session.playerName,
      lightOutMode: session.lightOutMode,
      timeout: session.timeout,
      hitCount: session.hitCount,
      delayTime: session.delayTime,
      durationMode: session.durationMode,
      durationTimeout: session.durationTimeout,
      hitDuration: session.hitDuration,
      totalTime: session.totalTime,
      userHitCount: session.userHitCount,
      missCount: session.missCount,
      averageReactionTime: session.averageReactionTime,
      reactionTimes: session.reactionTimes,
      cycleTimes: session.cycleTimes,
      hitPercentage: session.hitPercentage,
      sessionDate: session.sessionDate,
      createdAt: session.createdAt,
      updatedAt: session.updatedAt,
    };
  }
}
