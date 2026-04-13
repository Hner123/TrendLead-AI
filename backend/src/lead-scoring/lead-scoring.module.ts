import { Module } from '@nestjs/common';
import { LeadScoringController } from './lead-scoring.controller';
import { LeadScoringService } from './lead-scoring.service';
import { AuditLogsModule } from '../audit-logs/audit-logs.module';

@Module({
  imports: [AuditLogsModule],
  controllers: [LeadScoringController],
  providers: [LeadScoringService],
})
export class LeadScoringModule {}

