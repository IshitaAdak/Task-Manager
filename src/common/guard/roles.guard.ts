import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorators.js';
@Injectable()
export class RoleGuard implements CanActivate {
    constructor(private reflector:Reflector){}
  async canActivate(
    context: ExecutionContext,
  ):  Promise<boolean> {
      const requiredRoles = this.reflector.getAllAndOverride<number[]>(ROLES_KEY, [context.getHandler(), context.getClass()])
      if (!requiredRoles || requiredRoles.length == 0) return true
      const userRole = context.switchToHttp().getRequest<{ user: { designation: number } }>()
      if (!userRole) throw new UnauthorizedException('Unauthenticated')
      if (!requiredRoles.includes(userRole.user.designation)) throw new UnauthorizedException('You dont have permission')
      return true
  }
}
