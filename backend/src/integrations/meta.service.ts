import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MetaAdLibrarySearchDto, MetaPageSearchDto } from './dto/meta-search.dto';

@Injectable()
export class MetaService {
  constructor(private readonly configService: ConfigService) {}

  async searchAdLibrary(dto: MetaAdLibrarySearchDto) {
    const accessToken = this.configService.get<string>('META_ACCESS_TOKEN');
    if (!accessToken) {
      return {
        mode: 'mock',
        warning:
          'META_ACCESS_TOKEN is not configured. Returning mock response for local development.',
        items: [
          {
            pageName: 'Demo Fitness Cebu',
            adCopy: `Sample ad for "${dto.keyword}"`,
            ctaText: 'Learn More',
            status: 'active',
            country: dto.country ?? 'N/A',
          },
        ],
      };
    }

    return {
      mode: 'configured',
      message:
        'Meta integration token is configured. Implement approved endpoint mapping for your granted app permissions.',
      items: [],
    };
  }

  async searchPublicPages(dto: MetaPageSearchDto) {
    const accessToken = this.configService.get<string>('META_ACCESS_TOKEN');
    if (!accessToken) {
      return {
        mode: 'mock',
        warning:
          'META_ACCESS_TOKEN is not configured. Returning mock public pages for local development.',
        items: [
          {
            name: `Demo Page: ${dto.query}`,
            category: 'Local Business',
            pageUrl: 'https://facebook.com/example',
          },
        ],
      };
    }

    return {
      mode: 'configured',
      message:
        'Meta token configured. Add field-level calls according to approved Graph API scopes.',
      items: [],
    };
  }
}

