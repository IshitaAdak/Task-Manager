import { Body, Controller, Post, Req, Res } from '@nestjs/common';
import { AuthenticationService } from './authentication.service.js';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { LoginDto } from './dto/login.dto.js';
import type { Request, Response } from 'express';
import { ResponseMessage } from '../../common/decorators/response-message.decorator.js';

@ApiTags('Auth')
@Controller('authentication')
export class AuthenticationController {
  constructor(private authService: AuthenticationService) {}
  @Post('login')
  @ApiOperation({ summary: 'user login' })
  @ResponseMessage('user logged in successfully')
  async userLogin(
    @Body() loginDto: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const response = await this.authService.userLogin(loginDto);
    res.cookie('refreshToken', response.refreshToken, {
      httpOnly: true,
      sameSite: 'strict',
      secure: true,
      maxAge: 24 * 60 * 60 * 1000,
    });
    return response.accessToken;
  }

  @Post('refreshToken')
  @ResponseMessage('Refresh Token fetched')
  async getRefreshToken(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const refToken = req.cookies.refreshToken;
    const response = await this.authService.userRefreshToken(refToken);
    res.cookie('refreshToken', response.refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000,
    });
    return response.accessToken;
  }

    @Post('logout')
    @ResponseMessage('User logged out successfully')
    async userLogout(@Req() req: Request,@Res({passthrough:true}) res:Response) {
    const refreshToken=req.cookies.refreshToken
    await this.authService.logout(refreshToken)
        res.clearCookie('refreshToken', {
          httpOnly: true,
          secure: true,
          sameSite: 'strict',
          maxAge: 24 * 60 * 60 * 1000,
        });
        return
    }

}
