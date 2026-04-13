import { Module } from '@nestjs/common';
import { LeadReviewsController } from './lead-reviews.controller';
import { LeadReviewsService } from './lead-reviews.service';
import { AuditLogsModule } from '../audit-logs/audit-logs.module';

@Module({
  imports: [AuditLogsModule],
  controllers: [LeadReviewsController],
  providers: [LeadReviewsService],
})
export class LeadReviewsModule {}

