import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    JoinColumn,
    Unique,
} from 'typeorm';
import { User } from './user.entity';
import { Course } from './course.entity';

@Entity('enrollments')
@Unique(['user', 'course'])
export class Enrollment {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ManyToOne(() => User, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id' })
    user: User;

    @ManyToOne(() => Course, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'course_id' })
    course: Course;

    @Column({ default: 'active' }) // active, completed, suspended
    status: string;

    @Column({ type: 'numeric', precision: 5, scale: 2, default: 0 })
    progress_percentage: number;

    @Column({ type: 'timestamptz', nullable: true })
    completed_at: Date;

    @CreateDateColumn({ type: 'timestamptz' })
    enrolled_at: Date;

    @UpdateDateColumn({ type: 'timestamptz' })
    updated_at: Date;
}
