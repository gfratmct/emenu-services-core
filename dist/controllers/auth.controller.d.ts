import { AuthService } from 'src/services/auth.service';
import { LoginUserDto } from 'src/entities/user.entity';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    login(body: LoginUserDto): Promise<{
        ok: boolean;
        results: any;
    }>;
    forgotPassword(body: any): Promise<{
        ok: boolean;
        results: any;
    }>;
    checkSession(id: any): Promise<{
        ok: boolean;
        results: any;
    }>;
    recoveryPassword(body: any): Promise<{
        ok: boolean;
        results: any;
    }>;
}
