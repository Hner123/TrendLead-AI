import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  async onModuleInit(): Promise<void> {
    if (process.env.PRISMA_SKIP_CONNECT === 'true') {
      return;
    }
    await this.$connect();
  }
}
