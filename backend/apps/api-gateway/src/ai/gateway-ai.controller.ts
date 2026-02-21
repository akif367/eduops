import { Controller, Post, Body, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller('api/v1/ai')
export class GatewayAiController {
    constructor(
        @Inject('AI_SERVICE') private readonly aiClient: ClientProxy,
    ) { }

    @Post('academic-engine/process')
    async processAcademicImage(@Body() body: { base64Image: string }) {
        // Forward the Base64 image to the AI Microservice queue
        return firstValueFrom(
            this.aiClient.send({ cmd: 'process_book_image' }, { base64Image: body.base64Image })
        );
    }
}
