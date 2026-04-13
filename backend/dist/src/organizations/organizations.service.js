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
exports.OrganizationsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const audit_logs_service_1 = require("../audit-logs/audit-logs.service");
let OrganizationsService = class OrganizationsService {
    prisma;
    auditLogsService;
    constructor(prisma, auditLogsService) {
        this.prisma = prisma;
        this.auditLogsService = auditLogsService;
    }
    async create(dto, actorUserId) {
        const organization = await this.prisma.organization.create({
            data: {
                name: dto.name,
                plan: dto.plan ?? 'free',
            },
        });
        await this.auditLogsService.create({
            organizationId: organization.id,
            actorUserId,
            entityType: 'organization',
            entityId: organization.id,
            action: 'organization.created',
            afterJson: organization,
        });
        return organization;
    }
    list() {
        return this.prisma.organization.findMany({
            orderBy: { createdAt: 'desc' },
        });
    }
    async addMember(organizationId, userId, role) {
        return this.prisma.organizationMember.upsert({
            where: {
                organizationId_userId: {
                    organizationId,
                    userId,
                },
            },
            update: { role },
            create: {
                organizationId,
                userId,
                role,
            },
        });
    }
    async addMemberByEmail(organizationId, dto, actorUserId) {
        const user = await this.prisma.user.findUnique({
            where: { email: dto.email },
        });
        if (!user) {
            throw new common_1.NotFoundException(`User with email ${dto.email} not found`);
        }
        const membership = await this.addMember(organizationId, user.id, dto.role);
        await this.auditLogsService.create({
            organizationId,
            actorUserId,
            entityType: 'organization_member',
            entityId: membership.id,
            action: 'organization.member_upserted',
            afterJson: membership,
        });
        return membership;
    }
};
exports.OrganizationsService = OrganizationsService;
exports.OrganizationsService = OrganizationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        audit_logs_service_1.AuditLogsService])
], OrganizationsService);
//# sourceMappingURL=organizations.service.js.map