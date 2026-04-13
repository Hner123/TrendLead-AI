import { Injectable, NotFoundException } from '@nestjs/common';
import { SearchStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSearchDto } from './dto/create-search.dto';
import { AuditLogsService } from '../audit-logs/audit-logs.service';

@Injectable()
export class SearchesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogsService: AuditLogsService,
  ) {}

  async create(projectId: string, dto: CreateSearchDto, actorUserId?: string) {
    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
      select: { id: true, organizationId: true },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    const search = await this.prisma.search.create({
      data: {
        projectId,
        query: dto.query,
        country: dto.country,
        city: dto.city,
        language: dto.language,
        status: SearchStatus.QUEUED,
        trendQueries: {
          create: [
            {
              inputType: 'keyword',
              inputValue: dto.query,
            },
            ...(dto.competitors ?? []).map((name) => ({
              inputType: 'competitor',
              inputValue: name,
            })),
          ],
        },
      },
      include: {
        trendQueries: true,
      },
    });

    await this.auditLogsService.create({
      organizationId: project.organizationId,
      actorUserId,
      entityType: 'search',
      entityId: search.id,
      action: 'search.created',
      afterJson: search,
    });

    return search;
  }

  async listByProject(projectId: string) {
    return this.prisma.search.findMany({
      where: { projectId },
      orderBy: { createdAt: 'desc' },
      include: {
        trendQueries: true,
      },
    });
  }
}

