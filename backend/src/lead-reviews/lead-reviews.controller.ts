import { Body, Controller, Param, Post } from '@nestjs/common';
import { MembershipRole } from '@prisma/client';
import { LeadReviewsService } from './lead-reviews.service';
import { CreateLeadReviewDto } from './dto/create-lead-review.dto';
import { CurrentUser } from '../auth/current-user.decorator';
import type { AuthUser } from '../auth/types';
import { RequireOrgRoles } from '../auth/roles.decorator';

@Controller('leads/:leadId/reviews')
export class LeadReviewsController {
  constructor(private readonly leadReviewsService: LeadReviewsService) {}

  @RequireOrgRoles(
    MembershipRole.OWNER,
    MembershipRole.ADMIN,
    MembershipRole.RESEARCHER,
    MembershipRole.REVIEWER,
  )
  @Post()
  create(
    @Param('leadId') leadId: string,
    @Body() dto: CreateLeadReviewDto,
    @CurrentUser() user?: AuthUser,
  ) {
    return this.leadReviewsService.create(leadId, dto, user?.id);
  }
}

