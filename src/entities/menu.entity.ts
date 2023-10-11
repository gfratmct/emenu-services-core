import { v4 as uuid } from 'uuid';
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, ManyToMany, OneToMany } from 'typeorm';

import { Organization } from './organization.entity';
import { Product } from './product.entity';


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

	@OneToMany(() => Product, (p) => p.menus)
	@JoinColumn({ name: 'products' })
	products: Product[];
}