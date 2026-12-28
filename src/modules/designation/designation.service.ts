import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';

import { DesignationDto } from './dto/designation.dto.js';
import { PrismaService } from '../../prisma/prisma.service.js';

@Injectable()
export class DesignationService {
  constructor(private prisma: PrismaService) {}

  async addDesignation(designationDto: DesignationDto) {
    const existingDesignation = await this.prisma.designation.findUnique({
      where: { name: designationDto.name },
    });
    if (existingDesignation)
      throw new ConflictException('Designation already exist');
    return await this.prisma.designation.create({
      data: designationDto,
    });
  }

  async getAllDesignation() {
    return await this.prisma.designation.findMany({
      select: { id: true, name: true },
    });
  }

  async updateDesignation(id: number, designationDto:DesignationDto) {
    const designation = await this.prisma.designation.findUnique({
      where: { id },
    });

    if (!designation) {
      throw new NotFoundException('Designation not found');
    }

    return await this.prisma.designation.update({
      where: { id },
      data: { name:designationDto.name },
      select: {
        id: true,
        name: true,
      },
    });
  }

  async deActivate(id: number) {
    const desig = await this.prisma.designation.findUnique({ where: { id } })
    if (!desig) throw new NotFoundException('Designation not found')
    return this.prisma.designation.update({where:{id},data:{isActive:!desig.isActive},select:{id:true,name:true,isActive:true}})
  }
}
