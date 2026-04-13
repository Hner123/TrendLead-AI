import { Module } from '@nestjs/common';
import { CrmExportsController } from './crm-exports.controller';
import { CrmExportsService } from './crm-exports.service';
import { AuditLogsModule } from '../audit-logs/audit-logs.module';

@Module({
  imports: [AuditLogsModule],
  controllers: [CrmExportsController],
  providers: [CrmExportsService],
})
export class CrmExportsModule {}

