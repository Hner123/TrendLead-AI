import { Injectable, NotFoundException } from '@nestjs/common';
import { MembershipRole } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
import { AddMemberDto } from './dto/add-member.dto';

@Injectable()
export class OrganizationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogsService: AuditLogsService,
  ) {}

  async create(dto: CreateOrganizationDto, actorUserId?: string) {
    const organization = await this.prisma.organization.create({
      data: {
        name: dto.name,
        plan: dto.plan ?? 'free',
      },
    });

    await this.auditLogsService.create({
      organizationId: organization.id,
      actorUserId,
      entityType: 'organization',
      entityId: organization.id,
      action: 'organization.created',
      afterJson: organization,
    });

    return organization;
  }

  list() {
    return this.prisma.organization.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async addMember(
    organizationId: string,
    userId: string,
    role: MembershipRole,
  ) {
    return this.prisma.organizationMember.upsert({
      where: {
        organizationId_userId: {
          organizationId,
          userId,
        },
      },
      update: { role },
      create: {
        organizationId,
        userId,
        role,
      },
    });
  }

  async addMemberByEmail(
    organizationId: string,
    dto: AddMemberDto,
    actorUserId?: string,
  ) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (!user) {
      throw new NotFoundException(`User with email ${dto.email} not found`);
    }

    const membership = await this.addMember(organizationId, user.id, dto.role);

    await this.auditLogsService.create({
      organizationId,
      actorUserId,
      entityType: 'organization_member',
      entityId: membership.id,
      action: 'organization.member_upserted',
      afterJson: membership,
    });

    return membership;
  }
}
