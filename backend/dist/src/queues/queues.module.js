"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var QueuesModule_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.QueuesModule = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const config_1 = require("@nestjs/config");
const enrichment_processor_1 = require("./processors/enrichment.processor");
const crm_export_processor_1 = require("./processors/crm-export.processor");
const lead_scoring_processor_1 = require("./processors/lead-scoring.processor");
const lead_scoring_module_1 = require("../lead-scoring/lead-scoring.module");
let QueuesModule = QueuesModule_1 = class QueuesModule {
    static register() {
        const queuesEnabled = process.env.QUEUES_ENABLED !== 'false';
        if (!queuesEnabled) {
            return {
                module: QueuesModule_1,
            };
        }
        const processorsEnabled = process.env.QUEUE_PROCESSORS_ENABLED !== 'false';
        return {
            module: QueuesModule_1,
            imports: [
                lead_scoring_module_1.LeadScoringModule,
                bullmq_1.BullModule.forRootAsync({
                    inject: [config_1.ConfigService],
                    useFactory: (configService) => ({
                        connection: {
                            host: configService.get('REDIS_HOST', '127.0.0.1'),
                            port: configService.get('REDIS_PORT', 6379),
                            password: configService.get('REDIS_PASSWORD'),
                        },
                    }),
                }),
                bullmq_1.BullModule.registerQueue({ name: 'trend_analysis' }, { name: 'ad_ingestion' }, { name: 'page_discovery' }, { name: 'enrichment' }, { name: 'lead_scoring' }, { name: 'crm_export' }, { name: 'audit_maintenance' }),
            ],
            providers: processorsEnabled
                ? [enrichment_processor_1.EnrichmentProcessor, crm_export_processor_1.CrmExportProcessor, lead_scoring_processor_1.LeadScoringProcessor]
                : [],
            exports: [bullmq_1.BullModule],
        };
    }
};
exports.QueuesModule = QueuesModule;
exports.QueuesModule = QueuesModule = QueuesModule_1 = __decorate([
    (0, common_1.Module)({})
], QueuesModule);
//# sourceMappingURL=queues.module.js.map