declare class AdFindingItemDto {
    sourceRef?: string;
    pageName: string;
    adCopy?: string;
    ctaText?: string;
    landingUrl?: string;
    platforms?: string[];
    adStatus?: string;
    country?: string;
    creativeThemes?: string[];
    collectedMethod: string;
}
export declare class CreateAdFindingsBulkDto {
    items: AdFindingItemDto[];
}
export {};
