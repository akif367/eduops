import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { AcademicEngineService, AcademicContentOutput } from './academic-engine/academic-engine.service';
import { OpenAIService } from './openai/openai.service';

@Controller()
export class AiServiceController {
  constructor(
    private readonly academicEngineService: AcademicEngineService,
    private readonly openaiService: OpenAIService,
  ) { }

  @MessagePattern({ cmd: 'generate_summary' })
  async generateSummary(@Payload() data: { text: string }): Promise<string> {
    return this.openaiService.generateSummary(data.text);
  }

  @MessagePattern({ cmd: 'generate_quiz' })
  async generateQuiz(@Payload() data: { content: string; questionCount: number }): Promise<any> {
    return this.openaiService.generateQuiz(data.content, data.questionCount);
  }

  @MessagePattern({ cmd: 'process_book_image' })
  async processBookImage(@Payload() data: { base64Image: string }): Promise<AcademicContentOutput> {
    return this.academicEngineService.processBookImage(data.base64Image);
  }
}
