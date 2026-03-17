import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { HitTemplate, HitTemplateDocument } from '../schemas/hit-template.schema';
import { CreateHitTemplateDto } from '../dto/create-hit-template.dto';

@Injectable()
export class HitTemplateRepository {
  constructor(
    @InjectModel(HitTemplate.name)
    private hitTemplateModel: Model<HitTemplateDocument>,
  ) {}

  async create(createDto: CreateHitTemplateDto): Promise<HitTemplate> {
    const template = new this.hitTemplateModel(createDto);
    return template.save();
  }

  async findAll(): Promise<HitTemplate[]> {
    return this.hitTemplateModel.find().exec();
  }

  async findById(id: string): Promise<HitTemplate | null> {
    return this.hitTemplateModel.findById(id).exec();
  }

  async update(
    id: string,
    updateDto: Partial<CreateHitTemplateDto>,
  ): Promise<HitTemplate | null> {
    return this.hitTemplateModel
      .findByIdAndUpdate(id, updateDto, { new: true })
      .exec();
  }

  async delete(id: string): Promise<HitTemplate | null> {
    return this.hitTemplateModel.findByIdAndDelete(id).exec();
  }
}
