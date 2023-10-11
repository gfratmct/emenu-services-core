import { UsersService } from 'src/services/users.service';
import { CreateUserDto, UpdateUserDto } from 'src/entities/user.entity';
export declare class UsersController {
    private usersService;
    constructor(usersService: UsersService);
    me(req: any): Promise<{
        ok: boolean;
        results: any;
    }>;
    create(body: CreateUserDto, req: any): Promise<{
        ok: boolean;
        results: any;
    }>;
    list(req: any): Promise<{
        ok: boolean;
        results: any;
    }>;
    single(req: any, id: any): Promise<{
        ok: boolean;
        results: any;
    }>;
    update(req: any, id: any, body: UpdateUserDto): Promise<{
        ok: boolean;
        results: any;
    }>;
    delete(req: any, id: any): Promise<{
        ok: boolean;
        results: any;
    }>;
}
