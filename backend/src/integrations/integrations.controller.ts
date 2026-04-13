import { Body, Controller, Post } from '@nestjs/common';
import { MembershipRole } from '@prisma/client';
import { RequireOrgRoles } from '../auth/roles.decorator';
import { ClusterKeywordsDto } from './dto/cluster-keywords.dto';
import { CrmTestExportDto } from './dto/crm-test-export.dto';
import { MetaAdLibrarySearchDto, MetaPageSearchDto } from './dto/meta-search.dto';
import { AiService } from './ai.service';
import { CrmAdapterService } from './crm-adapter.service';
import { MetaService } from './meta.service';

@Controller('integrations')
export class IntegrationsController {
  constructor(
    private readonly metaService: MetaService,
    private readonly crmAdapterService: CrmAdapterService,
    private readonly aiService: AiService,
  ) {}

  @RequireOrgRoles(
    MembershipRole.OWNER,
    MembershipRole.ADMIN,
    MembershipRole.RESEARCHER,
  )
  @Post('meta/ad-library/search')
  searchAdLibrary(@Body() dto: MetaAdLibrarySearchDto) {
    return this.metaService.searchAdLibrary(dto);
  }

  @RequireOrgRoles(
    MembershipRole.OWNER,
    MembershipRole.ADMIN,
    MembershipRole.RESEARCHER,
  )
  @Post('meta/pages/search')
  searchPages(@Body() dto: MetaPageSearchDto) {
    return this.metaService.searchPublicPages(dto);
  }

  @RequireOrgRoles(MembershipRole.OWNER, MembershipRole.ADMIN, MembershipRole.SALES)
  @Post('crm/preview-export')
  previewCrmExport(@Body() dto: CrmTestExportDto) {
    return this.crmAdapterService.previewExport(dto);
  }

  @RequireOrgRoles(
    MembershipRole.OWNER,
    MembershipRole.ADMIN,
    MembershipRole.RESEARCHER,
  )
  @Post('ai/cluster-keywords')
  clusterKeywords(@Body() dto: ClusterKeywordsDto) {
    return this.aiService.clusterKeywords(dto.keywords);
  }
}

