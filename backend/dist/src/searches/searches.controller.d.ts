import { SearchesService } from './searches.service';
import { CreateSearchDto } from './dto/create-search.dto';
import type { AuthUser } from '../auth/types';
export declare class SearchesController {
    private readonly searchesService;
    constructor(searchesService: SearchesService);
    create(projectId: string, dto: CreateSearchDto, user?: AuthUser): Promise<{
        trendQueries: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            searchId: string;
            inputType: string;
            inputValue: string;
        }[];
    } & {
        query: string;
        id: string;
        status: import("@prisma/client").$Enums.SearchStatus;
        createdAt: Date;
        updatedAt: Date;
        country: string | null;
        city: string | null;
        projectId: string;
        language: string | null;
    }>;
    listByProject(projectId: string): Promise<({
        trendQueries: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            searchId: string;
            inputType: string;
            inputValue: string;
        }[];
    } & {
        query: string;
        id: string;
        status: import("@prisma/client").$Enums.SearchStatus;
        createdAt: Date;
        updatedAt: Date;
        country: string | null;
        city: string | null;
        projectId: string;
        language: string | null;
    })[]>;
}
