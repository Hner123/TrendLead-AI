import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';

@Injectable()
export class AiService {
  private client: OpenAI | null = null;

  constructor(private readonly configService: ConfigService) {
    const apiKey = this.configService.get<string>('OPENAI_API_KEY');
    if (apiKey) {
      this.client = new OpenAI({ apiKey });
    }
  }

  async clusterKeywords(keywords: string[]) {
    if (!this.client) {
      const groups: Record<string, string[]> = {};
      for (const keyword of keywords) {
        const cluster = keyword.toLowerCase().includes('promo')
          ? 'offer'
          : keyword.toLowerCase().includes('ai')
            ? 'ai'
            : 'general';
        groups[cluster] = groups[cluster] ?? [];
        groups[cluster].push(keyword);
      }
      return {
        mode: 'rules_fallback',
        clusters: Object.entries(groups).map(([cluster, items]) => ({
          cluster,
          items,
        })),
      };
    }

    const prompt = `Cluster the following keywords into concise intent groups and return strict JSON array with cluster and items fields: ${JSON.stringify(
      keywords,
    )}`;

    const response = await this.client.responses.create({
      model: 'gpt-5-mini',
      input: prompt,
    });

    return {
      mode: 'openai',
      outputText: response.output_text,
    };
  }
}
