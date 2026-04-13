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
exports.AdFindingsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const audit_logs_service_1 = require("../audit-logs/audit-logs.service");
let AdFindingsService = class AdFindingsService {
    prisma;
    auditLogsService;
    constructor(prisma, auditLogsService) {
        this.prisma = prisma;
        this.auditLogsService = auditLogsService;
    }
    async createBulk(searchId, dto, actorUserId) {
        const search = await this.prisma.search.findUnique({
            where: { id: searchId },
            include: {
                project: {
                    select: { organizationId: true },
                },
            },
        });
        if (!search) {
            throw new common_1.NotFoundException('Search not found');
        }
        const created = await this.prisma.$transaction(dto.items.map((item) => this.prisma.adFinding.create({
            data: {
                searchId,
                sourceRef: item.sourceRef,
                pageName: item.pageName,
                adCopy: item.adCopy,
                ctaText: item.ctaText,
                landingUrl: item.landingUrl,
                platforms: item.platforms,
                adStatus: item.adStatus,
                country: item.country,
                creativeThemes: item.creativeThemes,
                collectedMethod: item.collectedMethod,
            },
        })));
        await this.auditLogsService.create({
            organizationId: search.project.organizationId,
            actorUserId,
            entityType: 'ad_finding',
            entityId: searchId,
            action: 'ad_finding.bulk_created',
            afterJson: { count: created.length },
        });
        return { count: created.length, items: created };
    }
};
exports.AdFindingsService = AdFindingsService;
exports.AdFindingsService = AdFindingsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        audit_logs_service_1.AuditLogsService])
], AdFindingsService);
//# sourceMappingURL=ad-findings.service.js.map