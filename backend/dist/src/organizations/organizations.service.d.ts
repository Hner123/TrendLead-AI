import { MembershipRole } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
import { AddMemberDto } from './dto/add-member.dto';
export declare class OrganizationsService {
    private readonly prisma;
    private readonly auditLogsService;
    constructor(prisma: PrismaService, auditLogsService: AuditLogsService);
    create(dto: CreateOrganizationDto, actorUserId?: string): Promise<{
        id: string;
        name: string;
        status: string;
        createdAt: Date;
        updatedAt: Date;
        plan: string;
    }>;
    list(): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        name: string;
        status: string;
        createdAt: Date;
        updatedAt: Date;
        plan: string;
    }[]>;
    addMember(organizationId: string, userId: string, role: MembershipRole): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        organizationId: string;
        userId: string;
        role: import("@prisma/client").$Enums.MembershipRole;
    }>;
    addMemberByEmail(organizationId: string, dto: AddMemberDto, actorUserId?: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        organizationId: string;
        userId: string;
        role: import("@prisma/client").$Enums.MembershipRole;
    }>;
}
