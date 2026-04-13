import { Body, Controller, Param, Post } from '@nestjs/common';
import { MembershipRole } from '@prisma/client';
import { EnrichmentService } from './enrichment.service';
import { RunEnrichmentDto } from './dto/run-enrichment.dto';
import { CurrentUser } from '../auth/current-user.decorator';
import type { AuthUser } from '../auth/types';
import { RequireOrgRoles } from '../auth/roles.decorator';

@Controller('leads/:leadId/enrichment')
export class EnrichmentController {
  constructor(private readonly enrichmentService: EnrichmentService) {}

  @RequireOrgRoles(
    MembershipRole.OWNER,
    MembershipRole.ADMIN,
    MembershipRole.RESEARCHER,
    MembershipRole.REVIEWER,
  )
  @Post('run')
  run(
    @Param('leadId') leadId: string,
    @Body() dto: RunEnrichmentDto,
    @CurrentUser() user?: AuthUser,
  ) {
    return this.enrichmentService.run(leadId, dto, user?.id);
  }
}

