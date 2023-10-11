import { v4 as uuid } from 'uuid';
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';

import { Organization } from './organization.entity';
import { Menu, MenuSection } from './menu.entity';

export enum ProductType {
	INGREDIENT = 0,
	ADD_ON = 1,
	FULL = 2
}

@Entity()
export class Product {
	@PrimaryGeneratedColumn()
	id: number;

	@Column({ unique: true, default: uuid() })
	uuid: string;

	@ManyToOne(() => Organization, (org) => org.id, { cascade: true })
	@JoinColumn({ name: 'organization' })
	organization: Organization;

	@Column({})
	name: string;

	@Column({ nullable: true, default: null })
	nutritionProtein: number;

	@Column({ nullable: true, default: null })
	nutritionFiber: number;

	@Column({ nullable: true, default: null })
	nutritionFat: number;

	@Column({ nullable: true, default: null })
	nutritionCalories: number;

	@Column({})
	description: string;

	@Column({ nullable: true, default: null })
	informations: string;

	@Column({ nullable: false, default: [] })
	ingredients: string[];

	@Column({ nullable: false, default: null })
	price: number;

	@Column({ nullable: false, default: false })
	vegan: boolean;

	@Column({ nullable: false, default: false })
	gluten: boolean;

	@Column({ default: 0 })
	spicy: number;

	@Column({ nullable: false, default: false })
	type: ProductType.FULL;

	@ManyToOne(() => MenuSection, m => m.products, { eager: false })
	menus: MenuSection[];
}