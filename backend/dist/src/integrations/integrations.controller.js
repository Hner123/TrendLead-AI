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
exports.IntegrationsController = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const roles_decorator_1 = require("../auth/roles.decorator");
const cluster_keywords_dto_1 = require("./dto/cluster-keywords.dto");
const crm_test_export_dto_1 = require("./dto/crm-test-export.dto");
const meta_search_dto_1 = require("./dto/meta-search.dto");
const ai_service_1 = require("./ai.service");
const crm_adapter_service_1 = require("./crm-adapter.service");
const meta_service_1 = require("./meta.service");
let IntegrationsController = class IntegrationsController {
    metaService;
    crmAdapterService;
    aiService;
    constructor(metaService, crmAdapterService, aiService) {
        this.metaService = metaService;
        this.crmAdapterService = crmAdapterService;
        this.aiService = aiService;
    }
    searchAdLibrary(dto) {
        return this.metaService.searchAdLibrary(dto);
    }
    searchPages(dto) {
        return this.metaService.searchPublicPages(dto);
    }
    previewCrmExport(dto) {
        return this.crmAdapterService.previewExport(dto);
    }
    clusterKeywords(dto) {
        return this.aiService.clusterKeywords(dto.keywords);
    }
};
exports.IntegrationsController = IntegrationsController;
__decorate([
    (0, roles_decorator_1.RequireOrgRoles)(client_1.MembershipRole.OWNER, client_1.MembershipRole.ADMIN, client_1.MembershipRole.RESEARCHER),
    (0, common_1.Post)('meta/ad-library/search'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [meta_search_dto_1.MetaAdLibrarySearchDto]),
    __metadata("design:returntype", void 0)
], IntegrationsController.prototype, "searchAdLibrary", null);
__decorate([
    (0, roles_decorator_1.RequireOrgRoles)(client_1.MembershipRole.OWNER, client_1.MembershipRole.ADMIN, client_1.MembershipRole.RESEARCHER),
    (0, common_1.Post)('meta/pages/search'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [meta_search_dto_1.MetaPageSearchDto]),
    __metadata("design:returntype", void 0)
], IntegrationsController.prototype, "searchPages", null);
__decorate([
    (0, roles_decorator_1.RequireOrgRoles)(client_1.MembershipRole.OWNER, client_1.MembershipRole.ADMIN, client_1.MembershipRole.SALES),
    (0, common_1.Post)('crm/preview-export'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [crm_test_export_dto_1.CrmTestExportDto]),
    __metadata("design:returntype", void 0)
], IntegrationsController.prototype, "previewCrmExport", null);
__decorate([
    (0, roles_decorator_1.RequireOrgRoles)(client_1.MembershipRole.OWNER, client_1.MembershipRole.ADMIN, client_1.MembershipRole.RESEARCHER),
    (0, common_1.Post)('ai/cluster-keywords'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [cluster_keywords_dto_1.ClusterKeywordsDto]),
    __metadata("design:returntype", void 0)
], IntegrationsController.prototype, "clusterKeywords", null);
exports.IntegrationsController = IntegrationsController = __decorate([
    (0, common_1.Controller)('integrations'),
    __metadata("design:paramtypes", [meta_service_1.MetaService,
        crm_adapter_service_1.CrmAdapterService,
        ai_service_1.AiService])
], IntegrationsController);
//# sourceMappingURL=integrations.controller.js.map