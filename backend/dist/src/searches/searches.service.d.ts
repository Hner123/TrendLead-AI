import { PrismaService } from '../prisma/prisma.service';
import { CreateSearchDto } from './dto/create-search.dto';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
export declare class SearchesService {
    private readonly prisma;
    private readonly auditLogsService;
    constructor(prisma: PrismaService, auditLogsService: AuditLogsService);
    create(projectId: string, dto: CreateSearchDto, actorUserId?: string): Promise<{
        trendQueries: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            searchId: string;
            inputType: string;
            inputValue: string;
        }[];
    } & {
        query: string;
        id: string;
        status: import("@prisma/client").$Enums.SearchStatus;
        createdAt: Date;
        updatedAt: Date;
        country: string | null;
        city: string | null;
        projectId: string;
        language: string | null;
    }>;
    listByProject(projectId: string): Promise<({
        trendQueries: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            searchId: string;
            inputType: string;
            inputValue: string;
        }[];
    } & {
        query: string;
        id: string;
        status: import("@prisma/client").$Enums.SearchStatus;
        createdAt: Date;
        updatedAt: Date;
        country: string | null;
        city: string | null;
        projectId: string;
        language: string | null;
    })[]>;
}
