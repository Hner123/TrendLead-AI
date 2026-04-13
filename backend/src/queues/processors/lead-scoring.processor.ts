import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { LeadScoringService } from '../../lead-scoring/lead-scoring.service';

@Processor('lead_scoring')
export class LeadScoringProcessor extends WorkerHost {
  constructor(private readonly leadScoringService: LeadScoringService) {
    super();
  }

  async process(job: Job<{ leadId: string; modelVersion?: string }>): Promise<void> {
    await this.leadScoringService.scoreLead(
      job.data.leadId,
      job.data.modelVersion ?? 'rules_v1',
    );
  }
}

