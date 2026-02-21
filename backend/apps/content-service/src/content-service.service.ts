import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course } from '@app/database/entities/course.entity';
import { CourseModule } from '@app/database/entities/module.entity';
import { Lesson } from '@app/database/entities/lesson.entity';
import { User } from '@app/database/entities/user.entity';
import { CreateCourseDto, CreateModuleDto, CreateLessonDto } from './dto/content.dto';

@Injectable()
export class ContentServiceService {
  constructor(
    @InjectRepository(Course)
    private readonly courseRepository: Repository<Course>,
    @InjectRepository(CourseModule)
    private readonly moduleRepository: Repository<CourseModule>,
    @InjectRepository(Lesson)
    private readonly lessonRepository: Repository<Lesson>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) { }

  async createCourse(createCourseDto: CreateCourseDto) {
    let instructor = null;

    if (createCourseDto.instructor_id) {
      instructor = await this.userRepository.findOne({ where: { id: createCourseDto.instructor_id } });
    }

    const newCourse = this.courseRepository.create({
      title: createCourseDto.title,
      description: createCourseDto.description,
      thumbnail_url: createCourseDto.thumbnail_url,
      price: createCourseDto.price || 0,
      organization_id: createCourseDto.organization_id || '00000000-0000-0000-0000-000000000000',
      instructor: instructor || undefined,
    });

    return this.courseRepository.save(newCourse);
  }

  async getCourses() {
    return this.courseRepository.find({
      relations: ['instructor'],
      order: { created_at: 'DESC' },
    });
  }

  async createModule(createModuleDto: CreateModuleDto) {
    const course = await this.courseRepository.findOne({ where: { id: createModuleDto.course_id } });
    if (!course) {
      throw new NotFoundException('Kurs bulunamadı.');
    }

    const newModule = this.moduleRepository.create({
      title: createModuleDto.title,
      description: createModuleDto.description,
      order_index: createModuleDto.order_index || 0,
      course: course,
    });

    return this.moduleRepository.save(newModule);
  }

  async createLesson(createLessonDto: CreateLessonDto) {
    const courseModule = await this.moduleRepository.findOne({ where: { id: createLessonDto.module_id } });
    if (!courseModule) {
      throw new NotFoundException('Modül bulunamadı.');
    }

    const newLesson = this.lessonRepository.create({
      title: createLessonDto.title,
      type: createLessonDto.type,
      content: createLessonDto.content,
      video_url: createLessonDto.video_url,
      order_index: createLessonDto.order_index || 0,
      module: courseModule,
    });

    return this.lessonRepository.save(newLesson);
  }

  async getCourseDetails(courseId: string) {
    const course = await this.courseRepository.findOne({
      where: { id: courseId },
      relations: ['instructor', 'modules', 'modules.lessons'],
    });

    if (!course) {
      throw new NotFoundException('Kurs bulunamadı.');
    }

    // Sort modules and lessons based on order_index
    if (course.modules) {
      course.modules.sort((a, b) => a.order_index - b.order_index);
      course.modules.forEach((mod) => {
        if (mod.lessons) {
          mod.lessons.sort((a, b) => a.order_index - b.order_index);
        }
      });
    }

    return course;
  }
}
