import { Column, Entity, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { v4 as uuid } from 'uuid';

import { Organization } from './organization.entity';
import { Product, ProductDto } from './product.entity';
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, MaxLength } from 'class-validator';


@Entity()
export class Menu {
	@PrimaryGeneratedColumn()
	id: number;

	@Column({ unique: true, default: uuid() })
	uuid: string;

	@ManyToOne(() => Organization, (org) => org.id, { cascade: true })
	@JoinColumn({ name: 'organization' })
	organization: Organization;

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

	@Column({ unique: true, default: uuid() })
	uuid: string;

	@ManyToOne(() => Organization, (org) => org.id, { cascade: true })
	@JoinColumn({ name: 'organization' })
	organization: Organization;

	@ManyToOne(() => Menu, (p) => p.id)
	@JoinColumn({ name: 'menu' })
	menu: Menu;

	@Column({})
	name: string;

	@Column({})
	description: string;

  @ManyToMany(type => Product)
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
	@ApiProperty()
	@IsNotEmpty()
	menu: MenuDto;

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