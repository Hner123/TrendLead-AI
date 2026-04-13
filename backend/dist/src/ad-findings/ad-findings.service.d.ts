import { PrismaService } from '../prisma/prisma.service';
import { CreateAdFindingsBulkDto } from './dto/create-ad-finding.dto';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
export declare class AdFindingsService {
    private readonly prisma;
    private readonly auditLogsService;
    constructor(prisma: PrismaService, auditLogsService: AuditLogsService);
    createBulk(searchId: string, dto: CreateAdFindingsBulkDto, actorUserId?: string): Promise<{
        count: number;
        items: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            country: string | null;
            searchId: string;
            sourceRef: string | null;
            pageName: string;
            adCopy: string | null;
            ctaText: string | null;
            landingUrl: string | null;
            platforms: import("@prisma/client/runtime/library").JsonValue | null;
            adStatus: string | null;
            creativeThemes: import("@prisma/client/runtime/library").JsonValue | null;
            collectedMethod: string;
            leadId: string | null;
        }[];
    }>;
}
