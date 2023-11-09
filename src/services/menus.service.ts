import {
	ForbiddenException,
	Inject,
	Injectable,
	NotFoundException,
	Scope
} from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { InjectRepository } from '@nestjs/typeorm';
import { Menu, MenuDto, MenuSectionDto } from 'src/entities/menu.entity';
import { IRequest } from 'src/interfaces';
import { Repository } from 'typeorm';
import { SectionsService } from './sections.service';


@Injectable({ scope: Scope.REQUEST })
export class MenusService {
  constructor(
    @InjectRepository(Menu) private menuRepository: Repository<Menu>,
		@Inject(REQUEST) private readonly request: IRequest,
		private sectionsService : SectionsService
  ) {}

	async list(): Promise<Menu[]> {
		return await this.menuRepository.find({
			where: {
				organization: this.request.user.organization
			},
			relations: {
				organization: true,
				sections: true
			}
		});
	}

	async single(id: number): Promise<Menu> {
		return await this.menuRepository.findOne({
			where: { id },
			relations: {
				organization: true,
				sections: true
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

	async addSection(menuId: number, body: MenuSectionDto) {
    const menu = await this.single(menuId);

    if (!menu) {
      throw new NotFoundException('Section not found');
    }

		const section = await this.sectionsService.create(body)
    menu.sections = [...menu.sections, section];

		console.log(menu)
		console.log(menu.sections)
		
    return this.menuRepository.save(menu);
  }

	async removeSection(menuId: number, menuSectionId: number) {
    const menu = await this.single(menuId);
		const section = await this.sectionsService.single(menuSectionId);

    if (!menu) {
      throw new NotFoundException('Menu not found');
    }

    if (!section) {
      throw new NotFoundException('Section not found');
    }

		if (menu.sections.find(i => i.id == section.id) === undefined) {
			throw new ForbiddenException("Section not found in the menu")
		}

		menu.sections = menu.sections.filter(p => p.id !== section.id)
    return this.menuRepository.save(menu);
	}
}