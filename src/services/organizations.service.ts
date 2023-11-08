import {
	BadRequestException,
	Injectable,
	NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateOrganizationDto, Organization, OrganizationStatus, UpdateOrganizationDto } from 'src/entities/organization.entity';
import { Repository } from 'typeorm';
import { UsersService } from './users.service';


@Injectable()
export class OrganizationsService {
  constructor(
    @InjectRepository(Organization) private organizationRepository: Repository<Organization>,
		private userService: UsersService
  ) {}

  /**
   * It returns a list of all users in the database
   * @returns An array of users
   */
  async list(): Promise<Organization[]> {
    return await this.organizationRepository.find();
  }

  /**
   * It creates a new user by validating the data, hashing the password, and saving the user to the
   * database
   * @param {CreateOrganizationDto} data - CreateOrganizationDto
   * @returns The user object
   */
  async create(organization: CreateOrganizationDto, user: any): Promise<any> {
		let result = null;

    // validate duplicates
    const organizations = await this.organizationRepository
			.createQueryBuilder()
			.where("phone = :phone OR email = :email OR vatNumber = :vatNumber", { phone: organization.phone, email: organization.email, vatNumber: organization.vatNumber})
			.getMany();

    if (organizations.length > 0) throw new BadRequestException('Organization already registered');

    // save and return user
    const org = await this.organizationRepository.save({
      ...organization,
      status: OrganizationStatus.PENDING,
    });

		try {
			await this.userService.signup(user, org);
		} catch (err) {
			this.organizationRepository.delete({ id: org.id });
			throw err;
		}

		return "Signed Up";
  }

	/**
	 * Return a single organization by id
	 * 
	 * @param id 
	 * @returns 
	 */
  async single(id: number): Promise<Organization> {
    const result = await this.organizationRepository.findOne({ where: { id }});
    if (result === null) throw new NotFoundException('User not found');
    return result;
  }

  async update(id: number, data: UpdateOrganizationDto | any): Promise<any> {
    if (await this.single(id) === null) throw new NotFoundException('User not found');
    return await this.organizationRepository.update(id, data);
  }

  async delete(id: number): Promise<any> {
    if (await this.single(id) === null) throw new NotFoundException('User not found');
    return await this.organizationRepository.delete(id);
  }
}