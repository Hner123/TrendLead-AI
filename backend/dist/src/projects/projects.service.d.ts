import { PrismaService } from '../prisma/prisma.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
export declare class ProjectsService {
    private readonly prisma;
    private readonly auditLogsService;
    constructor(prisma: PrismaService, auditLogsService: AuditLogsService);
    create(organizationId: string, dto: CreateProjectDto, actorUserId?: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        organizationId: string;
        targetNiche: string | null;
        targetGeo: import("@prisma/client/runtime/library").JsonValue | null;
    }>;
    listByOrganization(organizationId: string): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        organizationId: string;
        targetNiche: string | null;
        targetGeo: import("@prisma/client/runtime/library").JsonValue | null;
    }[]>;
}
