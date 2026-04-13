import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAdFindingsBulkDto } from './dto/create-ad-finding.dto';
import { AuditLogsService } from '../audit-logs/audit-logs.service';

@Injectable()
export class AdFindingsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogsService: AuditLogsService,
  ) {}

  async createBulk(
    searchId: string,
    dto: CreateAdFindingsBulkDto,
    actorUserId?: string,
  ) {
    const search = await this.prisma.search.findUnique({
      where: { id: searchId },
      include: {
        project: {
          select: { organizationId: true },
        },
      },
    });

    if (!search) {
      throw new NotFoundException('Search not found');
    }

    const created = await this.prisma.$transaction(
      dto.items.map((item) =>
        this.prisma.adFinding.create({
          data: {
            searchId,
            sourceRef: item.sourceRef,
            pageName: item.pageName,
            adCopy: item.adCopy,
            ctaText: item.ctaText,
            landingUrl: item.landingUrl,
            platforms: item.platforms,
            adStatus: item.adStatus,
            country: item.country,
            creativeThemes: item.creativeThemes,
            collectedMethod: item.collectedMethod,
          },
        }),
      ),
    );

    await this.auditLogsService.create({
      organizationId: search.project.organizationId,
      actorUserId,
      entityType: 'ad_finding',
      entityId: searchId,
      action: 'ad_finding.bulk_created',
      afterJson: { count: created.length },
    });

    return { count: created.length, items: created };
  }
}

