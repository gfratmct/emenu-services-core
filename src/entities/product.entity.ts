import { Column, Entity, JoinColumn, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { v4 as uuid } from 'uuid';

import { MenuSection } from './menu.entity';
import { Organization } from './organization.entity';
import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, Max, MaxLength, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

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

	@Column({ nullable: true, default: 0 })
	nutritionProtein: number;

	@Column({ nullable: true, default: 0 })
	nutritionFiber: number;

	@Column({ nullable: true, default: 0 })
	nutritionFat: number;

	@Column({ nullable: true, default: 0 })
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

	@ManyToMany(type => MenuSection, section => section.products)
	sections: MenuSection[];
}

export class ProductDto {
	@MaxLength(50)
	@ApiProperty()
	name: string;

	@IsOptional()
	@IsNumber()
	@ApiProperty()
	nutritionProtein: number;

	@IsOptional()
	@IsNumber()
	@ApiProperty()
	nutritionFiber: number;

	@IsOptional()
	@IsNumber()
	@ApiProperty()
	nutritionFat: number;

	@IsOptional()
	@IsNumber()
	@ApiProperty()
	nutritionCalories: number;

	@MaxLength(500)
	@ApiProperty()
	description: string;

	@MaxLength(500)
	@IsOptional()
	@ApiProperty()
	informations: string;

	@MaxLength(500)
	@ApiProperty()
	ingredients: string;

	@IsNumber()
	@ApiProperty()
	price: number;

	@IsNumber()
	@ApiProperty()
	vegan: number;

	@IsNumber()
	@ApiProperty()
	gluten: number;

	@IsNumber()
	@Min(0)
	@Max(3)
	@ApiProperty()
	spicy: number;

	@IsNotEmpty()
	@ApiProperty()
	type: ProductType.FULL;

	sections: MenuSection[];
}