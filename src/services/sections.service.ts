import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
	Scope,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MenuSection, MenuSectionDto } from 'src/entities/menu.entity';
import { ProductsService } from './products.service';
import { IRequest } from 'src/interfaces';
import { REQUEST } from '@nestjs/core';
import { Product } from 'src/entities/product.entity';


@Injectable({ scope: Scope.REQUEST })
export class SectionsService {
  constructor(
    @InjectRepository(MenuSection) private menuSectionRepository: Repository<MenuSection>,
		@Inject(REQUEST) private readonly request: IRequest,
		private productService: ProductsService
  ) {}

	async list(): Promise<MenuSection[]> {
		return await this.menuSectionRepository.find({
			where: {
				organization: this.request.user.organization
			},
			relations: {
				menu: true,
				organization: true,
				products: true
			}
		});
	}

	async single(id: number): Promise<MenuSection> {
		return await this.menuSectionRepository.findOne({
			where: {
				id,
				organization: this.request.user.organization
			},
			relations: {
				organization: true,
				menu: true,
				products: true
			}
		})
	}

	async create(body: MenuSectionDto): Promise<MenuSection> {
		return await this.menuSectionRepository.save({
			...body,
			organization: this.request.user.organization
		});
	}

	async update(id, body: MenuSectionDto): Promise<any> {
		if (await this.single(id) === null) throw new NotFoundException('Product not found');
		return await this.menuSectionRepository.update(id, body);
	}

	async delete(id): Promise<any> {
		if (await this.single(id) === null) throw new NotFoundException('Product not found');
		return await this.menuSectionRepository.delete(id);
	}

	async addProduct(menuSectionId: number, productId: number) {
		const product = await this.productService.single(productId);
    const section = await this.single(menuSectionId);

    if (!section) {
      throw new NotFoundException('Section not found');
    }

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    section.products = [...section.products, product];
    return this.menuSectionRepository.save(section);
  }

	async removeProduct(menuSectionId: number, productId: number) {
		const product = await this.productService.single(productId);
    const section = await this.single(menuSectionId);

    if (!section) {
      throw new NotFoundException('Section not found');
    }

    if (!product) {
      throw new NotFoundException('Product not found');
    }

		section.products = section.products.filter(p => p.id !== product.id)
    return this.menuSectionRepository.save(section);
	}
}