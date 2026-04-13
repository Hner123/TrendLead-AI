import { OrganizationsService } from './organizations.service';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import type { AuthUser } from '../auth/types';
import { AddMemberDto } from './dto/add-member.dto';
export declare class OrganizationsController {
    private readonly organizationsService;
    constructor(organizationsService: OrganizationsService);
    create(dto: CreateOrganizationDto, user?: AuthUser): Promise<{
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
    addMember(organizationId: string, dto: AddMemberDto, user?: AuthUser): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        organizationId: string;
        userId: string;
        role: import("@prisma/client").$Enums.MembershipRole;
    }>;
}
