import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { PatternSessionService } from '../services/pattern-session.service';
import { CreatePatternSessionDto } from '../dto/create-pattern-session.dto';
import { PatternSessionResponseDto } from '../dto/pattern-session-response.dto';

@Controller('pattern-mode')
export class PatternSessionController {
  constructor(private readonly patternSessionService: PatternSessionService) {}

  @Post('sessions')
  async createSession(
    @Body() createPatternSessionDto: CreatePatternSessionDto,
  ): Promise<PatternSessionResponseDto> {
    return this.patternSessionService.createSession(createPatternSessionDto);
  }

  @Get('sessions')
  async getAllSessions(
    @Query('gameMode') gameMode?: string,
  ): Promise<PatternSessionResponseDto[]> {
    if (gameMode) {
      return this.patternSessionService.getSessionsByGameMode(gameMode);
    }
    return this.patternSessionService.getAllSessions();
  }

  @Get('sessions/:id')
  async getSessionById(
    @Param('id') id: string,
  ): Promise<PatternSessionResponseDto> {
    return this.patternSessionService.getSessionById(id);
  }
}
