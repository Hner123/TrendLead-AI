import { ClusterKeywordsDto } from './dto/cluster-keywords.dto';
import { CrmTestExportDto } from './dto/crm-test-export.dto';
import { MetaAdLibrarySearchDto, MetaPageSearchDto } from './dto/meta-search.dto';
import { AiService } from './ai.service';
import { CrmAdapterService } from './crm-adapter.service';
import { MetaService } from './meta.service';
export declare class IntegrationsController {
    private readonly metaService;
    private readonly crmAdapterService;
    private readonly aiService;
    constructor(metaService: MetaService, crmAdapterService: CrmAdapterService, aiService: AiService);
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
    searchPages(dto: MetaPageSearchDto): Promise<{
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
    previewCrmExport(dto: CrmTestExportDto): Promise<{
        integration: string;
        count: number;
        mapped: {
            externalObject: string;
            integration: string;
            fields: {
                name: string;
                email: string | null;
                phone: string | null;
                website: string | null;
                city: string | null;
                country: string | null;
            };
        }[];
    }>;
    clusterKeywords(dto: ClusterKeywordsDto): Promise<{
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
