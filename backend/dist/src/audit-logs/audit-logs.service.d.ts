import { PrismaService } from '../prisma/prisma.service';
export type AuditLogInput = {
    organizationId: string;
    actorUserId?: string;
    entityType: string;
    entityId: string;
    action: string;
    beforeJson?: unknown;
    afterJson?: unknown;
    ip?: string;
    userAgent?: string;
};
export declare class AuditLogsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(input: AuditLogInput): Promise<{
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
    }>;
    listByOrganization(organizationId: string, limit?: number): Promise<{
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
