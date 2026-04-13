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
exports.CrmExportProcessor = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../../prisma/prisma.service");
let CrmExportProcessor = class CrmExportProcessor extends bullmq_1.WorkerHost {
    prisma;
    constructor(prisma) {
        super();
        this.prisma = prisma;
    }
    async process(job) {
        const { crmExportId } = job.data;
        await this.prisma.crmExport.update({
            where: { id: crmExportId },
            data: {
                status: client_1.CrmExportStatus.EXPORTED,
                exportedAt: new Date(),
                externalRecordId: `mock_${crmExportId}`,
            },
        });
    }
};
exports.CrmExportProcessor = CrmExportProcessor;
exports.CrmExportProcessor = CrmExportProcessor = __decorate([
    (0, bullmq_1.Processor)('crm_export'),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CrmExportProcessor);
//# sourceMappingURL=crm-export.processor.js.map