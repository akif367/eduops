import { NestFactory } from '@nestjs/core';
import { RmqService } from '@app/common';
import { SchedulingServiceModule } from './scheduling-service.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(SchedulingServiceModule);
  // RMQ bağlantısı için Transport seçenekleri alınıyor
  const rmqService = app.get<RmqService>(RmqService);

  app.connectMicroservice(rmqService.getOptions('SCHEDULING'));

  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  await app.startAllMicroservices();
  console.log(`📅 Scheduling Microservice is listening via RabbitMQ...`);
}
bootstrap();
