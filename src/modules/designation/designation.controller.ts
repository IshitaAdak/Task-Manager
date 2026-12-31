import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { DesignationService } from './designation.service.js';
import { DesignationDto } from './dto/designation.dto.js';

import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ResponseMessage } from '../../common/decorators/response-message.decorator.js';
import { AuthGuard } from '../../common/guard/auth.guard.js';
import { RoleGuard } from '../../common/guard/roles.guard.js';
import { Roles } from '../../common/decorators/roles.decorators.js';

@ApiTags('Designation')
  @ApiBearerAuth()
@UseGuards(AuthGuard, RoleGuard)
@Roles(1)
@Controller('designation')
export class DesignationController {
  constructor(private designationService: DesignationService) {}

  @Post()
  @ApiOperation({ summary: 'Add new Designations' })
  @ResponseMessage('Designation created successfully')
  addDesignation(@Body() designationDto: DesignationDto) {
    return this.designationService.addDesignation(designationDto);
  }

  @Get()
  @ApiOperation({ summary: 'Gell all designation' })
  all() {
    return this.designationService.getAllDesignation();
  }

  @Patch(':id')
  @ResponseMessage('Designation updated successfully')
  @ApiOperation({ summary: 'update designation' })
  async update(
    @Param('id') id: string,
    @Body() designationDto: DesignationDto,
  ) {
    return await this.designationService.updateDesignation(
      Number(id),
      designationDto,
    );
  }

  @Patch('deactivate/:id')
  @ResponseMessage('Designation status updated')
  @ApiOperation({ summary: 'Toggle designation active status' })
  async deactive(@Param('id', ParseIntPipe) id: number) {
    return this.designationService.deActivate(id);
  }
}

