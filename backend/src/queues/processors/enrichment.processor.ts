import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { PrismaService } from '../../prisma/prisma.service';
import { EnrichmentStatus } from '@prisma/client';

@Processor('enrichment')
export class EnrichmentProcessor extends WorkerHost {
  constructor(private readonly prisma: PrismaService) {
    super();
  }

  async process(job: Job<{ enrichmentJobId: string }>): Promise<void> {
    const { enrichmentJobId } = job.data;
    await this.prisma.enrichmentJob.update({
      where: { id: enrichmentJobId },
      data: {
        status: EnrichmentStatus.RUNNING,
      },
    });

    await this.prisma.enrichmentJob.update({
      where: { id: enrichmentJobId },
      data: {
        status: EnrichmentStatus.COMPLETED,
        confidence: 0.75,
        resultJson: {
          summary: 'Automated enrichment completed',
        },
      },
    });
  }
}

