import { Injectable } from '@nestjs/common';
import { PatternTemplateRepository } from '../repositories/pattern-template.repository';
import { CreatePatternTemplateDto } from '../dto/create-pattern-template.dto';

export interface PatternTemplateResponse {
  id: string;
  name: string;
  description: string;
  levels: number;
  config: any;
}

@Injectable()
export class PatternTemplateService {
  constructor(
    private readonly patternTemplateRepository: PatternTemplateRepository,
  ) {}

  async getAllTemplates(): Promise<PatternTemplateResponse[]> {
    const templates = await this.patternTemplateRepository.findAll();
    
    return templates.map((template) => ({
      id: template.templateId || template._id?.toString() || template.name.toLowerCase(),
      name: template.name,
      description: template.metadata.description,
      levels: template.levelPatterns.length,
      config: {
        mode: template.mode,
        padIncrementPerLevel: template.padIncrementPerLevel,
        mistakeBehavior: template.mistakeBehavior,
        levelPatterns: template.levelPatterns,
        patternSettings: template.patternSettings,
        gameSettings: template.gameSettings,
        metadata: template.metadata,
      },
    }));
  }

  async getTemplateById(id: string): Promise<PatternTemplateResponse | null> {
    const template = await this.patternTemplateRepository.findById(id);
    
    if (!template) {
      return null;
    }

    return {
      id: template.templateId || template._id?.toString() || template.name.toLowerCase(),
      name: template.name,
      description: template.metadata.description,
      levels: template.levelPatterns.length,
      config: {
        mode: template.mode,
        padIncrementPerLevel: template.padIncrementPerLevel,
        mistakeBehavior: template.mistakeBehavior,
        levelPatterns: template.levelPatterns,
        patternSettings: template.patternSettings,
        gameSettings: template.gameSettings,
        metadata: template.metadata,
      },
    };
  }

  async createTemplate(createTemplateDto: CreatePatternTemplateDto): Promise<PatternTemplateResponse> {
    const templateId = `template-${Date.now()}`;

    const template = await this.patternTemplateRepository.create({
      templateId,
      name: createTemplateDto.metadata.name || createTemplateDto.metadata.description,
      mode: createTemplateDto.mode,
      padIncrementPerLevel: createTemplateDto.padIncrementPerLevel,
      mistakeBehavior: createTemplateDto.mistakeBehavior,
      levelPatterns: createTemplateDto.levelPatterns,
      patternSettings: createTemplateDto.patternSettings,
      gameSettings: createTemplateDto.gameSettings,
      metadata: createTemplateDto.metadata,
    });

    return {
      id: template.templateId,
      name: template.name,
      description: template.metadata.description,
      levels: template.levelPatterns.length,
      config: {
        mode: template.mode,
        padIncrementPerLevel: template.padIncrementPerLevel,
        mistakeBehavior: template.mistakeBehavior,
        levelPatterns: template.levelPatterns,
        patternSettings: template.patternSettings,
        gameSettings: template.gameSettings,
        metadata: template.metadata,
      },
    };
  }

  async updateTemplate(id: string, updateTemplateDto: CreatePatternTemplateDto): Promise<PatternTemplateResponse | null> {
    const updatedTemplate = await this.patternTemplateRepository.update(id, {
      name: updateTemplateDto.metadata.name || updateTemplateDto.metadata.description,
      mode: updateTemplateDto.mode,
      padIncrementPerLevel: updateTemplateDto.padIncrementPerLevel,
      mistakeBehavior: updateTemplateDto.mistakeBehavior,
      levelPatterns: updateTemplateDto.levelPatterns,
      patternSettings: updateTemplateDto.patternSettings,
      gameSettings: updateTemplateDto.gameSettings,
      metadata: updateTemplateDto.metadata,
    });

    if (!updatedTemplate) {
      return null;
    }

    return {
      id: updatedTemplate.templateId,
      name: updatedTemplate.name,
      description: updatedTemplate.metadata.description,
      levels: updatedTemplate.levelPatterns.length,
      config: {
        mode: updatedTemplate.mode,
        padIncrementPerLevel: updatedTemplate.padIncrementPerLevel,
        mistakeBehavior: updatedTemplate.mistakeBehavior,
        levelPatterns: updatedTemplate.levelPatterns,
        patternSettings: updatedTemplate.patternSettings,
        gameSettings: updatedTemplate.gameSettings,
        metadata: updatedTemplate.metadata,
      },
    };
  }

  async deleteTemplate(id: string): Promise<boolean> {
    return this.patternTemplateRepository.delete(id);
  }

}
