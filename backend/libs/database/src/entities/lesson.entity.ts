import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    JoinColumn,
    CreateDateColumn,
    UpdateDateColumn,
} from 'typeorm';
import { CourseModule } from './module.entity';

@Entity('lessons')
export class Lesson {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    title: string;

    @Column({ type: 'text', nullable: true })
    content: string;

    @Column({ nullable: true })
    video_url: string;

    @Column({ type: 'int', default: 0 })
    duration_minutes: number;

    @Column({ type: 'int', default: 0 })
    order_index: number;

    @Column({ default: 'video' }) // video, text, quiz
    type: string;

    @Column({ type: 'jsonb', nullable: true })
    quiz_data: any;

    @ManyToOne(() => CourseModule, (module) => module.lessons, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'module_id' })
    module: CourseModule;

    @CreateDateColumn({ type: 'timestamptz' })
    created_at: Date;

    @UpdateDateColumn({ type: 'timestamptz' })
    updated_at: Date;
}
