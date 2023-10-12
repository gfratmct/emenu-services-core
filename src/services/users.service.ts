import {
	BadRequestException,
	Injectable,
	NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';

import { Organization } from 'src/entities/organization.entity';
import { CreateUserDto, SignUserDto, UpdateUserDto, User, UserRole } from 'src/entities/user.entity';

@Injectable()
export class UsersService {
	constructor(
		@InjectRepository(User) private userRepository: Repository<User>
	) { }

	/**
	 * It returns a list of all users in the database
	 * @returns An array of users
	 */
	async list(organization): Promise<User[]> {
		return await this.userRepository.find({
			where: {
				organization: organization
			},
			relations: {
				organization: true
			}
		});
	}

	/**
	 * It creates a new user by validating the data, hashing the password, and saving the user to the
	 * database
	 * @param {CreateUserDto} data - CreateUserDto
	 * @returns The user object
	 */
	async signup(data: SignUserDto, organization: Organization): Promise<User> {
		// validate duplicates
		const email = await this.userRepository.findOne({
			where: { email: data.email },
		});

		if (email) throw new BadRequestException('Email already used');

		// hashing password
		data.password = await bcrypt.hash(data.password, 10);

		// save and return user
		return await this.userRepository.save({
			...data,
			organization: organization,
			role: UserRole.ADMIN,
			status: 0
		});
	}


	/**
	 * It creates a new user by validating the data, hashing the password, and saving the user to the
	 * database
	 * @param {CreateUserDto} data - CreateUserDto
	 * @returns The user object
	 */
	async create(org, data: CreateUserDto): Promise<User> {
		// validate duplicates
		const email = await this.userRepository.findOne({
			where: { email: data.email },
		});

		if (email) throw new BadRequestException('Email already used');

		// hashing password
		data.password = await bcrypt.hash(data.password, 10);

		// save and return user
		return await this.userRepository.save({
			...data,
			organization: org,
			status: 1,
		});
	}

	async single(org, id: number): Promise<User> {
		const result = await this.userRepository.findOne({ where: { organization: org, id }, relations: { organization: true } });
		if (result === null) throw new NotFoundException('User not found');

		delete result.password;
		return result;
	}

	async update(org, id: number, data: UpdateUserDto | any): Promise<any> {
		if (await this.single(org, id) === null) throw new NotFoundException('User not found');
		return await this.userRepository.update(id, data);
	}

	async delete(org, id: number): Promise<any> {
		if (await this.single(org, id) === null) throw new NotFoundException('User not found');
		return await this.userRepository.delete(id);
	}
}