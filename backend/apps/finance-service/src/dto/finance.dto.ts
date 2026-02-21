import { IsNotEmpty, IsNumber, IsString, IsOptional } from 'class-validator';

export class ProcessPaymentDto {
    @IsString()
    @IsNotEmpty()
    user_id: string;

    @IsString()
    @IsNotEmpty()
    course_id: string;

    @IsNumber()
    @IsNotEmpty()
    amount: number;

    @IsString()
    @IsNotEmpty()
    payment_method: string; // 'credit_card', 'iyzico', 'stripe'

    @IsOptional()
    payment_details?: any; // Token, CC info (mocked)
}

export class GenerateInvoiceDto {
    @IsString()
    @IsNotEmpty()
    transaction_id: string;

    @IsOptional()
    billing_details?: any;
}
