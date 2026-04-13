import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLeadDto } from './dto/create-lead.dto';
import { AuditLogsService } from '../audit-logs/audit-logs.service';

@Injectable()
export class LeadsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogsService: AuditLogsService,
  ) {}

  async create(projectId: string, dto: CreateLeadDto, actorUserId?: string) {
    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
      select: { id: true, organizationId: true },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    const lead = await this.prisma.lead.create({
      data: {
        projectId,
        companyName: dto.companyName,
        niche: dto.niche,
        subNiche: dto.subNiche,
        pageId: dto.pageId,
        pageUrl: dto.pageUrl,
        website: dto.website,
        contactPage: dto.contactPage,
        email: dto.email,
        phone: dto.phone,
        city: dto.city,
        country: dto.country,
        language: dto.language,
        adActivityDetected: dto.adActivityDetected ?? false,
        adThemes: dto.adThemes,
        trendMatched: dto.trendMatched,
        sourceProvenance: ['manual'],
      },
    });

    await this.auditLogsService.create({
      organizationId: project.organizationId,
      actorUserId,
      entityType: 'lead',
      entityId: lead.id,
      action: 'lead.created',
      afterJson: lead,
    });

    return lead;
  }

  async listByProject(projectId: string) {
    return this.prisma.lead.findMany({
      where: { projectId },
      include: {
        scores: { orderBy: { scoredAt: 'desc' }, take: 1 },
        reviews: { orderBy: { createdAt: 'desc' }, take: 1 },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getById(leadId: string) {
    const lead = await this.prisma.lead.findUnique({
      where: { id: leadId },
      include: {
        scores: { orderBy: { scoredAt: 'desc' } },
        reviews: { orderBy: { createdAt: 'desc' } },
        sourceEvidence: { orderBy: { collectedAt: 'desc' } },
      },
    });

    if (!lead) {
      throw new NotFoundException('Lead not found');
    }

    return lead;
  }
}

