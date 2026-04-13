"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnrichmentModule = void 0;
const common_1 = require("@nestjs/common");
const enrichment_controller_1 = require("./enrichment.controller");
const enrichment_service_1 = require("./enrichment.service");
const audit_logs_module_1 = require("../audit-logs/audit-logs.module");
let EnrichmentModule = class EnrichmentModule {
};
exports.EnrichmentModule = EnrichmentModule;
exports.EnrichmentModule = EnrichmentModule = __decorate([
    (0, common_1.Module)({
        imports: [audit_logs_module_1.AuditLogsModule],
        controllers: [enrichment_controller_1.EnrichmentController],
        providers: [enrichment_service_1.EnrichmentService],
    })
], EnrichmentModule);
//# sourceMappingURL=enrichment.module.js.map