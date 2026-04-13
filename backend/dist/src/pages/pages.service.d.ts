import { PrismaService } from '../prisma/prisma.service';
import { CreatePagesBulkDto } from './dto/create-page.dto';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
export declare class PagesService {
    private readonly prisma;
    private readonly auditLogsService;
    constructor(prisma: PrismaService, auditLogsService: AuditLogsService);
    createBulk(projectId: string, dto: CreatePagesBulkDto, actorUserId?: string): Promise<{
        count: number;
        items: unknown[];
    }>;
}
