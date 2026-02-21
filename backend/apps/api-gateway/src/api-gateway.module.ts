import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GatewayAuthController } from './auth/gateway-auth.controller';
import { GatewayAiController } from './ai/gateway-ai.controller';
import { GatewayContentController } from './content/gateway-content.controller';
import { GatewaySchedulingController } from './scheduling/gateway-scheduling.controller';
import { GatewayFinanceController } from './finance/gateway-finance.controller';
import { RmqModule } from '@app/common';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '../../.env' }),
    RmqModule.register({ name: 'AUTH_SERVICE' }),
    RmqModule.register({ name: 'AI_SERVICE' }),
    RmqModule.register({ name: 'CONTENT_SERVICE' }),
    RmqModule.register({ name: 'SCHEDULING_SERVICE' }),
    RmqModule.register({ name: 'FINANCE_SERVICE' }),
  ],
  controllers: [GatewayAuthController, GatewayAiController, GatewayContentController, GatewaySchedulingController, GatewayFinanceController],
})
export class ApiGatewayModule { }
