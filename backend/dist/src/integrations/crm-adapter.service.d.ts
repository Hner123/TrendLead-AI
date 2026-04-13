import { PrismaService } from '../prisma/prisma.service';
type CrmPayload = {
    leadIds: string[];
    integration: string;
};
export declare class CrmAdapterService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    previewExport(payload: CrmPayload): Promise<{
        integration: string;
        count: number;
        mapped: {
            externalObject: string;
            integration: string;
            fields: {
                name: string;
                email: string | null;
                phone: string | null;
                website: string | null;
                city: string | null;
                country: string | null;
            };
        }[];
    }>;
}
export {};
