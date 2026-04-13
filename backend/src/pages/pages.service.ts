import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePagesBulkDto } from './dto/create-page.dto';
import { AuditLogsService } from '../audit-logs/audit-logs.service';

@Injectable()
export class PagesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogsService: AuditLogsService,
  ) {}

  async createBulk(
    projectId: string,
    dto: CreatePagesBulkDto,
    actorUserId?: string,
  ) {
    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
      select: { id: true, organizationId: true },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    const created = await this.prisma.$transaction(async (tx) => {
      const results: unknown[] = [];
      for (const item of dto.items) {
        if (item.externalPageId) {
          const upserted = await tx.page.upsert({
            where: {
              projectId_externalPageId: {
                projectId,
                externalPageId: item.externalPageId,
              },
            },
            create: {
              projectId,
              externalPageId: item.externalPageId,
              name: item.name,
              category: item.category,
              description: item.description,
              website: item.website,
              phone: item.phone,
              email: item.email,
              city: item.city,
              country: item.country,
              pageUrl: item.pageUrl,
              metadataJson: item.metadataJson as any,
            },
            update: {
              name: item.name,
              category: item.category,
              description: item.description,
              website: item.website,
              phone: item.phone,
              email: item.email,
              city: item.city,
              country: item.country,
              pageUrl: item.pageUrl,
              metadataJson: item.metadataJson as any,
            },
          });
          results.push(upserted);
          continue;
        }

        const inserted = await tx.page.create({
          data: {
            projectId,
            name: item.name,
            category: item.category,
            description: item.description,
            website: item.website,
            phone: item.phone,
            email: item.email,
            city: item.city,
            country: item.country,
            pageUrl: item.pageUrl,
            metadataJson: item.metadataJson as any,
          },
        });
        results.push(inserted);
      }
      return results;
    });

    await this.auditLogsService.create({
      organizationId: project.organizationId,
      actorUserId,
      entityType: 'page',
      entityId: projectId,
      action: 'page.bulk_upserted',
      afterJson: { count: created.length },
    });

    return { count: created.length, items: created };
  }
}
