import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OrgContextService {
  constructor(private readonly prisma: PrismaService) {}

  async resolveOrganizationIdFromRequest(
    params: Record<string, string | undefined>,
  ): Promise<string | null> {
    if (params.organizationId) {
      return params.organizationId;
    }

    if (params.projectId) {
      const project = await this.prisma.project.findUnique({
        where: { id: params.projectId },
        select: { organizationId: true },
      });
      return project?.organizationId ?? null;
    }

    if (params.searchId) {
      const search = await this.prisma.search.findUnique({
        where: { id: params.searchId },
        select: { project: { select: { organizationId: true } } },
      });
      return search?.project.organizationId ?? null;
    }

    if (params.leadId) {
      const lead = await this.prisma.lead.findUnique({
        where: { id: params.leadId },
        select: { project: { select: { organizationId: true } } },
      });
      return lead?.project.organizationId ?? null;
    }

    return null;
  }
}

