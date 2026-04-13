import { PrismaService } from '../prisma/prisma.service';
import { CreateLeadReviewDto } from './dto/create-lead-review.dto';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
export declare class LeadReviewsService {
    private readonly prisma;
    private readonly auditLogsService;
    constructor(prisma: PrismaService, auditLogsService: AuditLogsService);
    create(leadId: string, dto: CreateLeadReviewDto, reviewerUserId?: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        leadId: string;
        reviewerUserId: string | null;
        decision: import("@prisma/client").$Enums.ReviewDecision;
        reason: string | null;
        idealChannel: string | null;
        outreachAngle: string | null;
        painPointGuess: string | null;
        offerFit: string | null;
        urgencyLevel: string | null;
        notes: string | null;
    }>;
}
