import { Injectable, NotFoundException, Optional } from '@nestjs/common';
import { EnrichmentStatus } from '@prisma/client';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { PrismaService } from '../prisma/prisma.service';
import { RunEnrichmentDto } from './dto/run-enrichment.dto';
import { AuditLogsService } from '../audit-logs/audit-logs.service';

@Injectable()
export class EnrichmentService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogsService: AuditLogsService,
    @Optional() @InjectQueue('enrichment') private readonly enrichmentQueue?: Queue,
  ) {}

  async run(leadId: string, dto: RunEnrichmentDto, actorUserId?: string) {
    const lead = await this.prisma.lead.findUnique({
      where: { id: leadId },
      include: {
        project: {
          select: { organizationId: true },
        },
      },
    });

    if (!lead) {
      throw new NotFoundException('Lead not found');
    }

    const jobs = await this.prisma.$transaction(
      dto.jobTypes.map((jobType) =>
        this.prisma.enrichmentJob.create({
          data: {
            leadId,
            jobType,
            status: EnrichmentStatus.QUEUED,
            inputJson: { leadId, jobType },
          },
        }),
      ),
    );

    if (this.enrichmentQueue) {
      await Promise.all(
        jobs.map((job) =>
          this.enrichmentQueue!.add('run_enrichment', {
            enrichmentJobId: job.id,
          }),
        ),
      );
    }

    await this.auditLogsService.create({
      organizationId: lead.project.organizationId,
      actorUserId,
      entityType: 'enrichment_job',
      entityId: leadId,
      action: 'enrichment.queued',
      afterJson: { count: jobs.length, jobTypes: dto.jobTypes },
    });

    return {
      leadId,
      status: 'queued',
      count: jobs.length,
      jobs,
    };
  }
}
