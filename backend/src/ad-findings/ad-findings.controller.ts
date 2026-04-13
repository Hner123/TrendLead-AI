import { Body, Controller, Param, Post } from '@nestjs/common';
import { MembershipRole } from '@prisma/client';
import { AdFindingsService } from './ad-findings.service';
import { CreateAdFindingsBulkDto } from './dto/create-ad-finding.dto';
import { CurrentUser } from '../auth/current-user.decorator';
import type { AuthUser } from '../auth/types';
import { RequireOrgRoles } from '../auth/roles.decorator';

@Controller('searches/:searchId/ad-findings')
export class AdFindingsController {
  constructor(private readonly adFindingsService: AdFindingsService) {}

  @RequireOrgRoles(MembershipRole.OWNER, MembershipRole.ADMIN, MembershipRole.RESEARCHER)
  @Post('bulk')
  createBulk(
    @Param('searchId') searchId: string,
    @Body() dto: CreateAdFindingsBulkDto,
    @CurrentUser() user?: AuthUser,
  ) {
    return this.adFindingsService.createBulk(searchId, dto, user?.id);
  }
}

