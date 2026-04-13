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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnrichmentController = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const enrichment_service_1 = require("./enrichment.service");
const run_enrichment_dto_1 = require("./dto/run-enrichment.dto");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const roles_decorator_1 = require("../auth/roles.decorator");
let EnrichmentController = class EnrichmentController {
    enrichmentService;
    constructor(enrichmentService) {
        this.enrichmentService = enrichmentService;
    }
    run(leadId, dto, user) {
        return this.enrichmentService.run(leadId, dto, user?.id);
    }
};
exports.EnrichmentController = EnrichmentController;
__decorate([
    (0, roles_decorator_1.RequireOrgRoles)(client_1.MembershipRole.OWNER, client_1.MembershipRole.ADMIN, client_1.MembershipRole.RESEARCHER, client_1.MembershipRole.REVIEWER),
    (0, common_1.Post)('run'),
    __param(0, (0, common_1.Param)('leadId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, run_enrichment_dto_1.RunEnrichmentDto, Object]),
    __metadata("design:returntype", void 0)
], EnrichmentController.prototype, "run", null);
exports.EnrichmentController = EnrichmentController = __decorate([
    (0, common_1.Controller)('leads/:leadId/enrichment'),
    __metadata("design:paramtypes", [enrichment_service_1.EnrichmentService])
], EnrichmentController);
//# sourceMappingURL=enrichment.controller.js.map