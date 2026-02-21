import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { User } from '@app/database/entities/user.entity';
import { Role } from '@app/database/entities/role.entity';
import { UserRole } from '@app/database/entities/user-role.entity';
import { LoginDto, RegisterDto } from './dto/auth.dto';

@Injectable()
export class AuthServiceService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
    @InjectRepository(UserRole)
    private readonly userRoleRepository: Repository<UserRole>,
    private readonly jwtService: JwtService,
  ) { }

  async register(registerDto: RegisterDto) {
    const { email, password, first_name, last_name, organization_id } = registerDto;

    // Check if user exists
    const existingUser = await this.userRepository.findOne({ where: { email } });
    if (existingUser) {
      throw new BadRequestException('Bu e-posta adresi zaten kullanılıyor.');
    }

    // Hash Password
    const saltOrRounds = 12;
    const password_hash = await bcrypt.hash(password, saltOrRounds);

    const newUser = this.userRepository.create({
      email,
      password_hash,
      first_name,
      last_name,
      organization_id,
    });

    const savedUser = await this.userRepository.save(newUser);

    // Assign generic "student" role by default if not specified elsewhere
    let defaultRole = await this.roleRepository.findOne({ where: { name: 'student' } });

    // Seed role if it doesn't exist just for safety
    if (!defaultRole) {
      defaultRole = this.roleRepository.create({ name: 'student', description: 'Varsayılan öğrenci rolü' });
      await this.roleRepository.save(defaultRole);
    }

    const newUserRole = this.userRoleRepository.create({
      user: savedUser,
      role: defaultRole,
      organization_id,
    });
    await this.userRoleRepository.save(newUserRole);

    return { message: 'Kayıt başarılı', userId: savedUser.id };
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    const user = await this.userRepository.findOne({
      where: { email },
      relations: ['roles', 'roles.role'],
    });

    if (!user) {
      throw new UnauthorizedException('E-posta veya şifre hatalı.');
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      throw new UnauthorizedException('E-posta veya şifre hatalı.');
    }

    // Determine highest or active role (Simplification for MVP: getting the first role)
    const activeRole = user.roles && user.roles.length > 0 ? user.roles[0].role.name : 'empty';

    const payload = {
      sub: user.id,
      email: user.email,
      orgId: user.organization_id,
      role: activeRole
    };

    const accessToken = await this.jwtService.signAsync(payload);

    return {
      access_token: accessToken,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        role: activeRole,
      }
    };
  }
}
