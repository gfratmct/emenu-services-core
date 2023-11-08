import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsOptional, IsPhoneNumber, MaxLength, ValidateNested } from 'class-validator';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

import { SignUserDto } from './user.entity';

export enum OrganizationStatus {
	PENDING = 0,
	ACTIVE = 1,
	BLOCKED = 2
}

@Entity()
export class Organization {
  @PrimaryGeneratedColumn()
  id: number;

	@Column({ unique: true })
  email: string;

	@Column({ unique: true })
  phone: string;

	@Column({ nullable: false })
	address1: string;

	@Column({ nullable: true, default: null })
	address2: string;

	@Column({ nullable: false })
	city: string;

	@Column({ nullable: false })
	country: string;

	@Column({ nullable: false })
	postCode: string;

	@Column({ nullable: false })
  organizationName: string;

	@Column({ nullable: false })
  vatNumber: string;

	@Column({ nullable: false, default: OrganizationStatus.PENDING })
  status: OrganizationStatus;

  @Column({ default: true })
  isActive: boolean;
}


export class CreateOrganizationDto {
	@MaxLength(50)
	@IsEmail()
	@IsNotEmpty()
	@ApiProperty()
  email: string;

	@MaxLength(50)
	@IsPhoneNumber()
	@IsNotEmpty()
	@ApiProperty()
  phone: string;

	@MaxLength(50)
	@IsNotEmpty()
	@ApiProperty()
	address1: string;

	@MaxLength(50)
	@IsOptional()
	@ApiProperty()
	address2: string;

	@MaxLength(50)
	@IsNotEmpty()
	@ApiProperty()
	city: string;

	@MaxLength(50)
	@IsNotEmpty()
	@ApiProperty()
	country: string;

	@MaxLength(6)
	@IsNotEmpty()
	@ApiProperty()
	postCode: string;

	@MaxLength(50)
	@IsNotEmpty()
	@ApiProperty()
  organizationName: string;

	@MaxLength(16)
	@IsNotEmpty()
	@ApiProperty()
  vatNumber: string;

  @MaxLength(50)
  @IsNotEmpty()
	@ApiProperty()
  userFirstName: string;
  
  @MaxLength(50)
  @IsNotEmpty()
	@ApiProperty()
  userLastName: string;

	@MaxLength(50)
  @IsNotEmpty()
	@ApiProperty()
  userEmail: string;

	@MaxLength(50)
  @IsNotEmpty()
	@ApiProperty()
  userPassword: string;
}


export class UpdateOrganizationDto {
	@MaxLength(50)
	@IsEmail()
	@ApiProperty()
  email: string;

	@MaxLength(50)
	@IsPhoneNumber()
	@ApiProperty()
  phone: string;

	@MaxLength(50)
	@ApiProperty()
	address1: string;

	@MaxLength(50)
	@ApiProperty()
	address2: string;

	@MaxLength(50)
	@ApiProperty()
	city: string;

	@MaxLength(50)
	@ApiProperty()
	country: string;

	@MaxLength(6)
	@ApiProperty()
	postCode: string;

	@MaxLength(50)
	@ApiProperty()
  organizationName: string;

	@MaxLength(16)
	@ApiProperty()
  vatNumber: string;
}