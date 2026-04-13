import { Body, Controller, Param, Post } from '@nestjs/common';
import { MembershipRole } from '@prisma/client';
import { LeadScoringService } from './lead-scoring.service';
import { ScoreLeadDto } from './dto/score-lead.dto';
import { RequireOrgRoles } from '../auth/roles.decorator';

@Controller('leads/:leadId/score')
export class LeadScoringController {
  constructor(private readonly leadScoringService: LeadScoringService) {}

  @RequireOrgRoles(
    MembershipRole.OWNER,
    MembershipRole.ADMIN,
    MembershipRole.RESEARCHER,
    MembershipRole.REVIEWER,
  )
  @Post()
  score(@Param('leadId') leadId: string, @Body() dto: ScoreLeadDto) {
    return this.leadScoringService.scoreLead(leadId, dto.modelVersion ?? 'rules_v1');
  }
}
