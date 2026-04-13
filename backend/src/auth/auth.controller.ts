import { Controller, Get } from '@nestjs/common';
import { CurrentUser } from './current-user.decorator';
import type { AuthUser } from './types';

@Controller('auth')
export class AuthController {
  @Get('me')
  me(@CurrentUser() user?: AuthUser) {
    return user ?? null;
  }
}


