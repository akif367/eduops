import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToMany,
} from 'typeorm';
import { UserRole } from './user-role.entity';

@Entity('roles')
export class Role {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ unique: true })
    name: string; // super_admin, admin, instructor, student, finance

    @Column({ nullable: true })
    description: string;

    @Column({ type: 'jsonb', default: [] })
    permissions: any[];

    @OneToMany(() => UserRole, (userRole) => userRole.role)
    users: UserRole[];
}
