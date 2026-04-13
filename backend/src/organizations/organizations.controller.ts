import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { MembershipRole } from '@prisma/client';
import { OrganizationsService } from './organizations.service';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { CurrentUser } from '../auth/current-user.decorator';
import type { AuthUser } from '../auth/types';
import { PublicRoute } from '../auth/public.decorator';
import { AddMemberDto } from './dto/add-member.dto';
import { RequireOrgRoles } from '../auth/roles.decorator';

@Controller('organizations')
export class OrganizationsController {
  constructor(private readonly organizationsService: OrganizationsService) {}

  @PublicRoute()
  @Post()
  async create(@Body() dto: CreateOrganizationDto, @CurrentUser() user?: AuthUser) {
    const organization = await this.organizationsService.create(dto, user?.id);
    if (user) {
      await this.organizationsService.addMember(
        organization.id,
        user.id,
        MembershipRole.OWNER,
      );
    }
    return organization;
  }

  @Get()
  list() {
    return this.organizationsService.list();
  }

  @RequireOrgRoles(MembershipRole.OWNER, MembershipRole.ADMIN)
  @Post(':organizationId/members')
  addMember(
    @Param('organizationId') organizationId: string,
    @Body() dto: AddMemberDto,
    @CurrentUser() user?: AuthUser,
  ) {
    return this.organizationsService.addMemberByEmail(organizationId, dto, user?.id);
  }
}

