import { Repository } from 'typeorm';
import { User, CreateUserDto, UpdateUserDto } from 'src/entities/user.entity';
export declare class UsersService {
    private userRepository;
    constructor(userRepository: Repository<User>);
    list(): Promise<User[]>;
    create(data: CreateUserDto): Promise<User>;
    single(id: number): Promise<User>;
    update(id: number, data: UpdateUserDto | any): Promise<any>;
    delete(id: number): Promise<any>;
}
