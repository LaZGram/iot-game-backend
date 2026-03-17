import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { GameSession, GameSessionSchema } from './schemas/game-session.schema';
import { GameSessionRepository } from './repositories/game-session.repository';
import { GameSessionService } from './services/game-session.service';
import { GameSessionController } from './controllers/game-session.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: GameSession.name, schema: GameSessionSchema },
    ]),
  ],
  controllers: [GameSessionController],
  providers: [GameSessionService, GameSessionRepository],
  exports: [GameSessionService],
})
export class OnePadModeModule {}
