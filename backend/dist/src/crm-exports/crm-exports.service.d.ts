import { Queue } from 'bullmq';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCrmExportDto } from './dto/create-crm-export.dto';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
export declare class CrmExportsService {
    private readonly prisma;
    private readonly auditLogsService;
    private readonly crmExportQueue?;
    constructor(prisma: PrismaService, auditLogsService: AuditLogsService, crmExportQueue?: Queue | undefined);
    createBulk(dto: CreateCrmExportDto, actorUserId?: string): Promise<{
        integration: string;
        count: number;
        items: {
            error: string | null;
            id: string;
            status: import("@prisma/client").$Enums.CrmExportStatus;
            createdAt: Date;
            updatedAt: Date;
            leadId: string;
            integration: string;
            externalRecordId: string | null;
            payloadJson: import("@prisma/client/runtime/library").JsonValue;
            exportedAt: Date | null;
        }[];
    }>;
}
