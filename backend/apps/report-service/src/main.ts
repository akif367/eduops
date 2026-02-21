import { NestFactory } from '@nestjs/core';
import { RmqService } from '@app/common';
import { ReportServiceModule } from './report-service.module';

async function bootstrap() {
  const app = await NestFactory.create(ReportServiceModule);
  const rmqService = app.get<RmqService>(RmqService);

  app.connectMicroservice(rmqService.getOptions('REPORT'));

  await app.startAllMicroservices();
  console.log(`📊 Report Microservice is listening via RabbitMQ...`);
}
bootstrap();
