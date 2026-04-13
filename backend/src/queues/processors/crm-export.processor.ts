import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { CrmExportStatus } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';

@Processor('crm_export')
export class CrmExportProcessor extends WorkerHost {
  constructor(private readonly prisma: PrismaService) {
    super();
  }

  async process(job: Job<{ crmExportId: string }>): Promise<void> {
    const { crmExportId } = job.data;
    await this.prisma.crmExport.update({
      where: { id: crmExportId },
      data: {
        status: CrmExportStatus.EXPORTED,
        exportedAt: new Date(),
        externalRecordId: `mock_${crmExportId}`,
      },
    });
  }
}

