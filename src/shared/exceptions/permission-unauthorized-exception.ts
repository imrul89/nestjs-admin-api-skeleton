import { UnauthorizedException } from '@nestjs/common';

export class PermissionUnauthorizedException extends UnauthorizedException {
  constructor(permissions: string[]) {
    super(
      `Access Denied! Requires permission(s): ${permissions.join(', ')}`,
      'PERMISSION_UNAUTHORIZED'
    );
  }
}