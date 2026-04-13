import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OutreachService {
  constructor(private readonly prisma: PrismaService) {}

  async generateDraft(
    leadId: string,
    tone = 'consultative',
    channel = 'email',
  ) {
    const lead = await this.prisma.lead.findUnique({
      where: { id: leadId },
    });

    if (!lead) {
      throw new NotFoundException('Lead not found');
    }

    const painPoint =
      lead.niche === 'dental clinic'
        ? 'after-hours inquiry drop-off'
        : 'inconsistent lead follow-up and conversion';
    const serviceHypothesis =
      'AI-assisted lead response and qualification workflow to recover missed opportunities';
    const whyFit = `${lead.companyName} shows public marketing activity and appears to be actively seeking new customers.`;

    return {
      channel,
      tone,
      whyFit,
      painPoint,
      serviceHypothesis,
      firstMessage: `Hi ${lead.companyName} team, I noticed your recent campaign activity. We help businesses reduce missed inbound leads with an AI-assisted response workflow. Open to a quick 15-minute walkthrough?`,
      followUp: `Quick follow-up in case this is relevant: we usually find immediate gains by improving speed-to-lead and after-hours response coverage. Would next week work for a short chat?`,
      notesForSales: `Reference trend "${lead.trendMatched ?? 'n/a'}" and mention local context (${lead.city ?? 'unknown city'}).`,
    };
  }
}

