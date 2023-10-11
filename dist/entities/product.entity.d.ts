import { Organization } from './organization.entity';
import { MenuSection } from './menu.entity';
export declare enum ProductType {
    INGREDIENT = 0,
    ADD_ON = 1,
    FULL = 2
}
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
    ingredients: string[];
    price: number;
    vegan: boolean;
    gluten: boolean;
    spicy: number;
    type: ProductType.FULL;
    menus: MenuSection[];
}
