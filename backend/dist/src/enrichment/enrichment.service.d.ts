import { Queue } from 'bullmq';
import { PrismaService } from '../prisma/prisma.service';
import { RunEnrichmentDto } from './dto/run-enrichment.dto';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
export declare class EnrichmentService {
    private readonly prisma;
    private readonly auditLogsService;
    private readonly enrichmentQueue?;
    constructor(prisma: PrismaService, auditLogsService: AuditLogsService, enrichmentQueue?: Queue | undefined);
    run(leadId: string, dto: RunEnrichmentDto, actorUserId?: string): Promise<{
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
