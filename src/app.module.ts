import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { OnePadModeModule } from './one-pad-mode/one-pad-mode.module';
import { PatternModeModule } from './pattern-mode/pattern-mode.module';
import { PatternConfigModule } from './pattern-config/pattern-config.module';
import { HitModeModule } from './hit-mode/hit-mode.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('MONGODB_URI'),
      }),
      inject: [ConfigService],
    }),
    OnePadModeModule,
    PatternModeModule,
    PatternConfigModule,
    HitModeModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
