import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { User } from 'src/entities/user.entity';
import { Session } from 'src/entities/session.entity';
export declare class AuthService {
    private userRepository;
    private sessionRepository;
    private jwtService;
    constructor(userRepository: Repository<User>, sessionRepository: Repository<Session>, jwtService: JwtService);
    validateUser(email: string, password: string): Promise<User | null>;
    signPayload(user: User): Promise<{
        access_token: string;
    }>;
    forgotPassword(body: any): Promise<string>;
    recoveryPassword(body: any): Promise<import("typeorm").UpdateResult>;
    checkSession(sessionUuid: any): Promise<boolean>;
}
