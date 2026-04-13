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
exports.LeadReviewsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const audit_logs_service_1 = require("../audit-logs/audit-logs.service");
const DECISION_TO_QUALIFICATION = {
    RELEVANT: client_1.QualificationStatus.RELEVANT,
    MAYBE: client_1.QualificationStatus.MAYBE,
    REJECT: client_1.QualificationStatus.REJECT,
    DUPLICATE: client_1.QualificationStatus.DUPLICATE,
    COMPETITOR: client_1.QualificationStatus.COMPETITOR,
    AGENCY: client_1.QualificationStatus.AGENCY,
    NOT_A_BUSINESS: client_1.QualificationStatus.NOT_A_BUSINESS,
    NO_CONTACT_METHOD: client_1.QualificationStatus.NO_CONTACT_METHOD,
    OUTSIDE_TARGET_NICHE: client_1.QualificationStatus.OUTSIDE_TARGET_NICHE,
};
let LeadReviewsService = class LeadReviewsService {
    prisma;
    auditLogsService;
    constructor(prisma, auditLogsService) {
        this.prisma = prisma;
        this.auditLogsService = auditLogsService;
    }
    async create(leadId, dto, reviewerUserId) {
        const lead = await this.prisma.lead.findUnique({
            where: { id: leadId },
            include: {
                project: {
                    select: { organizationId: true },
                },
            },
        });
        if (!lead) {
            throw new common_1.NotFoundException('Lead not found');
        }
        const review = await this.prisma.$transaction(async (tx) => {
            const created = await tx.leadReview.create({
                data: {
                    leadId,
                    reviewerUserId,
                    decision: dto.decision,
                    reason: dto.reason,
                    idealChannel: dto.idealChannel,
                    outreachAngle: dto.outreachAngle,
                    painPointGuess: dto.painPointGuess,
                    offerFit: dto.offerFit,
                    urgencyLevel: dto.urgencyLevel,
                    notes: dto.notes,
                },
            });
            await tx.lead.update({
                where: { id: leadId },
                data: {
                    qualificationStatus: DECISION_TO_QUALIFICATION[dto.decision],
                    lastReviewedAt: new Date(),
                },
            });
            return created;
        });
        await this.auditLogsService.create({
            organizationId: lead.project.organizationId,
            actorUserId: reviewerUserId,
            entityType: 'lead_review',
            entityId: review.id,
            action: 'lead.reviewed',
            afterJson: review,
        });
        return review;
    }
};
exports.LeadReviewsService = LeadReviewsService;
exports.LeadReviewsService = LeadReviewsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        audit_logs_service_1.AuditLogsService])
], LeadReviewsService);
//# sourceMappingURL=lead-reviews.service.js.map