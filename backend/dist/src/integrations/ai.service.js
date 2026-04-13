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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const openai_1 = __importDefault(require("openai"));
let AiService = class AiService {
    configService;
    client = null;
    constructor(configService) {
        this.configService = configService;
        const apiKey = this.configService.get('OPENAI_API_KEY');
        if (apiKey) {
            this.client = new openai_1.default({ apiKey });
        }
    }
    async clusterKeywords(keywords) {
        if (!this.client) {
            const groups = {};
            for (const keyword of keywords) {
                const cluster = keyword.toLowerCase().includes('promo')
                    ? 'offer'
                    : keyword.toLowerCase().includes('ai')
                        ? 'ai'
                        : 'general';
                groups[cluster] = groups[cluster] ?? [];
                groups[cluster].push(keyword);
            }
            return {
                mode: 'rules_fallback',
                clusters: Object.entries(groups).map(([cluster, items]) => ({
                    cluster,
                    items,
                })),
            };
        }
        const prompt = `Cluster the following keywords into concise intent groups and return strict JSON array with cluster and items fields: ${JSON.stringify(keywords)}`;
        const response = await this.client.responses.create({
            model: 'gpt-5-mini',
            input: prompt,
        });
        return {
            mode: 'openai',
            outputText: response.output_text,
        };
    }
};
exports.AiService = AiService;
exports.AiService = AiService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], AiService);
//# sourceMappingURL=ai.service.js.map