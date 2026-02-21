import { Controller, Post, Get, Body, Param, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { CreateLiveSessionDto, EnrollStudentDto } from '../../../scheduling-service/src/dto/scheduling.dto';

@Controller('api/v1/scheduling')
export class GatewaySchedulingController {
    constructor(
        @Inject('SCHEDULING_SERVICE') private readonly schedulingClient: ClientProxy,
    ) { }

    @Post('live-sessions')
    async createLiveSession(@Body() data: CreateLiveSessionDto) {
        return firstValueFrom(this.schedulingClient.send({ cmd: 'create_live_session' }, data));
    }

    @Get('courses/:courseId/live-sessions')
    async getCourseLiveSessions(@Param('courseId') courseId: string) {
        return firstValueFrom(this.schedulingClient.send({ cmd: 'get_course_live_sessions' }, { courseId }));
    }

    @Post('enrollments')
    async enrollStudent(@Body() data: EnrollStudentDto) {
        return firstValueFrom(this.schedulingClient.send({ cmd: 'enroll_student' }, data));
    }

    @Get('students/:userId/enrollments')
    async getStudentEnrollments(@Param('userId') userId: string) {
        return firstValueFrom(this.schedulingClient.send({ cmd: 'get_student_enrollments' }, { userId }));
    }
}
