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
exports.CrmExportsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const bullmq_1 = require("@nestjs/bullmq");
const bullmq_2 = require("bullmq");
const prisma_service_1 = require("../prisma/prisma.service");
const audit_logs_service_1 = require("../audit-logs/audit-logs.service");
let CrmExportsService = class CrmExportsService {
    prisma;
    auditLogsService;
    crmExportQueue;
    constructor(prisma, auditLogsService, crmExportQueue) {
        this.prisma = prisma;
        this.auditLogsService = auditLogsService;
        this.crmExportQueue = crmExportQueue;
    }
    async createBulk(dto, actorUserId) {
        const leads = await this.prisma.lead.findMany({
            where: { id: { in: dto.leadIds } },
            include: {
                project: {
                    select: { organizationId: true },
                },
            },
        });
        if (leads.length !== dto.leadIds.length) {
            throw new common_1.NotFoundException('One or more leads not found');
        }
        const exports = await this.prisma.$transaction(leads.map((lead) => this.prisma.crmExport.create({
            data: {
                leadId: lead.id,
                integration: dto.integration,
                payloadJson: {
                    companyName: lead.companyName,
                    email: lead.email,
                    phone: lead.phone,
                    website: lead.website,
                    city: lead.city,
                    country: lead.country,
                    trendMatched: lead.trendMatched,
                },
                status: client_1.CrmExportStatus.QUEUED,
            },
        })));
        if (this.crmExportQueue) {
            await Promise.all(exports.map((record) => this.crmExportQueue.add('push_crm_export', {
                crmExportId: record.id,
            })));
        }
        await this.auditLogsService.create({
            organizationId: leads[0].project.organizationId,
            actorUserId,
            entityType: 'crm_export',
            entityId: dto.integration,
            action: 'crm_export.bulk_queued',
            afterJson: { leadCount: leads.length, exportCount: exports.length },
        });
        return {
            integration: dto.integration,
            count: exports.length,
            items: exports,
        };
    }
};
exports.CrmExportsService = CrmExportsService;
exports.CrmExportsService = CrmExportsService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Optional)()),
    __param(2, (0, bullmq_1.InjectQueue)('crm_export')),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        audit_logs_service_1.AuditLogsService,
        bullmq_2.Queue])
], CrmExportsService);
//# sourceMappingURL=crm-exports.service.js.map