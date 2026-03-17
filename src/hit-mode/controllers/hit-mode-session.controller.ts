import { Controller, Get, Post, Delete, Body, Param, HttpStatus, HttpCode } from '@nestjs/common';
import { HitModeSessionService } from '../services/hit-mode-session.service';
import { CreateHitModeSessionDto } from '../dto/create-hit-mode-session.dto';
import { HitModeSessionResponseDto } from '../dto/hit-mode-session-response.dto';

@Controller('hit-mode/sessions')
export class HitModeSessionController {
  constructor(private readonly hitModeSessionService: HitModeSessionService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createSession(
    @Body() createSessionDto: CreateHitModeSessionDto,
  ): Promise<HitModeSessionResponseDto> {
    console.log('🎯 Controller received:', JSON.stringify(createSessionDto, null, 2));
    return this.hitModeSessionService.createSession(createSessionDto);
  }

  @Get()
  async getAllSessions(): Promise<HitModeSessionResponseDto[]> {
    return this.hitModeSessionService.getAllSessions();
  }

  @Get(':id')
  async getSessionById(@Param('id') id: string): Promise<HitModeSessionResponseDto> {
    return this.hitModeSessionService.getSessionById(id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteSession(@Param('id') id: string): Promise<void> {
    return this.hitModeSessionService.deleteSession(id);
  }
}
