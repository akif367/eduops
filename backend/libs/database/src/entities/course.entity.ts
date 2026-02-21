import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    OneToMany,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { User } from './user.entity';
import { CourseModule } from './module.entity';

@Entity('courses')
export class Course {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'uuid' })
    organization_id: string;

    @Column()
    title: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ type: 'text', nullable: true })
    thumbnail_url: string;

    @Column({ default: 'draft' })
    status: string; // draft, published, archived

    @Column({ type: 'numeric', precision: 10, scale: 2, default: 0 })
    price: number;

    @Column({ default: 'TRY' })
    currency: string;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'instructor_id' })
    instructor: User;

    @OneToMany(() => CourseModule, (module) => module.course)
    modules: CourseModule[];

    @CreateDateColumn({ type: 'timestamptz' })
    created_at: Date;

    @UpdateDateColumn({ type: 'timestamptz' })
    updated_at: Date;
}
