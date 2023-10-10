import { v4 as uuid } from 'uuid';
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Organization {
  @PrimaryGeneratedColumn()
  id: number;

	@Column({ unique: true, default: uuid() }) // maybe doesn't work
	uuid: String;

	@Column({ unique: true })
  email: string;

	@Column({ unique: true })
  phone: string;

	@Column()
	address1: string;

	@Column()
	address2: string;

	@Column()
	city: string;

	@Column()
	country: string;

	@Column()
	postCode: string;

  @Column()
  password: string;

	@Column()
  organizationName: string;

	@Column()
  vatNumber: string;

  @Column({ default: true })
  isActive: boolean;
}
