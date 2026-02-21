import { Controller, Post, Get, Body, Param, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { CreateCourseDto, CreateModuleDto, CreateLessonDto } from '../../../content-service/src/dto/content.dto';

@Controller('api/v1/content')
export class GatewayContentController {
    constructor(
        @Inject('CONTENT_SERVICE') private readonly contentClient: ClientProxy,
    ) { }

    @Post('courses')
    async createCourse(@Body() data: CreateCourseDto) {
        return firstValueFrom(this.contentClient.send({ cmd: 'create_course' }, data));
    }

    @Get('courses')
    async getCourses() {
        return firstValueFrom(this.contentClient.send({ cmd: 'get_courses' }, {}));
    }

    @Get('courses/:id')
    async getCourseDetails(@Param('id') courseId: string) {
        return firstValueFrom(this.contentClient.send({ cmd: 'get_course_details' }, { courseId }));
    }

    @Post('modules')
    async createModule(@Body() data: CreateModuleDto) {
        return firstValueFrom(this.contentClient.send({ cmd: 'create_module' }, data));
    }

    @Post('lessons')
    async createLesson(@Body() data: CreateLessonDto) {
        return firstValueFrom(this.contentClient.send({ cmd: 'create_lesson' }, data));
    }
}
