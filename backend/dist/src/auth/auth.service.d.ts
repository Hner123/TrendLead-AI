import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import type { AuthUser } from './types';
export declare class AuthService {
    private readonly configService;
    private readonly prisma;
    constructor(configService: ConfigService, prisma: PrismaService);
    private parseBearerToken;
    private verifyClerkToken;
    private payloadToIdentity;
    private resolveDevIdentity;
    authenticate({ authorization, devUserId, }: {
        authorization?: string;
        devUserId?: string;
    }): Promise<AuthUser>;
}
