import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PatternTemplate } from '../schemas/pattern-template.schema';

@Injectable()
export class PatternTemplateRepository {
  constructor(
    @InjectModel(PatternTemplate.name)
    private readonly patternTemplateModel: Model<PatternTemplate>,
  ) {}

  async findAll(): Promise<PatternTemplate[]> {
    return this.patternTemplateModel.find().exec();
  }

  async findById(templateId: string): Promise<PatternTemplate | null> {
    return this.patternTemplateModel.findOne({ templateId }).exec();
  }

  async create(template: Partial<PatternTemplate>): Promise<PatternTemplate> {
    const newTemplate = new this.patternTemplateModel(template);
    return newTemplate.save();
  }

  async update(templateId: string, template: Partial<PatternTemplate>): Promise<PatternTemplate | null> {
    return this.patternTemplateModel.findOneAndUpdate(
      { templateId },
      template,
      { new: true }
    ).exec();
  }

  async delete(templateId: string): Promise<boolean> {
    const result = await this.patternTemplateModel.deleteOne({ templateId }).exec();
    return result.deletedCount > 0;
  }

  async deleteAll(): Promise<void> {
    await this.patternTemplateModel.deleteMany({}).exec();
  }
}
