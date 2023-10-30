import { Column, Entity, JoinColumn, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Organization } from "./organization.entity";
import { Product, ProductDto } from "./product.entity";
import { Type } from "class-transformer";
import { IsDate, IsDateString, IsNotEmpty, IsPhoneNumber, MaxLength, ValidateNested } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

@Entity()
export class OrderMain {
	@PrimaryGeneratedColumn()
	id: number;

	@ManyToOne(() => Organization, (org) => org.id, { cascade: true })
	@JoinColumn({ name: 'organization' })
	organization: Organization;

	@Column()
	date: Date;

	@Column({})
	customerNumber: string;

	@Column({})
	customerName: string;

	@ManyToMany(type => OrderItem)
	items: OrderItem[];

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

  @ManyToMany(type => Product)
	products: Product[]

	@ManyToMany(type => OrderMain, o => o.items)
	orders: OrderMain[];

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

export class OrderItemDto {
	@IsNotEmpty()
	@ApiProperty()
	@Type(type => ProductDto)
	products: ProductDto[];

	orders: OrderDto[];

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

export class OrderDto {
	@IsNotEmpty()
	@ValidateNested({ each: true })
	@Type(type => OrderItemDto)
	@ApiProperty()
	items: OrderItemDto[];
	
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