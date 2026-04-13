"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OutreachService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let OutreachService = class OutreachService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async generateDraft(leadId, tone = 'consultative', channel = 'email') {
        const lead = await this.prisma.lead.findUnique({
            where: { id: leadId },
        });
        if (!lead) {
            throw new common_1.NotFoundException('Lead not found');
        }
        const painPoint = lead.niche === 'dental clinic'
            ? 'after-hours inquiry drop-off'
            : 'inconsistent lead follow-up and conversion';
        const serviceHypothesis = 'AI-assisted lead response and qualification workflow to recover missed opportunities';
        const whyFit = `${lead.companyName} shows public marketing activity and appears to be actively seeking new customers.`;
        return {
            channel,
            tone,
            whyFit,
            painPoint,
            serviceHypothesis,
            firstMessage: `Hi ${lead.companyName} team, I noticed your recent campaign activity. We help businesses reduce missed inbound leads with an AI-assisted response workflow. Open to a quick 15-minute walkthrough?`,
            followUp: `Quick follow-up in case this is relevant: we usually find immediate gains by improving speed-to-lead and after-hours response coverage. Would next week work for a short chat?`,
            notesForSales: `Reference trend "${lead.trendMatched ?? 'n/a'}" and mention local context (${lead.city ?? 'unknown city'}).`,
        };
    }
};
exports.OutreachService = OutreachService;
exports.OutreachService = OutreachService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], OutreachService);
//# sourceMappingURL=outreach.service.js.map