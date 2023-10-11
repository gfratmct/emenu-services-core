import { Repository } from 'typeorm';
import { CreateOrganizationDto, Organization, UpdateOrganizationDto } from 'src/entities/organization.entity';
import { UsersService } from './users.service';
export declare class OrganizationsService {
    private organizationRepository;
    private userService;
    constructor(organizationRepository: Repository<Organization>, userService: UsersService);
    list(): Promise<Organization[]>;
    create(organization: CreateOrganizationDto, user: any): Promise<any>;
    single(id: number): Promise<Organization>;
    update(id: number, data: UpdateOrganizationDto | any): Promise<any>;
    delete(id: number): Promise<any>;
}
