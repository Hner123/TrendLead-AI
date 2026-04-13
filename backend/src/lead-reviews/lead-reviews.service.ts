import { Injectable, NotFoundException } from '@nestjs/common';
import {
  QualificationStatus,
  ReviewDecision,
} from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLeadReviewDto } from './dto/create-lead-review.dto';
import { AuditLogsService } from '../audit-logs/audit-logs.service';

const DECISION_TO_QUALIFICATION: Record<ReviewDecision, QualificationStatus> = {
  RELEVANT: QualificationStatus.RELEVANT,
  MAYBE: QualificationStatus.MAYBE,
  REJECT: QualificationStatus.REJECT,
  DUPLICATE: QualificationStatus.DUPLICATE,
  COMPETITOR: QualificationStatus.COMPETITOR,
  AGENCY: QualificationStatus.AGENCY,
  NOT_A_BUSINESS: QualificationStatus.NOT_A_BUSINESS,
  NO_CONTACT_METHOD: QualificationStatus.NO_CONTACT_METHOD,
  OUTSIDE_TARGET_NICHE: QualificationStatus.OUTSIDE_TARGET_NICHE,
};

@Injectable()
export class LeadReviewsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogsService: AuditLogsService,
  ) {}

  async create(leadId: string, dto: CreateLeadReviewDto, reviewerUserId?: string) {
    const lead = await this.prisma.lead.findUnique({
      where: { id: leadId },
      include: {
        project: {
          select: { organizationId: true },
        },
      },
    });

    if (!lead) {
      throw new NotFoundException('Lead not found');
    }

    const review = await this.prisma.$transaction(async (tx) => {
      const created = await tx.leadReview.create({
        data: {
          leadId,
          reviewerUserId,
          decision: dto.decision,
          reason: dto.reason,
          idealChannel: dto.idealChannel,
          outreachAngle: dto.outreachAngle,
          painPointGuess: dto.painPointGuess,
          offerFit: dto.offerFit,
          urgencyLevel: dto.urgencyLevel,
          notes: dto.notes,
        },
      });

      await tx.lead.update({
        where: { id: leadId },
        data: {
          qualificationStatus: DECISION_TO_QUALIFICATION[dto.decision],
          lastReviewedAt: new Date(),
        },
      });

      return created;
    });

    await this.auditLogsService.create({
      organizationId: lead.project.organizationId,
      actorUserId: reviewerUserId,
      entityType: 'lead_review',
      entityId: review.id,
      action: 'lead.reviewed',
      afterJson: review,
    });

    return review;
  }
}

