import { v4 as uuid } from 'uuid';
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { IsEmail, IsNotEmpty, Allow, MaxLength, IsPhoneNumber, IsBoolean, IsNumber } from 'class-validator';

import { Organization } from './organization.entity';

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
  firstName: string;
  
  @MaxLength(50)
  lastName: string;

	@MaxLength(50)
  email: string;

	@IsNotEmpty()
  role: UserRole;

  @IsNotEmpty()
  password: string;
}

export class UpdateUserDto {
  @MaxLength(50)
  firstName: string;
  
  @MaxLength(50)
  lastName: string;

  @MaxLength(50)
  username: string;

	@IsNotEmpty()
  role: UserRole;
}

export class LoginUserDto {
  @IsNotEmpty()
  username: string;
  @IsNotEmpty()
  password: string;
}