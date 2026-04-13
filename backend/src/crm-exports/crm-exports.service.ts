import { Injectable, NotFoundException, Optional } from '@nestjs/common';
import { CrmExportStatus } from '@prisma/client';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCrmExportDto } from './dto/create-crm-export.dto';
import { AuditLogsService } from '../audit-logs/audit-logs.service';

@Injectable()
export class CrmExportsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogsService: AuditLogsService,
    @Optional() @InjectQueue('crm_export') private readonly crmExportQueue?: Queue,
  ) {}

  async createBulk(dto: CreateCrmExportDto, actorUserId?: string) {
    const leads = await this.prisma.lead.findMany({
      where: { id: { in: dto.leadIds } },
      include: {
        project: {
          select: { organizationId: true },
        },
      },
    });

    if (leads.length !== dto.leadIds.length) {
      throw new NotFoundException('One or more leads not found');
    }

    const exports = await this.prisma.$transaction(
      leads.map((lead) =>
        this.prisma.crmExport.create({
          data: {
            leadId: lead.id,
            integration: dto.integration,
            payloadJson: {
              companyName: lead.companyName,
              email: lead.email,
              phone: lead.phone,
              website: lead.website,
              city: lead.city,
              country: lead.country,
              trendMatched: lead.trendMatched,
            },
            status: CrmExportStatus.QUEUED,
          },
        }),
      ),
    );

    if (this.crmExportQueue) {
      await Promise.all(
        exports.map((record) =>
          this.crmExportQueue!.add('push_crm_export', {
            crmExportId: record.id,
          }),
        ),
      );
    }

    await this.auditLogsService.create({
      organizationId: leads[0].project.organizationId,
      actorUserId,
      entityType: 'crm_export',
      entityId: dto.integration,
      action: 'crm_export.bulk_queued',
      afterJson: { leadCount: leads.length, exportCount: exports.length },
    });

    return {
      integration: dto.integration,
      count: exports.length,
      items: exports,
    };
  }
}
