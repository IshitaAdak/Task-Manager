import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { LoginDto } from './dto/login.dto.js';
import { compare,hash } from 'bcrypt';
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
        secret: this.configService.getOrThrow<string>('REFRESH_KEY'),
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

  async userRefreshToken(existedRefreshToken: string) {
    console.log("token", existedRefreshToken)
    if (!existedRefreshToken) throw new UnauthorizedException('RefreshToken not found')
    let decode
    try {
      decode = await this.jwtService.verifyAsync<{ id: number }>(
        existedRefreshToken,
        { secret: this.configService.getOrThrow<string>('REFRESH_KEY') },
      );
    } catch (error) {
      throw new UnauthorizedException('Invalid Token')
    }
    const user = await this.prisma.user.findUnique({ where: { id: decode.id } })
    const profile = await this.prisma.employeeProfile.findUnique({ where: { userId: user?.id } })
    if(!profile) throw new NotFoundException('Designation not found')
    if (!user || !user.refreshToken) throw new NotFoundException('user not found')
    const compareToken = await compare(existedRefreshToken, user.refreshToken)
    if (!compareToken) throw new UnauthorizedException('Invalid token')
    const accessToken = await this.jwtService.signAsync(
      {
        id: user.id,
        designation: profile.designationId,
      },
      {
        secret: this.configService.getOrThrow<string>('ACCESS_KEY'),
        expiresIn:"15m"
      },
    );
    const refreshToken = await this.jwtService.signAsync(
      {
        id: user.id,
      },
      {
        secret: this.configService.getOrThrow<string>('REFRESH_KEY'),
        expiresIn:"1d"
      },
    );
    const hashedRefreshToken=await hash(refreshToken,10)
    await this.prisma.user.update({ where: { id: user.id }, data: { refreshToken: hashedRefreshToken } })
    return {accessToken,refreshToken}
  }

  async logout(existedRefreshToken: string) {
    if (!existedRefreshToken) throw new UnauthorizedException('token not found')
    let decode
    try {
      decode = await this.jwtService.verifyAsync<{id:number}>(existedRefreshToken, {
        secret: this.configService.getOrThrow<string>('REFRESH_KEY'),
      });
    } catch (error) {
      throw new UnauthorizedException('Invalid token')
    }
    const user = await this.prisma.user.findUnique({ where: { id: decode.id } })
    if (!user || !user.refreshToken) throw new UnauthorizedException('token not found')
    const compareToken = await compare(existedRefreshToken, user.refreshToken)
    if (!compareToken) throw new UnauthorizedException('token not matched')
    await this.prisma.user.update({ where: { id: user.id }, data: { refreshToken: null } })
    return
  }
}
