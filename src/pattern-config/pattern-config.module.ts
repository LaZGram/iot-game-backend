import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { HitTemplate, HitTemplateSchema } from './schemas/hit-template.schema';
import { HitTemplateRepository } from './repositories/hit-template.repository';
import { HitTemplateService } from './services/hit-template.service';
import { HitTemplateController } from './controllers/hit-template.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: HitTemplate.name, schema: HitTemplateSchema },
    ]),
  ],
  controllers: [HitTemplateController],
  providers: [HitTemplateService, HitTemplateRepository],
  exports: [HitTemplateService],
})
export class PatternConfigModule {}
