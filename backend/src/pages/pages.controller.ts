import { Body, Controller, Param, Post } from '@nestjs/common';
import { MembershipRole } from '@prisma/client';
import { PagesService } from './pages.service';
import { CreatePagesBulkDto } from './dto/create-page.dto';
import { CurrentUser } from '../auth/current-user.decorator';
import type { AuthUser } from '../auth/types';
import { RequireOrgRoles } from '../auth/roles.decorator';

@Controller('projects/:projectId/pages')
export class PagesController {
  constructor(private readonly pagesService: PagesService) {}

  @RequireOrgRoles(MembershipRole.OWNER, MembershipRole.ADMIN, MembershipRole.RESEARCHER)
  @Post('bulk')
  createBulk(
    @Param('projectId') projectId: string,
    @Body() dto: CreatePagesBulkDto,
    @CurrentUser() user?: AuthUser,
  ) {
    return this.pagesService.createBulk(projectId, dto, user?.id);
  }
}

