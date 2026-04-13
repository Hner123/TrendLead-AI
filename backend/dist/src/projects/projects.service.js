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
exports.ProjectsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const audit_logs_service_1 = require("../audit-logs/audit-logs.service");
let ProjectsService = class ProjectsService {
    prisma;
    auditLogsService;
    constructor(prisma, auditLogsService) {
        this.prisma = prisma;
        this.auditLogsService = auditLogsService;
    }
    async create(organizationId, dto, actorUserId) {
        const organization = await this.prisma.organization.findUnique({
            where: { id: organizationId },
            select: { id: true },
        });
        if (!organization) {
            throw new common_1.NotFoundException('Organization not found');
        }
        const project = await this.prisma.project.create({
            data: {
                organizationId,
                name: dto.name,
                targetNiche: dto.targetNiche,
                targetGeo: dto.targetGeo,
            },
        });
        await this.auditLogsService.create({
            organizationId,
            actorUserId,
            entityType: 'project',
            entityId: project.id,
            action: 'project.created',
            afterJson: project,
        });
        return project;
    }
    listByOrganization(organizationId) {
        return this.prisma.project.findMany({
            where: { organizationId },
            orderBy: { createdAt: 'desc' },
        });
    }
};
exports.ProjectsService = ProjectsService;
exports.ProjectsService = ProjectsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        audit_logs_service_1.AuditLogsService])
], ProjectsService);
//# sourceMappingURL=projects.service.js.map