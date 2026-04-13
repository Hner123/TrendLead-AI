import { LeadScoringService } from './lead-scoring.service';
import { ScoreLeadDto } from './dto/score-lead.dto';
export declare class LeadScoringController {
    private readonly leadScoringService;
    constructor(leadScoringService: LeadScoringService);
    score(leadId: string, dto: ScoreLeadDto): Promise<{
        id: string;
        leadId: string;
        scoredAt: Date;
        scoreTotal: number;
        scoreBreakdownJson: import("@prisma/client/runtime/library").JsonValue;
        modelVersion: string;
    }>;
}
