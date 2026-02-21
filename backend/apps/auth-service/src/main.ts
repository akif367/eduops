import { NestFactory } from '@nestjs/core';
import { RmqService } from '@app/common';
import { AuthServiceModule } from './auth-service.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AuthServiceModule);
  // Get RmqService to initialize RabbitMQ Microservice connection
  const rmqService = app.get<RmqService>(RmqService);

  app.connectMicroservice(rmqService.getOptions('AUTH'));

  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  await app.startAllMicroservices();
  console.log(`🔐 Auth Microservice is listening via RabbitMQ...`);
}
bootstrap();
