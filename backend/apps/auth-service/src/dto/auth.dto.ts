import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

export class LoginDto {
    @IsEmail({}, { message: 'Geçerli bir e-posta adresi giriniz.' })
    @IsNotEmpty({ message: 'E-posta boş olamaz.' })
    email: string;

    @IsString()
    @IsNotEmpty({ message: 'Şifre boş olamaz.' })
    password: string;
}

export class RegisterDto {
    @IsEmail({}, { message: 'Geçerli bir e-posta adresi giriniz.' })
    @IsNotEmpty({ message: 'E-posta boş olamaz.' })
    email: string;

    @IsString()
    @MinLength(8, { message: 'Şifre en az 8 karakter olmalıdır.' })
    password: string;

    @IsString()
    @IsNotEmpty({ message: 'Ad boş olamaz.' })
    first_name: string;

    @IsString()
    @IsNotEmpty({ message: 'Soyad boş olamaz.' })
    last_name: string;

    @IsOptional()
    @IsString()
    organization_id?: string;
}
