import { Module } from '@nestjs/common';
import { IntegrationsController } from './integrations.controller';
import { MetaService } from './meta.service';
import { CrmAdapterService } from './crm-adapter.service';
import { AiService } from './ai.service';

@Module({
  controllers: [IntegrationsController],
  providers: [MetaService, CrmAdapterService, AiService],
})
export class IntegrationsModule {}

