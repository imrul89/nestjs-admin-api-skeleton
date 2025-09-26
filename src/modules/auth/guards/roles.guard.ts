import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { AuthUserDto } from '@modules/users/dto/user.dto';
import { PERMISSION_KEY } from '@shared/decorators/permissions.decorator';
import { PermissionUnauthorizedException } from '@shared/exceptions/permission-unauthorized-exception';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}
  
  canActivate(context: ExecutionContext): boolean {
    const requiredPermissions = this.reflector.getAllAndOverride<string[]>(PERMISSION_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    
    if (!requiredPermissions) {
      return true;
    }
    
    const request = context.switchToHttp().getRequest<Request>();
    const user = request.user as AuthUserDto;
    
    const hasPermission = user.permissions.some((permission) =>
      requiredPermissions.includes(permission)
    );
    
    if (!hasPermission) {
      throw new PermissionUnauthorizedException(requiredPermissions);
    }
    
    return true;
  }
}