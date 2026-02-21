import { Controller, Post, Body, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { LoginDto, RegisterDto } from '../../../auth-service/src/dto/auth.dto';

@Controller('api/v1/auth')
export class GatewayAuthController {
    constructor(
        @Inject('AUTH_SERVICE') private readonly authClient: ClientProxy,
    ) { }

    @Post('register')
    async register(@Body() registerDto: RegisterDto) {
        // In a full implementation, you'd send a message block and await response
        // For demonstration, we simply proxy an HTTP call directly to Auth Service port 3001
        // or through RMQ patterns
        return firstValueFrom(this.authClient.send({ cmd: 'register' }, registerDto));
    }

    @Post('login')
    async login(@Body() loginDto: LoginDto) {
        return firstValueFrom(this.authClient.send({ cmd: 'login' }, loginDto));
    }
}
