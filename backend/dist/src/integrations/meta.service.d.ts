import { ConfigService } from '@nestjs/config';
import { MetaAdLibrarySearchDto, MetaPageSearchDto } from './dto/meta-search.dto';
export declare class MetaService {
    private readonly configService;
    constructor(configService: ConfigService);
    searchAdLibrary(dto: MetaAdLibrarySearchDto): Promise<{
        mode: string;
        warning: string;
        items: {
            pageName: string;
            adCopy: string;
            ctaText: string;
            status: string;
            country: string;
        }[];
        message?: undefined;
    } | {
        mode: string;
        message: string;
        items: never[];
        warning?: undefined;
    }>;
    searchPublicPages(dto: MetaPageSearchDto): Promise<{
        mode: string;
        warning: string;
        items: {
            name: string;
            category: string;
            pageUrl: string;
        }[];
        message?: undefined;
    } | {
        mode: string;
        message: string;
        items: never[];
        warning?: undefined;
    }>;
}
