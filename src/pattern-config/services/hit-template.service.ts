import { Injectable } from '@nestjs/common';
import { HitTemplateRepository } from '../repositories/hit-template.repository';
import { CreateHitTemplateDto } from '../dto/create-hit-template.dto';
import { HitTemplate } from '../schemas/hit-template.schema';

@Injectable()
export class HitTemplateService {
  constructor(private readonly hitTemplateRepository: HitTemplateRepository) {}

  async create(createDto: CreateHitTemplateDto): Promise<HitTemplate> {
    return this.hitTemplateRepository.create(createDto);
  }

  async findAll(): Promise<HitTemplate[]> {
    return this.hitTemplateRepository.findAll();
  }

  async findById(id: string): Promise<HitTemplate | null> {
    return this.hitTemplateRepository.findById(id);
  }

  async update(
    id: string,
    updateDto: Partial<CreateHitTemplateDto>,
  ): Promise<HitTemplate | null> {
    return this.hitTemplateRepository.update(id, updateDto);
  }

  async delete(id: string): Promise<HitTemplate | null> {
    return this.hitTemplateRepository.delete(id);
  }
}
