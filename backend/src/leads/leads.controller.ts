import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { MembershipRole } from '@prisma/client';
import { LeadsService } from './leads.service';
import { CreateLeadDto } from './dto/create-lead.dto';
import { CurrentUser } from '../auth/current-user.decorator';
import type { AuthUser } from '../auth/types';
import { RequireOrgRoles } from '../auth/roles.decorator';

@Controller()
export class LeadsController {
  constructor(private readonly leadsService: LeadsService) {}

  @RequireOrgRoles(MembershipRole.OWNER, MembershipRole.ADMIN, MembershipRole.RESEARCHER)
  @Post('projects/:projectId/leads')
  create(
    @Param('projectId') projectId: string,
    @Body() dto: CreateLeadDto,
    @CurrentUser() user?: AuthUser,
  ) {
    return this.leadsService.create(projectId, dto, user?.id);
  }

  @RequireOrgRoles(
    MembershipRole.OWNER,
    MembershipRole.ADMIN,
    MembershipRole.RESEARCHER,
    MembershipRole.REVIEWER,
    MembershipRole.SALES,
  )
  @Get('projects/:projectId/leads')
  listByProject(@Param('projectId') projectId: string) {
    return this.leadsService.listByProject(projectId);
  }

  @RequireOrgRoles(
    MembershipRole.OWNER,
    MembershipRole.ADMIN,
    MembershipRole.RESEARCHER,
    MembershipRole.REVIEWER,
    MembershipRole.SALES,
  )
  @Get('leads/:leadId')
  getById(@Param('leadId') leadId: string) {
    return this.leadsService.getById(leadId);
  }
}

