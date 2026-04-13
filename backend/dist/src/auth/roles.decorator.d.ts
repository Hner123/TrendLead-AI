import { MembershipRole } from '@prisma/client';
export declare const REQUIRED_ROLES_KEY = "required_roles";
export declare const RequireOrgRoles: (...roles: MembershipRole[]) => import("@nestjs/common").CustomDecorator<string>;
