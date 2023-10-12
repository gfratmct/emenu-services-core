import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { v4 as uuid } from 'uuid';

import { MenuSection } from './menu.entity';
import { Organization } from './organization.entity';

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

	@Column({ nullable: false, default: "" })
	ingredients: string;

	@Column({ nullable: false, default: null })
	price: number;

	@Column({ default: 0 })
	vegan: number;

	@Column({ default: 0 })
	gluten: number;

	@Column({ default: 0 })
	spicy: number;

	@Column({ nullable: false, default: false })
	type: ProductType.FULL;

	@ManyToOne(() => MenuSection, m => m.id, { eager: false })
	menus: MenuSection[];
}