import { Controller, Post, Get, Body, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { ProcessPaymentDto, GenerateInvoiceDto } from '../../../finance-service/src/dto/finance.dto';

@Controller('api/v1/finance')
export class GatewayFinanceController {
    constructor(
        @Inject('FINANCE_SERVICE') private readonly financeClient: ClientProxy,
    ) { }

    @Post('checkout')
    async processPayment(@Body() data: ProcessPaymentDto) {
        return firstValueFrom(this.financeClient.send({ cmd: 'process_payment' }, data));
    }

    @Post('invoices')
    async generateInvoice(@Body() data: GenerateInvoiceDto) {
        return firstValueFrom(this.financeClient.send({ cmd: 'generate_invoice' }, data));
    }

    @Get('transactions')
    async getTransactions() {
        return firstValueFrom(this.financeClient.send({ cmd: 'get_transactions' }, {}));
    }
}
