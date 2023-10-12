import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
	Scope,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Menu, MenuDto } from 'src/entities/menu.entity';
import { IRequest } from 'src/interfaces';
import { REQUEST } from '@nestjs/core';


@Injectable({ scope: Scope.REQUEST })
export class MenusService {
  constructor(
    @InjectRepository(Menu) private menuRepository: Repository<Menu>,
		@Inject(REQUEST) private readonly request: IRequest
  ) {}

	async list(): Promise<Menu[]> {
		return await this.menuRepository.find({
			where: {
				organization: this.request.user.organization
			},
			relations: {
				organization: true
			}
		});
	}

	async single(id: number): Promise<Menu> {
		return await this.menuRepository.findOne({
			where: { id },
			relations: {
				organization: true
			}
		})
	}

	async create(body: MenuDto): Promise<Menu> {
		return await this.menuRepository.save({
			...body,
			organization: this.request.user.organization
		});
	}

	async update(id, body: MenuDto): Promise<any> {
		if (await this.single(id) === null) throw new NotFoundException('Product not found');
		return await this.menuRepository.update(id, body);
	}

	async delete(id): Promise<any> {
		if (await this.single(id) === null) throw new NotFoundException('Product not found');
		return await this.menuRepository.delete(id);
	}
}