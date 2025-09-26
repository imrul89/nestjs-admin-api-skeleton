import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';
import { AuthUserDto } from '@modules/users/dto/user.dto';

export const RequestUser = createParamDecorator(
  (data, context: ExecutionContext): AuthUserDto => {
    const request = context.switchToHttp().getRequest<Request>();
    
    return request.user as AuthUserDto;
  },
);

export const RequestUserId = createParamDecorator(
  (data, context: ExecutionContext): number => {
    const request = context.switchToHttp().getRequest<Request>();
    const user = request.user as AuthUserDto;
    
    return user.id;
  },
);