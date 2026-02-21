import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AiServiceController } from './ai-service.controller';
import { AiServiceService } from './ai-service.service';
import { OpenAIService } from './openai/openai.service';
import { AcademicEngineService } from './academic-engine/academic-engine.service';
import { RmqModule } from '@app/common';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '../../.env' }),
    RmqModule.register({ name: 'AI_SERVICE' }),
  ],
  controllers: [AiServiceController],
  providers: [AiServiceService, OpenAIService, AcademicEngineService],
})
export class AiServiceModule { }
