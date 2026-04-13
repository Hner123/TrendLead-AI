import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { MembershipRole } from '@prisma/client';
import { SearchesService } from './searches.service';
import { CreateSearchDto } from './dto/create-search.dto';
import { CurrentUser } from '../auth/current-user.decorator';
import type { AuthUser } from '../auth/types';
import { RequireOrgRoles } from '../auth/roles.decorator';

@Controller()
export class SearchesController {
  constructor(private readonly searchesService: SearchesService) {}

  @RequireOrgRoles(MembershipRole.OWNER, MembershipRole.ADMIN, MembershipRole.RESEARCHER)
  @Post('projects/:projectId/searches')
  create(
    @Param('projectId') projectId: string,
    @Body() dto: CreateSearchDto,
    @CurrentUser() user?: AuthUser,
  ) {
    return this.searchesService.create(projectId, dto, user?.id);
  }

  @RequireOrgRoles(
    MembershipRole.OWNER,
    MembershipRole.ADMIN,
    MembershipRole.RESEARCHER,
    MembershipRole.REVIEWER,
    MembershipRole.SALES,
  )
  @Get('projects/:projectId/searches')
  listByProject(@Param('projectId') projectId: string) {
    return this.searchesService.listByProject(projectId);
  }
}

