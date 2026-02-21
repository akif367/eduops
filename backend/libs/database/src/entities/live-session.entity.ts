import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { Course } from './course.entity';
import { User } from './user.entity';

@Entity('live_sessions')
export class LiveSession {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ManyToOne(() => Course, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'course_id' })
    course: Course;

    @ManyToOne(() => User, { onDelete: 'SET NULL' })
    @JoinColumn({ name: 'instructor_id' })
    instructor: User;

    @Column()
    title: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ type: 'timestamptz' })
    scheduled_at: Date;

    @Column({ type: 'int', default: 60 })
    duration_minutes: number;

    @Column({ nullable: true })
    meeting_link: string; // Zoom, Google Meet Link or EduOps Custom Room ID

    @Column({ default: 'scheduled' }) // scheduled, ongoing, completed, cancelled
    status: string;

    @Column({ type: 'text', nullable: true })
    recording_url: string; // VOD Link after completed

    @CreateDateColumn({ type: 'timestamptz' })
    created_at: Date;

    @UpdateDateColumn({ type: 'timestamptz' })
    updated_at: Date;
}
