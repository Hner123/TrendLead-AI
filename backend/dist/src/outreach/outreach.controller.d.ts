import { OutreachService } from './outreach.service';
import { GenerateOutreachDraftDto } from './dto/generate-outreach-draft.dto';
export declare class OutreachController {
    private readonly outreachService;
    constructor(outreachService: OutreachService);
    generate(leadId: string, dto: GenerateOutreachDraftDto): Promise<{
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
