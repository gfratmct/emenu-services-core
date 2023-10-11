import { Organization } from './organization.entity';
import { Product } from './product.entity';
export declare class Menu {
    id: number;
    uuid: string;
    organization: Organization;
    name: string;
    description: string;
    informations: string;
}
export declare class MenuSection {
    id: number;
    uuid: string;
    organization: Organization;
    menu: Menu;
    name: string;
    description: string;
    products: Product[];
}
