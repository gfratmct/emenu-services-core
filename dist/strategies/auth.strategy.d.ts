import { Repository } from 'typeorm';
import { User } from 'src/entities/user.entity';
declare const AuthStrategy_base: new (...args: any[]) => any;
export declare class AuthStrategy extends AuthStrategy_base {
    private userRepository;
    constructor(userRepository: Repository<User>);
    validate(payload: any): Promise<any>;
}
export {};
