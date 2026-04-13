import { ReviewDecision } from '@prisma/client';
export declare class CreateLeadReviewDto {
    decision: ReviewDecision;
    reason?: string;
    idealChannel?: string;
    outreachAngle?: string;
    painPointGuess?: string;
    offerFit?: string;
    urgencyLevel?: string;
    notes?: string;
}
