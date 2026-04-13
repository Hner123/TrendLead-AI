import { PagesService } from './pages.service';
import { CreatePagesBulkDto } from './dto/create-page.dto';
import type { AuthUser } from '../auth/types';
export declare class PagesController {
    private readonly pagesService;
    constructor(pagesService: PagesService);
    createBulk(projectId: string, dto: CreatePagesBulkDto, user?: AuthUser): Promise<{
        count: number;
        items: unknown[];
    }>;
}
