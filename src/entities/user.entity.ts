import { v4 as uuid } from 'uuid';
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { IsEmail, IsNotEmpty, Allow, MaxLength, IsPhoneNumber, IsBoolean, IsNumber } from 'class-validator';

import { Organization } from './organization.entity';
import { ApiProperty } from '@nestjs/swagger';

export enum UserRole {
  ADMIN = 'ADMIN'
}

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

	@Column({ unique: true, default: uuid() }) // maybe doesn't work, to test
	uuid: String;

	@Column({ nullable: false, default: 'user' })
  role: UserRole;

	@ManyToOne(() => Organization, (org) => org.id, { cascade: true })
	@JoinColumn({ name: 'organization' })
	organization: Organization;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

	@Column({ unique: true })
  email: string;

	@Column()
  password: string;

  @Column({ default: true })
  isActive: boolean;
}

export class CreateUserDto {
  @MaxLength(50)
	@ApiProperty()
  firstName: string;
  
  @MaxLength(50)
	@ApiProperty()
  lastName: string;

	@MaxLength(50)
	@ApiProperty()
  email: string;

	@IsNotEmpty()
	@ApiProperty()
  role: UserRole;

  @IsNotEmpty()
	@ApiProperty()
  password: string;
}

export class UpdateUserDto {
  @MaxLength(50)
	@ApiProperty()
  firstName: string;
  
  @MaxLength(50)
	@ApiProperty()
  lastName: string;

  @MaxLength(50)
	@ApiProperty()
  email: string;

	@IsNotEmpty()
	@ApiProperty()
  role: UserRole;
}

export class LoginUserDto {
  @IsNotEmpty()
	@ApiProperty()
  email: string;
	@ApiProperty()
  @IsNotEmpty()
  password: string;
}

export class SignUserDto {
  @MaxLength(50)
  @IsNotEmpty()
	@ApiProperty()
  firstName: string;
  
  @MaxLength(50)
  @IsNotEmpty()
	@ApiProperty()
  lastName: string;

	@MaxLength(50)
  @IsNotEmpty()
	@ApiProperty()
  email: string;

	@MaxLength(50)
  @IsNotEmpty()
	@ApiProperty()
  password: string;
}