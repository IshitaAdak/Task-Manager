import { Body, Controller, Param, Patch, Post } from '@nestjs/common';
import { UserService } from './user.service.js';
import { UserDto } from './dto/user.dto.js';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ResponseMessage } from '../../common/decorators/response-message.decorator.js';


@ApiTags('User')
@ApiBearerAuth()
    
    @Controller('user')
export class UserController {
    constructor(private userService: UserService) { }
    @Post()
    @ApiOperation({ summary: "Add new user" })
    @ResponseMessage('User created successfully')
 createUser(@Body() userDto: UserDto) {
return this.userService.createUser(userDto)
    }
    
    @Patch('active/:id')
    @ApiOperation({ summary: "Change user activity" })
    @ResponseMessage('user activity changed')
    userActivity(@Param('id') id: string) {
    return this.userService.changeUserActivity(Number(id))
    }
}
