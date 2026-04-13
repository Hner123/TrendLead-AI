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
exports.LeadScoringService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const audit_logs_service_1 = require("../audit-logs/audit-logs.service");
let LeadScoringService = class LeadScoringService {
    prisma;
    auditLogsService;
    constructor(prisma, auditLogsService) {
        this.prisma = prisma;
        this.auditLogsService = auditLogsService;
    }
    async scoreLead(leadId, modelVersion = 'rules_v1') {
        const lead = await this.prisma.lead.findUnique({
            where: { id: leadId },
            include: {
                project: {
                    select: { organizationId: true, targetNiche: true, targetGeo: true },
                },
            },
        });
        if (!lead) {
            throw new common_1.NotFoundException('Lead not found');
        }
        const breakdown = {
            nicheMatch: 0,
            trendMatch: 0,
            recentAdActivity: 0,
            offerClarity: 0,
            websitePresent: 0,
            contactMethod: 0,
            localRelevance: 0,
            businessMaturity: 0,
            outreachPotential: 0,
            gates: [],
        };
        if (lead.niche && lead.project.targetNiche) {
            breakdown.nicheMatch =
                lead.niche.toLowerCase().includes(lead.project.targetNiche.toLowerCase()) ||
                    lead.project.targetNiche.toLowerCase().includes(lead.niche.toLowerCase())
                    ? 20
                    : 8;
        }
        else if (lead.niche) {
            breakdown.nicheMatch = 12;
        }
        breakdown.trendMatch = lead.trendMatched ? 15 : 0;
        breakdown.recentAdActivity = lead.adActivityDetected ? 15 : 0;
        breakdown.offerClarity = lead.adThemes ? 10 : 3;
        breakdown.websitePresent = lead.website ? 10 : 0;
        breakdown.contactMethod = lead.email || lead.phone ? 15 : 0;
        breakdown.localRelevance = lead.city || lead.country ? 5 : 0;
        breakdown.businessMaturity = lead.website && lead.phone ? 5 : 2;
        breakdown.outreachPotential =
            lead.qualificationStatus === 'RELEVANT' ? 5 : lead.qualificationStatus === 'MAYBE' ? 3 : 1;
        let total = breakdown.nicheMatch +
            breakdown.trendMatch +
            breakdown.recentAdActivity +
            breakdown.offerClarity +
            breakdown.websitePresent +
            breakdown.contactMethod +
            breakdown.localRelevance +
            breakdown.businessMaturity +
            breakdown.outreachPotential;
        if (!lead.companyName || lead.companyName.length < 2) {
            total = Math.min(total, 45);
            breakdown.gates.push('business_identity_low_confidence');
        }
        if (!lead.email && !lead.phone && !lead.contactPage) {
            total = Math.min(total, 60);
            breakdown.gates.push('no_contact_channel');
        }
        const score = await this.prisma.leadScore.create({
            data: {
                leadId,
                scoreTotal: total,
                scoreBreakdownJson: breakdown,
                modelVersion,
            },
        });
        await this.auditLogsService.create({
            organizationId: lead.project.organizationId,
            entityType: 'lead_score',
            entityId: score.id,
            action: 'lead.scored',
            afterJson: score,
        });
        return score;
    }
};
exports.LeadScoringService = LeadScoringService;
exports.LeadScoringService = LeadScoringService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        audit_logs_service_1.AuditLogsService])
], LeadScoringService);
//# sourceMappingURL=lead-scoring.service.js.map