import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

type CrmPayload = {
  leadIds: string[];
  integration: string;
};

@Injectable()
export class CrmAdapterService {
  constructor(private readonly prisma: PrismaService) {}

  async previewExport(payload: CrmPayload) {
    const leads = await this.prisma.lead.findMany({
      where: { id: { in: payload.leadIds } },
      select: {
        id: true,
        companyName: true,
        email: true,
        phone: true,
        website: true,
        city: true,
        country: true,
      },
    });

    const mapped = leads.map((lead) => ({
      externalObject: 'company',
      integration: payload.integration,
      fields: {
        name: lead.companyName,
        email: lead.email,
        phone: lead.phone,
        website: lead.website,
        city: lead.city,
        country: lead.country,
      },
    }));

    return {
      integration: payload.integration,
      count: mapped.length,
      mapped,
    };
  }
}

