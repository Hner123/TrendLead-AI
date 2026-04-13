import { CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PrismaService } from '../prisma/prisma.service';
import { OrgContextService } from './org-context.service';
export declare class RolesGuard implements CanActivate {
    private readonly reflector;
    private readonly prisma;
    private readonly orgContextService;
    constructor(reflector: Reflector, prisma: PrismaService, orgContextService: OrgContextService);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
