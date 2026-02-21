import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    OneToMany,
} from 'typeorm';
import { UserRole } from './user-role.entity';

@Entity('users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'uuid', nullable: true })
    organization_id: string;

    @Column({ unique: true })
    email: string;

    @Column({ nullable: true })
    password_hash: string;

    @Column()
    first_name: string;

    @Column()
    last_name: string;

    @Column({ nullable: true })
    phone: string;

    @Column({ nullable: true })
    avatar_url: string;

    @Column({ default: 'tr' })
    locale: string;

    @Column({ default: 'Europe/Istanbul' })
    timezone: string;

    @Column({ default: false })
    mfa_enabled: boolean;

    @Column({ nullable: true })
    mfa_secret: string;

    @Column({ default: false })
    email_verified: boolean;

    @Column({ type: 'timestamptz', nullable: true })
    last_login_at: Date;

    @Column({ default: true })
    is_active: boolean;

    // KVKK
    @Column({ default: false })
    kvkk_consent: boolean;

    @Column({ type: 'timestamptz', nullable: true })
    kvkk_consent_date: Date;

    @Column({ default: false })
    data_deletion_requested: boolean;

    @CreateDateColumn({ type: 'timestamptz' })
    created_at: Date;

    @UpdateDateColumn({ type: 'timestamptz' })
    updated_at: Date;

    @OneToMany(() => UserRole, (userRole) => userRole.user)
    roles: UserRole[];
}
