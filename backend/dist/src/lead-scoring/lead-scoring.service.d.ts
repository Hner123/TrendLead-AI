import { PrismaService } from '../prisma/prisma.service';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
export declare class LeadScoringService {
    private readonly prisma;
    private readonly auditLogsService;
    constructor(prisma: PrismaService, auditLogsService: AuditLogsService);
    scoreLead(leadId: string, modelVersion?: string): Promise<{
        id: string;
        leadId: string;
        scoredAt: Date;
        scoreTotal: number;
        scoreBreakdownJson: import("@prisma/client/runtime/library").JsonValue;
        modelVersion: string;
    }>;
}
