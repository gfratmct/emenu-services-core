import { Organization } from './organization.entity';
export declare class Product {
    id: number;
    uuid: string;
    organization: Organization;
    name: string;
    nutritionProtein: number;
    nutritionFiber: number;
    nutritionFat: number;
    nutritionCalories: number;
    description: string;
    informations: string;
    price: number;
    vegan: boolean;
    gluten: boolean;
    spicy: number;
    isAddOn: boolean;
}
