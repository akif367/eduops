import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    JoinColumn,
    OneToOne,
} from 'typeorm';
import { User } from './user.entity';
import { Transaction } from './transaction.entity';

@Entity('invoices')
export class Invoice {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ unique: true })
    invoice_number: string;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'user_id' })
    user: User;

    @OneToOne(() => Transaction)
    @JoinColumn({ name: 'transaction_id' })
    transaction: Transaction;

    @Column({ type: 'numeric', precision: 10, scale: 2 })
    amount: number;

    @Column({ type: 'numeric', precision: 10, scale: 2, default: 0 })
    tax_amount: number;

    @Column({ default: 'TRY' })
    currency: string;

    @Column({ type: 'jsonb', nullable: true })
    billing_details: any; // User's address, tax info at the time of purchase

    @Column({ default: 'issued' }) // issued, paid, cancelled
    status: string;

    @Column({ type: 'text', nullable: true })
    pdf_url: string; // Link to generated invoice PDF on S3/MinIO

    @CreateDateColumn({ type: 'timestamptz' })
    issued_at: Date;

    @UpdateDateColumn({ type: 'timestamptz' })
    updated_at: Date;
}
