import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {JwtService} from '@nestjs/jwt'
@Injectable()
export class GuardGuard implements CanActivate {
    constructor(private configService:ConfigService,private jwtService:JwtService){}
  async canActivate(
    context: ExecutionContext,
  ):  Promise<boolean> {
      const request = context.switchToHttp().getRequest();
      const authHeader = request.headers.authorization;
      if(!authHeader) throw new UnauthorizedException('auth header missing')
      const [bearer, token] = authHeader.split(" ")
      if (bearer !== 'Bearer' || !token) throw UnauthorizedException
      try {
          const decode = await this.jwtService.verifyAsync(token, {
        secret:this.configService.getOrThrow<string>('ACCESS_KEY')
          })
        return  request.user=decode
      } catch (error) {
          console.error(error)
          throw new UnauthorizedException('Invalid token')
      }
  }
}
