import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { MembershipRole } from '@prisma/client';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { CurrentUser } from '../auth/current-user.decorator';
import type { AuthUser } from '../auth/types';
import { RequireOrgRoles } from '../auth/roles.decorator';

@Controller()
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @RequireOrgRoles(MembershipRole.OWNER, MembershipRole.ADMIN)
  @Post('organizations/:organizationId/projects')
  create(
    @Param('organizationId') organizationId: string,
    @Body() dto: CreateProjectDto,
    @CurrentUser() user?: AuthUser,
  ) {
    return this.projectsService.create(organizationId, dto, user?.id);
  }

  @RequireOrgRoles(
    MembershipRole.OWNER,
    MembershipRole.ADMIN,
    MembershipRole.RESEARCHER,
    MembershipRole.REVIEWER,
    MembershipRole.SALES,
  )
  @Get('organizations/:organizationId/projects')
  listByOrganization(@Param('organizationId') organizationId: string) {
    return this.projectsService.listByOrganization(organizationId);
  }
}

