import { SignUserDto } from './user.entity';
export declare enum OrganizationStatus {
    PENDING = 0,
    ACTIVE = 1,
    BLOCKED = 2
}
export declare class Organization {
    id: number;
    uuid: String;
    email: string;
    phone: string;
    address1: string;
    address2: string;
    city: string;
    country: string;
    postCode: string;
    organizationName: string;
    vatNumber: string;
    status: OrganizationStatus;
    isActive: boolean;
}
export declare class CreateOrganizationDto {
    email: string;
    phone: string;
    address1: string;
    address2: string;
    city: string;
    country: string;
    postCode: string;
    organizationName: string;
    vatNumber: string;
    user: SignUserDto;
}
export declare class UpdateOrganizationDto {
    email: string;
    phone: string;
    address1: string;
    address2: string;
    city: string;
    country: string;
    postCode: string;
    organizationName: string;
    vatNumber: string;
}
