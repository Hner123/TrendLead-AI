import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { AuthUser, RequestWithAuth } from './types';

export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): AuthUser | undefined => {
    const request = ctx.switchToHttp().getRequest<RequestWithAuth>();
    return request.user;
  },
);

