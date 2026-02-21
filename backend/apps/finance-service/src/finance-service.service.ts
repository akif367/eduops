import { Injectable, Logger, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transaction } from '@app/database/entities/transaction.entity';
import { Invoice } from '@app/database/entities/invoice.entity';
import { User } from '@app/database/entities/user.entity';
import { ProcessPaymentDto, GenerateInvoiceDto } from './dto/finance.dto';
import { RmqService } from '@app/common';
import { ClientProxy } from '@nestjs/microservices';
import { Inject } from '@nestjs/common';

@Injectable()
export class FinanceServiceService {
  private readonly logger = new Logger(FinanceServiceService.name);

  constructor(
    @InjectRepository(Transaction)
    private readonly transactionRepo: Repository<Transaction>,
    @InjectRepository(Invoice)
    private readonly invoiceRepo: Repository<Invoice>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    @Inject('SCHEDULING_SERVICE') private readonly schedulingClient: ClientProxy,
  ) { }

  async processPayment(dto: ProcessPaymentDto) {
    this.logger.log(`💳 İşlem başlatılıyor: Kullanıcı ${dto.user_id} - Tutar ${dto.amount} TRY`);

    const user = await this.userRepo.findOne({ where: { id: dto.user_id } });
    if (!user) throw new NotFoundException('Kullanıcı bulunamadı.');

    // Mocking a third-party payment gateway delay (e.g. Stripe, Iyzico)
    const isPaymentSuccessful = true; // Replace with actual gateway logic

    // Create transaction record
    const transaction = this.transactionRepo.create({
      user,
      course_id: dto.course_id,
      amount: dto.amount,
      currency: 'TRY',
      payment_method: dto.payment_method,
      transaction_reference: `TXN-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      status: isPaymentSuccessful ? 'completed' : 'failed',
    });

    const savedTxn = await this.transactionRepo.save(transaction);

    if (isPaymentSuccessful) {
      this.logger.log(`✅ Ödeme başarılı. İşlem ID: ${savedTxn.transaction_reference}`);

      // Auto-generate invoice
      await this.generateInvoice({
        transaction_id: savedTxn.id,
        billing_details: dto.payment_details?.billing_address || null
      });

      // Trigger student enrollment synchronously or via event
      this.schedulingClient.emit('enroll_student_after_payment', {
        user_id: dto.user_id,
        course_id: dto.course_id
      });

    } else {
      this.logger.error(`❌ Ödeme başarısız. Kullanıcı: ${dto.user_id}`);
      throw new BadRequestException('Ödeme reddedildi.');
    }

    return savedTxn;
  }

  async generateInvoice(dto: GenerateInvoiceDto) {
    const transaction = await this.transactionRepo.findOne({
      where: { id: dto.transaction_id },
      relations: ['user']
    });

    if (!transaction) throw new NotFoundException('İşlem kaydı bulunamadı.');

    const taxRate = 0.20; // 20% KDV in Turkey
    const taxAmount = transaction.amount * taxRate;

    const invoice = this.invoiceRepo.create({
      invoice_number: `INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      user: transaction.user,
      transaction,
      amount: transaction.amount,
      tax_amount: taxAmount,
      currency: transaction.currency,
      billing_details: dto.billing_details,
      status: 'issued'
    });

    return this.invoiceRepo.save(invoice);
  }

  async getTransactions() {
    return this.transactionRepo.find({
      relations: ['user'],
      order: { created_at: 'DESC' }
    });
  }
}
