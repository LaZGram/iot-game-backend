import { Controller, Get, Post, Body, Param, HttpStatus, HttpCode } from '@nestjs/common';
import { GameSessionService } from '../services/game-session.service';
import { CreateGameSessionDto } from '../dto/create-game-session.dto';
import { GameSessionResponseDto } from '../dto/game-session-response.dto';

@Controller('one-pad-mode/sessions')
export class GameSessionController {
  constructor(private readonly gameSessionService: GameSessionService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createSession(
    @Body() createGameSessionDto: CreateGameSessionDto,
  ): Promise<GameSessionResponseDto> {
    return this.gameSessionService.createSession(createGameSessionDto);
  }

  @Get()
  async getAllSessions(): Promise<GameSessionResponseDto[]> {
    return this.gameSessionService.getAllSessions();
  }

  @Get(':id')
  async getSessionById(@Param('id') id: string): Promise<GameSessionResponseDto> {
    return this.gameSessionService.getSessionById(id);
  }

  @Get('pad/:padId')
  async getSessionsByPadId(@Param('padId') padId: string): Promise<GameSessionResponseDto[]> {
    return this.gameSessionService.getSessionsByPadId(parseInt(padId));
  }
}
