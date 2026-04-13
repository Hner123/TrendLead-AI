import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import type { AuthUser } from './types';

type VerifiedIdentity = {
  externalId: string;
  email: string;
  name?: string;
};

@Injectable()
export class AuthService {
  constructor(
    private readonly configService: ConfigService,
    private readonly prisma: PrismaService,
  ) {}

  private parseBearerToken(authHeader?: string): string | null {
    if (!authHeader) {
      return null;
    }
    const [scheme, token] = authHeader.split(' ');
    if (scheme?.toLowerCase() !== 'bearer' || !token) {
      return null;
    }
    return token;
  }

  private async verifyClerkToken(token: string): Promise<VerifiedIdentity> {
    const { createRemoteJWKSet, jwtVerify } = await import('jose');
    const jwksUrl = this.configService.get<string>('CLERK_JWKS_URL');
    const issuer = this.configService.get<string>('CLERK_ISSUER');
    const audience = this.configService.get<string>('CLERK_AUDIENCE');

    if (!jwksUrl || !issuer) {
      throw new UnauthorizedException(
        'Bearer auth is configured but Clerk JWKS environment variables are missing',
      );
    }

    const JWKS = createRemoteJWKSet(new URL(jwksUrl));
    const { payload } = await jwtVerify(token, JWKS, {
      issuer,
      audience: audience ?? undefined,
    });

    return this.payloadToIdentity(payload as Record<string, unknown>);
  }

  private payloadToIdentity(payload: Record<string, unknown>): VerifiedIdentity {
    const sub = payload.sub as string | undefined;
    const email =
      (payload.email as string | undefined) ??
      (payload.email_address as string | undefined);

    if (!sub || !email) {
      throw new UnauthorizedException('Token missing subject/email claims');
    }

    return {
      externalId: sub,
      email,
      name:
        (payload.name as string | undefined) ??
        (payload['first_name'] as string | undefined),
    };
  }

  private async resolveDevIdentity(devUserHeader?: string): Promise<VerifiedIdentity> {
    if (!devUserHeader) {
      throw new UnauthorizedException('Missing dev user header x-dev-user-id');
    }

    return {
      externalId: devUserHeader,
      email: `${devUserHeader}@trendlead.local`,
      name: devUserHeader,
    };
  }

  async authenticate({
    authorization,
    devUserId,
  }: {
    authorization?: string;
    devUserId?: string;
  }): Promise<AuthUser> {
    const token = this.parseBearerToken(authorization);
    let identity: VerifiedIdentity;

    if (token) {
      identity = await this.verifyClerkToken(token);
    } else {
      identity = await this.resolveDevIdentity(devUserId);
    }

    const user = await this.prisma.user.upsert({
      where: { email: identity.email },
      update: {
        name: identity.name,
        clerkUserId: identity.externalId,
      },
      create: {
        email: identity.email,
        name: identity.name,
        clerkUserId: identity.externalId,
      },
    });

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      clerkUserId: user.clerkUserId,
    };
  }
}


