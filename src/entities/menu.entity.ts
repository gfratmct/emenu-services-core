import { Column, Entity, JoinColumn, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, MaxLength } from 'class-validator';
import { Organization } from './organization.entity';
import { Product, ProductDto } from './product.entity';


@Entity()
export class Menu {
	@PrimaryGeneratedColumn()
	id: number;

	@ManyToOne(() => Organization, (org) => org.id, { cascade: true })
	@JoinColumn({ name: 'organization' })
	organization: Organization;

  @ManyToMany(type => MenuSection, m => m.menus)
  @JoinTable()
	sections: MenuSection[];

	@Column({})
	name: string;

	@Column({})
	description: string;

	@Column({ nullable: true, default: null })
	informations: string;
}

@Entity()
export class MenuSection {
	@PrimaryGeneratedColumn()
	id: number;

	@ManyToOne(() => Organization, (org) => org.id, { cascade: true })
	@JoinColumn({ name: 'organization' })
	organization: Organization;

	@ManyToMany(type => Menu, m => m.sections)
	menus: Menu[];

	@Column({})
	name: string;

	@Column({})
	description: string;

  @ManyToMany(type => Product, p => p.sections, { eager: true })
  @JoinTable()
	products: Product[];
}

export class MenuDto {
	@MaxLength(50)
	@IsNotEmpty()
	@ApiProperty()
	name: string;

	@MaxLength(500)
	@IsNotEmpty()
	@ApiProperty()
	description: string;

	@MaxLength(500)
	@IsOptional()
	@ApiProperty()
	informations: string;
}

export class MenuSectionDto {
	@MaxLength(50)
	@IsNotEmpty()
	@ApiProperty()
	name: string;

	@MaxLength(500)
	@IsNotEmpty()
	@ApiProperty()
	description: string;
	
	@IsOptional()
	@ApiProperty()
	products: ProductDto[];
}