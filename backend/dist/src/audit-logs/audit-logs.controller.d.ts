import { AuditLogsService } from './audit-logs.service';
export declare class AuditLogsController {
    private readonly auditLogsService;
    constructor(auditLogsService: AuditLogsService);
    listByOrganization(organizationId: string, limit?: string): Promise<{
        id: string;
        createdAt: Date;
        organizationId: string;
        entityType: string;
        entityId: string;
        action: string;
        beforeJson: import("@prisma/client/runtime/library").JsonValue | null;
        afterJson: import("@prisma/client/runtime/library").JsonValue | null;
        ip: string | null;
        userAgent: string | null;
        actorUserId: string | null;
    }[]>;
}
