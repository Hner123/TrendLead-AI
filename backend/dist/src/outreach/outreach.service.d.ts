import { PrismaService } from '../prisma/prisma.service';
export declare class OutreachService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    generateDraft(leadId: string, tone?: string, channel?: string): Promise<{
        channel: string;
        tone: string;
        whyFit: string;
        painPoint: string;
        serviceHypothesis: string;
        firstMessage: string;
        followUp: string;
        notesForSales: string;
    }>;
}
