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
exports.LeadsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const audit_logs_service_1 = require("../audit-logs/audit-logs.service");
let LeadsService = class LeadsService {
    prisma;
    auditLogsService;
    constructor(prisma, auditLogsService) {
        this.prisma = prisma;
        this.auditLogsService = auditLogsService;
    }
    async create(projectId, dto, actorUserId) {
        const project = await this.prisma.project.findUnique({
            where: { id: projectId },
            select: { id: true, organizationId: true },
        });
        if (!project) {
            throw new common_1.NotFoundException('Project not found');
        }
        const lead = await this.prisma.lead.create({
            data: {
                projectId,
                companyName: dto.companyName,
                niche: dto.niche,
                subNiche: dto.subNiche,
                pageId: dto.pageId,
                pageUrl: dto.pageUrl,
                website: dto.website,
                contactPage: dto.contactPage,
                email: dto.email,
                phone: dto.phone,
                city: dto.city,
                country: dto.country,
                language: dto.language,
                adActivityDetected: dto.adActivityDetected ?? false,
                adThemes: dto.adThemes,
                trendMatched: dto.trendMatched,
                sourceProvenance: ['manual'],
            },
        });
        await this.auditLogsService.create({
            organizationId: project.organizationId,
            actorUserId,
            entityType: 'lead',
            entityId: lead.id,
            action: 'lead.created',
            afterJson: lead,
        });
        return lead;
    }
    async listByProject(projectId) {
        return this.prisma.lead.findMany({
            where: { projectId },
            include: {
                scores: { orderBy: { scoredAt: 'desc' }, take: 1 },
                reviews: { orderBy: { createdAt: 'desc' }, take: 1 },
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async getById(leadId) {
        const lead = await this.prisma.lead.findUnique({
            where: { id: leadId },
            include: {
                scores: { orderBy: { scoredAt: 'desc' } },
                reviews: { orderBy: { createdAt: 'desc' } },
                sourceEvidence: { orderBy: { collectedAt: 'desc' } },
            },
        });
        if (!lead) {
            throw new common_1.NotFoundException('Lead not found');
        }
        return lead;
    }
};
exports.LeadsService = LeadsService;
exports.LeadsService = LeadsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        audit_logs_service_1.AuditLogsService])
], LeadsService);
//# sourceMappingURL=leads.service.js.map