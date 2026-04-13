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
exports.SearchesService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const audit_logs_service_1 = require("../audit-logs/audit-logs.service");
let SearchesService = class SearchesService {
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
        const search = await this.prisma.search.create({
            data: {
                projectId,
                query: dto.query,
                country: dto.country,
                city: dto.city,
                language: dto.language,
                status: client_1.SearchStatus.QUEUED,
                trendQueries: {
                    create: [
                        {
                            inputType: 'keyword',
                            inputValue: dto.query,
                        },
                        ...(dto.competitors ?? []).map((name) => ({
                            inputType: 'competitor',
                            inputValue: name,
                        })),
                    ],
                },
            },
            include: {
                trendQueries: true,
            },
        });
        await this.auditLogsService.create({
            organizationId: project.organizationId,
            actorUserId,
            entityType: 'search',
            entityId: search.id,
            action: 'search.created',
            afterJson: search,
        });
        return search;
    }
    async listByProject(projectId) {
        return this.prisma.search.findMany({
            where: { projectId },
            orderBy: { createdAt: 'desc' },
            include: {
                trendQueries: true,
            },
        });
    }
};
exports.SearchesService = SearchesService;
exports.SearchesService = SearchesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        audit_logs_service_1.AuditLogsService])
], SearchesService);
//# sourceMappingURL=searches.service.js.map