import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  PatternSession,
  PatternSessionSchema,
} from './schemas/pattern-session.schema';
import {
  PatternTemplate,
  PatternTemplateSchema,
} from './schemas/pattern-template.schema';
import { PatternSessionRepository } from './repositories/pattern-session.repository';
import { PatternTemplateRepository } from './repositories/pattern-template.repository';
import { PatternSessionService } from './services/pattern-session.service';
import { PatternSessionController } from './controllers/pattern-session.controller';
import { PatternTemplateService } from './services/pattern-template.service';
import { PatternTemplateController } from './controllers/pattern-template.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: PatternSession.name, schema: PatternSessionSchema },
      { name: PatternTemplate.name, schema: PatternTemplateSchema },
    ]),
  ],
  controllers: [PatternSessionController, PatternTemplateController],
  providers: [
    PatternSessionService,
    PatternSessionRepository,
    PatternTemplateService,
    PatternTemplateRepository,
  ],
})
export class PatternModeModule {}
