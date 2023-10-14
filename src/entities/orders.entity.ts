import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsDateString, IsNotEmpty, IsPhoneNumber, MaxLength } from "class-validator";
import { Column, Entity, JoinColumn, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Organization } from "./organization.entity";
import { Product, ProductDto } from "./product.entity";

@Entity()
export class OrderMain {
	@PrimaryGeneratedColumn()
	id: number;

	@ManyToOne(() => Organization, (org) => org.id, { cascade: true })
	@JoinColumn({ name: 'organization' })
	organization: Organization;

	@OneToMany(() => OrderItem, (orderItem) => orderItem.order)
  items: OrderItem[];

	@Column()
	date: Date;

	@Column({})
	customerNumber: string;

	@Column({})
	customerName: string;

	@Column({ nullable: false, default: 0.00 })
	total: number; // sum of all items
}

@Entity()
export class OrderItem {
	@PrimaryGeneratedColumn()
	id: number;

	@ManyToOne(() => Organization, (org) => org.id, { cascade: true })
	@JoinColumn({ name: 'organization' })
	organization: Organization;

	@ManyToOne(() => OrderMain, (o) => o.id, { cascade: true })
	@JoinColumn({ name: 'order' })
	order: OrderMain;

  @ManyToMany(type => Product)
	products: Product[]

	@Column({ nullable: true, default: null })
	name: string;

	@Column({ nullable: true, default: null })
	notes: string;

	@Column({ nullable: false, default: 1 })
	quantity: number;

	@Column({ nullable: false, default: 0.00 })
	amount: number;

	@Column({ nullable: false, default: 0.00 })
	discount: number;

	@Column({ nullable: false, default: 0.00 })
	fee: number;

	@Column({ nullable: false, default: 0.00 })
	total: number; // ((amount - %discount) + (amount + %fee)) * quantity
}

export class OrderDto {
	@IsDateString()
	@IsNotEmpty()
	@ApiProperty()
	date: Date;

	@IsPhoneNumber()
	@IsNotEmpty()
	@ApiProperty()
	customerNumber: string;

	@MaxLength(50)
	@IsNotEmpty()
	@ApiProperty()
	customerName: string;
}

export class OrderItemDto {
	@IsNotEmpty()
	@ApiProperty()
	@Type(type => ProductDto)
	products: ProductDto[];

	@IsNotEmpty()
	@ApiProperty()
	name: string;

	@IsNotEmpty()
	@ApiProperty()
	notes: string;

	@IsNotEmpty()
	@ApiProperty()
	quantity: number;

	@IsNotEmpty()
	@ApiProperty()
	amount: number; // is the sum of all products[]

	@IsNotEmpty()
	@ApiProperty()
	discount: number;
	
	@IsNotEmpty()
	@ApiProperty()
	fee: number;
}