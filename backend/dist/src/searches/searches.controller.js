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
exports.SearchesController = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const searches_service_1 = require("./searches.service");
const create_search_dto_1 = require("./dto/create-search.dto");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const roles_decorator_1 = require("../auth/roles.decorator");
let SearchesController = class SearchesController {
    searchesService;
    constructor(searchesService) {
        this.searchesService = searchesService;
    }
    create(projectId, dto, user) {
        return this.searchesService.create(projectId, dto, user?.id);
    }
    listByProject(projectId) {
        return this.searchesService.listByProject(projectId);
    }
};
exports.SearchesController = SearchesController;
__decorate([
    (0, roles_decorator_1.RequireOrgRoles)(client_1.MembershipRole.OWNER, client_1.MembershipRole.ADMIN, client_1.MembershipRole.RESEARCHER),
    (0, common_1.Post)('projects/:projectId/searches'),
    __param(0, (0, common_1.Param)('projectId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_search_dto_1.CreateSearchDto, Object]),
    __metadata("design:returntype", void 0)
], SearchesController.prototype, "create", null);
__decorate([
    (0, roles_decorator_1.RequireOrgRoles)(client_1.MembershipRole.OWNER, client_1.MembershipRole.ADMIN, client_1.MembershipRole.RESEARCHER, client_1.MembershipRole.REVIEWER, client_1.MembershipRole.SALES),
    (0, common_1.Get)('projects/:projectId/searches'),
    __param(0, (0, common_1.Param)('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SearchesController.prototype, "listByProject", null);
exports.SearchesController = SearchesController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [searches_service_1.SearchesService])
], SearchesController);
//# sourceMappingURL=searches.controller.js.map