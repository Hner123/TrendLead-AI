import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditLogsService } from '../audit-logs/audit-logs.service';

type ScoreBreakdown = {
  nicheMatch: number;
  trendMatch: number;
  recentAdActivity: number;
  offerClarity: number;
  websitePresent: number;
  contactMethod: number;
  localRelevance: number;
  businessMaturity: number;
  outreachPotential: number;
  gates: string[];
};

@Injectable()
export class LeadScoringService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogsService: AuditLogsService,
  ) {}

  async scoreLead(leadId: string, modelVersion = 'rules_v1') {
    const lead = await this.prisma.lead.findUnique({
      where: { id: leadId },
      include: {
        project: {
          select: { organizationId: true, targetNiche: true, targetGeo: true },
        },
      },
    });

    if (!lead) {
      throw new NotFoundException('Lead not found');
    }

    const breakdown: ScoreBreakdown = {
      nicheMatch: 0,
      trendMatch: 0,
      recentAdActivity: 0,
      offerClarity: 0,
      websitePresent: 0,
      contactMethod: 0,
      localRelevance: 0,
      businessMaturity: 0,
      outreachPotential: 0,
      gates: [],
    };

    if (lead.niche && lead.project.targetNiche) {
      breakdown.nicheMatch =
        lead.niche.toLowerCase().includes(lead.project.targetNiche.toLowerCase()) ||
        lead.project.targetNiche.toLowerCase().includes(lead.niche.toLowerCase())
          ? 20
          : 8;
    } else if (lead.niche) {
      breakdown.nicheMatch = 12;
    }

    breakdown.trendMatch = lead.trendMatched ? 15 : 0;
    breakdown.recentAdActivity = lead.adActivityDetected ? 15 : 0;
    breakdown.offerClarity = lead.adThemes ? 10 : 3;
    breakdown.websitePresent = lead.website ? 10 : 0;
    breakdown.contactMethod = lead.email || lead.phone ? 15 : 0;
    breakdown.localRelevance = lead.city || lead.country ? 5 : 0;
    breakdown.businessMaturity = lead.website && lead.phone ? 5 : 2;
    breakdown.outreachPotential =
      lead.qualificationStatus === 'RELEVANT' ? 5 : lead.qualificationStatus === 'MAYBE' ? 3 : 1;

    let total =
      breakdown.nicheMatch +
      breakdown.trendMatch +
      breakdown.recentAdActivity +
      breakdown.offerClarity +
      breakdown.websitePresent +
      breakdown.contactMethod +
      breakdown.localRelevance +
      breakdown.businessMaturity +
      breakdown.outreachPotential;

    if (!lead.companyName || lead.companyName.length < 2) {
      total = Math.min(total, 45);
      breakdown.gates.push('business_identity_low_confidence');
    }

    if (!lead.email && !lead.phone && !lead.contactPage) {
      total = Math.min(total, 60);
      breakdown.gates.push('no_contact_channel');
    }

    const score = await this.prisma.leadScore.create({
      data: {
        leadId,
        scoreTotal: total,
        scoreBreakdownJson: breakdown,
        modelVersion,
      },
    });

    await this.auditLogsService.create({
      organizationId: lead.project.organizationId,
      entityType: 'lead_score',
      entityId: score.id,
      action: 'lead.scored',
      afterJson: score,
    });

    return score;
  }
}

