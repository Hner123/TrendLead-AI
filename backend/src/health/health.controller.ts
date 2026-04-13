import { Controller, Get } from '@nestjs/common';
import { PublicRoute } from '../auth/public.decorator';

@Controller('health')
export class HealthController {
  @PublicRoute()
  @Get()
  getHealth(): { status: string; timestamp: string } {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
    };
  }
}
