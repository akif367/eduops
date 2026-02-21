import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FinanceServiceController } from './finance-service.controller';
import { FinanceServiceService } from './finance-service.service';
import { DatabaseModule } from '@app/database';
import { RmqModule } from '@app/common';
import { Transaction } from '@app/database/entities/transaction.entity';
import { Invoice } from '@app/database/entities/invoice.entity';
import { User } from '@app/database/entities/user.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '../../.env' }),
    DatabaseModule,
    TypeOrmModule.forFeature([Transaction, Invoice, User]),
    RmqModule.register({ name: 'SCHEDULING_SERVICE' }), // To trigger enrollment event
    RmqModule.register({ name: 'FINANCE_SERVICE' }), // Listen on finance queue
  ],
  controllers: [FinanceServiceController],
  providers: [FinanceServiceService],
})
export class FinanceServiceModule { }
