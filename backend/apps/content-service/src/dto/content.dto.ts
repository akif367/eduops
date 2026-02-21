import { IsNotEmpty, IsOptional, IsString, IsNumber } from 'class-validator';

export class CreateCourseDto {
    @IsString()
    @IsNotEmpty({ message: 'Kurs adı boş olamaz.' })
    title: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsString()
    thumbnail_url?: string;

    @IsOptional()
    @IsNumber()
    price?: number;

    @IsOptional()
    @IsString()
    organization_id?: string;

    @IsOptional()
    @IsString()
    instructor_id?: string;
}

export class CreateModuleDto {
    @IsString()
    @IsNotEmpty()
    course_id: string;

    @IsString()
    @IsNotEmpty()
    title: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsNumber()
    order_index?: number;
}

export class CreateLessonDto {
    @IsString()
    @IsNotEmpty()
    module_id: string;

    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    type: string; // video, text, quiz

    @IsOptional()
    @IsString()
    content?: string;

    @IsOptional()
    @IsString()
    video_url?: string;

    @IsOptional()
    @IsNumber()
    order_index?: number;
}
