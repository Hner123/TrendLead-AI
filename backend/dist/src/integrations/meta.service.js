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
exports.MetaService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
let MetaService = class MetaService {
    configService;
    constructor(configService) {
        this.configService = configService;
    }
    async searchAdLibrary(dto) {
        const accessToken = this.configService.get('META_ACCESS_TOKEN');
        if (!accessToken) {
            return {
                mode: 'mock',
                warning: 'META_ACCESS_TOKEN is not configured. Returning mock response for local development.',
                items: [
                    {
                        pageName: 'Demo Fitness Cebu',
                        adCopy: `Sample ad for "${dto.keyword}"`,
                        ctaText: 'Learn More',
                        status: 'active',
                        country: dto.country ?? 'N/A',
                    },
                ],
            };
        }
        return {
            mode: 'configured',
            message: 'Meta integration token is configured. Implement approved endpoint mapping for your granted app permissions.',
            items: [],
        };
    }
    async searchPublicPages(dto) {
        const accessToken = this.configService.get('META_ACCESS_TOKEN');
        if (!accessToken) {
            return {
                mode: 'mock',
                warning: 'META_ACCESS_TOKEN is not configured. Returning mock public pages for local development.',
                items: [
                    {
                        name: `Demo Page: ${dto.query}`,
                        category: 'Local Business',
                        pageUrl: 'https://facebook.com/example',
                    },
                ],
            };
        }
        return {
            mode: 'configured',
            message: 'Meta token configured. Add field-level calls according to approved Graph API scopes.',
            items: [],
        };
    }
};
exports.MetaService = MetaService;
exports.MetaService = MetaService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], MetaService);
//# sourceMappingURL=meta.service.js.map