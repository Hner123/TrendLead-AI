import { PrismaService } from '../prisma/prisma.service';
export declare class OrgContextService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    resolveOrganizationIdFromRequest(params: Record<string, string | undefined>): Promise<string | null>;
}
