import { Body, Controller, Post, Res } from '@nestjs/common';
import { AuthenticationService } from './authentication.service.js';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { LoginDto } from './dto/login.dto.js';
import type { Response } from 'express';
import { ResponseMessage } from '../../common/decorators/response-message.decorator.js';

@ApiTags('Auth')
@Controller('authentication')
export class AuthenticationController {
constructor(private authService:AuthenticationService){}
@Post('login')
@ApiOperation({summary:"user login"})
@ResponseMessage('user logged in successfully')
async userLogin(@Body() loginDto:LoginDto,@Res({passthrough:true})res:Response){
const response=await this.authService.userLogin(loginDto)
res.cookie('refreshToken',response.refreshToken,{
httpOnly:true,
sameSite:"strict",
secure:true,
maxAge:24*60*60*1000
})
return response.accessToken
}
}
