import { Body, Controller, Param, Post } from '@nestjs/common';
import { MembershipRole } from '@prisma/client';
import { OutreachService } from './outreach.service';
import { GenerateOutreachDraftDto } from './dto/generate-outreach-draft.dto';
import { RequireOrgRoles } from '../auth/roles.decorator';

@Controller('leads/:leadId/outreach-draft')
export class OutreachController {
  constructor(private readonly outreachService: OutreachService) {}

  @RequireOrgRoles(
    MembershipRole.OWNER,
    MembershipRole.ADMIN,
    MembershipRole.REVIEWER,
    MembershipRole.SALES,
  )
  @Post()
  generate(
    @Param('leadId') leadId: string,
    @Body() dto: GenerateOutreachDraftDto,
  ) {
    return this.outreachService.generateDraft(
      leadId,
      dto.tone ?? 'consultative',
      dto.channel ?? 'email',
    );
  }
}
