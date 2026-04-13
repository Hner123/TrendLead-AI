"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdFindingsModule = void 0;
const common_1 = require("@nestjs/common");
const ad_findings_controller_1 = require("./ad-findings.controller");
const ad_findings_service_1 = require("./ad-findings.service");
const audit_logs_module_1 = require("../audit-logs/audit-logs.module");
let AdFindingsModule = class AdFindingsModule {
};
exports.AdFindingsModule = AdFindingsModule;
exports.AdFindingsModule = AdFindingsModule = __decorate([
    (0, common_1.Module)({
        imports: [audit_logs_module_1.AuditLogsModule],
        controllers: [ad_findings_controller_1.AdFindingsController],
        providers: [ad_findings_service_1.AdFindingsService],
    })
], AdFindingsModule);
//# sourceMappingURL=ad-findings.module.js.map