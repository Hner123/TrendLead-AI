import { WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { LeadScoringService } from '../../lead-scoring/lead-scoring.service';
export declare class LeadScoringProcessor extends WorkerHost {
    private readonly leadScoringService;
    constructor(leadScoringService: LeadScoringService);
    process(job: Job<{
        leadId: string;
        modelVersion?: string;
    }>): Promise<void>;
}
