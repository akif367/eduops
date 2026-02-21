import { NestFactory } from '@nestjs/core';
import { RmqService } from '@app/common';
import { NotificationServiceModule } from './notification-service.module';

async function bootstrap() {
  const app = await NestFactory.create(NotificationServiceModule);
  const rmqService = app.get<RmqService>(RmqService);

  app.connectMicroservice(rmqService.getOptions('NOTIFICATION'));

  await app.startAllMicroservices();
  console.log(`📣 Notification Microservice is listening via RabbitMQ...`);
}
bootstrap();
