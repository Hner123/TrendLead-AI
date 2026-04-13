import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { MembershipRole } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { REQUIRED_ROLES_KEY } from './roles.decorator';
import { RequestWithAuth } from './types';
import { OrgContextService } from './org-context.service';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly prisma: PrismaService,
    private readonly orgContextService: OrgContextService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredRoles =
      this.reflector.getAllAndOverride<MembershipRole[]>(REQUIRED_ROLES_KEY, [
        context.getHandler(),
        context.getClass(),
      ]) ?? [];

    if (requiredRoles.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest<RequestWithAuth & {
      params: Record<string, string | undefined>;
    }>();

    if (!request.user) {
      throw new ForbiddenException('Authenticated user not found on request');
    }

    const organizationId =
      await this.orgContextService.resolveOrganizationIdFromRequest(
        request.params ?? {},
      );
    if (!organizationId) {
      throw new ForbiddenException(
        'Could not resolve organization context for role check',
      );
    }

    const membership = await this.prisma.organizationMember.findUnique({
      where: {
        organizationId_userId: {
          organizationId,
          userId: request.user.id,
        },
      },
      select: { role: true },
    });

    if (!membership || !requiredRoles.includes(membership.role)) {
      throw new ForbiddenException('Insufficient organization role');
    }

    request.membershipRole = membership.role;
    return true;
  }
}

