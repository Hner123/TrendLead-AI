import { DynamicModule, Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { ConfigService } from '@nestjs/config';
import { EnrichmentProcessor } from './processors/enrichment.processor';
import { CrmExportProcessor } from './processors/crm-export.processor';
import { LeadScoringProcessor } from './processors/lead-scoring.processor';
import { LeadScoringModule } from '../lead-scoring/lead-scoring.module';

@Module({})
export class QueuesModule {
  static register(): DynamicModule {
    const queuesEnabled = process.env.QUEUES_ENABLED !== 'false';
    if (!queuesEnabled) {
      return {
        module: QueuesModule,
      };
    }

    const processorsEnabled =
      process.env.QUEUE_PROCESSORS_ENABLED !== 'false';

    return {
      module: QueuesModule,
      imports: [
        LeadScoringModule,
        BullModule.forRootAsync({
          inject: [ConfigService],
          useFactory: (configService: ConfigService) => ({
            connection: {
              host: configService.get<string>('REDIS_HOST', '127.0.0.1'),
              port: configService.get<number>('REDIS_PORT', 6379),
              password: configService.get<string>('REDIS_PASSWORD'),
            },
          }),
        }),
        BullModule.registerQueue(
          { name: 'trend_analysis' },
          { name: 'ad_ingestion' },
          { name: 'page_discovery' },
          { name: 'enrichment' },
          { name: 'lead_scoring' },
          { name: 'crm_export' },
          { name: 'audit_maintenance' },
        ),
      ],
      providers: processorsEnabled
        ? [EnrichmentProcessor, CrmExportProcessor, LeadScoringProcessor]
        : [],
      exports: [BullModule],
    };
  }
}
