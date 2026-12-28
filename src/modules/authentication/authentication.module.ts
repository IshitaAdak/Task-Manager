import { Module } from '@nestjs/common';
import { AuthenticationService } from './authentication.service.js';
import { AuthenticationController } from './authentication.controller.js';
import { PrismaModule } from '../../prisma/prisma.module.js';
import { JwtModule } from '@nestjs/jwt';

@Module({
  providers: [AuthenticationService],
  controllers: [AuthenticationController],
  imports:[PrismaModule,JwtModule.register({})]
})
export class AuthenticationModule {}
