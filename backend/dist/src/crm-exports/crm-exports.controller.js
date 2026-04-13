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
exports.CrmExportsController = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const crm_exports_service_1 = require("./crm-exports.service");
const create_crm_export_dto_1 = require("./dto/create-crm-export.dto");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const roles_decorator_1 = require("../auth/roles.decorator");
let CrmExportsController = class CrmExportsController {
    crmExportsService;
    constructor(crmExportsService) {
        this.crmExportsService = crmExportsService;
    }
    createBulk(dto, user) {
        return this.crmExportsService.createBulk(dto, user?.id);
    }
};
exports.CrmExportsController = CrmExportsController;
__decorate([
    (0, roles_decorator_1.RequireOrgRoles)(client_1.MembershipRole.OWNER, client_1.MembershipRole.ADMIN, client_1.MembershipRole.SALES),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_crm_export_dto_1.CreateCrmExportDto, Object]),
    __metadata("design:returntype", void 0)
], CrmExportsController.prototype, "createBulk", null);
exports.CrmExportsController = CrmExportsController = __decorate([
    (0, common_1.Controller)('crm/exports'),
    __metadata("design:paramtypes", [crm_exports_service_1.CrmExportsService])
], CrmExportsController);
//# sourceMappingURL=crm-exports.controller.js.map