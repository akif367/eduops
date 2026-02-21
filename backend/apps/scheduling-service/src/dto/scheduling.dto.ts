import { IsNotEmpty, IsOptional, IsString, IsNumber, IsDateString } from 'class-validator';

export class CreateLiveSessionDto {
    @IsString()
    @IsNotEmpty()
    course_id: string;

    @IsString()
    @IsNotEmpty()
    instructor_id: string;

    @IsString()
    @IsNotEmpty()
    title: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsDateString()
    @IsNotEmpty()
    scheduled_at: string;

    @IsOptional()
    @IsNumber()
    duration_minutes?: number;

    @IsOptional()
    @IsString()
    meeting_link?: string;
}

export class EnrollStudentDto {
    @IsString()
    @IsNotEmpty()
    user_id: string;

    @IsString()
    @IsNotEmpty()
    course_id: string;
}
