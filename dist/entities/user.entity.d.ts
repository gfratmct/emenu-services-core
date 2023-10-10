import { Organization } from './organization.entity';
export declare enum UserRole {
    ADMIN = "ADMIN"
}
export declare class User {
    id: number;
    uuid: String;
    role: UserRole;
    organization: Organization;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    isActive: boolean;
}
export declare class CreateUserDto {
    firstName: string;
    lastName: string;
    email: string;
    role: UserRole;
    password: string;
}
export declare class UpdateUserDto {
    firstName: string;
    lastName: string;
    username: string;
    role: UserRole;
}
export declare class LoginUserDto {
    username: string;
    password: string;
}
