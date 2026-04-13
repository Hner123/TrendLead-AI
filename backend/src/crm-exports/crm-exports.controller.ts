import { Body, Controller, Post } from '@nestjs/common';
import { MembershipRole } from '@prisma/client';
import { CrmExportsService } from './crm-exports.service';
import { CreateCrmExportDto } from './dto/create-crm-export.dto';
import { CurrentUser } from '../auth/current-user.decorator';
import type { AuthUser } from '../auth/types';
import { RequireOrgRoles } from '../auth/roles.decorator';

@Controller('crm/exports')
export class CrmExportsController {
  constructor(private readonly crmExportsService: CrmExportsService) {}

  @RequireOrgRoles(MembershipRole.OWNER, MembershipRole.ADMIN, MembershipRole.SALES)
  @Post()
  createBulk(
    @Body() dto: CreateCrmExportDto,
    @CurrentUser() user?: AuthUser,
  ) {
    return this.crmExportsService.createBulk(dto, user?.id);
  }
}

