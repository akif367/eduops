import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { SchedulingServiceController } from './scheduling-service.controller';
import { SchedulingServiceService } from './scheduling-service.service';
import { DatabaseModule } from '@app/database';
import { LiveSession } from '@app/database/entities/live-session.entity';
import { Enrollment } from '@app/database/entities/enrollment.entity';
import { Course } from '@app/database/entities/course.entity';
import { User } from '@app/database/entities/user.entity';
import { RmqModule } from '@app/common';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '../../.env' }),
    DatabaseModule,
    TypeOrmModule.forFeature([LiveSession, Enrollment, Course, User]),
    RmqModule.register({ name: 'SCHEDULING_SERVICE' }),
  ],
  controllers: [SchedulingServiceController],
  providers: [SchedulingServiceService],
})
export class SchedulingServiceModule { }
