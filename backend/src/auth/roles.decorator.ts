import { SetMetadata } from '@nestjs/common';
import { MembershipRole } from '@prisma/client';

export const REQUIRED_ROLES_KEY = 'required_roles';
export const RequireOrgRoles = (...roles: MembershipRole[]) =>
  SetMetadata(REQUIRED_ROLES_KEY, roles);

