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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const prisma_service_1 = require("../prisma/prisma.service");
let AuthService = class AuthService {
    configService;
    prisma;
    constructor(configService, prisma) {
        this.configService = configService;
        this.prisma = prisma;
    }
    parseBearerToken(authHeader) {
        if (!authHeader) {
            return null;
        }
        const [scheme, token] = authHeader.split(' ');
        if (scheme?.toLowerCase() !== 'bearer' || !token) {
            return null;
        }
        return token;
    }
    async verifyClerkToken(token) {
        const { createRemoteJWKSet, jwtVerify } = await import('jose');
        const jwksUrl = this.configService.get('CLERK_JWKS_URL');
        const issuer = this.configService.get('CLERK_ISSUER');
        const audience = this.configService.get('CLERK_AUDIENCE');
        if (!jwksUrl || !issuer) {
            throw new common_1.UnauthorizedException('Bearer auth is configured but Clerk JWKS environment variables are missing');
        }
        const JWKS = createRemoteJWKSet(new URL(jwksUrl));
        const { payload } = await jwtVerify(token, JWKS, {
            issuer,
            audience: audience ?? undefined,
        });
        return this.payloadToIdentity(payload);
    }
    payloadToIdentity(payload) {
        const sub = payload.sub;
        const email = payload.email ??
            payload.email_address;
        if (!sub || !email) {
            throw new common_1.UnauthorizedException('Token missing subject/email claims');
        }
        return {
            externalId: sub,
            email,
            name: payload.name ??
                payload['first_name'],
        };
    }
    async resolveDevIdentity(devUserHeader) {
        if (!devUserHeader) {
            throw new common_1.UnauthorizedException('Missing dev user header x-dev-user-id');
        }
        return {
            externalId: devUserHeader,
            email: `${devUserHeader}@trendlead.local`,
            name: devUserHeader,
        };
    }
    async authenticate({ authorization, devUserId, }) {
        const token = this.parseBearerToken(authorization);
        let identity;
        if (token) {
            identity = await this.verifyClerkToken(token);
        }
        else {
            identity = await this.resolveDevIdentity(devUserId);
        }
        const user = await this.prisma.user.upsert({
            where: { email: identity.email },
            update: {
                name: identity.name,
                clerkUserId: identity.externalId,
            },
            create: {
                email: identity.email,
                name: identity.name,
                clerkUserId: identity.externalId,
            },
        });
        return {
            id: user.id,
            email: user.email,
            name: user.name,
            clerkUserId: user.clerkUserId,
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService,
        prisma_service_1.PrismaService])
], AuthService);
//# sourceMappingURL=auth.service.js.map