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
exports.LeadScoringProcessor = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const lead_scoring_service_1 = require("../../lead-scoring/lead-scoring.service");
let LeadScoringProcessor = class LeadScoringProcessor extends bullmq_1.WorkerHost {
    leadScoringService;
    constructor(leadScoringService) {
        super();
        this.leadScoringService = leadScoringService;
    }
    async process(job) {
        await this.leadScoringService.scoreLead(job.data.leadId, job.data.modelVersion ?? 'rules_v1');
    }
};
exports.LeadScoringProcessor = LeadScoringProcessor;
exports.LeadScoringProcessor = LeadScoringProcessor = __decorate([
    (0, bullmq_1.Processor)('lead_scoring'),
    __metadata("design:paramtypes", [lead_scoring_service_1.LeadScoringService])
], LeadScoringProcessor);
//# sourceMappingURL=lead-scoring.processor.js.map