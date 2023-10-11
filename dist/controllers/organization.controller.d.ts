import { OrganizationsService } from 'src/services/organizations.service';
import { CreateOrganizationDto, UpdateOrganizationDto } from 'src/entities/organization.entity';
export declare class OrganizationsController {
    private organizationsService;
    constructor(organizationsService: OrganizationsService);
    me(req: any): Promise<{
        ok: boolean;
        results: any;
    }>;
    create(body: CreateOrganizationDto): Promise<{
        ok: boolean;
        results: any;
    }>;
    single(req: any): Promise<{
        ok: boolean;
        results: any;
    }>;
    update(req: any, body: UpdateOrganizationDto): Promise<{
        ok: boolean;
        results: any;
    }>;
    delete(req: any): Promise<{
        ok: boolean;
        results: any;
    }>;
}
