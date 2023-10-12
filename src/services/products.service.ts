import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
	Scope,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product, ProductDto } from 'src/entities/product.entity';
import { REQUEST } from '@nestjs/core';
import { IRequest } from 'src/interfaces';


@Injectable({ scope: Scope.REQUEST })
export class ProductsService {
  constructor(
    @InjectRepository(Product) private productRepository: Repository<Product>,
		@Inject(REQUEST) private readonly request: IRequest
  ) {}

	async list(): Promise<Product[]> {
		return await this.productRepository.find({
			where: {
				organization: this.request.user.organization
			},
			relations: {
				organization: true
			}
		});
	}

	async single(id: number): Promise<Product> {
		return await this.productRepository.findOne({
			where: { id },
			relations: {
				organization: true
			}
		})
	}

	async create(body: ProductDto): Promise<Product> {
		return await this.productRepository.save({
			...body,
			organization: this.request.user.organization
		});
	}

	async update(id, body: ProductDto): Promise<any> {
		if (await this.single(id) === null) throw new NotFoundException('Product not found');
		return await this.productRepository.update(id, body);
	}

	async delete(id): Promise<any> {
		if (await this.single(id) === null) throw new NotFoundException('Product not found');
		return await this.productRepository.delete(id);
	}
}