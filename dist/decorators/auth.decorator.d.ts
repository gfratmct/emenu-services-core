export declare const Authenticated: () => MethodDecorator & ClassDecorator;
export declare const Roles: (...roles: string[]) => import("@nestjs/common").CustomDecorator<string>;
export declare const HasPermission: (permission: string) => import("@nestjs/common").CustomDecorator<string>;
