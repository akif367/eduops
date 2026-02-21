import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ContentServiceController } from './content-service.controller';
import { ContentServiceService } from './content-service.service';
import { DatabaseModule } from '@app/database';
import { Course } from '@app/database/entities/course.entity';
import { CourseModule } from '@app/database/entities/module.entity';
import { Lesson } from '@app/database/entities/lesson.entity';
import { User } from '@app/database/entities/user.entity';
import { RmqModule } from '@app/common';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '../../.env' }),
    DatabaseModule,
    TypeOrmModule.forFeature([Course, CourseModule, Lesson, User]),
    RmqModule.register({ name: 'CONTENT_SERVICE' }),
  ],
  controllers: [ContentServiceController],
  providers: [ContentServiceService],
})
export class ContentServiceAppModule { }
