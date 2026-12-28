import { Module } from '@nestjs/common';
import { UserController } from './user.controller.js';
import { UserService } from './user.service.js';
import { PrismaModule } from '../../prisma/prisma.module.js';


@Module({
  controllers: [UserController],
  providers: [UserService],
  imports:[PrismaModule]
})
export class UserModule {}
