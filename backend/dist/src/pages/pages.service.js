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
exports.PagesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const audit_logs_service_1 = require("../audit-logs/audit-logs.service");
let PagesService = class PagesService {
    prisma;
    auditLogsService;
    constructor(prisma, auditLogsService) {
        this.prisma = prisma;
        this.auditLogsService = auditLogsService;
    }
    async createBulk(projectId, dto, actorUserId) {
        const project = await this.prisma.project.findUnique({
            where: { id: projectId },
            select: { id: true, organizationId: true },
        });
        if (!project) {
            throw new common_1.NotFoundException('Project not found');
        }
        const created = await this.prisma.$transaction(async (tx) => {
            const results = [];
            for (const item of dto.items) {
                if (item.externalPageId) {
                    const upserted = await tx.page.upsert({
                        where: {
                            projectId_externalPageId: {
                                projectId,
                                externalPageId: item.externalPageId,
                            },
                        },
                        create: {
                            projectId,
                            externalPageId: item.externalPageId,
                            name: item.name,
                            category: item.category,
                            description: item.description,
                            website: item.website,
                            phone: item.phone,
                            email: item.email,
                            city: item.city,
                            country: item.country,
                            pageUrl: item.pageUrl,
                            metadataJson: item.metadataJson,
                        },
                        update: {
                            name: item.name,
                            category: item.category,
                            description: item.description,
                            website: item.website,
                            phone: item.phone,
                            email: item.email,
                            city: item.city,
                            country: item.country,
                            pageUrl: item.pageUrl,
                            metadataJson: item.metadataJson,
                        },
                    });
                    results.push(upserted);
                    continue;
                }
                const inserted = await tx.page.create({
                    data: {
                        projectId,
                        name: item.name,
                        category: item.category,
                        description: item.description,
                        website: item.website,
                        phone: item.phone,
                        email: item.email,
                        city: item.city,
                        country: item.country,
                        pageUrl: item.pageUrl,
                        metadataJson: item.metadataJson,
                    },
                });
                results.push(inserted);
            }
            return results;
        });
        await this.auditLogsService.create({
            organizationId: project.organizationId,
            actorUserId,
            entityType: 'page',
            entityId: projectId,
            action: 'page.bulk_upserted',
            afterJson: { count: created.length },
        });
        return { count: created.length, items: created };
    }
};
exports.PagesService = PagesService;
exports.PagesService = PagesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        audit_logs_service_1.AuditLogsService])
], PagesService);
//# sourceMappingURL=pages.service.js.map