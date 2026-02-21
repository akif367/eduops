import { Controller, Logger } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { NotificationServiceService } from './notification-service.service';

@Controller()
export class NotificationServiceController {
  private readonly logger = new Logger(NotificationServiceController.name);

  constructor(private readonly notificationService: NotificationServiceService) { }

  @EventPattern('send_email')
  async handleSendEmail(@Payload() data: { to: string; subject: string; body: string }) {
    this.logger.log(`📧 E-posta gönderim talebi alındı: ${data.to} - ${data.subject}`);
    // await this.notificationService.sendEmail(data);
  }

  @EventPattern('send_push')
  async handleSendPush(@Payload() data: { userId: string; message: string; payload?: any }) {
    this.logger.log(`🔔 Push bildirim talebi alındı: ${data.userId} - ${data.message}`);
    // await this.notificationService.sendPushNotification(data);
  }
}
