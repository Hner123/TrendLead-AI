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
exports.EnrichmentService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const bullmq_1 = require("@nestjs/bullmq");
const bullmq_2 = require("bullmq");
const prisma_service_1 = require("../prisma/prisma.service");
const audit_logs_service_1 = require("../audit-logs/audit-logs.service");
let EnrichmentService = class EnrichmentService {
    prisma;
    auditLogsService;
    enrichmentQueue;
    constructor(prisma, auditLogsService, enrichmentQueue) {
        this.prisma = prisma;
        this.auditLogsService = auditLogsService;
        this.enrichmentQueue = enrichmentQueue;
    }
    async run(leadId, dto, actorUserId) {
        const lead = await this.prisma.lead.findUnique({
            where: { id: leadId },
            include: {
                project: {
                    select: { organizationId: true },
                },
            },
        });
        if (!lead) {
            throw new common_1.NotFoundException('Lead not found');
        }
        const jobs = await this.prisma.$transaction(dto.jobTypes.map((jobType) => this.prisma.enrichmentJob.create({
            data: {
                leadId,
                jobType,
                status: client_1.EnrichmentStatus.QUEUED,
                inputJson: { leadId, jobType },
            },
        })));
        if (this.enrichmentQueue) {
            await Promise.all(jobs.map((job) => this.enrichmentQueue.add('run_enrichment', {
                enrichmentJobId: job.id,
            })));
        }
        await this.auditLogsService.create({
            organizationId: lead.project.organizationId,
            actorUserId,
            entityType: 'enrichment_job',
            entityId: leadId,
            action: 'enrichment.queued',
            afterJson: { count: jobs.length, jobTypes: dto.jobTypes },
        });
        return {
            leadId,
            status: 'queued',
            count: jobs.length,
            jobs,
        };
    }
};
exports.EnrichmentService = EnrichmentService;
exports.EnrichmentService = EnrichmentService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Optional)()),
    __param(2, (0, bullmq_1.InjectQueue)('enrichment')),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        audit_logs_service_1.AuditLogsService,
        bullmq_2.Queue])
], EnrichmentService);
//# sourceMappingURL=enrichment.service.js.map