import { Controller, Logger } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { ReportServiceService } from './report-service.service';

@Controller()
export class ReportServiceController {
  private readonly logger = new Logger(ReportServiceController.name);

  constructor(private readonly reportService: ReportServiceService) { }

  @EventPattern('generate_finance_report')
  async handleGenerateFinanceReport(@Payload() data: { orgId: string; month: string }) {
    this.logger.log(`📊 Finansal rapor talebi alındı: Kurum ${data.orgId} - Ay ${data.month}`);
    // Queue process to generate PDF/Excel and upload to MinIO...
  }

  @EventPattern('generate_user_certificate')
  async handleGenerateCertificate(@Payload() data: { userId: string; courseId: string }) {
    this.logger.log(`🎓 Sertifika üretim talebi alındı: Kullanıcı ${data.userId} - Kurs ${data.courseId}`);
    // Queue process to generate PDF certificate and trigger Notification Service
  }
}
