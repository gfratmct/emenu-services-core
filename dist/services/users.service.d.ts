import { Repository } from 'typeorm';
import { User, CreateUserDto, UpdateUserDto, SignUserDto } from 'src/entities/user.entity';
import { Organization } from 'src/entities/organization.entity';
export declare class UsersService {
    private userRepository;
    constructor(userRepository: Repository<User>);
    list(organization: any): Promise<User[]>;
    signup(data: SignUserDto, organization: Organization): Promise<User>;
    create(org: any, data: CreateUserDto): Promise<User>;
    single(org: any, id: number): Promise<User>;
    update(org: any, id: number, data: UpdateUserDto | any): Promise<any>;
    delete(org: any, id: number): Promise<any>;
}
