import { Module } from '@nestjs/common';
import { AdFindingsController } from './ad-findings.controller';
import { AdFindingsService } from './ad-findings.service';
import { AuditLogsModule } from '../audit-logs/audit-logs.module';

@Module({
  imports: [AuditLogsModule],
  controllers: [AdFindingsController],
  providers: [AdFindingsService],
})
export class AdFindingsModule {}

