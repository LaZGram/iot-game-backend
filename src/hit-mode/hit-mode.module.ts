import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { HitModeSession, HitModeSessionSchema } from './schemas/hit-mode-session.schema';
import { HitModeSessionRepository } from './repositories/hit-mode-session.repository';
import { HitModeSessionService } from './services/hit-mode-session.service';
import { HitModeSessionController } from './controllers/hit-mode-session.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: HitModeSession.name, schema: HitModeSessionSchema },
    ]),
  ],
  controllers: [HitModeSessionController],
  providers: [HitModeSessionService, HitModeSessionRepository],
  exports: [HitModeSessionService],
})
export class HitModeModule {}
