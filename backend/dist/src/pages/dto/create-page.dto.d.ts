declare class PageItemDto {
    externalPageId?: string;
    name: string;
    category?: string;
    description?: string;
    website?: string;
    phone?: string;
    email?: string;
    city?: string;
    country?: string;
    pageUrl?: string;
    metadataJson?: Record<string, unknown>;
}
export declare class CreatePagesBulkDto {
    items: PageItemDto[];
}
export {};
