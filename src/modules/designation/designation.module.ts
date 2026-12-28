import { Module } from '@nestjs/common';
import { DesignationService } from './designation.service.js';
import { DesignationController } from './designation.controller.js';
import { PrismaModule } from '../../prisma/prisma.module.js';


@Module({
  providers: [DesignationService],
  controllers: [DesignationController],
  imports:[PrismaModule]
})
export class DesignationModule {}
