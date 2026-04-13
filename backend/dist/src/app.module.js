"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const prisma_module_1 = require("./prisma/prisma.module");
const health_module_1 = require("./health/health.module");
const organizations_module_1 = require("./organizations/organizations.module");
const projects_module_1 = require("./projects/projects.module");
const searches_module_1 = require("./searches/searches.module");
const ad_findings_module_1 = require("./ad-findings/ad-findings.module");
const pages_module_1 = require("./pages/pages.module");
const leads_module_1 = require("./leads/leads.module");
const lead_reviews_module_1 = require("./lead-reviews/lead-reviews.module");
const lead_scoring_module_1 = require("./lead-scoring/lead-scoring.module");
const crm_exports_module_1 = require("./crm-exports/crm-exports.module");
const audit_logs_module_1 = require("./audit-logs/audit-logs.module");
const queues_module_1 = require("./queues/queues.module");
const enrichment_module_1 = require("./enrichment/enrichment.module");
const outreach_module_1 = require("./outreach/outreach.module");
const auth_module_1 = require("./auth/auth.module");
const integrations_module_1 = require("./integrations/integrations.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            auth_module_1.AuthModule,
            prisma_module_1.PrismaModule,
            health_module_1.HealthModule,
            organizations_module_1.OrganizationsModule,
            projects_module_1.ProjectsModule,
            searches_module_1.SearchesModule,
            ad_findings_module_1.AdFindingsModule,
            pages_module_1.PagesModule,
            leads_module_1.LeadsModule,
            lead_reviews_module_1.LeadReviewsModule,
            lead_scoring_module_1.LeadScoringModule,
            crm_exports_module_1.CrmExportsModule,
            audit_logs_module_1.AuditLogsModule,
            queues_module_1.QueuesModule.register(),
            enrichment_module_1.EnrichmentModule,
            outreach_module_1.OutreachModule,
            integrations_module_1.IntegrationsModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map