import {
	Inject,
	Injectable,
	NotFoundException,
	Scope
} from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { InjectRepository } from '@nestjs/typeorm';
import { OrderItem, OrderItemDto } from 'src/entities/orders.entity';
import { IRequest } from 'src/interfaces';
import { Repository } from 'typeorm';


@Injectable({ scope: Scope.REQUEST })
export class OrderItemsService {
  constructor(
    @InjectRepository(OrderItem) private orderItemRepository: Repository<OrderItem>,
		@Inject(REQUEST) private readonly request: IRequest,
  ) {}

	async list(): Promise<OrderItem[]> {
		return await this.orderItemRepository.find({
			where: {
				organization: this.request.user.organization
			},
			relations: {
				organization: true,
				products: true,
				order: true
			}
		});
	}

	async single(id: number): Promise<OrderItem> {
		return await this.orderItemRepository.findOne({
			where: {
				id,
				organization: this.request.user.organization
			},
			relations: {
				organization: true,
				products: true,
				order: true
			}
		})
	}

	async create(body: OrderItemDto|any): Promise<OrderItem> {
		// calculations
		return await this.orderItemRepository.save({
			...body,
			organization: this.request.user.organization,
			total: (body.amount - (body.amount * body.discount / 100) + (body.amount * body.discount / 100)) * body.quantity
		});
	}

	async update(id, body: OrderItemDto): Promise<any> {
		if (await this.single(id) === null) throw new NotFoundException('Product not found');
		return await this.orderItemRepository.update(id, { 
			...body, 
			total: (body.amount - (body.amount * body.discount / 100) + (body.amount * body.discount / 100)) * body.quantity
		});
	}

	async delete(id): Promise<any> {
		if (await this.single(id) === null) throw new NotFoundException('Product not found');
		return await this.orderItemRepository.delete(id);
	}
}