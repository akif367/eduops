import { NestFactory } from '@nestjs/core';
import { RmqService } from '@app/common';
import { FinanceServiceModule } from './finance-service.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(FinanceServiceModule);
  // RMQ bağlantısı için Transport seçenekleri alınıyor
  const rmqService = app.get<RmqService>(RmqService);

  app.connectMicroservice(rmqService.getOptions('FINANCE'));

  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  await app.startAllMicroservices();
  console.log(`💳 Finance Microservice is listening via RabbitMQ...`);
}
bootstrap();
