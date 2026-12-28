import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { LoginDto } from './dto/login.dto.js';
import { compare, hash } from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthenticationService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}
  async userLogin(loginDto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: {
        username: loginDto.username,
      },
    });
    if (!user) throw new NotFoundException('user not found');
    const profile = await this.prisma.employeeProfile.findUnique({
      where: { userId: user?.id },
    });
    if (!profile) throw new NotFoundException('designation not found');
    const comparePassword = await compare(loginDto.password, user.password);
    if (!comparePassword) throw new ConflictException('Invalid credential');
    const accessToken = await this.jwtService.signAsync(
      {
        id: user.id,
        designation: profile?.designationId,
      },
      {
        secret: this.configService.getOrThrow<string>('ACCESS_KEY'),
        expiresIn: '15m',
      },
    );
    const refreshToken = await this.jwtService.signAsync(
      {
        id: user.id,
      },
      {
        secret: this.configService.getOrThrow<string>('ACCESS_KEY'),
        expiresIn: '1d',
      },
    );
    const hashedRefreshToken = await hash(refreshToken, 10);
    await this.prisma.user.update({
      where: { id: user.id },
      data: { refreshToken: hashedRefreshToken },
    });
    return {accessToken,refreshToken}
  }
}
