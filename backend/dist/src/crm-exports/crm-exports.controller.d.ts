import { CrmExportsService } from './crm-exports.service';
import { CreateCrmExportDto } from './dto/create-crm-export.dto';
import type { AuthUser } from '../auth/types';
export declare class CrmExportsController {
    private readonly crmExportsService;
    constructor(crmExportsService: CrmExportsService);
    createBulk(dto: CreateCrmExportDto, user?: AuthUser): Promise<{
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
