import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LiveSession } from '@app/database/entities/live-session.entity';
import { Enrollment } from '@app/database/entities/enrollment.entity';
import { Course } from '@app/database/entities/course.entity';
import { User } from '@app/database/entities/user.entity';
import { CreateLiveSessionDto, EnrollStudentDto } from './dto/scheduling.dto';

@Injectable()
export class SchedulingServiceService {
  constructor(
    @InjectRepository(LiveSession)
    private readonly liveSessionRepository: Repository<LiveSession>,
    @InjectRepository(Enrollment)
    private readonly enrollmentRepository: Repository<Enrollment>,
    @InjectRepository(Course)
    private readonly courseRepository: Repository<Course>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) { }

  async createLiveSession(dto: CreateLiveSessionDto) {
    const course = await this.courseRepository.findOne({ where: { id: dto.course_id } });
    if (!course) throw new NotFoundException('Kurs bulunamadı.');

    const instructor = await this.userRepository.findOne({ where: { id: dto.instructor_id } });
    if (!instructor) throw new NotFoundException('Eğitmen bulunamadı.');

    const session = this.liveSessionRepository.create({
      title: dto.title,
      description: dto.description,
      scheduled_at: new Date(dto.scheduled_at),
      duration_minutes: dto.duration_minutes || 60,
      meeting_link: dto.meeting_link,
      course,
      instructor,
    });

    return this.liveSessionRepository.save(session);
  }

  async getCourseLiveSessions(courseId: string) {
    return this.liveSessionRepository.find({
      where: { course: { id: courseId } },
      relations: ['instructor'],
      order: { scheduled_at: 'ASC' },
    });
  }

  async enrollStudent(dto: EnrollStudentDto) {
    const user = await this.userRepository.findOne({ where: { id: dto.user_id } });
    if (!user) throw new NotFoundException('Kullanıcı bulunamadı.');

    const course = await this.courseRepository.findOne({ where: { id: dto.course_id } });
    if (!course) throw new NotFoundException('Kurs bulunamadı.');

    const existingEnrollment = await this.enrollmentRepository.findOne({
      where: { user: { id: dto.user_id }, course: { id: dto.course_id } }
    });

    if (existingEnrollment) {
      throw new ConflictException('Kullanıcı bu kursa zaten kayıtlı.');
    }

    const enrollment = this.enrollmentRepository.create({
      user,
      course,
      status: 'active',
      progress_percentage: 0,
    });

    return this.enrollmentRepository.save(enrollment);
  }

  async getStudentEnrollments(userId: string) {
    return this.enrollmentRepository.find({
      where: { user: { id: userId } },
      relations: ['course', 'course.instructor'],
      order: { enrolled_at: 'DESC' }
    });
  }
}
