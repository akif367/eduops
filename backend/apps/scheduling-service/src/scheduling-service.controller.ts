import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { SchedulingServiceService } from './scheduling-service.service';
import { CreateLiveSessionDto, EnrollStudentDto } from './dto/scheduling.dto';

@Controller()
export class SchedulingServiceController {
  constructor(private readonly schedulingService: SchedulingServiceService) { }

  @MessagePattern({ cmd: 'create_live_session' })
  async createLiveSession(@Payload() data: CreateLiveSessionDto) {
    return this.schedulingService.createLiveSession(data);
  }

  @MessagePattern({ cmd: 'get_course_live_sessions' })
  async getCourseLiveSessions(@Payload() data: { courseId: string }) {
    return this.schedulingService.getCourseLiveSessions(data.courseId);
  }

  @MessagePattern({ cmd: 'enroll_student' })
  async enrollStudent(@Payload() data: EnrollStudentDto) {
    return this.schedulingService.enrollStudent(data);
  }

  @MessagePattern({ cmd: 'get_student_enrollments' })
  async getStudentEnrollments(@Payload() data: { userId: string }) {
    return this.schedulingService.getStudentEnrollments(data.userId);
  }
}
