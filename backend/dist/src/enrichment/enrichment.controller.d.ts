import { EnrichmentService } from './enrichment.service';
import { RunEnrichmentDto } from './dto/run-enrichment.dto';
import type { AuthUser } from '../auth/types';
export declare class EnrichmentController {
    private readonly enrichmentService;
    constructor(enrichmentService: EnrichmentService);
    run(leadId: string, dto: RunEnrichmentDto, user?: AuthUser): Promise<{
        leadId: string;
        status: string;
        count: number;
        jobs: {
            error: string | null;
            id: string;
            status: import("@prisma/client").$Enums.EnrichmentStatus;
            createdAt: Date;
            updatedAt: Date;
            leadId: string;
            jobType: string;
            inputJson: import("@prisma/client/runtime/library").JsonValue | null;
            resultJson: import("@prisma/client/runtime/library").JsonValue | null;
            confidence: number | null;
        }[];
    }>;
}
