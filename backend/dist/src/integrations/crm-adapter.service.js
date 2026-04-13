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
exports.CrmAdapterService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let CrmAdapterService = class CrmAdapterService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async previewExport(payload) {
        const leads = await this.prisma.lead.findMany({
            where: { id: { in: payload.leadIds } },
            select: {
                id: true,
                companyName: true,
                email: true,
                phone: true,
                website: true,
                city: true,
                country: true,
            },
        });
        const mapped = leads.map((lead) => ({
            externalObject: 'company',
            integration: payload.integration,
            fields: {
                name: lead.companyName,
                email: lead.email,
                phone: lead.phone,
                website: lead.website,
                city: lead.city,
                country: lead.country,
            },
        }));
        return {
            integration: payload.integration,
            count: mapped.length,
            mapped,
        };
    }
};
exports.CrmAdapterService = CrmAdapterService;
exports.CrmAdapterService = CrmAdapterService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CrmAdapterService);
//# sourceMappingURL=crm-adapter.service.js.map