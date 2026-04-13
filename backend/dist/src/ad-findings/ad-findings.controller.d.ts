import { AdFindingsService } from './ad-findings.service';
import { CreateAdFindingsBulkDto } from './dto/create-ad-finding.dto';
import type { AuthUser } from '../auth/types';
export declare class AdFindingsController {
    private readonly adFindingsService;
    constructor(adFindingsService: AdFindingsService);
    createBulk(searchId: string, dto: CreateAdFindingsBulkDto, user?: AuthUser): Promise<{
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
