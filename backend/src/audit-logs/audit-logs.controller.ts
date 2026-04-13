import { Controller, Get, Param, Query } from '@nestjs/common';
import { MembershipRole } from '@prisma/client';
import { AuditLogsService } from './audit-logs.service';
import { RequireOrgRoles } from '../auth/roles.decorator';

@Controller('organizations/:organizationId/audit-logs')
export class AuditLogsController {
  constructor(private readonly auditLogsService: AuditLogsService) {}

  @RequireOrgRoles(MembershipRole.OWNER, MembershipRole.ADMIN)
  @Get()
  listByOrganization(
    @Param('organizationId') organizationId: string,
    @Query('limit') limit?: string,
  ) {
    const parsedLimit = limit ? Number(limit) : 50;
    return this.auditLogsService.listByOrganization(
      organizationId,
      Number.isFinite(parsedLimit) ? parsedLimit : 50,
    );
  }
}
