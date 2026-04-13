import { LeadReviewsService } from './lead-reviews.service';
import { CreateLeadReviewDto } from './dto/create-lead-review.dto';
import type { AuthUser } from '../auth/types';
export declare class LeadReviewsController {
    private readonly leadReviewsService;
    constructor(leadReviewsService: LeadReviewsService);
    create(leadId: string, dto: CreateLeadReviewDto, user?: AuthUser): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        leadId: string;
        reviewerUserId: string | null;
        decision: import("@prisma/client").$Enums.ReviewDecision;
        reason: string | null;
        idealChannel: string | null;
        outreachAngle: string | null;
        painPointGuess: string | null;
        offerFit: string | null;
        urgencyLevel: string | null;
        notes: string | null;
    }>;
}
