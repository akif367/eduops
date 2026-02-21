import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { FinanceServiceService } from './finance-service.service';
import { ProcessPaymentDto, GenerateInvoiceDto } from './dto/finance.dto';

@Controller()
export class FinanceServiceController {
  constructor(private readonly financeService: FinanceServiceService) { }

  @MessagePattern({ cmd: 'process_payment' })
  async processPayment(@Payload() data: ProcessPaymentDto) {
    return this.financeService.processPayment(data);
  }

  @MessagePattern({ cmd: 'generate_invoice' })
  async generateInvoice(@Payload() data: GenerateInvoiceDto) {
    return this.financeService.generateInvoice(data);
  }

  @MessagePattern({ cmd: 'get_transactions' })
  async getTransactions() {
    return this.financeService.getTransactions();
  }
}
