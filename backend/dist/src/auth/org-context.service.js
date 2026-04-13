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
exports.OrgContextService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let OrgContextService = class OrgContextService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async resolveOrganizationIdFromRequest(params) {
        if (params.organizationId) {
            return params.organizationId;
        }
        if (params.projectId) {
            const project = await this.prisma.project.findUnique({
                where: { id: params.projectId },
                select: { organizationId: true },
            });
            return project?.organizationId ?? null;
        }
        if (params.searchId) {
            const search = await this.prisma.search.findUnique({
                where: { id: params.searchId },
                select: { project: { select: { organizationId: true } } },
            });
            return search?.project.organizationId ?? null;
        }
        if (params.leadId) {
            const lead = await this.prisma.lead.findUnique({
                where: { id: params.leadId },
                select: { project: { select: { organizationId: true } } },
            });
            return lead?.project.organizationId ?? null;
        }
        return null;
    }
};
exports.OrgContextService = OrgContextService;
exports.OrgContextService = OrgContextService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], OrgContextService);
//# sourceMappingURL=org-context.service.js.map