import { Controller, Get, Post, Patch, Delete, Body, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { PatternTemplateService } from '../services/pattern-template.service';
import { CreatePatternTemplateDto } from '../dto/create-pattern-template.dto';

@Controller('pattern-mode')
export class PatternTemplateController {
  constructor(
    private readonly patternTemplateService: PatternTemplateService,
  ) {}

  @Get('templates')
  async getTemplates() {
    return this.patternTemplateService.getAllTemplates();
  }

  @Get('templates/:id')
  async getTemplateById(@Param('id') id: string) {
    return this.patternTemplateService.getTemplateById(id);
  }

  @Post('templates')
  async createTemplate(@Body() createTemplateDto: CreatePatternTemplateDto) {
    return this.patternTemplateService.createTemplate(createTemplateDto);
  }

  @Patch('templates/:id')
  async updateTemplate(
    @Param('id') id: string,
    @Body() updateTemplateDto: CreatePatternTemplateDto,
  ) {
    return this.patternTemplateService.updateTemplate(id, updateTemplateDto);
  }

  @Delete('templates/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteTemplate(@Param('id') id: string) {
    await this.patternTemplateService.deleteTemplate(id);
  }
}
