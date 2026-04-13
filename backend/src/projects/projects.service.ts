import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { AuditLogsService } from '../audit-logs/audit-logs.service';

@Injectable()
export class ProjectsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogsService: AuditLogsService,
  ) {}

  async create(
    organizationId: string,
    dto: CreateProjectDto,
    actorUserId?: string,
  ) {
    const organization = await this.prisma.organization.findUnique({
      where: { id: organizationId },
      select: { id: true },
    });

    if (!organization) {
      throw new NotFoundException('Organization not found');
    }

    const project = await this.prisma.project.create({
      data: {
        organizationId,
        name: dto.name,
        targetNiche: dto.targetNiche,
        targetGeo: dto.targetGeo,
      },
    });

    await this.auditLogsService.create({
      organizationId,
      actorUserId,
      entityType: 'project',
      entityId: project.id,
      action: 'project.created',
      afterJson: project,
    });

    return project;
  }

  listByOrganization(organizationId: string) {
    return this.prisma.project.findMany({
      where: { organizationId },
      orderBy: { createdAt: 'desc' },
    });
  }
}

