import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project.dto';
import type { AuthUser } from '../auth/types';
export declare class ProjectsController {
    private readonly projectsService;
    constructor(projectsService: ProjectsService);
    create(organizationId: string, dto: CreateProjectDto, user?: AuthUser): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        organizationId: string;
        targetNiche: string | null;
        targetGeo: import("@prisma/client/runtime/library").JsonValue | null;
    }>;
    listByOrganization(organizationId: string): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        organizationId: string;
        targetNiche: string | null;
        targetGeo: import("@prisma/client/runtime/library").JsonValue | null;
    }[]>;
}
