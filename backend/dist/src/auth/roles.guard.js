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
exports.RolesGuard = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const prisma_service_1 = require("../prisma/prisma.service");
const roles_decorator_1 = require("./roles.decorator");
const org_context_service_1 = require("./org-context.service");
let RolesGuard = class RolesGuard {
    reflector;
    prisma;
    orgContextService;
    constructor(reflector, prisma, orgContextService) {
        this.reflector = reflector;
        this.prisma = prisma;
        this.orgContextService = orgContextService;
    }
    async canActivate(context) {
        const requiredRoles = this.reflector.getAllAndOverride(roles_decorator_1.REQUIRED_ROLES_KEY, [
            context.getHandler(),
            context.getClass(),
        ]) ?? [];
        if (requiredRoles.length === 0) {
            return true;
        }
        const request = context.switchToHttp().getRequest();
        if (!request.user) {
            throw new common_1.ForbiddenException('Authenticated user not found on request');
        }
        const organizationId = await this.orgContextService.resolveOrganizationIdFromRequest(request.params ?? {});
        if (!organizationId) {
            throw new common_1.ForbiddenException('Could not resolve organization context for role check');
        }
        const membership = await this.prisma.organizationMember.findUnique({
            where: {
                organizationId_userId: {
                    organizationId,
                    userId: request.user.id,
                },
            },
            select: { role: true },
        });
        if (!membership || !requiredRoles.includes(membership.role)) {
            throw new common_1.ForbiddenException('Insufficient organization role');
        }
        request.membershipRole = membership.role;
        return true;
    }
};
exports.RolesGuard = RolesGuard;
exports.RolesGuard = RolesGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [core_1.Reflector,
        prisma_service_1.PrismaService,
        org_context_service_1.OrgContextService])
], RolesGuard);
//# sourceMappingURL=roles.guard.js.map