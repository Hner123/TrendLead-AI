import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { HealthModule } from './health/health.module';
import { OrganizationsModule } from './organizations/organizations.module';
import { ProjectsModule } from './projects/projects.module';
import { SearchesModule } from './searches/searches.module';
import { AdFindingsModule } from './ad-findings/ad-findings.module';
import { PagesModule } from './pages/pages.module';
import { LeadsModule } from './leads/leads.module';
import { LeadReviewsModule } from './lead-reviews/lead-reviews.module';
import { LeadScoringModule } from './lead-scoring/lead-scoring.module';
import { CrmExportsModule } from './crm-exports/crm-exports.module';
import { AuditLogsModule } from './audit-logs/audit-logs.module';
import { QueuesModule } from './queues/queues.module';
import { EnrichmentModule } from './enrichment/enrichment.module';
import { OutreachModule } from './outreach/outreach.module';
import { AuthModule } from './auth/auth.module';
import { IntegrationsModule } from './integrations/integrations.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule,
    PrismaModule,
    HealthModule,
    OrganizationsModule,
    ProjectsModule,
    SearchesModule,
    AdFindingsModule,
    PagesModule,
    LeadsModule,
    LeadReviewsModule,
    LeadScoringModule,
    CrmExportsModule,
    AuditLogsModule,
    QueuesModule.register(),
    EnrichmentModule,
    OutreachModule,
    IntegrationsModule,
  ],
})
export class AppModule {}
