import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { ContentServiceService } from './content-service.service';
import { CreateCourseDto, CreateModuleDto, CreateLessonDto } from './dto/content.dto';

@Controller()
export class ContentServiceController {
  constructor(private readonly contentService: ContentServiceService) { }

  @MessagePattern({ cmd: 'create_course' })
  async createCourse(@Payload() data: CreateCourseDto) {
    return this.contentService.createCourse(data);
  }

  @MessagePattern({ cmd: 'get_courses' })
  async getCourses() {
    return this.contentService.getCourses();
  }

  @MessagePattern({ cmd: 'create_module' })
  async createModule(@Payload() data: CreateModuleDto) {
    return this.contentService.createModule(data);
  }

  @MessagePattern({ cmd: 'create_lesson' })
  async createLesson(@Payload() data: CreateLessonDto) {
    return this.contentService.createLesson(data);
  }

  @MessagePattern({ cmd: 'get_course_details' })
  async getCourseDetails(@Payload() data: { courseId: string }) {
    return this.contentService.getCourseDetails(data.courseId);
  }
}
