import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthService } from './auth.service';
import { RequestWithAuth } from './types';
import { PUBLIC_ROUTE_KEY } from './public.decorator';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly authService: AuthService,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(PUBLIC_ROUTE_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) {
      return true;
    }

    const request = context.switchToHttp().getRequest<RequestWithAuth & {
      headers: Record<string, string | undefined>;
    }>();

    const authHeader = request.headers.authorization;
    const devUserId = request.headers['x-dev-user-id'];

    const user = await this.authService.authenticate({
      authorization: authHeader,
      devUserId,
    });

    if (!user) {
      throw new UnauthorizedException('Authentication failed');
    }

    request.user = user;
    return true;
  }
}
