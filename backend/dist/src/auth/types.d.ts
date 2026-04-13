import { MembershipRole } from '@prisma/client';
import { Request } from 'express';
export type AuthUser = {
    id: string;
    email: string;
    name?: string | null;
    clerkUserId?: string | null;
};
export type RequestWithAuth = Request & {
    user?: AuthUser;
    membershipRole?: MembershipRole;
};
