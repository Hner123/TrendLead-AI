import { ConfigService } from '@nestjs/config';
export declare class AiService {
    private readonly configService;
    private client;
    constructor(configService: ConfigService);
    clusterKeywords(keywords: string[]): Promise<{
        mode: string;
        clusters: {
            cluster: string;
            items: string[];
        }[];
        outputText?: undefined;
    } | {
        mode: string;
        outputText: string;
        clusters?: undefined;
    }>;
}
