import { NestFactory } from '@nestjs/core';
import { RmqService } from '@app/common';
import { ContentServiceAppModule } from './content-service.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(ContentServiceAppModule);
  // Initialize RabbitMQ connection via common RmqService
  const rmqService = app.get<RmqService>(RmqService);

  app.connectMicroservice(rmqService.getOptions('CONTENT'));

  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  await app.startAllMicroservices();
  console.log(`📚 Content Microservice is listening via RabbitMQ...`);
}
bootstrap();
