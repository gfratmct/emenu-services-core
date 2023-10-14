import {
	Inject,
	Injectable,
	NotFoundException,
	Scope
} from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { InjectRepository } from '@nestjs/typeorm';
import { OrderDto, OrderMain } from 'src/entities/orders.entity';
import { IRequest } from 'src/interfaces';
import { Repository } from 'typeorm';
import { OrderItemsService } from './order-items.service';


@Injectable({ scope: Scope.REQUEST })
export class OrdersService {
  constructor(
    @InjectRepository(OrderMain) private orderRepository: Repository<OrderMain>,
		@Inject(REQUEST) private readonly request: IRequest,
		private orderItemsService: OrderItemsService
  ) {}

	async list(): Promise<OrderMain[]> {
		return await this.orderRepository.find({
			where: {
				organization: this.request.user.organization
			},
			relations: {
				organization: true,
				items: true
			},
			
		});
	}

	async single(id: number): Promise<OrderMain> {
		return await this.orderRepository.findOne({
			where: {
				id,
				organization: this.request.user.organization
			},
			relations: {
				organization: true,
				items: true
			}
		})
	}

	async create(body: OrderDto): Promise<OrderMain> {
		return await this.orderRepository.save({
			...body,
			organization: this.request.user.organization
		});
	}

	async update(id, body: OrderDto): Promise<any> {
		if (await this.single(id) === null) throw new NotFoundException('Product not found');
		return await this.orderRepository.update(id, body);
	}

	async delete(id): Promise<any> {
		if (await this.single(id) === null) throw new NotFoundException('Product not found');
		return await this.orderRepository.delete(id);
	}
}